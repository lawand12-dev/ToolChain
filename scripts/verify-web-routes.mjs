#!/usr/bin/env node
/**
 * Verify every user-facing route and static export after a deploy or local build.
 *
 * Usage:
 *   node scripts/verify-web-routes.mjs
 *   node scripts/verify-web-routes.mjs --base http://127.0.0.1:4173
 *   node scripts/verify-web-routes.mjs --base http://127.0.0.1:4173 --skip-api
 *   node scripts/verify-web-routes.mjs --base https://toolchain.run
 *
 * `--skip-api` omits `/api/mcp`, which is a Vercel serverless function. The
 * local static server does not host it; local MCP is the stdio transport.
 */
const DEFAULT_BASE = "https://toolchain.run";

function readBase(args) {
  const inline = args.find((arg) => arg.startsWith("--base="));
  if (inline) return inline.slice("--base=".length);
  const index = args.indexOf("--base");
  if (index >= 0 && args[index + 1]) return args[index + 1];
  return process.env["WEB_BASE_URL"] ?? DEFAULT_BASE;
}

const args = process.argv.slice(2);
const base = readBase(args).replace(/\/+$/, "");
const skipApi = args.includes("--skip-api");

const htmlRoutes = [
  "/",
  "/browse",
  "/prepare",
  "/compare",
  "/collections",
  "/playbooks",
  "/choices",
  "/docs",
  "/resources/tech:react",
];

const staticRoutes = [
  "/catalog.json",
  "/server.json",
  "/llms.txt",
  "/llms-full.txt",
  "/opensearch.xml",
  "/sitemap.xml",
  "/.well-known/mcp/server-card.json",
  "/badges/tech--react.svg",
];

const binaryRoutes = ["/downloads/latest/catalog.sqlite"];
const apiRoutes = skipApi ? [] : ["/api/mcp"];

const failures = [];

async function check(path, method, expect) {
  const url = `${base}${path}`;
  try {
    const response = await fetch(url, {
      method,
      redirect: "follow",
      signal: AbortSignal.timeout(20_000),
    });
    const contentType = response.headers.get("content-type") ?? "";
    if (!response.ok) {
      failures.push(`${method} ${path} -> ${response.status} ${response.statusText}`);
      return;
    }
    if (expect && !contentType.includes(expect)) {
      failures.push(`${method} ${path} -> unexpected content-type "${contentType}"`);
      return;
    }
    process.stdout.write(`ok  ${method.padEnd(4)} ${path} (${response.status})\n`);
  } catch (error) {
    failures.push(`${method} ${path} -> ${error instanceof Error ? error.message : String(error)}`);
  }
}

for (const path of htmlRoutes) await check(path, "GET", "text/html");
for (const path of staticRoutes) await check(path, "GET");
for (const path of binaryRoutes) await check(path, "HEAD");
for (const path of apiRoutes) await check(path, "GET", "application/json");

if (failures.length > 0) {
  process.stderr.write(`\n${failures.length} route check(s) failed against ${base}:\n`);
  for (const failure of failures) process.stderr.write(`- ${failure}\n`);
  process.exit(1);
}

process.stdout.write(
  `\nAll ${htmlRoutes.length + staticRoutes.length + binaryRoutes.length + apiRoutes.length} route checks passed against ${base}${skipApi ? " (API check skipped)" : ""}.\n`,
);
