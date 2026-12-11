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

async function callRaw(name: string, args: Record<string, unknown>) {
  const res = await POST(rpc("tools/call", { name, arguments: args }));
  const json = (await res.json()) as {
    result?: {
      isError?: boolean;
      content?: { type: string; text: string }[];
      structuredContent?: Record<string, unknown>;
    };
  };
  return json.result ?? {};
}

describe.skipIf(!hasCatalog)("HTTP MCP transport", () => {
  it("refuses GET with 405 instead of faking an SSE stream", async () => {
    const res = await GET();
    expect(res.status).toBe(405);
    expect(res.headers.get("Allow")).toContain("POST");
    const body = (await res.json()) as { error: string };
    expect(body.error).toBe("method_not_allowed");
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
      result?: {
        instructions?: string;
        serverInfo?: { name: string; version: string; title?: string; websiteUrl?: string };
      };
    };
    expect(json.result?.serverInfo?.name).toBe("toolchain-catalog");
    expect(json.result?.serverInfo?.version).toBe(pkg.version);
    expect(json.result?.serverInfo?.title).toBe("ToolChain Engineering Catalog");
    expect(json.result?.serverInfo?.websiteUrl).toBe("https://toolchain.run");
    expect(json.result?.instructions).toContain("Read-only engineering catalog");
  });

  it("keeps the tools/list payload inside its context budget", async () => {
    const res = await POST(rpc("tools/list", {}, 2));
    const text = await res.text();
    expect(JSON.parse(text).result.tools).toHaveLength(15);
    // Tool definitions are paid on every session, so they carry a hard budget.
    expect(Buffer.byteLength(text, "utf8")).toBeLessThan(9_200);
  });

  it("enforces max_tokens and recovers from unknown projection fields", async () => {
    const id = "tech:postgresql";
    const full = await callRaw("get_resource", { id, detail: "full" });
    const capped = await callRaw("get_resource", { id, detail: "full", max_tokens: 500 });
    const fullText = full.content?.[0]?.text ?? "";
    const cappedText = capped.content?.[0]?.text ?? "";
    expect(cappedText.length).toBeLessThan(fullText.length);
    const cappedJson = JSON.parse(cappedText) as {
      truncated?: boolean;
      over_budget?: boolean;
      tokens_est: number;
      catalog: { version: string };
    };
    expect(cappedJson.truncated === true || cappedJson.over_budget === true).toBe(true);
    expect(cappedJson.catalog.version).toMatch(/^sha256:/);

    const bad = await callRaw("get_resource", { id, fields: ["nope"] });
    expect(bad.isError).toBe(true);
    const text = bad.content?.[0]?.text ?? "";
    expect(text).toContain("UNKNOWN_FIELDS");
    expect(text).toContain("available_fields");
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

  it("supports resolve_entity, audit_project_manifest, prompts/list, and Skills-over-MCP resource", async () => {
    const ambig = (await callTool("resolve_entity", { query: "tanstack.com" })) as {
      status?: string;
      candidates?: unknown[];
    };
    expect(ambig.status).toBe("ambiguous");
    expect((ambig.candidates ?? []).length).toBeGreaterThanOrEqual(2);

    const audit = (await callTool("audit_project_manifest", {
      filename: "package.json",
      content: JSON.stringify({ dependencies: { "react-router": "^6.28.0", react: "^19.0.0" } }),
    })) as { summary?: { resolved_count: number; eol_count: number } };
    expect(audit.summary?.resolved_count).toBe(2);
    expect(audit.summary?.eol_count).toBe(1);

    const promptsRes = await POST(rpc("prompts/list", {}, 10));
    const promptsJson = (await promptsRes.json()) as { result?: { prompts?: { name: string }[] } };
    expect((promptsJson.result?.prompts ?? []).map((p) => p.name)).toContain("audit-stack");

    const skillRes = await POST(
      rpc("resources/read", { uri: "toolchain://skill/catalog-research" }, 11),
    );
    const skillJson = (await skillRes.json()) as {
      result?: { contents?: { text?: string; mimeType?: string }[] };
    };
    expect(skillJson.result?.contents?.[0]?.mimeType).toBe("text/markdown");
    expect(skillJson.result?.contents?.[0]?.text).toContain("ToolChain");
  });
});
