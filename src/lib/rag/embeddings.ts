export const EMBEDDING_DIMENSIONS = 1024;

export interface EmbeddingResult {
  vector: number[];
  model: string;
}

/**
 * Embeds text using Cloudflare Workers AI (@cf/baai/bge-m3, 1024 dims) when configured,
 * falling back to Google Gemini (gemini-embedding-001 with MRL 1024 dims) when only GEMINI_API_KEY is set.
 */
export async function embedText(text: string): Promise<EmbeddingResult> {
  const cfAccountId = process.env.CLOUDFLARE_ACCOUNT_ID?.trim();
  const cfToken = process.env.CLOUDFLARE_API_TOKEN?.trim();

  if (cfAccountId && cfToken) {
    const res = await fetch(
      `https://api.cloudflare.com/client/v4/accounts/${cfAccountId}/ai/run/@cf/baai/bge-m3`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${cfToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text: [text] }),
      },
    );

    if (!res.ok) {
      const body = await res.text();
      throw new Error(`Cloudflare Workers AI embedding failed (${res.status}): ${body}`);
    }

    const json = (await res.json()) as {
      result?: { data?: number[][] };
      success?: boolean;
    };
    const vector = json.result?.data?.[0];
    if (!vector || vector.length === 0) {
      throw new Error("Cloudflare Workers AI returned empty embedding vector.");
    }
    return { vector, model: "@cf/baai/bge-m3" };
  }

  const geminiKey = process.env.GEMINI_API_KEY?.trim() || process.env.GOOGLE_GENERATIVE_AI_API_KEY?.trim();
  if (geminiKey) {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-embedding-001:embedContent?key=${encodeURIComponent(geminiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "models/gemini-embedding-001",
          content: { parts: [{ text }] },
          outputDimensionality: EMBEDDING_DIMENSIONS,
        }),
      },
    );

    if (!res.ok) {
      const body = await res.text();
      throw new Error(`Gemini embedding failed (${res.status}): ${body}`);
    }

    const json = (await res.json()) as { embedding?: { values?: number[] } };
    const vector = json.embedding?.values;
    if (!vector || vector.length === 0) {
      throw new Error("Gemini returned empty embedding vector.");
    }
    return { vector, model: "gemini-embedding-001" };
  }

  throw new Error(
    "No embedding provider configured. Set CLOUDFLARE_ACCOUNT_ID + CLOUDFLARE_API_TOKEN or GEMINI_API_KEY in .env.local.",
  );
}
