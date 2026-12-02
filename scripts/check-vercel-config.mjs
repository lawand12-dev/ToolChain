#!/usr/bin/env node
/**
 * Guard the Vercel routing contract.
 *
 * Vercel resolves real files before rewrites, so the only rewrite needed for the
 * React SPA is a plain catch-all. Complex negative-lookahead patterns are not
 * reliably evaluated by Vercel's router and previously sent /compare and
 * /choices to the platform 404 page.
 */
import { readFileSync } from "node:fs";

const config = JSON.parse(readFileSync("vercel.json", "utf8"));
const failures = [];

if (config.outputDirectory !== "apps/catalog-web/dist") {
  failures.push(
    `outputDirectory must be "apps/catalog-web/dist" (found ${config.outputDirectory}).`,
  );
}

if (!config.functions?.["api/mcp.mjs"]) {
  failures.push('functions must include "api/mcp.mjs" so the remote MCP endpoint is bundled.');
}

const rewrites = Array.isArray(config.rewrites) ? config.rewrites : [];
const hasApiRewrite = rewrites.some(
  (rewrite) => rewrite.source === "/api/mcp" && rewrite.destination === "/api/mcp",
);
const hasCatchAll = rewrites.some(
  (rewrite) => rewrite.source === "/(.*)" && rewrite.destination === "/index.html",
);
const lookahead = rewrites.filter(
  (rewrite) => typeof rewrite.source === "string" && rewrite.source.includes("(?!"),
);

if (!hasApiRewrite) {
  failures.push('rewrites must keep { "source": "/api/mcp", "destination": "/api/mcp" }.');
}
if (!hasCatchAll) {
  failures.push(
    'rewrites must contain { "source": "/(.*)", "destination": "/index.html" } for SPA deep links.',
  );
}
if (lookahead.length > 0) {
  failures.push(
    `rewrites must not use negative lookahead (found ${lookahead.length}); Vercel resolves files before rewrites.`,
  );
}

if (failures.length > 0) {
  process.stderr.write(`vercel.json routing check failed:\n- ${failures.join("\n- ")}\n`);
  process.exit(1);
}

process.stdout.write(
  `vercel.json routing check OK (${rewrites.length} rewrite(s), catch-all present).\n`,
);
