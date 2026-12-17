import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import pkg from "../package.json";
import {
  createRateLimiter,
  GET,
  getClientIp,
  POST,
  REST_GET,
  REST_POST,
  rateLimitPerMinFromEnv,
  resolveRequestProfile,
  STATUS,
} from "./http";

// These transport tests exercise the full 24-tool surface via the env opt-in;
// remote HTTP now defaults to the slim core profile (see the STATUS default
// test below; core registration is also covered in register.test.ts).
process.env["TOOLCHAIN_PROFILE"] = "full";

// The HTTP transport reads the generated catalog artifacts. CI builds them
// before running tests; skip locally when they have not been built yet.
const hasCatalog =
  existsSync("generated/catalog.json") || existsSync("apps/catalog-web/public/catalog.json");

function rpc(
  method: string,
  params: unknown,
  id = 1,
  headers: Record<string, string> = {},
): Request {
  return new Request("https://toolchain.run/api/mcp", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json, text/event-stream",
      ...headers,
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
  it("STATUS reports ok with catalog version, record count, and tool count", async () => {
    const res = await STATUS();
    expect(res.status).toBe(200);
    expect(res.headers.get("Content-Type")).toContain("application/json");
    const body = (await res.json()) as {
      ok: boolean;
      catalog_version: string;
      records: number;
      tools: number;
      generated_at: string;
    };
    expect(body.ok).toBe(true);
    expect(body.catalog_version).toBe(pkg.version);
    expect(body.records).toBeGreaterThan(0);
    expect(body.tools).toBe(33);
    expect(Number.isNaN(Date.parse(body.generated_at))).toBe(false);
  });

  it("STATUS defaults to the 7-tool core profile on remote HTTP without env opt-in", async () => {
    const previous = process.env["TOOLCHAIN_PROFILE"];
    delete process.env["TOOLCHAIN_PROFILE"];
    try {
      const res = await STATUS();
      expect(res.status).toBe(200);
      const body = (await res.json()) as { tools: number };
      expect(body.tools).toBe(8);
    } finally {
      if (previous === undefined) delete process.env["TOOLCHAIN_PROFILE"];
      else process.env["TOOLCHAIN_PROFILE"] = previous;
    }
  });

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
    expect(JSON.parse(text).result.tools).toHaveLength(33);
    // Tool definitions are paid on every session, so they carry a hard budget.
    // 33 tools in full profile (core = 8, firewall = 9, architect = 13).
    expect(Buffer.byteLength(text, "utf8")).toBeLessThan(35_500);
  });

  it("annotates every tool read-only/idempotent/closed-world and declares outputSchemas on main tools", async () => {
    const res = await POST(rpc("tools/list", {}, 3));
    const json = (await res.json()) as {
      result?: {
        tools?: {
          name: string;
          annotations?: Record<string, unknown>;
          outputSchema?: { type?: string };
          inputSchema?: { properties?: Record<string, { enum?: string[] }> };
        }[];
      };
    };
    const tools = json.result?.tools ?? [];
    expect(tools).toHaveLength(33);
    for (const tool of tools) {
      expect(tool.annotations).toEqual({
        readOnlyHint: true,
        destructiveHint: false,
        idempotentHint: true,
        openWorldHint: false,
      });
    }
    const withSchema = tools.filter((t) => t.outputSchema).map((t) => t.name);
    expect(withSchema).toEqual([
      "search_resources",
      "get_resource",
      "compare_resources",
      "check_compatibility",
      "resolve_entity",
      "audit_project_manifest",
    ]);
    for (const tool of tools) {
      if (tool.outputSchema) expect(tool.outputSchema.type).toBe("object");
    }
    const audit = tools.find((t) => t.name === "audit_project_manifest");
    expect(audit?.inputSchema?.properties?.["ecosystem"]?.enum).toEqual([
      "npm",
      "pypi",
      "cargo",
      "golang",
      "ruby",
      "maven",
      "unknown",
    ]);
  });

  it("runs grouped multi-query search in one call", async () => {
    const payload = (await callTool("search_resources", {
      queries: ["react", "postgresql"],
      limit: 2,
    })) as {
      results?: { query?: string; items?: { id: string }[]; meta?: { total: number } }[];
    };
    expect(payload.results).toHaveLength(2);
    expect(payload.results?.[0]?.query).toBe("react");
    expect(payload.results?.[0]?.items).toHaveLength(2);
    expect(payload.results?.[1]?.query).toBe("postgresql");
    expect((payload.results?.[1]?.items ?? []).length).toBeGreaterThan(0);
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
    const payload = (await callTool("search_resources", {
      query: "react",
      limit: 1,
      detail: "full",
    })) as {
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

describe("HTTP rate limiter", () => {
  function requestWith(headers: Record<string, string>): Request {
    return new Request("https://toolchain.run/api/mcp", { method: "POST", headers });
  }

  it("allows requests under the limit and blocks over it per key", () => {
    let current = 0;
    const limiter = createRateLimiter({ limitPerMin: 2, now: () => current });
    expect(limiter.tryAcquire("1.2.3.4")).toEqual({ allowed: true, retryAfterMs: 0 });
    expect(limiter.tryAcquire("1.2.3.4").allowed).toBe(true);
    const blocked = limiter.tryAcquire("1.2.3.4");
    expect(blocked.allowed).toBe(false);
    expect(blocked.retryAfterMs).toBe(60_000);
    // A different key has its own bucket.
    expect(limiter.tryAcquire("5.6.7.8").allowed).toBe(true);
    // The window slides: hits older than windowMs no longer count.
    current = 60_001;
    expect(limiter.tryAcquire("1.2.3.4").allowed).toBe(true);
  });

  it("ignores a non-limiter second argument (Vercel passes (req, res))", async () => {
    // Regression: production invoked POST(request, response), so the
    // limiter parameter received the platform response and every POST 500'd.
    const req = new Request("https://toolchain.run/api/mcp", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json, text/event-stream",
      },
      body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list", params: {} }),
    });
    const res = await POST(req, {} as never);
    expect(res.status).toBe(200);
  });

  it("0 disables the limiter", () => {
    const limiter = createRateLimiter({ limitPerMin: 0 });
    for (let i = 0; i < 5; i += 1) expect(limiter.tryAcquire("1.2.3.4").allowed).toBe(true);
  });

  it("parses TOOLCHAIN_RATE_LIMIT_PER_MIN with a 120 default", () => {
    expect(rateLimitPerMinFromEnv({})).toBe(120);
    expect(rateLimitPerMinFromEnv({ TOOLCHAIN_RATE_LIMIT_PER_MIN: "0" })).toBe(0);
    expect(rateLimitPerMinFromEnv({ TOOLCHAIN_RATE_LIMIT_PER_MIN: "5" })).toBe(5);
    expect(rateLimitPerMinFromEnv({ TOOLCHAIN_RATE_LIMIT_PER_MIN: "bogus" })).toBe(120);
    expect(rateLimitPerMinFromEnv({ TOOLCHAIN_RATE_LIMIT_PER_MIN: "-1" })).toBe(120);
    // Zod coercion parity with the legacy Number()+floor parsing.
    expect(rateLimitPerMinFromEnv({ TOOLCHAIN_RATE_LIMIT_PER_MIN: "5.9" })).toBe(5);
    expect(rateLimitPerMinFromEnv({ TOOLCHAIN_RATE_LIMIT_PER_MIN: " 7 " })).toBe(7);
    expect(rateLimitPerMinFromEnv({ TOOLCHAIN_RATE_LIMIT_PER_MIN: "   " })).toBe(120);
    expect(rateLimitPerMinFromEnv({ TOOLCHAIN_RATE_LIMIT_PER_MIN: "Infinity" })).toBe(120);
  });

  it("keys by first x-forwarded-for hop, then cf-connecting-ip, then unknown", () => {
    expect(
      getClientIp(
        requestWith({ "x-forwarded-for": "1.2.3.4, 10.0.0.1", "cf-connecting-ip": "9.9.9.9" }),
      ),
    ).toBe("1.2.3.4");
    expect(getClientIp(requestWith({ "cf-connecting-ip": "9.9.9.9" }))).toBe("9.9.9.9");
    expect(getClientIp(requestWith({}))).toBe("unknown");
    expect(getClientIp(requestWith({ "x-forwarded-for": "  ,  " }))).toBe("unknown");
  });

  it("ignores spoofed later x-forwarded-for hops when bucketing", () => {
    const limiter = createRateLimiter({ limitPerMin: 1 });
    const first = getClientIp(requestWith({ "x-forwarded-for": "1.1.1.1, 2.2.2.2" }));
    const spoofedSuffix = getClientIp(requestWith({ "x-forwarded-for": "1.1.1.1, 3.3.3.3" }));
    const otherClient = getClientIp(requestWith({ "x-forwarded-for": "4.4.4.4, 2.2.2.2" }));
    expect(limiter.tryAcquire(first).allowed).toBe(true);
    expect(limiter.tryAcquire(spoofedSuffix).allowed).toBe(false);
    expect(limiter.tryAcquire(otherClient).allowed).toBe(true);
  });

  it.skipIf(!hasCatalog)("passes POST through when under the limit", async () => {
    const limiter = createRateLimiter({ limitPerMin: 5 });
    const res = await POST(rpc("tools/list", {}, 21), limiter);
    expect(res.status).toBe(200);
  });

  it("returns 429 with a JSON-RPC error body over the limit", async () => {
    const limiter = createRateLimiter({ limitPerMin: 1 });
    expect(limiter.tryAcquire("203.0.113.7").allowed).toBe(true);
    const res = await POST(
      rpc("tools/list", {}, 99, { "x-forwarded-for": "203.0.113.7, 10.0.0.1" }),
      limiter,
    );
    expect(res.status).toBe(429);
    expect(Number(res.headers.get("Retry-After"))).toBeGreaterThanOrEqual(1);
    const body = (await res.json()) as {
      jsonrpc: string;
      id: unknown;
      error: { code: number; message: string };
    };
    expect(body.jsonrpc).toBe("2.0");
    expect(body.id).toBe(99);
    expect(body.error.code).toBe(-32029);
    expect(body.error.message).toContain("rate limit");
  });

  it("falls back to the shared unknown bucket when no IP headers are present", async () => {
    const limiter = createRateLimiter({ limitPerMin: 1 });
    expect(limiter.tryAcquire("unknown").allowed).toBe(true);
    const res = await POST(rpc("tools/list", {}, 7), limiter);
    expect(res.status).toBe(429);
    const body = (await res.json()) as { id: unknown };
    expect(body.id).toBe(7);
  });

  it("uses a null JSON-RPC id when the blocked body has no usable id", async () => {
    const limiter = createRateLimiter({ limitPerMin: 1 });
    limiter.tryAcquire("unknown");
    const request = new Request("https://toolchain.run/api/mcp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "not json",
    });
    const res = await POST(request, limiter);
    expect(res.status).toBe(429);
    const body = (await res.json()) as { id: unknown };
    expect(body.id).toBeNull();
  });
});

