import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type {
  PerfectTier,
  PopularityCounts,
  RecordClassification,
} from "@toolchain-run/catalog-core";
import {
  buildPopularity,
  classifyRecord,
  countPerfectTiers,
  rankTargets,
} from "@toolchain-run/catalog-core";
import type { CatalogRecord } from "@toolchain-run/catalog-schema/types";

export type PerfectPayload = {
  records: number;
  tier_counts: Record<PerfectTier, number>;
  top_targets: ReturnType<typeof rankTargets>;
};

export const PERFECT_DEFAULT_LIMIT = 20;
export const PERFECT_MAX_LIMIT = 500;

type PerfectInputs = {
  records: CatalogRecord[];
  collections: { members: { id: string }[] }[];
  playbooks: { related_resource_ids?: string[] }[];
  evalEntries: { expected_ids?: string[] }[];
  limit?: number;
  tier?: PerfectTier;
};

/**
 * Tier counts over every record, plus popularity-ranked targets.
 * The tier filter narrows targets only; `tier_counts` stays overall.
 */
export function buildPerfectPayload({
  records,
  collections,
  playbooks,
  evalEntries,
  limit = PERFECT_DEFAULT_LIMIT,
  tier,
}: PerfectInputs): PerfectPayload {
  const classifications: RecordClassification[] = records.map(classifyRecord);
  const popularity: Map<string, PopularityCounts> = buildPopularity(
    collections,
    playbooks,
    evalEntries,
  );
  const filtered = tier ? classifications.filter((c) => c.tier === tier) : classifications;
  return {
    records: records.length,
    tier_counts: countPerfectTiers(classifications),
    top_targets: rankTargets(filtered, popularity, limit),
  };
}

/** Human report lines mirroring `scripts/report-perfect.ts` output. */
export function formatPerfectHuman(payload: PerfectPayload): string {
  const counts = payload.tier_counts;
  const lines = [
    `records ${payload.records}`,
    `tiers thin ${counts.thin} core ${counts.core} strict ${counts.strict} elite ${counts.elite}`,
    `top targets ${payload.top_targets.length}`,
    ...payload.top_targets.map(
      (target) =>
        `#${target.rank} ${target.id} tier=${target.tier} score=${target.priority_score} gaps=${target.gaps.join(",") || "-"}`,
    ),
  ];
  return lines.join("\n");
}

/** Parse `--limit`: default 20, clamped to 1-500; rejects non-integers. */
export function parsePerfectLimit(raw: string | undefined): number {
  if (raw === undefined) return PERFECT_DEFAULT_LIMIT;
  const value = Number(raw);
  if (!Number.isInteger(value) || value < 1) {
    throw new Error(`Invalid --limit: ${raw} (expected a positive integer)`);
  }
  return Math.min(PERFECT_MAX_LIMIT, value);
}

/**
 * Eval entries (`evals/queries.jsonl`, `evals/tasks.jsonl`) relative to `cwd`,
 * matching the maintainer report. Missing files yield an empty list so the
 * command still works from an installed catalog without a repo checkout.
 */
export function loadEvalEntries(cwd: string = process.cwd()): { expected_ids?: string[] }[] {
  const entries: { expected_ids?: string[] }[] = [];
  for (const file of ["evals/queries.jsonl", "evals/tasks.jsonl"]) {
    const path = join(cwd, file);
    if (!existsSync(path)) continue;
    for (const line of readFileSync(path, "utf8").split("\n")) {
      if (line.trim()) entries.push(JSON.parse(line) as { expected_ids?: string[] });
    }
  }
  return entries;
}
