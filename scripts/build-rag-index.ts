import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { buildChunks } from "../src/lib/rag/knowledge-chunks";
import { EMBEDDING_DIMENSIONS, embedText } from "../src/lib/rag/embeddings";
import type { EmbeddedRagChunk, RagIndex } from "../src/lib/rag/types";

function loadEnvFile(filename: string) {
  const fullPath = resolve(process.cwd(), filename);
  if (!existsSync(fullPath)) return;
  const raw = readFileSync(fullPath, "utf8");
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIndex = trimmed.indexOf("=");
    if (eqIndex <= 0) continue;
    const key = trimmed.slice(0, eqIndex).trim();
    const val = trimmed.slice(eqIndex + 1).trim().replace(/^["']|["']$/g, "");
    if (!process.env[key]) {
      process.env[key] = val;
    }
  }
}

async function main() {
  loadEnvFile(".env.local");
  loadEnvFile(".env");

  const chunks = buildChunks();
  console.log(`Built ${chunks.length} semantic chunks from src/data/*.ts`);

  const embeddedChunks: EmbeddedRagChunk[] = [];
  let modelUsed = "";

  for (let i = 0; i < chunks.length; i++) {
    const chunk = chunks[i];
    const textToEmbed = `${chunk.title}\n${chunk.content}`;
    const { vector, model } = await embedText(textToEmbed);
    modelUsed = model;
    embeddedChunks.push({ ...chunk, embedding: vector });
    if ((i + 1) % 10 === 0 || i + 1 === chunks.length) {
      console.log(`Embedded ${i + 1}/${chunks.length} chunks (${model})`);
    }
  }

  const contentHash = createHash("sha256")
    .update(JSON.stringify(chunks))
    .digest("hex")
    .slice(0, 12);

  const index: RagIndex = {
    version: contentHash,
    model: modelUsed,
    dimensions: embeddedChunks[0]?.embedding.length ?? EMBEDDING_DIMENSIONS,
    createdAt: new Date().toISOString(),
    chunks: embeddedChunks,
  };

  const outPath = resolve(process.cwd(), "src/data/rag-index.json");
  const serialized = JSON.stringify(index);
  writeFileSync(outPath, serialized, "utf8");

  const kb = (Buffer.byteLength(serialized, "utf8") / 1024).toFixed(1);
  console.log(
    `Wrote ${outPath} (${kb} KB, version=${index.version}, dims=${index.dimensions}, model=${index.model})`,
  );
}

main().catch((err) => {
  console.error("Failed to build RAG index:", err);
  process.exit(1);
});
