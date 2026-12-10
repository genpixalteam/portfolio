import type { UIMessage } from "ai";
import { z } from "zod";
import {
  getCachedEmbedding,
  getExactCachedResponse,
  getSemanticCachedResponse,
  normalizeQuery,
  setCachedEmbedding,
} from "@/lib/rag/response-cache";
import { embedText } from "@/lib/rag/embeddings";
import { getFastPathReply } from "@/lib/rag/quick-replies";
import {
  extractTextFromUIMessage,
  streamGroundedResponse,
  streamStaticTextResponse,
} from "@/lib/rag/ai-streaming";
import { buildSystemPrompt } from "@/lib/rag/system-prompt";
import { checkRateLimit } from "@/lib/rag/rate-limit";
import {
  getRagIndexVersion,
  hasIndexedChunks,
  retrieveRelevantChunks,
} from "@/lib/rag/knowledge-search";
import { logDevChatMetrics } from "@/lib/rag/dev-logger";
import { verifyTurnstileToken } from "@/lib/rag/bot-protection";

const chatRequestSchema = z.object({
  messages: z.array(z.any()).min(1).max(100),
  turnstileToken: z.string().optional(),
});

function getClientIp(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return req.headers.get("x-real-ip")?.trim() || "local-dev";
}

function isStandaloneQuery(query: string, isFirstTurn: boolean): boolean {
  if (isFirstTurn) return true;
  // Treat self-contained questions without referential pronouns as cacheable standalone queries
  const hasFollowUpReference =
    /\b(it|its|this|that|they|them|their|those|these|more|else|above|previous|same|one)\b/i.test(
      query,
    );
  return !hasFollowUpReference;
}

export async function POST(req: Request) {
  const startedAt = Date.now();
  try {
    const rawBody = await req.json().catch(() => null);
    const parsed = chatRequestSchema.safeParse(rawBody);
    if (!parsed.success) {
      return Response.json({ error: "Invalid chat request payload." }, { status: 400 });
    }

    const clientIp = getClientIp(req);
    const turnstileOk = await verifyTurnstileToken(parsed.data.turnstileToken, clientIp);
    if (!turnstileOk) {
      return Response.json(
        { error: "Security verification failed. Please refresh and try again." },
        { status: 403 },
      );
    }

    const rate = await checkRateLimit(clientIp);
    if (!rate.allowed) {
      return Response.json(
        {
          error:
            "You've reached the temporary chat limit. Please wait a few minutes or reach out directly via our Contact page.",
        },
        {
          status: 429,
          headers: {
            "X-RateLimit-Remaining": "0",
            "X-RateLimit-Reset": String(rate.resetAt),
          },
        },
      );
    }

    const allMessages = parsed.data.messages as UIMessage[];
    const recentMessages = allMessages.slice(-6); // Sliding window: last 3 turns
    const latestMessage = recentMessages[recentMessages.length - 1];
    if (!latestMessage || latestMessage.role !== "user") {
      return Response.json({ error: "Latest message must be from the user." }, { status: 400 });
    }

    const latestQuery = extractTextFromUIMessage(latestMessage);
    if (!latestQuery || latestQuery.length > 500) {
      return Response.json(
        { error: "Please enter a question between 1 and 500 characters." },
        { status: 400 },
      );
    }

    const ragVersion = getRagIndexVersion();
    const isFirstTurn = recentMessages.filter((m) => m.role === "user").length === 1;
    const isCacheableQuery = isStandaloneQuery(latestQuery, isFirstTurn);
    const normalized = normalizeQuery(latestQuery);

    // Layer 0: Zero-LLM Fast Paths (0 embedding calls, 0 LLM calls)
    if (isCacheableQuery) {
      const fastPath = getFastPathReply(latestQuery);
      if (fastPath) {
        logDevChatMetrics({
          cacheStatus: fastPath.cacheStatus,
          embeddingCache: "SKIPPED",
          provider: "none (fast-path)",
          query: latestQuery,
          chunks: [],
          latencyMs: Date.now() - startedAt,
        });
        return streamStaticTextResponse(fastPath.text, fastPath.cacheStatus);
      }

      // Layer 1: Exact-Normalized Cache (0 embedding calls, 0 LLM calls)
      const exactHit = await getExactCachedResponse(ragVersion, normalized);
      if (exactHit) {
        logDevChatMetrics({
          cacheStatus: "HIT-EXACT",
          embeddingCache: "SKIPPED",
          provider: "none (cached)",
          query: latestQuery,
          chunks: [],
          latencyMs: Date.now() - startedAt,
        });
        return streamStaticTextResponse(exactHit.answer, "HIT-EXACT");
      }
    }

    // Contextualize short follow-up queries for better retrieval
    let retrievalQuery = latestQuery;
    if (!isCacheableQuery && latestQuery.split(/\s+/).length <= 8) {
      const prevUser = [...recentMessages]
        .slice(0, -1)
        .reverse()
        .find((m) => m.role === "user");
      if (prevUser) {
        const prevText = extractTextFromUIMessage(prevUser);
        if (prevText) {
          retrievalQuery = `${prevText} — ${latestQuery}`;
        }
      }
    }

    // Embed query (with query-embedding cache)
    const normalizedRetrieval = normalizeQuery(retrievalQuery);
    let queryEmbedding = await getCachedEmbedding(normalizedRetrieval);
    const embeddingCacheStatus: "HIT" | "MISS" = queryEmbedding ? "HIT" : "MISS";
    if (!queryEmbedding) {
      const emb = await embedText(retrievalQuery);
      queryEmbedding = emb.vector;
      await setCachedEmbedding(normalizedRetrieval, queryEmbedding);
    }

    // Layer 2: Semantic Response Cache (0 LLM calls)
    if (isCacheableQuery) {
      const semanticHit = await getSemanticCachedResponse(ragVersion, queryEmbedding);
      if (semanticHit) {
        logDevChatMetrics({
          cacheStatus: "HIT-SEMANTIC",
          embeddingCache: embeddingCacheStatus,
          provider: "none (cached)",
          query: latestQuery,
          chunks: [],
          latencyMs: Date.now() - startedAt,
        });
        return streamStaticTextResponse(semanticHit.answer, "HIT-SEMANTIC");
      }
    }

    // Retrieve top-2 grounded chunks
    const retrieved = retrieveRelevantChunks(queryEmbedding, retrievalQuery, 2);

    if (hasIndexedChunks() && retrieved.length === 0) {
      logDevChatMetrics({
        cacheStatus: "MISS-OUT-OF-SCOPE",
        embeddingCache: embeddingCacheStatus,
        provider: "none (guardrail)",
        query: latestQuery,
        chunks: [],
        latencyMs: Date.now() - startedAt,
      });
      return streamStaticTextResponse(
        "I only have information about GenPixel's software engineering services, delivered case studies, tech stack, and project process. Could you rephrase your question around what you're looking to build, or use the Discovery Call button below to speak directly with our engineers?",
        "MISS-OUT-OF-SCOPE",
      );
    }

    return streamGroundedResponse({
      systemPrompt: buildSystemPrompt(retrieved),
      recentMessages,
      latestQuery,
      normalizedQuery: normalized,
      ragVersion,
      isSingleTurn: isCacheableQuery,
      queryEmbedding,
      embeddingCacheStatus,
      retrieved,
      startedAt,
    });
  } catch (err) {
    console.error("Chat API error:", err);
    return Response.json(
      {
        error:
          "Sorry, I'm having trouble responding right now. Please try again in a moment or use our Contact page.",
      },
      { status: 500 },
    );
  }
}
