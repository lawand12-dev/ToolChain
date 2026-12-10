#!/usr/bin/env node
/**
 * Smoke-tests the exact bundled Vercel HTTP MCP handler (api/mcp.mjs) in plain Node.js.
 * Verifies GET metadata, POST tools/list (all 13 tools), and POST tools/call.
 */
const mod = await import("../api/mcp.mjs");

const getRes = await mod.GET();
if (getRes.status !== 200) {
  throw new Error(`GET /api/mcp failed: HTTP ${getRes.status}`);
}
const meta = await getRes.json();
if (!Array.isArray(meta.tools) || meta.tools.length !== 13 || meta.total_resources < 1) {
  throw new Error(`Unexpected GET /api/mcp payload: ${JSON.stringify(meta)}`);
}

const listReq = new Request("https://toolchain.run/api/mcp", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json, text/event-stream",
  },
  body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list", params: {} }),
});
const listRes = await mod.POST(listReq);
if (listRes.status !== 200) {
  throw new Error(`POST tools/list failed: HTTP ${listRes.status} ${await listRes.text()}`);
}
const listJson = await listRes.json();
const toolNames = (listJson.result?.tools ?? []).map((t) => t.name);
if (
  toolNames.length !== 13 ||
  !toolNames.includes("get_playbook") ||
  !toolNames.includes("resolve_entity") ||
  !toolNames.includes("select_stack") ||
  !toolNames.includes("upgrade_plan") ||
  !toolNames.includes("get_resources") ||
  !toolNames.includes("audit_project_manifest")
) {
  throw new Error(
    `Expected 13 tools including resolve_entity & audit_project_manifest from tools/list, got ${toolNames.length}`,
  );
}

const callReq = new Request("https://toolchain.run/api/mcp", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json, text/event-stream",
  },
  body: JSON.stringify({
    jsonrpc: "2.0",
    id: 2,
    method: "tools/call",
    params: { name: "search_resources", arguments: { query: "postgresql", limit: 3 } },
  }),
});
const callRes = await mod.POST(callReq);
if (callRes.status !== 200) {
  throw new Error(`POST tools/call failed: HTTP ${callRes.status} ${await callRes.text()}`);
}
const callJson = await callRes.json();
if (callJson.error || callJson.result?.isError) {
  throw new Error(`POST tools/call returned error: ${JSON.stringify(callJson)}`);
}

const pbReq = new Request("https://toolchain.run/api/mcp", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json, text/event-stream",
  },
  body: JSON.stringify({
    jsonrpc: "2.0",
    id: 3,
    method: "tools/call",
    params: { name: "get_playbook", arguments: { slug: "multi-tenant-rls" } },
  }),
});
const pbRes = await mod.POST(pbReq);
if (pbRes.status !== 200) {
  throw new Error(`POST get_playbook failed: HTTP ${pbRes.status}`);
}
const pbJson = await pbRes.json();
if (pbJson.error || pbJson.result?.isError) {
  throw new Error(`POST get_playbook returned error: ${JSON.stringify(pbJson)}`);
}

process.stdout.write(
  `HTTP MCP smoke OK (${meta.total_resources} resources, ${meta.total_playbooks} playbooks, ${toolNames.length} tools verified)\n`,
);
