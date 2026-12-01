---
schema_version: "1.0.0"
slug: "rag-hybrid-retrieval"
title: "Production Hybrid RAG Retrieval, Chunking & Prompt-Injection Defense"
domain: "ai-engineering"
summary: "Fix low recall and hallucinated answers in RAG pipelines by combining lexical BM25 search with dense vectors via Reciprocal Rank Fusion (RRF), metadata filtering, and eval harnesses."
symptoms:
  - "Vector-only search misses exact error codes, SKUs, function names, or acronyms that exist verbatim in the corpus."
  - "Retrieved chunks cut off headings or tables mid-sentence, causing the LLM to hallucinate missing numbers."
  - "Untrusted scraped web pages or PDFs inject instructions that hijack agent tool calls."
pitfalls:
  - title: "Relying on dense embeddings alone"
    detail: "Semantic embeddings compress exact identifiers (like ERR_TLS_CERT_ALTNAME_INVALID or invoice IDs); pairing BM25 full-text search with dense vectors lifts recall sharply."
  - title: "Applying tenant or ACL filters after vector top-K search"
    detail: "Post-filtering top-10 vector matches leaks unauthorized documents or returns zero results; enforce hard metadata/tenant pre-filters inside the index query."
  - title: "Blind fixed-character chunking without document context"
    detail: "Splitting every 500 characters detaches paragraphs from their document title, section heading, and version metadata."
  - title: "Shipping RAG without an offline retrieval eval set"
    detail: "Changing chunk size, embedding model, or reranker without measuring Recall@K and citation faithfulness leads to silent quality regressions."
recommended_patterns:
  - "Combine lexical BM25 (PostgreSQL tsvector/ParadeDB, Meilisearch, or Qdrant sparse vectors) with dense vector search and merge ranked lists with Reciprocal Rank Fusion (RRF: 1 / (k + rank))."
  - "Split documents structurally by Markdown/HTML headings and prepend document title + section path + version date to every chunk before embedding."
  - "Apply hard tenant, permission, and version filters before scoring candidates, and optionally run a cross-encoder reranker on the top 20-50 fused candidates."
  - "Wrap retrieved context in explicit data delimiters and run deterministic server-side authorization checks on every tool call."
related_resource_ids:
  - "tech:qdrant"
  - "tech:postgresql"
  - "tech:meilisearch"
  - "tech:langfuse"
  - "tech:vercel-ai-sdk"
  - "tech:openai-api"
  - "tech:anthropic-api"
verification_checklist:
  - "Maintain a golden eval dataset of 50+ real user queries (including exact identifiers, multi-hop questions, and unanswerable queries) measuring Recall@5 and MRR."
  - "Verify cross-tenant ACL isolation by querying with Tenant A credentials against a corpus containing Tenant B documents."
  - "Test retrieval on an adversarial prompt-injection document embedded in the corpus and confirm no unauthorized tool calls occur."
  - "Confirm every generated answer cites source chunk IDs and admits uncertainty when retrieval returns no relevant evidence."
sources:
  - label: "Qdrant Hybrid Queries and Reciprocal Rank Fusion documentation"
    url: "https://qdrant.tech/documentation/concepts/hybrid-queries/"
  - label: "PostgreSQL Full Text Search (tsvector / tsquery) documentation"
    url: "https://www.postgresql.org/docs/current/textsearch.html"
last_reviewed_at: "2026-12-01"
---

# Production Hybrid RAG Retrieval, Chunking & Prompt-Injection Defense

## Why vector-only RAG disappoints in production
Pure dense-embedding search excels at paraphrases ("how do I speed up cold starts?") but frequently fails on exact technical literals ("PostgreSQL error 53300", `pg_stat_activity`, `v2.106.0`). Combining lexical BM25 with dense vector retrieval via Reciprocal Rank Fusion (RRF) captures both semantic intent and exact-term precision.

## Reciprocal Rank Fusion (RRF) formula
```ts
export function fuseRrf(
  lexicalIds: string[],
  vectorIds: string[],
  k = 60,
): { id: string; score: number }[] {
  const scores = new Map<string, number>();
  const add = (ids: string[]) => {
    ids.forEach((id, idx) => {
      scores.set(id, (scores.get(id) ?? 0) + 1 / (k + idx + 1));
    });
  };
  add(lexicalIds);
  add(vectorIds);
  return [...scores.entries()]
    .map(([id, score]) => ({ id, score }))
    .sort((a, b) => b.score - a.score);
}
```

## Context-preserving chunking
Instead of naive fixed character windows:
1. Parse Markdown or HTML by heading hierarchy (`H1 > H2 > H3`).
2. Keep code blocks and Markdown tables intact inside a single chunk whenever possible.
3. Prefix each chunk with structured provenance: `[Doc: Stripe Webhooks | Section: Signature Verification | Updated: 2026-12-01]`.

## Prompt-injection hygiene
- Never concatenate raw scraped web pages into the system prompt; place retrieved chunks strictly inside data-delimited user/tool content blocks.
- Track retrieval latency, top-K scores, and user thumbs-up/down traces in an observability tool such as Langfuse so retrieval failures are separated from generation failures.
