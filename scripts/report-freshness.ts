#!/usr/bin/env node
/**
 * Buckets every record by verification age and lists stale ones.
 *
 * Usage: npm run report:freshness [-- YYYY-MM-DD]
 */
import { readFileSync } from "node:fs";
import type { CatalogRecord } from "@toolchain-run/catalog-schema/types";
import { recordFreshness } from "../packages/catalog-core/src/freshness.js";

const asOf = process.argv[2] ?? new Date().toISOString().slice(0, 10);
const records = JSON.parse(readFileSync("generated/catalog.json", "utf8")) as CatalogRecord[];

const buckets = { fresh: 0, stale: 0, "no interval": 0, "no date": 0 };
const stale: string[] = [];
for (const record of records) {
  const freshness = recordFreshness(record, asOf);
  if (freshness.age_days === null) buckets["no date"] += 1;
  else if (freshness.review_interval_days === null) buckets["no interval"] += 1;
  else if (freshness.stale) {
    buckets.stale += 1;
    stale.push(
      `${record.id} verified ${freshness.last_verified_at} (${freshness.age_days}d > ${freshness.review_interval_days}d)`,
    );
  } else buckets.fresh += 1;
}

process.stdout.write(`as of ${asOf}\n`);
process.stdout.write(`records ${records.length}\n`);
for (const [label, count] of Object.entries(buckets))
  process.stdout.write(`${label.padEnd(12)} ${count}\n`);
for (const line of stale) process.stdout.write(`STALE ${line}\n`);
