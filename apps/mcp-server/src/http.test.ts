import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import pkg from "../package.json";
import { GET, POST } from "./http";

// The HTTP transport reads the generated catalog artifacts. CI builds them
// before running tests; skip locally when they have not been built yet.
const hasCatalog =
  existsSync("generated/catalog.json") || existsSync("apps/catalog-web/public/catalog.json");

function rpc(method: string, params: unknown, id = 1): Request {
  return new Request("https://toolchain.run/api/mcp", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json, text/event-stream",
    },
    body: JSON.stringify({ jsonrpc: "2.0", id, method, params }),
  });
}

async function callTool(name: string, args: Record<string, unknown>) {
  const res = await POST(rpc("tools/call", { name, arguments: args }));
  const json = (await res.json()) as {
    result?: { structuredContent?: Record<string, unknown>; isError?: boolean };
    error?: unknown;
  };
  return json.result?.structuredContent ?? {};
}

describe.skipIf(!hasCatalog)("HTTP MCP transport", () => {
  it("advertises the package version in GET metadata", async () => {
    const meta = (await (await GET()).json()) as { version: string; tools: string[] };
    expect(meta.version).toBe(pkg.version);
    expect(meta.tools).toHaveLength(8);
  });

  it("advertises the package version in the initialize handshake", async () => {
    const res = await POST(
      rpc("initialize", {
        protocolVersion: "2025-11-25",
        capabilities: {},
        clientInfo: { name: "test", version: "1.0.0" },
      }),
    );
    const json = (await res.json()) as {
      result?: { serverInfo?: { name: string; version: string } };
    };
    expect(json.result?.serverInfo?.name).toBe("toolchain-catalog");
    expect(json.result?.serverInfo?.version).toBe(pkg.version);
  });

  it("returns total/returned/has_more metadata for truncated searches", async () => {
    const payload = (await callTool("search_resources", { query: "react", limit: 1 })) as {
      meta?: { total: number; returned: number; has_more: boolean };
      items?: { matched_fields?: string[] }[];
    };
    expect(payload.meta?.returned).toBe(1);
    expect(payload.meta?.total).toBeGreaterThan(1);
    expect(payload.meta?.has_more).toBe(true);
    expect(payload.items?.[0]?.matched_fields?.length).toBeGreaterThan(0);
  });

  it("returns a hint instead of unrelated records when nothing matches", async () => {
    const payload = (await callTool("search_resources", {
      query: "zzzznotarealtech",
    })) as { meta?: { total: number; hint?: string }; items?: unknown[] };
    expect(payload.items).toEqual([]);
    expect(payload.meta?.total).toBe(0);
    expect(payload.meta?.hint).toBeTruthy();
  });
});
