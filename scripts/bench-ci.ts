#!/usr/bin/env node
/**
 * CI latency & artifact-size regression gate (`npm run bench:ci`).
 *
 * Enforces hard upper bounds on cold/warm query latency, Rust hook latency,
 * compiled SQLite size, and llms.txt size so performance regressions fail CI.
 */
import { execFileSync } from "node:child_process";
import { existsSync, statSync } from "node:fs";
import { performance } from "node:perf_hooks";
import {
  evaluateDependencyProposals,
  traverseCompatibilityGraph,
} from "@toolchain-run/catalog-core";
import {
  allRecords,
  getCompatibilityEdges,
  getResource,
  openCatalog,
  resolveRecordsByKeys,
  searchCatalogWithMeta,
} from "@toolchain-run/catalog-store-sqlite";

type Check = { name: string; value: number; unit: string; budget: number; ok: boolean };
const checks: Check[] = [];

function record(name: string, value: number, unit: string, budget: number) {
  checks.push({ name, value, unit, budget, ok: value <= budget });
}

// 1. Artifact size gates
if (existsSync("generated/catalog.sqlite")) {
  const mb = statSync("generated/catalog.sqlite").size / (1024 * 1024);
  record("catalog.sqlite size", Number(mb.toFixed(2)), "MB", 45);
}
if (existsSync("site-data/llms.txt")) {
  const kb = statSync("site-data/llms.txt").size / 1024;
  record("site-data/llms.txt size", Number(kb.toFixed(2)), "KB", 30);
}

// 2. Rust hook release binary latency gate (<10 ms) — run before loading full
// catalog into V8 heap so Linux fork() page-table copy doesn't skew timing.
const hookBin = "apps/toolchain-hook/target/release/toolchain-hook";
if (existsSync(hookBin) && existsSync("generated/firewall.sqlite")) {
  const samples: number[] = [];
  for (let i = 0; i < 5; i += 1) {
    const t = performance.now();
    execFileSync(hookBin, ["--db", "generated/firewall.sqlite", "check", "zod@4.6.7"], {
      stdio: "ignore",
    });
    samples.push(performance.now() - t);
  }
  samples.sort((a, b) => a - b);
  record("toolchain-hook check (median)", Number((samples[2] ?? 0).toFixed(2)), "ms", 15);
}

// 3. SQLite & core DSA hot-path latency gates
const tOpen = performance.now();
const db = openCatalog("generated/catalog.sqlite");
record("openCatalog", Number((performance.now() - tOpen).toFixed(2)), "ms", 10);

const tGet = performance.now();
getResource(db, "tech:postgresql");
record("getResource(cold)", Number((performance.now() - tGet).toFixed(2)), "ms", 25);

const tCompat = performance.now();
getCompatibilityEdges(db, "tech:postgresql");
record("getCompatibilityEdges(SQLite)", Number((performance.now() - tCompat).toFixed(2)), "ms", 10);

const tKey = performance.now();
resolveRecordsByKeys(db, ["drizzle-orm", "zod", "prisma"]);
record("resolveRecordsByKeys(3 keys)", Number((performance.now() - tKey).toFixed(2)), "ms", 25);

const tFts = performance.now();
searchCatalogWithMeta(db, { query: "drizzle", limit: 5 });
record("searchCatalogWithMeta(narrow)", Number((performance.now() - tFts).toFixed(2)), "ms", 15);

const recs = allRecords(db);
// Warm graph & firewall caches once, then verify O(1)/fast warm path.
traverseCompatibilityGraph(recs, "tech:postgresql", { maxDepth: 2 });
const tGraph = performance.now();
traverseCompatibilityGraph(recs, "tech:postgresql", { maxDepth: 2 });
record(
  "traverseCompatibilityGraph(warm)",
  Number((performance.now() - tGraph).toFixed(2)),
  "ms",
  10,
);

evaluateDependencyProposals(recs, [{ name: "zod", version: "4.6.7" }]);
const tFw = performance.now();
evaluateDependencyProposals(recs, [{ name: "zod", version: "4.6.7" }]);
record("evaluateDependencyProposals(warm)", Number((performance.now() - tFw).toFixed(2)), "ms", 5);
db.db.close();

for (const c of checks) {
  const mark = c.ok ? "PASS" : "FAIL";
  process.stdout.write(
    `[${mark}] ${c.name.padEnd(36)} ${String(c.value).padStart(7)} ${c.unit.padEnd(3)} (budget <= ${c.budget} ${c.unit})\n`,
  );
}

if (checks.some((c) => !c.ok)) {
  process.exit(1);
}
