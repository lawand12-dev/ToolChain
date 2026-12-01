#!/usr/bin/env node
/**
 * Copies generated catalog artifacts, indexes, schemas, llms.txt, and latest downloads
 * into apps/catalog-web/public/ so Vercel serves all static surfaces under https://toolchain.run.
 */
import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PUBLIC = "apps/catalog-web/public";

mkdirSync(PUBLIC, { recursive: true });

if (existsSync("generated/catalog.json")) {
  cpSync("generated/catalog.json", join(PUBLIC, "catalog.json"));
}

if (existsSync("generated/indexes")) {
  rmSync(join(PUBLIC, "indexes"), { recursive: true, force: true });
  cpSync("generated/indexes", join(PUBLIC, "indexes"), { recursive: true });
}

if (existsSync("site-data/llms.txt")) {
  cpSync("site-data/llms.txt", join(PUBLIC, "llms.txt"));
}

if (existsSync("knowledge/schemas")) {
  rmSync(join(PUBLIC, "schemas"), { recursive: true, force: true });
  cpSync("knowledge/schemas", join(PUBLIC, "schemas/v2.0.0"), { recursive: true });
}

const downloadsLatest = join(PUBLIC, "downloads/latest");
rmSync(downloadsLatest, { recursive: true, force: true });
mkdirSync(downloadsLatest, { recursive: true });
const copied = [];
for (const [src, dst] of [
  ["generated/catalog.json", "catalog.json"],
  ["generated/catalog.sqlite", "catalog.sqlite"],
  ["generated/indexes/catalog-index.json", "catalog-index.json"],
  ["generated/indexes/categories.json", "categories.json"],
  ["knowledge/redirects.json", "redirects.json"],
]) {
  if (existsSync(src)) {
    cpSync(src, join(downloadsLatest, dst));
    copied.push(dst);
  }
}
writeFileSync(
  join(downloadsLatest, "manifest.json"),
  `${JSON.stringify({ domain: "https://toolchain.run", schema_version: "2.0.0", files: copied }, null, 2)}\n`,
);

if (existsSync("server.json")) {
  cpSync("server.json", join(PUBLIC, "server.json"));
}

process.stdout.write(
  `Synced public web bundle -> ${PUBLIC}/ (${copied.length} download artifacts)\n`,
);
