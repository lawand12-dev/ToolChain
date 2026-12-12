#!/usr/bin/env node
/**
 * Clean-room smoke: pack both publishable workspaces, install the tarballs
 * into an empty directory, and prove the bundled SQLite snapshot answers
 * outside the repo (no generated/ fallback, no CATALOG_DB).
 *
 * Prereq: npm run build:mcp (or npm run build) so dist/catalog.sqlite exists.
 * Usage: node scripts/smoke-cleanroom.mjs [--keep]
 */
import { execFileSync, spawn } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const keep = process.argv.includes("--keep");
const [major, minor] = process.versions.node.split(".").map(Number);
if (major < 22 || (major === 22 && (minor ?? 0) < 13)) {
  throw new Error(`clean-room smoke needs Node >=22.13, found ${process.versions.node}`);
}
for (const required of [
  "apps/mcp-server/dist/index.js",
  "apps/mcp-server/dist/catalog.sqlite",
  "apps/catalog-cli/dist/index.cjs",
]) {
  if (!existsSync(required)) throw new Error(`missing ${required}; run npm run build:mcp first`);
}

const work = mkdtempSync(join(tmpdir(), "toolchain-cleanroom-"));
mkdirSync(join(work, "pack"), { recursive: true });
const packDir = join(work, "pack");
const installDir = join(work, "install");
console.log(`clean-room workdir: ${work}`);

function run(cmd, args, opts = {}) {
  return execFileSync(cmd, args, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], ...opts });
}

const tarballs = [];
for (const ws of ["@toolchain-run/mcp-server", "@toolchain-run/catalog-cli"]) {
  const out = run("npm", ["pack", `--workspace=${ws}`, "--pack-destination", packDir]).trim();
  tarballs.push(join(packDir, out.split("\n").pop().trim()));
}
console.log(`packed: ${tarballs.map((t) => t.split("/").pop()).join(", ")}`);

mkdirSync(packDir, { recursive: true });
mkdirSync(installDir, { recursive: true });
writeFileSync(join(installDir, "package.json"), '{"name":"cleanroom","private":true}\n');
run("npm", ["install", "--no-audit", "--no-fund", "--ignore-scripts", ...tarballs], {
  cwd: installDir,
});
console.log("installed tarballs into empty dir");

const sumsPath = join(installDir, "node_modules/@toolchain-run/mcp-server/dist/SHA256SUMS");
if (!existsSync(sumsPath))
  throw new Error("bundled dist/SHA256SUMS missing from mcp-server tarball");
const verifyOut = run(
  join(installDir, "node_modules/.bin/catalog"),
  ["verify", join(installDir, "node_modules/@toolchain-run/mcp-server/dist")],
  { cwd: installDir },
);
if (!verifyOut.includes("all checksums verified"))
  throw new Error(`bundled sqlite failed checksum verify:\n${verifyOut}`);
console.log("bundled sqlite checksum verified");

const bin = join(installDir, "node_modules/.bin/toolchain-mcp");
const requests = [
  {
    jsonrpc: "2.0",
    id: 1,
    method: "initialize",
    params: {
      protocolVersion: "2025-11-25",
      capabilities: {},
      clientInfo: { name: "toolchain-cleanroom", version: "1.0.0" },
    },
  },
  { jsonrpc: "2.0", method: "notifications/initialized" },
  {
    jsonrpc: "2.0",
    id: 2,
    method: "tools/call",
    params: { name: "search_resources", arguments: { query: "orm", limit: 1 } },
  },
];

const mcpResult = await new Promise((resolve, reject) => {
  const child = spawn(bin, [], { cwd: installDir, env: { ...process.env, CATALOG_DB: "" } });
  let stdout = "";
  const timer = setTimeout(() => {
    child.kill("SIGKILL");
    reject(new Error(`timed out; stdout so far:\n${stdout}`));
  }, 60_000);
  child.stderr.on("data", () => {});
  child.stdout.on("data", (chunk) => {
    stdout += chunk.toString("utf8");
    const replies = stdout.split(/\r?\n/).flatMap((line) => {
      try {
        return [JSON.parse(line)];
      } catch {
        return [];
      }
    });
    const call = replies.find((r) => r.id === 2);
    if (call) {
      clearTimeout(timer);
      child.kill("SIGTERM");
      resolve(call);
    }
  });
  child.on("error", (err) => {
    clearTimeout(timer);
    reject(err);
  });
  for (const req of requests) child.stdin.write(`${JSON.stringify(req)}\n`);
});

const items = mcpResult?.result?.structuredContent?.items ?? [];
if (!Array.isArray(items) || items.length === 0) {
  throw new Error(
    `search_resources returned no items in clean room: ${JSON.stringify(mcpResult).slice(0, 400)}`,
  );
}
console.log(`MCP search in clean room returned ${items[0].id}`);

const cliOut = run(
  join(installDir, "node_modules/.bin/catalog"),
  ["search", "orm", "--limit", "1", "--format", "json"],
  { cwd: installDir },
);
const cliParsed = JSON.parse(cliOut.trim().split("\n").pop());
const firstId = Array.isArray(cliParsed)
  ? cliParsed[0]?.id
  : (cliParsed?.id ?? cliParsed?.items?.[0]?.id);
if (!firstId) throw new Error(`CLI search in clean room returned no id:\n${cliOut.slice(0, 400)}`);
console.log(`CLI search in clean room returned ${firstId}`);

if (!keep) run("rm", ["-rf", work]);
console.log(`clean-room smoke passed${keep ? ` (kept ${work})` : ""}`);
