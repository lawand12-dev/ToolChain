/**
 * Offline 256-bit Binary-Quantized Semantic Search & Reciprocal Rank Fusion (RRF).
 *
 * Zero external API keys, zero ML runtime dependency, 32 bytes per catalog record
 * (~103 KB total for 3,230 records). Uses deterministic 256-bit SimHash over
 * domain concept clusters + word tokens + character trigrams, queried with
 * SWAR popcount Hamming similarity in <0.3 ms across the entire catalog.
 */

const CONCEPT_CLUSTERS: readonly (readonly string[])[] = [
  [
    "mobile",
    "ios",
    "android",
    "cross-platform",
    "expo",
    "flutter",
    "react-native",
    "compose",
    "kmp",
    "swiftui",
  ],
  [
    "llm",
    "inference",
    "serving",
    "local-llm",
    "vllm",
    "ollama",
    "gguf",
    "quantization",
    "tgi",
    "tensorrt",
    "llama",
  ],
  ["sqlite", "libsql", "turso", "d1", "embedded-db", "edge-db", "branching", "serverless-sql"],
  ["postgres", "postgresql", "neon", "supabase", "pgvector", "sql", "rds", "aurora", "cockroach"],
  [
    "orm",
    "query-builder",
    "drizzle",
    "prisma",
    "sqlalchemy",
    "kysely",
    "mikro-orm",
    "typeorm",
    "sequelize",
  ],
  [
    "auth",
    "authentication",
    "oauth",
    "oidc",
    "passkey",
    "jwt",
    "session",
    "better-auth",
    "clerk",
    "auth0",
    "lucia",
  ],
  [
    "vector",
    "embedding",
    "embeddings",
    "rag",
    "semantic-search",
    "qdrant",
    "pinecone",
    "weaviate",
    "milvus",
    "chroma",
  ],
  [
    "queue",
    "worker",
    "workflow",
    "durable",
    "temporal",
    "bullmq",
    "inngest",
    "trigger",
    "celery",
    "kafka",
    "nats",
  ],
  [
    "observability",
    "tracing",
    "telemetry",
    "otel",
    "opentelemetry",
    "prometheus",
    "grafana",
    "sentry",
    "datadog",
    "logging",
  ],
  [
    "bundler",
    "compiler",
    "transpiler",
    "vite",
    "esbuild",
    "rolldown",
    "rspack",
    "turbopack",
    "webpack",
    "swc",
  ],
  ["testing", "e2e", "unit-test", "vitest", "jest", "playwright", "cypress", "pytest", "storybook"],
  [
    "mcp",
    "model-context-protocol",
    "agent",
    "tool-calling",
    "agentic",
    "sandbox",
    "e2b",
    "modal",
    "daytona",
  ],
  [
    "api",
    "http",
    "router",
    "framework",
    "hono",
    "fastapi",
    "express",
    "fastify",
    "elysia",
    "trpc",
    "graphql",
  ],
  ["cache", "redis", "valkey", "upstash", "dragonfly", "memcached", "key-value", "ratelimit"],
  [
    "deploy",
    "hosting",
    "serverless",
    "edge",
    "cloudflare",
    "vercel",
    "fly",
    "railway",
    "render",
    "docker",
    "kubernetes",
  ],
  ["payments", "billing", "subscription", "stripe", "paddle", "lemonsqueezy", "polar", "checkout"],
  ["email", "transactional", "smtp", "resend", "postmark", "sendgrid", "ses", "react-email"],
  ["storage", "object-storage", "s3", "r2", "minio", "blob", "cdn", "uploadthing"],
];

const TOKEN_TO_CLUSTERS = new Map<string, number[]>();
for (let cIdx = 0; cIdx < CONCEPT_CLUSTERS.length; cIdx += 1) {
  const cluster = CONCEPT_CLUSTERS[cIdx];
  if (!cluster) continue;
  for (const term of cluster) {
    let list = TOKEN_TO_CLUSTERS.get(term);
    if (!list) {
      list = [];
      TOKEN_TO_CLUSTERS.set(term, list);
    }
    list.push(cIdx);
  }
}

function fnv1a32(str: string, seed = 0x811c9dc5): number {
  let h = seed >>> 0;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h;
}

