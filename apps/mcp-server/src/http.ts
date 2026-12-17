/**
 * Stateless read-only Streamable HTTP MCP endpoint for Vercel (https://toolchain.run/api/mcp).
 * Bundled into api/_mcp-bundle.mjs during `npm run build` so Vercel Functions never fail
 * resolving raw TypeScript workspace packages.
 *
 * Tool, prompt, completion, and resource registration is shared with the stdio server via
 * `registerTools`; this file loads the generated JSON artifacts and serves the Web-standard transport.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";
import type {
  CatalogRecord,
  CollectionManifest,
  PlaybookRecord,
  RedirectsRegistry,
} from "@toolchain-run/catalog-schema/types";
import { openCatalog } from "@toolchain-run/catalog-store-sqlite";
import { z } from "zod";
import {
  parseToolProfile,
  registerTools,
  resolveToolProfile,
  type ToolchainProfile,
  toolNamesForProfile,
} from "./register";
import { handleRestGet, handleRestOptions, handleRestPost } from "./rest";
import { SERVER_INFO, SERVER_INSTRUCTIONS } from "./server";
import { loadSkillMarkdown } from "./skill";
import type { CatalogSource, JsonCatalogData } from "./source";
import { jsonSource } from "./source";
import { sqliteSource } from "./source-sqlite";

// Per-instance sliding-window limiter keyed by client IP. In-memory only:
// serverless instances reset on cold start and scale out independently, so
// this bounds a single warm instance, not global traffic (use platform/WAF
// limits for a global cap).
export interface RateLimiterOptions {
  limitPerMin?: number;
  windowMs?: number;
  maxKeys?: number;
  now?: () => number;
}

export interface RateLimitDecision {
  allowed: boolean;
  retryAfterMs: number;
}

export interface RateLimiter {
  tryAcquire(key: string): RateLimitDecision;
}

const DEFAULT_RATE_LIMIT_PER_MIN = 120;

// Coerce, floor floats (legacy behaviour: "5.9" -> 5), then require int >= 0.
// Any invalid/negative/non-finite input falls back to the default below.
const rateLimitPerMinSchema = z.coerce
  .number()
  .finite()
  .transform((value) => Math.floor(value))
  .pipe(z.number().int().nonnegative());

export function rateLimitPerMinFromEnv(
  env: Record<string, string | undefined> = process.env,
): number {
  const raw = env["TOOLCHAIN_RATE_LIMIT_PER_MIN"];
  if (raw === undefined || raw.trim() === "") return DEFAULT_RATE_LIMIT_PER_MIN;
  const parsed = rateLimitPerMinSchema.safeParse(raw);
  return parsed.success ? parsed.data : DEFAULT_RATE_LIMIT_PER_MIN;
}

export function createRateLimiter(options: RateLimiterOptions = {}): RateLimiter {
  const limitPerMin =
    options.limitPerMin === undefined
      ? rateLimitPerMinFromEnv()
      : Number.isFinite(options.limitPerMin) && options.limitPerMin >= 0
        ? Math.floor(options.limitPerMin)
        : DEFAULT_RATE_LIMIT_PER_MIN;
  const windowMs = options.windowMs ?? 60_000;
  const maxKeys = Math.max(16, Math.floor(options.maxKeys ?? 10_000));
  const now = options.now ?? Date.now;
  // Bounded LRU map of fixed-capacity circular timestamp buffers (O(1) per call, bounded memory).
  type Ring = { stamps: Float64Array; head: number; count: number; lastSeen: number };
  const hits = new Map<string, Ring>();

  return {
    tryAcquire(key: string): RateLimitDecision {
      if (limitPerMin <= 0) return { allowed: true, retryAfterMs: 0 };
      const current = now();
      const cutoff = current - windowMs;
      let ring = hits.get(key);
      if (ring) {
        // Refresh LRU order.
        hits.delete(key);
        hits.set(key, ring);
        while (ring.count > 0 && (ring.stamps[ring.head] ?? 0) <= cutoff) {
          ring.head = (ring.head + 1) % limitPerMin;
          ring.count -= 1;
        }
      } else {
        if (hits.size >= maxKeys) {
          const oldest = hits.keys().next().value;
          if (oldest !== undefined) hits.delete(oldest);
        }
        ring = { stamps: new Float64Array(limitPerMin), head: 0, count: 0, lastSeen: current };
        hits.set(key, ring);
      }
      ring.lastSeen = current;
      if (ring.count >= limitPerMin) {
        const oldestTs = ring.stamps[ring.head] ?? current;
        return {
          allowed: false,
          retryAfterMs: Math.max(1, oldestTs + windowMs - current),
        };
      }
      const tail = (ring.head + ring.count) % limitPerMin;
      ring.stamps[tail] = current;
      ring.count += 1;
      return { allowed: true, retryAfterMs: 0 };
    },
  };
}

export function getClientIp(request: Request): string {
  // Prefer Vercel-asserted header when present (cannot be spoofed on Vercel).
  const vercelIp = request.headers.get("x-vercel-forwarded-for");
  if (vercelIp) {
    const first = vercelIp
      .split(",")
      .map((part) => part.trim())
      .find(Boolean);
    if (first) return first;
  }
  // First x-forwarded-for hop is the platform-asserted client on Vercel
  // (covered by http.test.ts). The self-hosted serve.ts adapter overwrites
  // this header with the socket address, so direct clients cannot mint
  // fresh rate-limit buckets by rotating forwarding headers there.
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded
      .split(",")
      .map((part) => part.trim())
      .find(Boolean);
    if (first) return first;
  }
  const cf = request.headers.get("cf-connecting-ip")?.trim();
  if (cf) return cf;
  return "unknown";
}

const defaultRateLimiter = createRateLimiter();

type CategoriesIndex = {
  taxonomy_version: string;
  categories: {
    slug: string;
    label: string;
    description: string;
    count: number;
    subcategories: { slug: string; label: string; count: number; resource_ids: string[] }[];
  }[];
};

let cache: JsonCatalogData | null = null;
let cachedSource: CatalogSource | null = null;

function findFirstExistingPath(candidates: string[]): string | null {
  const roots = candidateRoots();
  for (const root of roots) {
    for (const rel of candidates) {
      const abs = join(root, rel);
      if (existsSync(abs)) return abs;
    }
  }
  return null;
}

/**
 * Load the shared read-only CatalogSource for HTTP requests.
 * Prefers the compiled SQLite snapshot (0.3ms open + FTS5 + lazy reads)
 * over parsing the full 60+ MB JSON dump, falling back to JSON only when
 * no SQLite file is bundled.
 */
