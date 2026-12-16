#!/usr/bin/env node
/**
 * Live MCP Health & OWASP MCP03:2025 Rug-Pull Canary (`scripts/probe-mcp-health.ts`).
 *
 * Probes cataloged remote Streamable HTTP MCP endpoints with read-only
 * `initialize` + `tools/list` handshakes (zero tool execution, strict 8s
 * timeout), records live `health_status`, `auth_required`, latency, tool count,
 * and a deterministic SHA-256 `approved_definition_hash` over normalized tool
 * definitions into `knowledge/mcp-health.json`.
 *
 * Usage: npx tsx scripts/probe-mcp-health.ts [--out knowledge/mcp-health.json]
 */
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import type { McpHealthEntry } from "@toolchain-run/catalog-core";
import { canonicalJson } from "@toolchain-run/catalog-schema/security";
import type { CatalogRecord } from "@toolchain-run/catalog-schema/types";

const REQUEST_TIMEOUT_MS = 8_000;
const SKIP_HOSTS = new Set([
  "github.com",
  "raw.githubusercontent.com",
  "example.com",
  "gitlab.example.com",
  "localhost",
  "127.0.0.1",
]);

export type ProbeFetch = (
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
  headers?: { get(name: string): string | null };
  text(): Promise<string>;
}>;