describe.skipIf(!hasCatalog)("Per-request MCP profiles & REST v1 API", () => {
  it("switches MCP tool profile via query param, path suffix, and header", async () => {
    expect(
      resolveRequestProfile(new Request("https://toolchain.run/api/mcp?profile=firewall"), {}),
    ).toBe("firewall");
    expect(resolveRequestProfile(new Request("https://toolchain.run/api/mcp/architect"), {})).toBe(
      "architect",
    );
    expect(
      resolveRequestProfile(
        new Request("https://toolchain.run/api/mcp", {
          headers: { "X-Toolchain-Profile": "full" },
        }),
        {},
      ),
    ).toBe("full");

    const fwReq = new Request("https://toolchain.run/api/mcp/firewall", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json, text/event-stream",
      },
      body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list", params: {} }),
    });
    const fwRes = await POST(fwReq);
    const fwTools = ((await fwRes.json()) as { result: { tools: { name: string }[] } }).result
      .tools;
    expect(fwTools.map((t) => t.name)).toContain("check_dependencies");
    expect(fwTools.map((t) => t.name)).toContain("vet_mcp");
    expect(fwTools.map((t) => t.name)).toContain("vet_skill");
    expect(fwTools).toHaveLength(9);
  });

  it("serves REST v1 GET search, pin, compare, compat, ecosystem, mcp-health and POST preflight/check/cost/migrate/health", async () => {
    const searchRes = await REST_GET(
      new Request("https://toolchain.run/api/v1/search?q=postgres&limit=3"),
    );
    expect(searchRes.status).toBe(200);
    const searchBody = (await searchRes.json()) as {
      items: unknown[];
      catalog: { version: string };
    };
    expect(searchBody.items.length).toBeGreaterThan(0);
    expect(searchBody.catalog.version).toMatch(/^sha256:/);

    const pinRes = await REST_GET(new Request("https://toolchain.run/api/v1/pin/tech:nextjs"));
    expect(pinRes.status).toBe(200);
    const pinBody = (await pinRes.json()) as { id: string; pinned_version: string };
    expect(pinBody.id).toBe("tech:nextjs");
    expect(pinBody.pinned_version).toBeTruthy();

    const ecoRes = await REST_GET(new Request("https://toolchain.run/api/v1/ecosystem/rust"));
    expect(ecoRes.status).toBe(200);
    const ecoBody = (await ecoRes.json()) as { ecosystem: string; total_native: number };
    expect(ecoBody.ecosystem).toBe("rust");
    expect(ecoBody.total_native).toBeGreaterThan(0);

    const checkRes = await REST_POST(
      new Request("https://toolchain.run/api/v1/check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ proposals: [{ name: "zod" }] }),
      }),
    );
    expect(checkRes.status).toBe(200);
    const checkBody = (await checkRes.json()) as { checks: { verdict: string }[] };
    expect(checkBody.checks).toHaveLength(1);

    const cmpRes = await REST_GET(
      new Request("https://toolchain.run/api/v1/compare?ids=tech:nextjs,tech:remix"),
    );
    expect(cmpRes.status).toBe(200);

    const compatRes = await REST_GET(
      new Request("https://toolchain.run/api/v1/compat/tech:nextjs"),
    );
    expect(compatRes.status).toBe(200);

    const mcpHealthRes = await REST_GET(new Request("https://toolchain.run/api/v1/mcp-health"));
    expect(mcpHealthRes.status).toBe(200);
    const mcpHealth = (await mcpHealthRes.json()) as { total: number };
    expect(mcpHealth.total).toBeGreaterThan(0);

    const preflightRes = await REST_POST(
      new Request("https://toolchain.run/api/v1/preflight", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          task: "TypeScript web app with Postgres ORM",
          ecosystem: "javascript-typescript",
        }),
      }),
    );
    expect(preflightRes.status).toBe(200);
    const pf = (await preflightRes.json()) as { recommended_pins: unknown[] };
    expect(Array.isArray(pf.recommended_pins)).toBe(true);

    const costRes = await REST_POST(
      new Request("https://toolchain.run/api/v1/cost", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids: ["tech:linear", "tech:notion"], seats: 10 }),
      }),
    );
    expect(costRes.status).toBe(200);

    const migRes = await REST_POST(
      new Request("https://toolchain.run/api/v1/migrate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ from_id: "tech:jira", to_id: "tech:linear" }),
      }),
    );
    expect(migRes.status).toBe(200);

    const healthRes = await REST_POST(
      new Request("https://toolchain.run/api/v1/health", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids: ["tech:nextjs", "tech:postgresql"] }),
      }),
    );
    expect(healthRes.status).toBe(200);
  });
});