export function loadHttpSource(): CatalogSource {
  if (cachedSource) return cachedSource;
  const dbPath =
    process.env["CATALOG_DB"] ||
    findFirstExistingPath([
      "generated/catalog.sqlite",
      "apps/mcp-server/dist/catalog.sqlite",
      "apps/catalog-web/public/downloads/latest/catalog.sqlite",
    ]);
  if (dbPath && existsSync(dbPath)) {
    try {
      cachedSource = sqliteSource(openCatalog(dbPath));
      return cachedSource;
    } catch {
      // Fall back to JSON artifacts if SQLite cannot be opened in this runtime.
    }
  }
  cachedSource = jsonSource(loadData());
  return cachedSource;
}

function candidateRoots(): string[] {
  const roots = [process.cwd()];
  try {
    const here = dirname(fileURLToPath(import.meta.url));
    roots.push(resolve(here, ".."), resolve(here, "../.."));
  } catch {
    // ignore if import.meta.url is not a file URL
  }
  roots.push("/var/task");
  return [...new Set(roots)];
}

function readFirstExisting(candidates: string[]): string {
  const roots = candidateRoots();
  for (const root of roots) {
    for (const rel of candidates) {
      const abs = join(root, rel);
      if (existsSync(abs)) return readFileSync(abs, "utf8");
    }
  }
  throw new Error(`Unable to locate catalog artifact in: ${candidates.join(", ")}`);
}

