#!/usr/bin/env node
import { catalogMeta, withCatalog } from "../apps/mcp-server/src/catalog-meta.js";
import { loadData, POST } from "../apps/mcp-server/src/http.js";
import { jsonSource } from "../apps/mcp-server/src/source.js";
/**
 * Token report: measures the compact JSON payload of representative agent
 * calls. Run after `npm run build:catalog` so generated artifacts exist.
 *
 * Usage: npm run report:tokens
 */
import {
  auditProjectManifestTool,
  compareResourcesTool,
  getPlaybookTool,
  getResource,
  getResources,
  listTaxonomyTool,
  searchResources,
  selectStackTool,
  upgradePlanTool,
} from "../apps/mcp-server/src/tools.js";

const source = jsonSource(loadData());
const catalog = catalogMeta(source);
const bytes = (value: unknown) => Buffer.byteLength(JSON.stringify(value), "utf8");
const tokens = (value: unknown) => Math.ceil(bytes(value) / 4);

const calls: { name: string; run: () => unknown }[] = [
  { name: "list_taxonomy", run: () => listTaxonomyTool(source) },
  {
    name: "search_resources limit=5",
    run: () => searchResources(source, { query: "orm", limit: 5 }),
  },
  {
    name: "search_resources limit=5 full",
    run: () => searchResources(source, { query: "orm", limit: 5, detail: "full" }),
  },
  {
    name: "get_resource summary",
    run: () => getResource(source, "tech:drizzle-orm", { detail: "summary" }),
  },
  {
    name: "get_resources x3",
    run: () => getResources(source, ["tech:drizzle-orm", "tech:prisma", "tech:postgresql"]),
  },
  {
    name: "compare_resources x2",
    run: () => compareResourcesTool(source, ["tech:drizzle-orm", "tech:prisma"]),
  },
  {
    name: "select_stack",
    run: () =>
      selectStackTool(source, {
        description: "TypeScript SaaS with Postgres, auth, and billing",
        languages: ["TypeScript"],
        constraints: ["open-source-only"],
      }),
  },
  {
    name: "upgrade_plan",
    run: () => upgradePlanTool(source, "tech:react-router", { from: "6.28.0" }),
  },
  {
    name: "audit problems",
    run: () =>
      auditProjectManifestTool(
        source,
        [
          {
            dependencies: { react: "17.0.0", next: "14.2.0", express: "4.18.0" },
            ecosystem: "npm",
          },
        ],
        { only: "problems" },
      ),
  },
  { name: "get_playbook all", run: () => getPlaybookTool(source) },
  {
    name: "get_playbook one",
    run: () => getPlaybookTool(source, { slug: "auth-session-security" }),
  },
];

const rows = calls.map((call) => {
  const out = withCatalog(call.run() as Record<string, unknown>, catalog);
  return { call: call.name, bytes: bytes(out), tokens: tokens(out) };
});

/** Raw `tools/list` payload bytes per profile — the per-session schema tax. */
async function toolsListRow(profile: string) {
  const prev = process.env["TOOLCHAIN_PROFILE"];
  process.env["TOOLCHAIN_PROFILE"] = profile;
  try {
    const res = await POST(
      new Request("https://toolchain.run/api/mcp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json, text/event-stream",
        },
        body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list", params: {} }),
      }),
    );
    const text = await res.text();
    return {
      call: `tools/list (${profile})`,
      bytes: Buffer.byteLength(text, "utf8"),
      tokens: Math.ceil(Buffer.byteLength(text, "utf8") / 4),
    };
  } finally {
    if (prev === undefined) delete process.env["TOOLCHAIN_PROFILE"];
    else process.env["TOOLCHAIN_PROFILE"] = prev;
  }
}

async function main() {
  rows.unshift(await toolsListRow("core"), await toolsListRow("full"));

  const width = Math.max(...rows.map((row) => row.call.length));
  let total = 0;
  for (const row of rows) {
    total += row.tokens;
    process.stdout.write(
      `${row.call.padEnd(width)}  ${String(row.bytes).padStart(7)} B  ~${String(row.tokens).padStart(5)} tok\n`,
    );
  }
  process.stdout.write(
    `${"total".padEnd(width)}  ${"".padStart(7)}    ~${String(total).padStart(5)} tok\n`,
  );
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
