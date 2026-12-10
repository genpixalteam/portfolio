import rawIndex from "@/data/rag-index.json";
import type { EmbeddedRagChunk, RagIndex } from "./types";

const ragIndex = rawIndex as RagIndex;

export const MIN_SIMILARITY_THRESHOLD = 0.35;

export interface RetrievedChunk {
  chunk: EmbeddedRagChunk;
  score: number;
}

export function getRagIndexVersion(): string {
  return ragIndex.version || "unindexed";
}

export function hasIndexedChunks(): boolean {
  return Array.isArray(ragIndex.chunks) && ragIndex.chunks.length > 0;
}

export function cosineSimilarity(a: number[], b: number[]): number {
  const len = Math.min(a.length, b.length);
  if (len === 0) return 0;

  let dot = 0;
  let normA = 0;
  let normB = 0;

  for (let i = 0; i < len; i++) {
    const va = a[i];
    const vb = b[i];
    dot += va * vb;
    normA += va * va;
    normB += vb * vb;
  }

  const denom = Math.sqrt(normA) * Math.sqrt(normB);
  return denom === 0 ? 0 : dot / denom;
}

/**
 * Hybrid retrieval: cosine similarity + lightweight keyword boost
 * so exact project/service/technology names rank reliably.
 */
export function retrieveRelevantChunks(
  queryEmbedding: number[],
  queryText: string,
  topK = 4,
): RetrievedChunk[] {
  if (!hasIndexedChunks()) return [];

  const lowerQuery = queryText.toLowerCase();
  const queryTokens = lowerQuery
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length >= 3);

  const scored: RetrievedChunk[] = ragIndex.chunks.map((chunk) => {
    const baseSim = cosineSimilarity(queryEmbedding, chunk.embedding);
    let keywordBoost = 0;

    for (const token of queryTokens) {
      if (chunk.keywords.some((kw) => kw.includes(token))) {
        keywordBoost += 0.03;
      }
    }

    // Cap keyword boost so unrelated chunks cannot bypass semantic relevance
    const cappedBoost = Math.min(keywordBoost, 0.12);
    return {
      chunk,
      score: baseSim + cappedBoost,
    };
  });

  scored.sort((a, b) => b.score - a.score);

  const top = scored.slice(0, topK);
  if (top.length === 0 || top[0].score < MIN_SIMILARITY_THRESHOLD) {
    return [];
  }

  return top.filter((item) => item.score >= MIN_SIMILARITY_THRESHOLD * 0.85);
}