export function loadData(): JsonCatalogData {
  if (cache) return cache;
  const records = JSON.parse(
    readFirstExisting(["generated/catalog.json", "apps/catalog-web/public/catalog.json"]),
  ) as CatalogRecord[];
  const taxonomy = JSON.parse(
    readFirstExisting([
      "generated/indexes/categories.json",
      "apps/catalog-web/public/indexes/categories.json",
    ]),
  ) as CategoriesIndex;
  const collections = JSON.parse(
    readFirstExisting([
      "generated/indexes/collections.json",
      "apps/catalog-web/public/indexes/collections.json",
    ]),
  ) as CollectionManifest[];
  let playbooks: PlaybookRecord[] = [];
  try {
    playbooks = JSON.parse(
      readFirstExisting([
        "generated/indexes/playbooks.json",
        "apps/catalog-web/public/indexes/playbooks.json",
      ]),
    ) as PlaybookRecord[];
  } catch {
    playbooks = [];
  }
  const redFile = JSON.parse(
    readFirstExisting([
      "knowledge/redirects.json",
      "apps/catalog-web/public/downloads/latest/redirects.json",
    ]),
  ) as RedirectsRegistry;

  const redirects = new Map<string, string>();
  for (const r of redFile.redirects ?? []) {
    if (r.from_id) redirects.set(r.from_id, r.to_id);
  }
  cache = {
    records,
    taxonomy: taxonomy.categories.map((cat) => ({
      slug: cat.slug,
      label: cat.label,
      description: cat.description,
      subcategories: cat.subcategories.map((sub) => ({ slug: sub.slug, label: sub.label })),
    })),
    collections,
    playbooks,
    redirects,
    redirectsRegistry: redFile,
    skillMarkdown: loadSkillMarkdown(),
  };
  return cache;
}

/**
 * Resolve the MCP tool profile for one HTTP request.
 * Precedence: `?profile=` query param -> `/api/mcp/<profile>` path suffix ->
 * `X-Toolchain-Profile` header -> `TOOLCHAIN_PROFILE` env -> `"core"`.
 */
export function resolveRequestProfile(
  request?: Request,
  env: Record<string, string | undefined> = process.env,
): ToolchainProfile {
  if (request) {
    try {
      const url = new URL(request.url);
      const fromQuery = parseToolProfile(url.searchParams.get("profile"));
      if (fromQuery) return fromQuery;
      const match = url.pathname.match(/\/api\/mcp\/([a-z-]+)\/?$/i);
      const fromPath = parseToolProfile(match?.[1]);
      if (fromPath) return fromPath;
    } catch {
      // ignore malformed URL
    }
    const fromHeader = parseToolProfile(request.headers.get("x-toolchain-profile"));
    if (fromHeader) return fromHeader;
  }
  return resolveToolProfile(env, "core");
}

function buildHttpMcpServer(profile: ToolchainProfile): McpServer {
  const server = new McpServer(SERVER_INFO, {
    capabilities: { tools: {}, resources: {}, prompts: {}, completions: {} },
    instructions: SERVER_INSTRUCTIONS,
  });
  registerTools(server, loadHttpSource(), { profile });
  return server;
}

export async function OPTIONS(): Promise<Response> {
  return new Response(null, { status: 204 });
}

/**
 * Streamable HTTP reserves GET for a server-to-client SSE stream, which this
 * stateless server does not offer. Refuse explicitly instead of returning
 * JSON that a client would try to parse as a stream.
 */
export async function GET(): Promise<Response> {
  return new Response(
    JSON.stringify({
      error: "method_not_allowed",
      message: "This stateless MCP endpoint does not open an SSE stream. Use POST for JSON-RPC.",
      server_card: "https://toolchain.run/.well-known/mcp/server-card.json",
    }),
    {
      status: 405,
      headers: { Allow: "POST, OPTIONS", "Content-Type": "application/json" },
    },
  );
}

