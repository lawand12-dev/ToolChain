#!/usr/bin/env node
/**
 * Smoke-tests the exact bundled Vercel HTTP MCP handler (api/mcp.mjs) in plain Node.js.
 * Verifies GET is refused, the default 8-tool core profile, a search call, and
 * that TOOLCHAIN_PROFILE=full resolves to the same 8-tool surface.
 * The handler resolves the profile per request, so flipping env between calls works.
 */
delete process.env["TOOLCHAIN_PROFILE"];
const mod = await import("../api/mcp.mjs");

const getRes = await mod.GET();
if (getRes.status !== 405) {
  throw new Error(`GET /api/mcp should be 405, got HTTP ${getRes.status}`);
}

async function listTools(id) {
  const res = await mod.POST(
    new Request("https://toolchain.run/api/mcp", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json, text/event-stream",
      },
      body: JSON.stringify({ jsonrpc: "2.0", id, method: "tools/list", params: {} }),
    }),
  );
  if (res.status !== 200) {
    throw new Error(`POST tools/list failed: HTTP ${res.status} ${await res.text()}`);
  }
  const json = await res.json();
  return (json.result?.tools ?? []).map((t) => t.name);
}

const coreTools = await listTools(1);
const expectedCore = [
  "list_taxonomy",
  "search_resources",
  "get_resource",
  "compare_resources",
  "get_compatibility",
  "select_stack",
  "pin_for",
  "never_use_for",
];
if (
  coreTools.length !== expectedCore.length ||
  !expectedCore.every((name) => coreTools.includes(name))
) {
  throw new Error(
    `Expected default core tools ${expectedCore.join(", ")}, got ${coreTools.length}: ${coreTools.join(", ")}`,
  );
}

async function callTool(id, name, args) {
  const res = await mod.POST(
    new Request("https://toolchain.run/api/mcp", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json, text/event-stream",
      },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id,
        method: "tools/call",
        params: { name, arguments: args },
      }),
    }),
  );
  if (res.status !== 200) {
    throw new Error(`POST tools/call ${name} failed: HTTP ${res.status} ${await res.text()}`);
  }
  const json = await res.json();
  if (json.error || json.result?.isError) {
    throw new Error(`POST tools/call ${name} returned error: ${JSON.stringify(json)}`);
  }
}

await callTool(2, "search_resources", { query: "postgresql", limit: 3 });

process.env["TOOLCHAIN_PROFILE"] = "full";
const fullTools = await listTools(3);
if (
  fullTools.length !== expectedCore.length ||
  !expectedCore.every((name) => fullTools.includes(name))
) {
  throw new Error(
    `Expected full profile to resolve to the 8-tool surface, got ${fullTools.length}: ${fullTools.join(", ")}`,
  );
}

delete process.env["TOOLCHAIN_PROFILE"];
process.stdout.write(
  `HTTP MCP smoke OK (core ${coreTools.length} tools, full ${fullTools.length} tools verified)\n`,
);
