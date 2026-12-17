/**
 * Zero-dependency typed HTTP client for ToolChain REST v1 (`https://toolchain.run/api/v1`).
 * Works in Node 20+, Bun, Deno, Cloudflare Workers, Vercel Edge, and browsers.
 */

export const DEFAULT_API_BASE = "https://toolchain.run/api/v1";

export type FetchLike = (
  url: string,
  init?: {
    method?: string;
    headers?: Record<string, string>;
    body?: string;
    signal?: AbortSignal;
  },
) => Promise<{
  ok: boolean;
  status: number;
  headers?: { get?(name: string): string | null };
  json(): Promise<unknown>;
  text(): Promise<string>;
}>;

export type ToolchainClientOptions = {
  baseUrl?: string;
  fetch?: FetchLike;
  timeoutMs?: number;
  maxRetries?: number;
  userAgent?: string;
};

export type SearchParams = {
  q?: string;
  category?: string;
  subcategory?: string;
  ecosystem?: string;
  runtime_target?: string;
  license_spdx?: string;
  open_source?: boolean;
  self_hostable?: boolean;
  has_official_mcp?: boolean;
  limit?: number;
  detail?: "card" | "full";
};

export type PreflightParams = {
  task: string;
  ecosystem?: string;
  runtime_target?: string;
  license_policy?: "permissive-only" | "no-copyleft" | "any";
  stack_ids?: string[];
  manifest_filename?: string;
  manifest_content?: string;
  max_candidates?: number;
};

export type DependencyProposalInput = {
  name: string;
  version?: string | null;
  id?: string | null;
};

export class ToolchainApiError extends Error {
  readonly status: number;
  readonly body: unknown;

  constructor(message: string, status: number, body: unknown) {
    super(message);
    this.name = "ToolchainApiError";
    this.status = status;
    this.body = body;
  }
}

function stripTrailingSlashes(value: string): string {
  let end = value.length;
  while (end > 0 && value.charCodeAt(end - 1) === 47) end -= 1;
  return value.slice(0, end);
}

const RETRYABLE_STATUSES = new Set([429, 502, 503, 504]);

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function parseRetryAfterMs(header: string | null | undefined, attempt: number): number {
  if (header) {
    const secs = Number(header);
    if (Number.isFinite(secs) && secs >= 0) return Math.min(secs * 1000, 10_000);
  }
  return Math.min(200 * 2 ** attempt, 4_000);
}

export class ToolchainClient {
  readonly baseUrl: string;
  private readonly fetchImpl: FetchLike;
  private readonly timeoutMs: number;
  private readonly maxRetries: number;
  private readonly userAgent: string;

  constructor(options: ToolchainClientOptions = {}) {
    this.baseUrl = stripTrailingSlashes(options.baseUrl ?? DEFAULT_API_BASE);
    this.fetchImpl = options.fetch ?? (globalThis.fetch as unknown as FetchLike);
    this.timeoutMs = options.timeoutMs ?? 15_000;
    this.maxRetries = Math.max(0, Math.min(5, options.maxRetries ?? 2));
    this.userAgent = options.userAgent ?? "@toolchain-run/sdk/2.1.0";
  }

  private async request<T>(
    path: string,
    opts: { method?: "GET" | "POST"; query?: Record<string, unknown>; body?: unknown } = {},
  ): Promise<T> {
    const qs = new URLSearchParams();
    for (const [k, v] of Object.entries(opts.query ?? {})) {
      if (v !== undefined && v !== null) qs.set(k, String(v));
    }
    const suffix = qs.size > 0 ? `?${qs.toString()}` : "";
    const url = `${this.baseUrl}${path}${suffix}`;
    const method = opts.method ?? "GET";
    const headers: Record<string, string> =
      method === "POST"
        ? {
            "Content-Type": "application/json",
            Accept: "application/json",
            "User-Agent": this.userAgent,
          }
        : { Accept: "application/json", "User-Agent": this.userAgent };

    let attempt = 0;
    while (true) {
      const signal =
        typeof AbortSignal !== "undefined" && typeof AbortSignal.timeout === "function"
          ? AbortSignal.timeout(this.timeoutMs)
          : undefined;
      const res = await this.fetchImpl(url, {
        method,
        headers,
        ...(method === "POST" ? { body: JSON.stringify(opts.body ?? {}) } : {}),
        ...(signal ? { signal } : {}),
      });
      if (!res.ok) {
        if (RETRYABLE_STATUSES.has(res.status) && attempt < this.maxRetries) {
          const delayMs = parseRetryAfterMs(res.headers?.get?.("retry-after"), attempt);
          attempt += 1;
          await sleep(delayMs);
          continue;
        }
        // Read response body once so non-JSON error pages never trigger "Body has already been used".
        const rawText = await res.text();
        let errBody: unknown = rawText;
        try {
          errBody = JSON.parse(rawText);
        } catch {
          errBody = rawText;
        }
        throw new ToolchainApiError(
          `ToolChain API ${method} ${path} failed (${res.status})`,
          res.status,
          errBody,
        );
      }
      const rawText = await res.text();
      return JSON.parse(rawText) as T;
    }
  }

