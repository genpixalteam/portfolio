export type RagCategory =
  | "company"
  | "service"
  | "project"
  | "faq"
  | "process"
  | "industry"
  | "tech";

export interface RagChunk {
  id: string;
  category: RagCategory;
  title: string;
  slug?: string;
  url: string;
  content: string;
  keywords: string[];
}

export interface EmbeddedRagChunk extends RagChunk {
  embedding: number[];
}

export interface RagIndex {
  version: string;
  model: string;
  dimensions: number;
  createdAt: string;
  chunks: EmbeddedRagChunk[];
}
