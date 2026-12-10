import { Redis } from "@upstash/redis";
import { cosineSimilarity } from "./knowledge-search";

export interface CachedChatSource {
  title: string;
  url: string;
}

export interface CachedChatEntry {
  answer: string;
  sources: CachedChatSource[];
  createdAt: number;
}

interface SemanticCacheItem {
  normalizedQuery: string;
  embedding: number[];
  entry: CachedChatEntry;
}

const CACHE_TTL_SECONDS = 7 * 24 * 60 * 60; // 7 days
const MAX_SEMANTIC_ITEMS = 150;
const SEMANTIC_CACHE_THRESHOLD = 0.9;

let redisClient: Redis | null = null;

const globalForRagCache = globalThis as unknown as {
  __genpixelExactCache?: Map<string, CachedChatEntry>;
  __genpixelEmbeddingCache?: Map<string, number[]>;
  __genpixelSemanticCache?: Map<string, SemanticCacheItem[]>;
};

const localExactCache =
  globalForRagCache.__genpixelExactCache ??
  (globalForRagCache.__genpixelExactCache = new Map<string, CachedChatEntry>());

const localEmbeddingCache =
  globalForRagCache.__genpixelEmbeddingCache ??
  (globalForRagCache.__genpixelEmbeddingCache = new Map<string, number[]>());

const localSemanticCache =
  globalForRagCache.__genpixelSemanticCache ??
  (globalForRagCache.__genpixelSemanticCache = new Map<string, SemanticCacheItem[]>());

function getRedis(): Redis | null {
  if (redisClient) return redisClient;
  const url = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
  if (!url || !token) return null;
  redisClient = new Redis({ url, token });
  return redisClient;
}

export function normalizeQuery(query: string): string {
  return query
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ")
    .replace(/[?!.,;:]+$/g, "");
}

async function sha256Hex(input: string): Promise<string> {
  const encoded = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest("SHA-256", encoded);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function getCachedEmbedding(normalizedQuery: string): Promise<number[] | null> {
  const hash = await sha256Hex(normalizedQuery);
  const key = `genpixel:emb:${hash}`;

  const redis = getRedis();
  if (redis) {
    try {
      const cached = await redis.get<number[]>(key);
      if (Array.isArray(cached) && cached.length > 0) return cached;
    } catch {
      // Fall through cleanly if Redis read fails
    }
    return null;
  }

  return localEmbeddingCache.get(key) ?? null;
}

export async function setCachedEmbedding(normalizedQuery: string, vector: number[]): Promise<void> {
  const hash = await sha256Hex(normalizedQuery);
  const key = `genpixel:emb:${hash}`;

  const redis = getRedis();
  if (redis) {
    try {
      await redis.set(key, vector, { ex: CACHE_TTL_SECONDS });
    } catch {
      // Ignore cache write errors
    }
    return;
  }

  if (localEmbeddingCache.size >= 500) {
    const firstKey = localEmbeddingCache.keys().next().value;
    if (firstKey) localEmbeddingCache.delete(firstKey);
  }
  localEmbeddingCache.set(key, vector);
}

export async function getExactCachedResponse(
  ragVersion: string,
  normalizedQuery: string,
): Promise<CachedChatEntry | null> {
  const hash = await sha256Hex(normalizedQuery);
  const key = `genpixel:chat:exact:${ragVersion}:${hash}`;

  const redis = getRedis();
  if (redis) {
    try {
      const cached = await redis.get<CachedChatEntry>(key);
      return cached ?? null;
    } catch {
      return null;
    }
  }

  return localExactCache.get(key) ?? null;
}

export async function getSemanticCachedResponse(
  ragVersion: string,
  queryEmbedding: number[],
): Promise<CachedChatEntry | null> {
  const listKey = `genpixel:chat:semantic:${ragVersion}`;
  let items: SemanticCacheItem[] = [];

  const redis = getRedis();
  if (redis) {
    try {
      const cached = await redis.get<SemanticCacheItem[]>(listKey);
      if (Array.isArray(cached)) items = cached;
    } catch {
      return null;
    }
  } else {
    items = localSemanticCache.get(listKey) ?? [];
  }

  let bestScore = 0;
  let bestEntry: CachedChatEntry | null = null;

  for (const item of items) {
    const sim = cosineSimilarity(queryEmbedding, item.embedding);
    if (sim >= SEMANTIC_CACHE_THRESHOLD && sim > bestScore) {
      bestScore = sim;
      bestEntry = item.entry;
    }
  }

  return bestEntry;
}

export async function saveCachedResponse(
  ragVersion: string,
  normalizedQuery: string,
  queryEmbedding: number[] | null,
  entry: CachedChatEntry,
): Promise<void> {
  const hash = await sha256Hex(normalizedQuery);
  const exactKey = `genpixel:chat:exact:${ragVersion}:${hash}`;
  const semanticKey = `genpixel:chat:semantic:${ragVersion}`;

  const redis = getRedis();
  if (redis) {
    try {
      await redis.set(exactKey, entry, { ex: CACHE_TTL_SECONDS });
      if (queryEmbedding && queryEmbedding.length > 0) {
        const existing = (await redis.get<SemanticCacheItem[]>(semanticKey)) ?? [];
        const filtered = existing.filter((i) => i.normalizedQuery !== normalizedQuery);
        filtered.unshift({ normalizedQuery, embedding: queryEmbedding, entry });
        await redis.set(semanticKey, filtered.slice(0, MAX_SEMANTIC_ITEMS), {
          ex: CACHE_TTL_SECONDS,
        });
      }
    } catch {
      // Ignore cache write errors
    }
    return;
  }

  localExactCache.set(exactKey, entry);
  if (queryEmbedding && queryEmbedding.length > 0) {
    const existing = localSemanticCache.get(semanticKey) ?? [];
    const filtered = existing.filter((i) => i.normalizedQuery !== normalizedQuery);
    filtered.unshift({ normalizedQuery, embedding: queryEmbedding, entry });
    localSemanticCache.set(semanticKey, filtered.slice(0, MAX_SEMANTIC_ITEMS));
  }
}
