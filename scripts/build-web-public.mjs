#!/usr/bin/env node
/**
 * Copies generated catalog artifacts, minified web indexes, per-resource JSON files,
 * schemas, llms.txt, latest downloads, and ToolChain brand assets into apps/catalog-web/public/.
 */
import {
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";

const PUBLIC = "apps/catalog-web/public";

mkdirSync(PUBLIC, { recursive: true });

if (existsSync("generated/catalog.json")) {
  cpSync("generated/catalog.json", join(PUBLIC, "catalog.json"));
}

if (existsSync("generated/indexes")) {
  const pubIndexes = join(PUBLIC, "indexes");
  rmSync(pubIndexes, { recursive: true, force: true });
  mkdirSync(pubIndexes, { recursive: true });
  for (const file of readdirSync("generated/indexes")) {
    const src = join("generated/indexes", file);
    const dst = join(pubIndexes, file);
    if (file.endsWith(".json")) {
      const minified = JSON.stringify(JSON.parse(readFileSync(src, "utf8")));
      writeFileSync(dst, `${minified}\n`);
    } else {
      cpSync(src, dst);
    }
  }
}

if (existsSync("generated/resources")) {
  const pubResources = join(PUBLIC, "resources-data");
  rmSync(pubResources, { recursive: true, force: true });
  cpSync("generated/resources", pubResources, { recursive: true });
}

if (existsSync("site-data/llms.txt")) {
  cpSync("site-data/llms.txt", join(PUBLIC, "llms.txt"));
}

if (existsSync("knowledge/schemas")) {
  rmSync(join(PUBLIC, "schemas"), { recursive: true, force: true });
  cpSync("knowledge/schemas", join(PUBLIC, "schemas/v2.0.0"), { recursive: true });
}

if (existsSync("assets/brand")) {
  rmSync(join(PUBLIC, "brand"), { recursive: true, force: true });
  cpSync("assets/brand", join(PUBLIC, "brand"), { recursive: true });
  for (const rootFile of [
    "favicon.ico",
    "favicon-16x16.png",
    "favicon-32x32.png",
    "apple-touch-icon.png",
    "icon-192.png",
    "icon-512.png",
    "og-image.png",
    "site.webmanifest",
  ]) {
    const src = join("assets/brand", rootFile);
    if (existsSync(src)) cpSync(src, join(PUBLIC, rootFile));
  }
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
  `Synced public web bundle -> ${PUBLIC}/ (${copied.length} download artifacts + minified indexes + per-resource JSON + brand assets)\n`,
);
