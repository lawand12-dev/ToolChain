#!/usr/bin/env node
/**
 * Perfect-record audit: tiers every catalog record by decision readiness
 * (thin < core < strict < elite), lists gaps, and ranks a target list by
 * popularity (collections, playbooks, evals) so backfill waves perfect the
 * records agents actually use first.
 *
 * Classification, popularity, and ranking live in
 * `@toolchain-run/catalog-core` (`perfect.ts`) — the same logic backs the
 * `catalog perfect` CLI command. This script is a thin re-export plus the
 * file/report main below.
 *
 * Usage: npm run report:perfect [-- --json out.json] [--as-of YYYY-MM-DD]
 *        npm run report:perfect -- 2026-12-13
 */
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import type { PerfectTier } from "@toolchain-run/catalog-core";
import {
  buildPopularity,
  classifyRecord,
  countPerfectGaps,
  countPerfectTiers,
  parseCliArgs,
  rankTargets,
} from "@toolchain-run/catalog-core";
import type { CatalogRecord } from "@toolchain-run/catalog-schema/types";

export type {
  EliteTrack,
  PerfectTarget,
  PerfectTier,
  PopularityCounts,
  RecordClassification,
} from "@toolchain-run/catalog-core";
export {
  buildPopularity,
  classifyRecord,
  countPerfectGaps,
  countPerfectTiers,
  inferDeliveryModel,
  isClosedSourceDelivery,
  isPerfectTier,
  PERFECT_TIERS,
  parseCliArgs,
  rankTargets,
} from "@toolchain-run/catalog-core";

function readJson<T>(path: string): T {
  return JSON.parse(readFileSync(path, "utf8")) as T;
}

function main(): void {
  const { jsonPath, asOf } = parseCliArgs(
    process.argv.slice(2),
    new Date().toISOString().slice(0, 10),
  );
  const records = readJson<CatalogRecord[]>("generated/catalog.json");
  const collections = readJson<{ members: { id: string }[] }[]>(
    "generated/indexes/collections.json",
  );
  const playbooks = readJson<{ related_resource_ids?: string[] }[]>(
    "generated/indexes/playbooks.json",
  );
  const evalEntries: { expected_ids?: string[] }[] = [];
  for (const file of ["evals/queries.jsonl", "evals/tasks.jsonl"]) {
    for (const line of readFileSync(file, "utf8").split("\n")) {
      if (line.trim()) evalEntries.push(JSON.parse(line) as { expected_ids?: string[] });
    }
  }
  const classifications = records.map(classifyRecord);
  const popularity = buildPopularity(collections, playbooks, evalEntries);
  const targets = rankTargets(classifications, popularity, 500);
  const counts: Record<PerfectTier, number> = countPerfectTiers(classifications);
  const report = {
    as_of: asOf,
    records: records.length,
    tiers: {
      thin: counts.thin,
      core: counts.core,
      strict: counts.strict,
      core_or_above: counts.core + counts.strict + counts.elite,
      strict_or_above: counts.strict + counts.elite,
      elite: counts.elite,
      elite_v20: classifications.filter((classification) => classification.is_elite_v20).length,
      elite_v21: classifications.filter((classification) => classification.is_elite_v21).length,
      strict_plus_tracked: classifications.filter(
        (c) => c.is_strict && !c.gaps.includes("missing_tracked_majors"),
      ).length,
    },
    by_track: {
      oss: countPerfectTiers(classifications.filter((c) => c.track === "oss")),
      closed_source: countPerfectTiers(classifications.filter((c) => c.track === "closed_source")),
    },
    gap_counts: countPerfectGaps(classifications),
    top_targets: targets,
  };
  if (jsonPath) writeFileSync(jsonPath, `${JSON.stringify(report, null, 2)}\n`);
  process.stdout.write(`records ${report.records} as of ${asOf}\n`);
  process.stdout.write(
    `tiers thin ${counts.thin} core+ ${report.tiers.core_or_above} strict+ ${report.tiers.strict_or_above} elite ${counts.elite} elite_v20 ${report.tiers.elite_v20} elite_v21 ${report.tiers.elite_v21}\n`,
  );
  process.stdout.write(
    `tracks oss(elite=${report.by_track.oss.elite},strict=${report.by_track.oss.strict}) closed_source(elite=${report.by_track.closed_source.elite},strict=${report.by_track.closed_source.strict})\n`,
  );
  for (const [gap, count] of Object.entries(report.gap_counts).slice(0, 12)) {
    process.stdout.write(`gap ${gap.padEnd(28)} ${count}\n`);
  }
  process.stdout.write(`top targets ${targets.length}\n`);
  for (const target of targets.slice(0, 10)) {
    process.stdout.write(
      `#${target.rank} ${target.id} tier=${target.tier} score=${target.priority_score} gaps=${target.gaps.join(",") || "-"}\n`,
    );
  }
}

if (
  process.argv[1] !== undefined &&
  import.meta.url === pathToFileURL(resolve(process.argv[1])).href
)
  main();