  search<T = Record<string, unknown>>(params: SearchParams = {}): Promise<T> {
    return this.request<T>("/search", { query: params });
  }

  getResource<T = Record<string, unknown>>(
    id: string,
    opts: {
      detail?: "summary" | "sections" | "section" | "spec" | "decision" | "full";
      section?: string;
      installed_version?: string;
    } = {},
  ): Promise<T> {
    return this.request<T>(`/resource/${encodeURIComponent(id)}`, { query: opts });
  }

  pin<T = Record<string, unknown>>(
    idOrName: string,
    opts: {
      license_policy?: "permissive-only" | "no-copyleft" | "any";
      desired_version?: string;
      range_style?: "exact" | "catalog";
    } = {},
  ): Promise<T> {
    return this.request<T>(`/pin/${encodeURIComponent(idOrName)}`, { query: opts });
  }

  compare<T = Record<string, unknown>>(
    ids: string[],
    opts: { format?: "json" | "human" } = {},
  ): Promise<T> {
    return this.request<T>("/compare", { query: { ids: ids.join(","), format: opts.format } });
  }

  compat<T = Record<string, unknown>>(
    id: string,
    opts: { target_id?: string; path_to?: string } = {},
  ): Promise<T> {
    return this.request<T>(`/compat/${encodeURIComponent(id)}`, { query: opts });
  }

  ecosystem<T = Record<string, unknown>>(
    slug: string,
    opts: { include_polyglot?: boolean } = {},
  ): Promise<T> {
    return this.request<T>(`/ecosystem/${encodeURIComponent(slug)}`, { query: opts });
  }

  recipes<T = Record<string, unknown>>(slug?: string): Promise<T> {
    const path = slug ? `/recipes/${encodeURIComponent(slug)}` : "/recipes";
    return this.request<T>(path);
  }

  mcpHealth<T = Record<string, unknown>>(): Promise<T> {
    return this.request<T>("/mcp-health");
  }

  preflight<T = Record<string, unknown>>(params: PreflightParams): Promise<T> {
    return this.request<T>("/preflight", { method: "POST", body: params });
  }

  check<T = Record<string, unknown>>(
    proposals: DependencyProposalInput[],
    opts: {
      license_policy?: "permissive-only" | "no-copyleft" | "any";
      max_cvss_block?: number;
    } = {},
  ): Promise<T> {
    return this.request<T>("/check", { method: "POST", body: { proposals, ...opts } });
  }

  audit<T = Record<string, unknown>>(params: {
    filename?: string;
    content?: string;
    dependencies?: Record<string, string>;
    only?: "all" | "problems";
  }): Promise<T> {
    return this.request<T>("/audit", { method: "POST", body: params });
  }

  cost<T = Record<string, unknown>>(ids: string[], opts: { seats?: number } = {}): Promise<T> {
    return this.request<T>("/cost", { method: "POST", body: { ids, ...opts } });
  }

  migrate<T = Record<string, unknown>>(from_id: string, to_id: string): Promise<T> {
    return this.request<T>("/migrate", { method: "POST", body: { from_id, to_id } });
  }

  health<T = Record<string, unknown>>(ids: string[]): Promise<T> {
    return this.request<T>("/health", { method: "POST", body: { ids } });
  }
}
