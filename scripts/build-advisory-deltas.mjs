#!/usr/bin/env node
/**
 * Build compact zero-day advisory delta feed (`generated/deltas.ndjson`)
 * plus optional Ed25519 signature (`generated/deltas.ndjson.sig`).
 *
 * Extracts critical (CVSS >= 9.0) advisories from `generated/catalog.sqlite`
 * and optional external OSV delta JSON (`--extra <file>`).
 */
import { createHash, sign } from "node:crypto";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { allRecords, closeCatalog, openCatalog } from "@toolchain-run/catalog-store-sqlite";

const dbPath = resolve("generated/catalog.sqlite");
const outPath = resolve("generated/deltas.ndjson");

if (!existsSync(dbPath)) {
  process.stderr.write(`error: ${dbPath} not found; run npm run build:sqlite first\n`);
  process.exit(1);
}

const catalog = openCatalog(dbPath);
const records = allRecords(catalog);
closeCatalog(catalog);

const entries = [];
for (const r of records) {
  const pkg =
    r.external_ids?.npm_package ??
    r.external_ids?.pypi_package ??
    r.external_ids?.crates_crate ??
    r.external_ids?.go_module;
  if (!pkg) continue;
  const eco = r.external_ids?.npm_package
    ? "npm"
    : r.external_ids?.pypi_package
      ? "pypi"
      : r.external_ids?.crates_crate
        ? "cargo"
        : "go";
  for (const adv of r.security?.advisories ?? []) {
    if ((adv.cvss_score ?? 0) >= 9.0) {
      entries.push({
        package: pkg,
        ecosystem: eco,
        action: "advisory",
        cvss: adv.cvss_score,
        id: adv.id,
        fixed_version: adv.fixed_in ?? r.versions?.latest_stable ?? undefined,
        note: `Critical advisory ${adv.id} (CVSS ${adv.cvss_score})`,
        published_at: r.security?.advisories_checked_at ?? new Date().toISOString().slice(0, 10),
      });
    }
  }
}

entries.sort(
  (a, b) => a.package.localeCompare(b.package) || (a.id ?? "").localeCompare(b.id ?? ""),
);
const ndjson = entries.map((e) => JSON.stringify(e)).join("\n") + (entries.length ? "\n" : "");

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ndjson, "utf8");

const sha = createHash("sha256").update(ndjson, "utf8").digest("hex");
writeFileSync(`${outPath}.sha256`, `${sha}  deltas.ndjson\n`, "utf8");

const privKey = process.env.TOOLCHAIN_SIGNING_KEY;
if (privKey?.includes("PRIVATE KEY")) {
  const sig = sign(null, Buffer.from(ndjson, "utf8"), privKey).toString("base64");
  writeFileSync(`${outPath}.sig`, `${sig}\n`, "utf8");
}

process.stdout.write(
  `Built ${outPath} (${entries.length} critical advisory delta entries, sha256=${sha.slice(0, 12)}...)\n`,
);
