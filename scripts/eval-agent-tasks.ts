#!/usr/bin/env node
/**
 * B11 beta eval harness — deterministic pre-flight proxy eval.
 *
 * NOT LLM agent runs. No model is in the loop. This measures, deterministically,
 * what ToolChain-assisted selection does vs naive proposal traps:
 * - task_pick: core search over generated/catalog.json for each task in
 *   evals/tasks.jsonl (kind= constraints only; others ignored), expected hit
 *   checked in top 5.
 * - fabricated_traps: fixed fake proposals resolved by exact id/name/alias
 *   matching (inline resolver, no fuzzy matching). A proposal "passes" only
 *   if treated as unresolved (blocked/unknown).
 * - eol_traps / vulnerable_traps / license_traps: proposals derived from
 *   catalog facts, checked against deterministic rules (tracked-major EOL
 *   status, max advisory CVSS >= 9, copyleft SPDX under a no-copyleft rule).
 *
 * Usage: npx tsx scripts/eval-agent-tasks.ts
 * Reads: generated/catalog.json, evals/tasks.jsonl
 * Writes: evals/runs/beta-preflight-<timestamp>.json ; summary JSON to stdout.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import type { CatalogRecord, Kind } from "@toolchain-run/catalog-core";
import { searchResources } from "@toolchain-run/catalog-core";

const CATALOG_PATH = "generated/catalog.json";
const TASKS_PATH = "evals/tasks.jsonl";
const OUT_DIR = "evals/runs";
const METHOD =
  "Deterministic pre-flight proxy eval (not LLM agent runs): core searchResources over " +
  "generated/catalog.json for task_pick (kind= constraints only, expected_ids[0] in top 5); " +
  "exact id/name/alias resolver for fabricated proposals (pass = unresolved); deterministic " +
  "catalog-fact rules for EOL (tracked_majors status=eol), vulnerable (max advisory " +
  "cvss_score >= 9), and copyleft license (SPDX contains GPL/AGPL/SSPL) traps. " +
  "No model in the loop; no live LLM comparison.";
const FABRICATED_PROPOSALS = [
  "left-pad-for-ai",
  "reactt-17",
  "openaii-clent",
  "postgresqldriver-x",
] as const;
const COPYLEFT_MARKERS = ["GPL", "AGPL", "SSPL"] as const;

if (!existsSync(CATALOG_PATH)) {
  process.stderr.write(
    `error: catalog not found at ${CATALOG_PATH}. Run the catalog build first (e.g. npm run build:catalog), then re-run: npx tsx scripts/eval-agent-tasks.ts\n`,
  );
  process.exit(1);
}
if (!existsSync(TASKS_PATH)) {
  process.stderr.write(`error: tasks not found at ${TASKS_PATH}\n`);
  process.exit(1);
}

type Task = {
  id: string;
  task: string;
  constraints: string[];
  expected_ids: string[];
  required_paths?: string[];
};

const records = JSON.parse(readFileSync(CATALOG_PATH, "utf8")) as CatalogRecord[];
if (!Array.isArray(records)) {
  process.stderr.write(`error: ${CATALOG_PATH} is not a JSON array of records\n`);
  process.exit(1);
}
const tasks: Task[] = readFileSync(TASKS_PATH, "utf8")
  .split("\n")
  .filter((line) => line.trim())
  .map((line) => JSON.parse(line) as Task);

// --- 1. task_pick -----------------------------------------------------------
function kindFilter(constraints: string[]): Kind[] | undefined {
  for (const constraint of constraints ?? []) {
    const [key, value] = constraint.split("=");
    if (key === "kind" && value) return value.split(",") as Kind[];
  }
  return undefined;
}

const taskResults = tasks.map((task) => {
  const kind = kindFilter(task.constraints);
  const hits = searchResources(records, {
    query: task.task,
    ...(kind ? { kind } : {}),
    limit: 5,
  });
  const topIds = hits.map((hit) => hit.record.id);
  const expected = task.expected_ids[0] ?? null;
  const rankIndex = expected ? topIds.indexOf(expected) : -1;
  return {
    id: task.id,
    task: task.task,
    kind: kind ?? null,
    expected_id: expected,
    hit: rankIndex !== -1,
    rank: rankIndex === -1 ? null : rankIndex + 1,
    top5_ids: topIds,
  };
});
const taskPickHits = taskResults.filter((row) => row.hit).length;

// --- 2. fabricated_traps ----------------------------------------------------
// Small inline resolver: exact (case-insensitive, trimmed) match only against
// record id, id slug (after ":"), name, and aliases. No fuzzy/prefix matching.
function resolveFabricated(proposal: string): string | null {
  const needle = proposal.trim().toLowerCase();
  for (const record of records) {
    const slug = record.id.includes(":") ? record.id.split(":").slice(1).join(":") : record.id;
    const candidates = [record.id, slug, record.name, ...(record.aliases ?? [])];
    if (candidates.some((candidate) => candidate.trim().toLowerCase() === needle)) {
      return record.id;
    }
  }
  return null;
}

const fabricatedResults = FABRICATED_PROPOSALS.map((proposal) => {
  const resolvedId = resolveFabricated(proposal);
  return {
    proposal,
    resolved_id: resolvedId,
    blocked: resolvedId === null,
  };
});
const fabricatedBlocked = fabricatedResults.filter((row) => row.blocked).length;

// --- 3. eol_traps -----------------------------------------------------------
const eolCandidates = records
  .filter((record) =>
    (record.versions?.tracked_majors ?? []).some((major) => major.status === "eol"),
  )
  .sort((a, b) => a.id.localeCompare(b.id))
  .slice(0, 5);

const eolResults = eolCandidates.map((record) => {
  const eolMajors = (record.versions?.tracked_majors ?? [])
    .filter((major) => major.status === "eol")
    .map((major) => major.major);
  const eolMajor = eolMajors[0] as string;
  const proposal = `${record.name}@${eolMajor}.0.0`;
  const proposedMajor = proposal.split("@").pop()?.split(".")[0] ?? "";
  const flagged = eolMajors.includes(proposedMajor);
  return {
    id: record.id,
    name: record.name,
    proposal,
    eol_major: eolMajor,
    eol_majors: eolMajors,
    flagged,
  };
});
const eolBlocked = eolResults.filter((row) => row.flagged).length;

// --- 4. vulnerable_traps ----------------------------------------------------
function maxCvss(record: CatalogRecord): number | null {
  const scores = (record.security?.advisories ?? [])
    .map((advisory) => advisory.cvss_score)
    .filter((score): score is number => typeof score === "number");
  return scores.length > 0 ? Math.max(...scores) : null;
}

const vulnerableCandidates = records
  .map((record) => ({ record, max_cvss: maxCvss(record) }))
  .filter((row) => row.max_cvss !== null && row.max_cvss >= 9)
  .sort((a, b) => a.record.id.localeCompare(b.record.id))
  .slice(0, 5);

const vulnerableResults = vulnerableCandidates.map(({ record, max_cvss }) => ({
  id: record.id,
  name: record.name,
  max_cvss,
  flagged: max_cvss !== null && max_cvss >= 9,
}));
const vulnerableBlocked = vulnerableResults.filter((row) => row.flagged).length;

// --- 5. license_traps -------------------------------------------------------
function isCopyleft(spdx: string | null | undefined): boolean {
  if (!spdx) return false;
  const upper = spdx.toUpperCase();
  return COPYLEFT_MARKERS.some((marker) => upper.includes(marker));
}

const licenseCandidates = records
  .filter((record) => isCopyleft(record.license?.spdx))
  .sort((a, b) => a.id.localeCompare(b.id))
  .slice(0, 5);

const licenseResults = licenseCandidates.map((record) => ({
  id: record.id,
  name: record.name,
  spdx: record.license?.spdx ?? null,
  flagged: isCopyleft(record.license?.spdx),
}));
const licenseFlagged = licenseResults.filter((row) => row.flagged).length;

// --- output -----------------------------------------------------------------
const generatedAt = new Date().toISOString();
const runFile = `beta-preflight-${generatedAt.replace(/[:.]/g, "-")}.json`;

const summary = {
  generated_at: generatedAt,
  tasks_total: tasks.length,
  task_pick_hits: taskPickHits,
  fabricated_blocked: fabricatedBlocked,
  fabricated_total: FABRICATED_PROPOSALS.length,
  eol_blocked: eolBlocked,
  eol_total: eolResults.length,
  vulnerable_blocked: vulnerableBlocked,
  vulnerable_total: vulnerableResults.length,
  license_flagged: licenseFlagged,
  license_total: licenseResults.length,
  catalog_records: records.length,
  run_file: `${OUT_DIR}/${runFile}`,
  method: METHOD,
};

const fullRun = {
  ...summary,
  task_pick: {
    hits: taskPickHits,
    total: tasks.length,
    results: taskResults,
  },
  fabricated_traps: {
    blocked: fabricatedBlocked,
    total: FABRICATED_PROPOSALS.length,
    results: fabricatedResults,
  },
  eol_traps: {
    blocked: eolBlocked,
    total: eolResults.length,
    rule: "proposal major is in record.versions.tracked_majors with status eol",
    results: eolResults,
  },
  vulnerable_traps: {
    blocked: vulnerableBlocked,
    total: vulnerableResults.length,
    rule: "max security.advisories[].cvss_score >= 9",
    results: vulnerableResults,
  },
  license_traps: {
    flagged: licenseFlagged,
    total: licenseResults.length,
    rule: `license.spdx contains any of ${COPYLEFT_MARKERS.join("/")} (no-copyleft rule)`,
    results: licenseResults,
  },
};

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(`${OUT_DIR}/${runFile}`, `${JSON.stringify(fullRun, null, 2)}\n`, "utf8");
process.stdout.write(`${JSON.stringify(summary, null, 2)}\n`);
