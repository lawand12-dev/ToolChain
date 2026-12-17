import { describe, expect, it } from "vitest";
import {
  DEFAULT_API_BASE,
  executeToolCall,
  type FetchLike,
  TOOLCHAIN_TOOL_SPECS,
  ToolchainApiError,
  ToolchainClient,
  toAnthropicTools,
  toOpenAITools,
  toVercelAITools,
} from "./index";

describe("@toolchain-run/sdk", () => {
  it("builds typed GET/POST requests and dispatches OpenAI/Anthropic/Vercel adapters", async () => {
    const calls: { url: string; method: string; body?: string }[] = [];
    const fetchMock: FetchLike = async (url, init) => {
      calls.push({ url, method: init?.method ?? "GET", body: init?.body });
      return {
        ok: true,
        status: 200,
        json: async () => ({ ok: true, url }),
        text: async () => JSON.stringify({ ok: true, url }),
      };
    };

    const client = new ToolchainClient({ fetch: fetchMock });
    expect(client.baseUrl).toBe(DEFAULT_API_BASE);

    await client.search({ q: "postgres", ecosystem: "rust", limit: 3 });
    expect(calls[0]?.url).toContain("/api/v1/search?q=postgres&ecosystem=rust&limit=3");

    await client.pin("tech:nextjs", { license_policy: "no-copyleft" });
    expect(calls[1]?.url).toContain("/api/v1/pin/tech%3Anextjs?license_policy=no-copyleft");

    await client.selectStack({ description: "Rust web API", ecosystem: "rust" });
    expect(calls[2]?.method).toBe("POST");
    expect(calls[2]?.url).toBe(`${DEFAULT_API_BASE}/select-stack`);

    expect(toOpenAITools()).toHaveLength(TOOLCHAIN_TOOL_SPECS.length);
    expect(toAnthropicTools()).toHaveLength(TOOLCHAIN_TOOL_SPECS.length);

    const vercelTools = toVercelAITools(client);
    await vercelTools.toolchain_never_use.execute({ category: "databases" });
    expect(calls[3]?.url).toContain("/api/v1/never-use?category=databases");

    await executeToolCall(client, "toolchain_compare", { ids: ["tech:nextjs", "tech:remix"] });
    expect(calls[4]?.url).toContain("/api/v1/compare?ids=tech%3Anextjs%2Ctech%3Aremix");
  });

  it("throws ToolchainApiError on non-2xx responses", async () => {
    const fetchMock: FetchLike = async () => ({
      ok: false,
      status: 404,
      json: async () => ({ error: "not_found" }),
      text: async () => "not found",
    });
    const client = new ToolchainClient({ fetch: fetchMock });
    await expect(client.getResource("tech:missing")).rejects.toBeInstanceOf(ToolchainApiError);
  });
});