/** Liveness/readiness probe for `/api/status`: catalog size + tool surface, no per-record data. */
export async function STATUS(): Promise<Response> {
  try {
    const source = loadHttpSource();
    const recordTotal = source.recordCount ? source.recordCount() : source.records.length;
    return new Response(
      JSON.stringify({
        ok: true,
        catalog_version: SERVER_INFO.version,
        records: recordTotal,
        tools: toolNamesForProfile(resolveToolProfile(process.env, "core")).length,
        generated_at: new Date().toISOString(),
      }),
      {
        status: 200,
        headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
      },
    );
  } catch (error) {
    console.error(error);
    return new Response(
      JSON.stringify({
        ok: false,
        error: "catalog_unavailable",
        message: "Catalog data is unavailable.",
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
      },
    );
  }
}

async function requestId(request: Request): Promise<string | number | null> {
  try {
    const body = (await request.clone().json()) as { id?: unknown };
    return typeof body?.id === "string" || typeof body?.id === "number" ? body.id : null;
  } catch {
    return null;
  }
}

async function rateLimitedResponse(request: Request, retryAfterMs: number): Promise<Response> {
  return new Response(
    JSON.stringify({
      jsonrpc: "2.0",
      id: await requestId(request),
      error: { code: -32029, message: "Too Many Requests: rate limit exceeded" },
    }),
    {
      status: 429,
      headers: {
        "Content-Type": "application/json",
        "Retry-After": String(Math.max(1, Math.ceil(retryAfterMs / 1000))),
      },
    },
  );
}

export async function POST(
  request: Request,
  limiter: RateLimiter = defaultRateLimiter,
): Promise<Response> {
  try {
    // Vercel invokes named handlers as (request, response[, context]): the
    // second argument is the platform response, not our limiter. Only honor
    // the injected limiter when it really is one (local tests pass one).
    const activeLimiter: RateLimiter =
      limiter && typeof (limiter as { tryAcquire?: unknown }).tryAcquire === "function"
        ? limiter
        : defaultRateLimiter;
    const decision = activeLimiter.tryAcquire(getClientIp(request));
    if (!decision.allowed) return rateLimitedResponse(request, decision.retryAfterMs);
    const transport = new WebStandardStreamableHTTPServerTransport({
      sessionIdGenerator: undefined,
      enableJsonResponse: true,
    });
    const server = buildHttpMcpServer(resolveRequestProfile(request));
    await server.connect(transport);
    try {
      return await transport.handleRequest(request);
    } finally {
      await server.close();
    }
  } catch (error) {
    // Vercel surfaces unhandled handler throws as a plain-text 500 that MCP
    // clients cannot parse; log the cause and answer with JSON-RPC instead.
    console.error("[mcp] POST handler failed:", error);
    // Generic message to clients: internal error text can leak file paths
    // and catalog-artifact details. Detail stays in the server log above.
    return new Response(
      JSON.stringify({
        jsonrpc: "2.0",
        id: null,
        error: { code: -32603, message: "Internal error" },
      }),
      { status: 500, headers: { "Content-Type": "application/json" } },
    );
  }
}

export async function REST_OPTIONS(): Promise<Response> {
  return handleRestOptions();
}

export async function REST_GET(
  request: Request,
  limiter: RateLimiter = defaultRateLimiter,
): Promise<Response> {
  try {
    const activeLimiter: RateLimiter =
      limiter && typeof (limiter as { tryAcquire?: unknown }).tryAcquire === "function"
        ? limiter
        : defaultRateLimiter;
    const decision = activeLimiter.tryAcquire(getClientIp(request));
    if (!decision.allowed) {
      return new Response(JSON.stringify({ error: "rate_limited" }), {
        status: 429,
        headers: {
          "Content-Type": "application/json",
          "Retry-After": String(Math.max(1, Math.ceil(decision.retryAfterMs / 1000))),
        },
      });
    }
    return await handleRestGet(request, loadHttpSource());
  } catch (error) {
    console.error("[rest] GET handler failed:", error);
    return new Response(JSON.stringify({ error: "internal_error", message: "Internal error" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}

export async function REST_POST(
  request: Request,
  limiter: RateLimiter = defaultRateLimiter,
): Promise<Response> {
  try {
    const activeLimiter: RateLimiter =
      limiter && typeof (limiter as { tryAcquire?: unknown }).tryAcquire === "function"
        ? limiter
        : defaultRateLimiter;
    const decision = activeLimiter.tryAcquire(getClientIp(request));
    if (!decision.allowed) {
      return new Response(JSON.stringify({ error: "rate_limited" }), {
        status: 429,
        headers: {
          "Content-Type": "application/json",
          "Retry-After": String(Math.max(1, Math.ceil(decision.retryAfterMs / 1000))),
        },
      });
    }
    const contentLength = Number(request.headers.get("content-length") ?? "0");
    if (Number.isFinite(contentLength) && contentLength > 1024 * 1024) {
      return new Response(
        JSON.stringify({ error: "payload_too_large", message: "Request body exceeds 1 MiB." }),
        { status: 413, headers: { "Content-Type": "application/json" } },
      );
    }
    return await handleRestPost(request, loadHttpSource());
  } catch (error) {
    console.error("[rest] POST handler failed:", error);
    return new Response(JSON.stringify({ error: "internal_error", message: "Internal error" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