/** Extract a real remote Streamable HTTP MCP endpoint URL from a catalog record, or null. */
export function extractRemoteMcpUrl(rec: CatalogRecord): string | null {
  const specUrl = rec.spec?.["remote_url"];
  if (typeof specUrl === "string" && /^https:\/\//.test(specUrl.trim())) {
    return specUrl.trim();
  }
  const blob = [rec._body ?? "", JSON.stringify(rec.spec ?? {})].join("\n");
  const matches = blob.match(/https:\/\/[a-zA-Z0-9._~:/?#[\]@!$&'()*+,;=-]+/g) ?? [];
  for (const raw of matches) {
    const cleaned = raw.replace(/[\\`'")\],.;]+$/, "");
    let parsed: URL;
    try {
      parsed = new URL(cleaned);
    } catch {
      continue;
    }
    const host = parsed.hostname.toLowerCase();
    if (
      SKIP_HOSTS.has(host) ||
      host.startsWith("docs.") ||
      host.startsWith("developers.") ||
      host.endsWith(".github.io") ||
      host.endsWith(".example.com")
    ) {
      continue;
    }
    const path = parsed.pathname.replace(/\/+$/, "");
    if (/\/(?:v\d+\/)?(?:api\/)?mcp$/i.test(path) || host.startsWith("mcp.")) {
      return `${parsed.origin}${parsed.pathname}`;
    }
  }
  return null;
}

/** Deterministic SHA-256 fingerprint over normalized MCP tool definitions (OWASP MCP03:2025). */
export function computeDefinitionHash(tools: unknown[]): string {
  const normalized = tools
    .filter((t): t is Record<string, unknown> => Boolean(t && typeof t === "object"))
    .map((t) => ({
      name: String(t["name"] ?? ""),
      description: String(t["description"] ?? ""),
      inputSchema: t["inputSchema"] ?? null,
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
  return `sha256:${createHash("sha256").update(canonicalJson(normalized)).digest("hex")}`;
}

function parseJsonRpcBody(raw: string): Record<string, unknown> | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith("{")) {
    try {
      return JSON.parse(trimmed) as Record<string, unknown>;
    } catch {
      return null;
    }
  }
  // Streamable HTTP may return SSE lines (`data: {...}`)
  for (const line of trimmed.split("\n")) {
    if (!line.startsWith("data:")) continue;
    const payload = line.slice(5).trim();
    if (!payload.startsWith("{")) continue;
    try {
      return JSON.parse(payload) as Record<string, unknown>;
    } catch {
      // continue scanning SSE events
    }
  }
  return null;
}

/** Probe a single remote MCP endpoint with read-only initialize + tools/list handshakes. */
export async function probeMcpEndpoint(
  remoteUrl: string,
  opts: { fetchImpl?: ProbeFetch; checkedAt?: string } = {},
): Promise<McpHealthEntry> {
  const fetchImpl: ProbeFetch = opts.fetchImpl ?? (fetch as unknown as ProbeFetch);
  const checkedAt = opts.checkedAt ?? new Date().toISOString().slice(0, 10);
  const start = Date.now();

  try {
    const initRes = await fetchImpl(remoteUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json, text/event-stream",
      },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: 1,
        method: "initialize",
        params: {
          protocolVersion: "2025-11-25",
          capabilities: {},
          clientInfo: { name: "toolchain-canary", version: "2.1.0" },
        },
      }),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
    const latencyMs = Date.now() - start;

    if (initRes.status === 401 || initRes.status === 403) {
      return {
        remote_url: remoteUrl,
        health_status: "auth_gated_untested",
        auth_required: true,
        verification_method: "handshake_only",
        last_health_check_at: checkedAt,
        latency_ms: latencyMs,
      };
    }

    if (initRes.status >= 500) {
      return {
        remote_url: remoteUrl,
        health_status: "broken",
        auth_required: null,
        verification_method: "handshake_only",
        last_health_check_at: checkedAt,
        latency_ms: latencyMs,
      };
    }

    if (!initRes.ok) {
      return {
        remote_url: remoteUrl,
        health_status: "degraded",
        auth_required: null,
        verification_method: "handshake_only",
        last_health_check_at: checkedAt,
        latency_ms: latencyMs,
      };
    }

    const initBody = parseJsonRpcBody(await initRes.text());
    if (!initBody || !("result" in initBody)) {
      return {
        remote_url: remoteUrl,
        health_status: "degraded",
        auth_required: null,
        verification_method: "handshake_only",
        last_health_check_at: checkedAt,
        latency_ms: latencyMs,
      };
    }

    const sessionId = initRes.headers?.get("mcp-session-id") ?? undefined;
    let toolCount: number | null = null;
    let defHash: string | null = null;
    try {
      const listRes = await fetchImpl(remoteUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json, text/event-stream",
          ...(sessionId ? { "Mcp-Session-Id": sessionId } : {}),
        },
        body: JSON.stringify({ jsonrpc: "2.0", id: 2, method: "tools/list", params: {} }),
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      });
      if (listRes.ok) {
        const listBody = parseJsonRpcBody(await listRes.text());
        const tools = (listBody?.["result"] as { tools?: unknown[] } | undefined)?.tools;
        if (Array.isArray(tools)) {
          toolCount = tools.length;
          defHash = computeDefinitionHash(tools);
        }
      }
    } catch {
      // initialize succeeded; tools/list failure leaves hash null
    }

    return {
      remote_url: remoteUrl,
      health_status: "healthy",
      auth_required: false,
      verification_method: "handshake_only",
      last_health_check_at: checkedAt,
      approved_definition_hash: defHash,
      tool_count: toolCount,
      latency_ms: latencyMs,
    };
  } catch {
    return {
      remote_url: remoteUrl,
      health_status: "broken",
      auth_required: null,
      verification_method: "handshake_only",
      last_health_check_at: checkedAt,
      latency_ms: Date.now() - start,
    };
  }
}

async function main(): Promise<void> {
  const outIdx = process.argv.indexOf("--out");
  const outPath =
    outIdx >= 0 && process.argv[outIdx + 1]
      ? process.argv[outIdx + 1]!
      : "knowledge/mcp-health.json";

  if (!existsSync("generated/catalog.json")) {
    process.stderr.write("generated/catalog.json missing; run npm run build:catalog first.\n");
    process.exit(1);
  }
  const records = JSON.parse(readFileSync("generated/catalog.json", "utf8")) as CatalogRecord[];
  const mcps = records.filter((r) => r.kind === "mcp_server" || r.id.startsWith("mcp:"));
  const targets = mcps
    .map((r) => ({ id: r.id, url: extractRemoteMcpUrl(r) }))
    .filter((t): t is { id: string; url: string } => Boolean(t.url))
    .sort((a, b) => a.id.localeCompare(b.id));

  const results: Record<string, McpHealthEntry> = {};
  const counts = { healthy: 0, degraded: 0, broken: 0, auth_gated_untested: 0, unknown: 0 };

  for (let i = 0; i < targets.length; i += 6) {
    const batch = targets.slice(i, i + 6);
    const probed = await Promise.all(batch.map((t) => probeMcpEndpoint(t.url)));
    for (let j = 0; j < batch.length; j += 1) {
      const target = batch[j]!;
      const entry = probed[j]!;
      results[target.id] = entry;
      counts[entry.health_status] += 1;
    }
  }

  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(
    outPath,
    `${JSON.stringify(
      {
        schema_version: "1.0.0",
        generated_at: new Date().toISOString(),
        probed: targets.length,
        counts,
        records: results,
      },
      null,
      2,
    )}\n`,
  );
  process.stdout.write(
    `Probed ${targets.length} remote MCP servers -> ${outPath}: ${JSON.stringify(counts)}\n`,
  );
}

const isMain =
  process.argv[1] !== undefined && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  main().catch((err) => {
    process.stderr.write(
      `probe-mcp-health failed: ${err instanceof Error ? err.message : String(err)}\n`,
    );
    process.exit(1);
  });
}
