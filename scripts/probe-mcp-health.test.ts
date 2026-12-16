import { makeTestRecord } from "@toolchain-run/catalog-core";
import { describe, expect, it } from "vitest";
import {
  computeDefinitionHash,
  extractRemoteMcpUrl,
  type ProbeFetch,
  probeMcpEndpoint,
} from "./probe-mcp-health";

describe("probe-mcp-health canary", () => {
  it("extracts real remote MCP endpoints while ignoring docs and example placeholders", () => {
    const linear = makeTestRecord({
      id: "mcp:linear-mcp",
      kind: "mcp_server",
      _body: "Connect via https://mcp.linear.app/mcp or read https://linear.app/docs/mcp",
    });
    expect(extractRemoteMcpUrl(linear)).toBe("https://mcp.linear.app/mcp");

    const placeholder = makeTestRecord({
      id: "mcp:gitlab-mcp",
      kind: "mcp_server",
      _body: "Self-hosted example https://gitlab.example.com/api/v4/mcp",
    });
    expect(extractRemoteMcpUrl(placeholder)).toBeNull();
  });

  it("computes deterministic OWASP MCP03 definition hash independent of tool ordering", () => {
    const a = computeDefinitionHash([
      { name: "b_tool", description: "B", inputSchema: { type: "object" } },
      { name: "a_tool", description: "A", inputSchema: { type: "object" } },
    ]);
    const b = computeDefinitionHash([
      { name: "a_tool", description: "A", inputSchema: { type: "object" } },
      { name: "b_tool", description: "B", inputSchema: { type: "object" } },
    ]);
    expect(a).toMatch(/^sha256:[a-f0-9]{64}$/);
    expect(a).toBe(b);
  });

  it("classifies 401/403 as auth_gated_untested and 200 initialize+tools/list as healthy", async () => {
    const authFetch: ProbeFetch = async () => ({
      ok: false,
      status: 401,
      text: async () => "Unauthorized",
    });
    const authRes = await probeMcpEndpoint("https://mcp.linear.app/mcp", {
      fetchImpl: authFetch,
      checkedAt: "2026-12-16",
    });
    expect(authRes.health_status).toBe("auth_gated_untested");
    expect(authRes.auth_required).toBe(true);

    let call = 0;
    const healthyFetch: ProbeFetch = async () => {
      call += 1;
      if (call === 1) {
        return {
          ok: true,
          status: 200,
          text: async () => JSON.stringify({ jsonrpc: "2.0", id: 1, result: { serverInfo: {} } }),
        };
      }
      return {
        ok: true,
        status: 200,
        text: async () =>
          JSON.stringify({
            jsonrpc: "2.0",
            id: 2,
            result: { tools: [{ name: "ping", description: "Ping", inputSchema: {} }] },
          }),
      };
    };
    const okRes = await probeMcpEndpoint("https://toolchain.run/api/mcp", {
      fetchImpl: healthyFetch,
      checkedAt: "2026-12-16",
    });
    expect(okRes.health_status).toBe("healthy");
    expect(okRes.auth_required).toBe(false);
    expect(okRes.tool_count).toBe(1);
    expect(okRes.approved_definition_hash).toMatch(/^sha256:/);
  });
});
