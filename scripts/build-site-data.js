#!/usr/bin/env node
/**
 * build-site-data.js
 * Emit versioned public JSON assets for static deployment.
 * Usage: node scripts/build-site-data.js [version]
 */
const fs = require("node:fs");
const path = require("node:path");

const CATALOG = "generated/catalog.json";
const OUT_DIR = "site-data";
const version = process.argv[2] || new Date().toISOString().slice(0, 10);

if (!fs.existsSync(CATALOG)) {
  console.error(`No catalog at ${CATALOG}. Run node scripts/build-catalog.js first.`);
  process.exit(1);
}

const records = JSON.parse(fs.readFileSync(CATALOG, "utf8"));

fs.mkdirSync(OUT_DIR, { recursive: true });

const categoriesPath = "generated/indexes/categories.json";
const categories = fs.existsSync(categoriesPath)
  ? JSON.parse(fs.readFileSync(categoriesPath, "utf8"))
  : null;

function summary(r) {
  return {
    id: r.id,
    kind: r.kind,
    name: r.name,
    summary: r.summary,
    primary_category: r.primary_category ?? null,
    categories: r.categories,
    lifecycle_status: r.lifecycle.status,
    official_site: r.links?.official_site ?? null,
  };
}

const output = {
  version,
  generated_at: new Date().toISOString(),
  total: records.length,
  summaries: records.map(summary),
  records,
};

fs.writeFileSync(path.join(OUT_DIR, "catalog.json"), `${JSON.stringify(output, null, 2)}\n`);
fs.writeFileSync(
  path.join(OUT_DIR, "version.json"),
  `${JSON.stringify({ version, total: records.length }, null, 2)}\n`,
);
if (categories)
  fs.writeFileSync(
    path.join(OUT_DIR, "categories.json"),
    `${JSON.stringify(categories, null, 2)}\n`,
  );

console.log(
  `Wrote ${OUT_DIR}/catalog.json + version.json${categories ? " + categories.json" : ""} (version ${version}, ${records.length} records)`,
);
