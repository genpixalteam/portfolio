import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { createGroq } from "@ai-sdk/groq";
import {
  convertToModelMessages,
  createUIMessageStream,
  createUIMessageStreamResponse,
  streamText,
  type UIMessage,
} from "ai";
import { saveCachedResponse } from "./response-cache";
import type { RetrievedChunk } from "./knowledge-search";
import { logDevChatMetrics } from "./dev-logger";

export function extractTextFromUIMessage(msg: UIMessage): string {
  if (Array.isArray(msg.parts)) {
    return msg.parts
      .filter(
        (p): p is { type: "text"; text: string } =>
          p.type === "text" && typeof p.text === "string",
      )
      .map((p) => p.text)
      .join(" ")
      .trim();
  }
  const legacyContent = (msg as unknown as { content?: unknown }).content;
  return typeof legacyContent === "string" ? legacyContent.trim() : "";
}

export function streamStaticTextResponse(text: string, cacheHeader: string): Response {
  const stream = createUIMessageStream({
    execute: ({ writer }) => {
      const id = `static-${Date.now()}`;
      writer.write({ type: "text-start", id });
      writer.write({ type: "text-delta", id, delta: text });
      writer.write({ type: "text-end", id });
    },
  });

  return createUIMessageStreamResponse({
    stream,
    headers: {
      "X-Chat-Cache": cacheHeader,
    },
  });
}

export interface StreamFallbackParams {
  systemPrompt: string;
  recentMessages: UIMessage[];
  latestQuery: string;
  normalizedQuery: string;
  ragVersion: string;
  isSingleTurn: boolean;
  queryEmbedding: number[];
  embeddingCacheStatus: "HIT" | "MISS";
  retrieved: RetrievedChunk[];
  startedAt: number;
}

/**
 * Streams a grounded LLM response using Groq (primary) with automatic stream-level fallback to Gemini.
 */
export async function streamGroundedResponse(params: StreamFallbackParams): Promise<Response> {
  const groqKey = process.env.GROQ_API_KEY?.trim();
  const geminiKey =
    process.env.GEMINI_API_KEY?.trim() || process.env.GOOGLE_GENERATIVE_AI_API_KEY?.trim();

  if (!groqKey && !geminiKey) {
    return Response.json(
      {
        error:
          "AI inference is not configured yet. Add GROQ_API_KEY or GEMINI_API_KEY to .env.local.",
      },
      { status: 503 },
    );
  }

  const groqModelId = process.env.GROQ_MODEL?.trim() || "openai/gpt-oss-20b";
  const groqModel = groqKey ? createGroq({ apiKey: groqKey })(groqModelId) : null;
  const geminiModel = geminiKey
    ? createGoogleGenerativeAI({ apiKey: geminiKey })("gemini-2.5-flash-lite")
    : null;

  const modelsToTry = [
    groqModel ? { label: `groq:${groqModelId}`, model: groqModel } : null,
    geminiModel ? { label: "google:gemini-2.5-flash-lite", model: geminiModel } : null,
  ].filter(
    (m): m is { label: string; model: NonNullable<typeof groqModel | typeof geminiModel> } =>
      m !== null,
  );

  const modelMessages = await convertToModelMessages(params.recentMessages);
  const sources = params.retrieved.map((r) => ({
    title: r.chunk.title,
    url: r.chunk.url,
  }));

  const stream = createUIMessageStream({
    execute: async ({ writer }) => {
      let lastError: unknown;

      for (let idx = 0; idx < modelsToTry.length; idx++) {
        const { label, model } = modelsToTry[idx];
        const textId = `msg-${Date.now()}-${idx}`;
        let fullText = "";
        let started = false;

        try {
          const result = streamText({
            model,
            system: params.systemPrompt,
            messages: modelMessages,
            maxOutputTokens: 350,
            temperature: 0.2,
          });

          for await (const delta of result.textStream) {
            if (!started) {
              writer.write({ type: "text-start", id: textId });
              started = true;
            }
            fullText += delta;
            writer.write({ type: "text-delta", id: textId, delta });
          }

          if (started) {
            writer.write({ type: "text-end", id: textId });
          }

          const usage = await Promise.resolve(result.usage).catch(() => undefined);
          logDevChatMetrics({
            cacheStatus: idx === 0 ? "MISS" : "MISS-FALLBACK",
            embeddingCache: params.embeddingCacheStatus,
            provider: label,
            query: params.latestQuery,
            chunks: params.retrieved.map((r) => ({ id: r.chunk.id, score: r.score })),
            inputTokens: usage?.inputTokens,
            outputTokens: usage?.outputTokens,
            totalTokens: usage?.totalTokens,
            latencyMs: Date.now() - params.startedAt,
          });

          if (params.isSingleTurn && fullText.trim().length > 0 && params.retrieved.length > 0) {
            await saveCachedResponse(
              params.ragVersion,
              params.normalizedQuery,
              params.queryEmbedding,
              {
                answer: fullText,
                sources,
                createdAt: Date.now(),
              },
            );
          }
          return;
        } catch (err) {
          lastError = err;
          console.warn(
            `LLM provider ${idx + 1} (${label}) failed, trying fallback if available:`,
            err,
          );
          if (started) {
            writer.write({ type: "text-end", id: textId });
          }
        }
      }

      throw lastError ?? new Error("All AI providers failed.");
    },
  });

  return createUIMessageStreamResponse({
    stream,
    headers: {
      "X-Chat-Cache": "MISS",
    },
  });
}
