export interface DevChatMetrics {
  cacheStatus: string;
  embeddingCache: "HIT" | "MISS" | "SKIPPED";
  provider: string;
  query: string;
  chunks: Array<{ id: string; score: number }>;
  inputTokens?: number;
  outputTokens?: number;
  totalTokens?: number;
  latencyMs: number;
}

/**
 * Logs per-request RAG, cache, provider, and token metrics in development mode only.
 */
export function logDevChatMetrics(metrics: DevChatMetrics): void {
  if (process.env.NODE_ENV !== "development") return;

  console.log(
    `\n[chat-dev] ${metrics.cacheStatus} | ${metrics.latencyMs}ms | provider=${metrics.provider} | embCache=${metrics.embeddingCache}`,
  );
  console.log(
    `  query="${metrics.query.slice(0, 80)}${metrics.query.length > 80 ? "..." : ""}"`,
  );
  console.log(
    `  tokens: in=${metrics.inputTokens ?? 0}, out=${metrics.outputTokens ?? 0}, total=${metrics.totalTokens ?? 0}`,
  );

  if (metrics.chunks.length > 0) {
    console.log(
      `  chunks(${metrics.chunks.length}): ${metrics.chunks
        .map((c) => `${c.id}(${c.score.toFixed(3)})`)
        .join(", ")}`,
    );
  }
}