function addWeightedFeature(accum: Int32Array, feature: string, weight: number): void {
  // 8 independent 32-bit FNV hashes -> 256 signed SimHash bits.
  let h = fnv1a32(feature, 0x811c9dc5);
  for (let w = 0; w < 8; w += 1) {
    h = fnv1a32(feature, (h ^ (0x9e3779b9 * (w + 1))) >>> 0);
    const base = w * 32;
    for (let bit = 0; bit < 32; bit += 1) {
      accum[base + bit] = (accum[base + bit] ?? 0) + ((h >>> bit) & 1 ? weight : -weight);
    }
  }
}

/** Compute a deterministic 256-bit binary semantic fingerprint (`Uint32Array(8)`). */
export function computeBinaryVector256(text: string): Uint32Array {
  const accum = new Int32Array(256);
  const normalized = text
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, " ")
    .trim();
  if (!normalized) return new Uint32Array(8);

  const tokens = normalized.split(/\s+/).filter((t) => t.length >= 2);
  const seenConcepts = new Set<number>();

  for (const tok of tokens) {
    addWeightedFeature(accum, `w:${tok}`, 4);
    const clusters = TOKEN_TO_CLUSTERS.get(tok);
    if (clusters) {
      for (const c of clusters) {
        if (!seenConcepts.has(c)) {
          seenConcepts.add(c);
          addWeightedFeature(accum, `c:${c}`, 12);
        }
      }
    }
    if (tok.length >= 4 && tok.length <= 24) {
      for (let i = 0; i <= tok.length - 3; i += 2) {
        addWeightedFeature(accum, `g:${tok.slice(i, i + 3)}`, 1);
      }
    }
  }

  const out = new Uint32Array(8);
  for (let w = 0; w < 8; w += 1) {
    let word = 0;
    const base = w * 32;
    for (let bit = 0; bit < 32; bit += 1) {
      if ((accum[base + bit] ?? 0) >= 0) {
        word |= 1 << bit;
      }
    }
    out[w] = word >>> 0;
  }
  return out;
}

function popcount32(n: number): number {
  let x = n >>> 0;
  x = x - ((x >>> 1) & 0x55555555);
  x = (x & 0x33333333) + ((x >>> 2) & 0x33333333);
  return (Math.imul((x + (x >>> 4)) & 0x0f0f0f0f, 0x01010101) >>> 24) & 0x3f;
}

/** Cosine-like Hamming similarity in [0, 1] between two 256-bit binary vectors. */
export function hammingSimilarity256(a: Uint32Array, b: Uint32Array): number {
  let diff = 0;
  for (let i = 0; i < 8; i += 1) {
    diff += popcount32((a[i] ?? 0) ^ (b[i] ?? 0));
  }
  return (256 - diff) / 256;
}

/** Serialize 256-bit vector to 32-byte Buffer/Uint8Array for SQLite BLOB storage. */
export function encodeBinaryVector(vec: Uint32Array): Uint8Array {
  const buf = new Uint8Array(32);
  const view = new DataView(buf.buffer);
  for (let i = 0; i < 8; i += 1) {
    view.setUint32(i * 4, vec[i] ?? 0, true);
  }
  return buf;
}

/** Deserialize 32-byte SQLite BLOB back into `Uint32Array(8)`. */
export function decodeBinaryVector(buf: Uint8Array): Uint32Array {
  const out = new Uint32Array(8);
  if (buf.byteLength < 32) return out;
  const view = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
  for (let i = 0; i < 8; i += 1) {
    out[i] = view.getUint32(i * 4, true);
  }
  return out;
}

/**
 * Reciprocal Rank Fusion (RRF) combining lexical (BM25/FTS5) and semantic rank lists.
 */
export function fuseReciprocalRank(
  lexicalIds: readonly string[],
  semanticIds: readonly string[],
  k = 60,
): { id: string; score: number }[] {
  const scores = new Map<string, number>();
  for (let i = 0; i < lexicalIds.length; i += 1) {
    const id = lexicalIds[i];
    if (id) scores.set(id, (scores.get(id) ?? 0) + 1 / (k + i + 1));
  }
  for (let i = 0; i < semanticIds.length; i += 1) {
    const id = semanticIds[i];
    if (id) scores.set(id, (scores.get(id) ?? 0) + 0.75 / (k + i + 1));
  }
  return [...scores.entries()]
    .map(([id, score]) => ({ id, score }))
    .sort((a, b) => b.score - a.score || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
}
