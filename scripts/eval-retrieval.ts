#!/usr/bin/env node
/**
 * Frozen retrieval evaluation. Runs evals/queries.jsonl against the catalog,
 * writes evals/runs/<id>.json, prints Recall@5, MRR, and the token cost of
 * answering each query the way an agent would.
 *
 * Ranking comes from the same `searchResources` shaper the MCP server uses, so
 * this measures the shipped agent payload, not a separate code path. Honest
 * baseline: no claim of improvement; compare with/without catalog separately.
 *
 * Usage: npx tsx scripts/eval-retrieval.ts [dbPath] [--verbose]
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { openCatalog } from "@toolchain-run/catalog-store-sqlite";
import { sqliteSource } from "../apps/mcp-server/src/source-sqlite.js";
import type { SearchArgs } from "../apps/mcp-server/src/tools.js";
import { getResource, searchResources } from "../apps/mcp-server/src/tools.js";

const args = process.argv.slice(2).filter((arg) => !arg.startsWith("--"));
const DB = args[0] ?? "generated/catalog.sqlite";
const QUERIES = "evals/queries.jsonl";
const OUT = "evals/runs";
const MIN_RECALL = Number(process.env["EVAL_MIN_RECALL"] ?? 0.95);
const verbose = process.argv.includes("--verbose");

type Query = {
  id: string;
  task: string;
  constraints: string[];
  expected_tools: string[];
  expected_ids?: string[];
};

type Judgment = {
  query_id: string;
  agent: string;
  run_id: string;
  judgment: string;
  unknowns_preserved: boolean;
};
const judgments: Judgment[] = existsSync("evals/judgments.jsonl")
  ? readFileSync("evals/judgments.jsonl", "utf8")
      .split("\n")
      .filter(Boolean)
      .map((line) => JSON.parse(line) as Judgment)
  : [];
const judgmentFor = new Map(judgments.map((item) => [item.query_id, item]));

const queries: Query[] = readFileSync(QUERIES, "utf8")
  .split("\n")
  .filter(Boolean)
  .map((line) => JSON.parse(line) as Query);
const catalog = openCatalog(DB);
const source = sqliteSource(catalog);
const knownIds = new Set(source.records.map((record) => record.id));
const bytes = (value: unknown) => Buffer.byteLength(JSON.stringify(value), "utf8");
const tokens = (value: unknown) => Math.ceil(bytes(value) / 4);

function norm(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "");
}

/** Name/id match kept from the frozen baseline so old expectations still score. */
function matchName(record: { id: string; name: string }, expected: string): boolean {
  const e = norm(expected);
  return (
    norm(record.id).includes(e) ||
    norm(record.name).includes(e) ||
    norm(record.id)
      .replace(/^[a-z]+-/, "")
      .includes(e)
  );
}

/** Translate `kind=x`, `category=x`, `subcategory=x` constraints into filters. */
function filtersFor(constraints: string[]): Partial<SearchArgs> {
  const filters: Partial<SearchArgs> = {};
  for (const constraint of constraints) {
    const [key, value] = constraint.split("=");
    if (!value) continue;
    if (key === "kind") filters.kind = value.split(",");
    if (key === "category") filters.category = value;
    if (key === "subcategory") filters.subcategory = value;
  }
  return filters;
}

let recallSum = 0;
let mrrSum = 0;
let counted = 0;
const costs: number[] = [];
const misses: { id: string; returned: string[]; expected: string[] }[] = [];
const stale: { id: string; missing: string[] }[] = [];
const runId = `run-${new Date().toISOString().replace(/[:.]/g, "-")}`;
const detail: unknown[] = [];

for (const query of queries) {
  const result = searchResources(source, {
    query: query.task,
    limit: 5,
    ...filtersFor(query.constraints),
  });
  const returned = result.items.map((item) => item.id);

  const missingIds = (query.expected_ids ?? []).filter((id) => !knownIds.has(id));
  if (missingIds.length > 0) stale.push({ id: query.id, missing: missingIds });

  const expected = query.expected_tools;
  const expectedIds = query.expected_ids ?? [];
  // Canonical IDs are the contract; tool-name matching only serves legacy rows.
  const matches = (id: string): boolean => {
    if (expectedIds.length > 0) return expectedIds.includes(id);
    const record = source.records.find((candidate) => candidate.id === id);
    return record ? expected.some((name) => matchName(record, name)) : false;
  };
  const rank = returned.findIndex(matches);
  const rankAt = rank === -1 ? null : rank + 1;

  if (expected.length > 0 || expectedIds.length > 0) {
    counted++;
    const total = expectedIds.length > 0 ? expectedIds.length : expected.length;
    const hits =
      expectedIds.length > 0
        ? expectedIds.filter((id) => returned.includes(id)).length
        : expected.filter((name) =>
            returned.some((id) => {
              const record = source.records.find((candidate) => candidate.id === id);
              return record ? matchName(record, name) : false;
            }),
          ).length;
    recallSum += hits / total;
    mrrSum += rankAt === null ? 0 : 1 / rankAt;
    if (rankAt === null)
      misses.push({
        id: query.id,
        returned,
        expected: expectedIds.length ? expectedIds : expected,
      });
  }

  let cost = tokens(result);
  let unknownsExposed = false;
  if (rankAt !== null) {
    const id = returned[rank - 1] ?? "";
    const summary = getResource(source, id, { detail: "summary" });
    cost += tokens(summary);
    unknownsExposed = "unknowns" in summary && Array.isArray(summary.unknowns);
  }
  costs.push(cost);
  const judgment = judgmentFor.get(query.id);

  detail.push({
    id: query.id,
    returned,
    expected,
    expected_ids: expectedIds,
    rank: rankAt,
    tokens_est: cost,
    unknowns_exposed: unknownsExposed,
    judgment: judgment ? { judgment: judgment.judgment, run_id: judgment.run_id } : null,
  });
}

const recall = counted ? recallSum / counted : null;
const mrr = counted ? mrrSum / counted : null;
const average = costs.length
  ? Math.round(costs.reduce((sum, value) => sum + value, 0) / costs.length)
  : 0;
const sorted = [...costs].sort((a, b) => a - b);
const p95 = sorted.length
  ? sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * 0.95))]
  : 0;

const summary = {
  run_id: runId,
  queries: queries.length,
  with_expectations: counted,
  judged: judgments.length,
  recall_at_5: recall === null ? null : +recall.toFixed(3),
  mrr: mrr === null ? null : +mrr.toFixed(3),
  tokens_per_query_avg: average,
  tokens_per_query_p95: p95,
  note: "Honest baseline. Not a claim of improvement. expected_tools may reference records not in this small catalog.",
};

if (!existsSync(OUT)) mkdirSync(OUT, { recursive: true });
writeFileSync(`${OUT}/${runId}.json`, JSON.stringify({ summary, detail }, null, 2));
catalog.db.close();

for (const miss of misses) {
  process.stdout.write(
    `${miss.id} MISS expected ${miss.expected.join(", ")} got ${miss.returned.join(", ")}\n`,
  );
}
for (const item of stale) {
  process.stdout.write(
    `${item.id} expected IDs missing from catalog: ${item.missing.join(", ")}\n`,
  );
}
if (verbose) {
  for (const row of detail as { id: string; rank: number | null; tokens_est: number }[]) {
    process.stdout.write(
      `${row.id} ${row.rank === null ? "MISS" : `rank ${row.rank}`} ~${row.tokens_est} tok\n`,
    );
  }
}
process.stdout.write(`${JSON.stringify(summary, null, 2)}\n`);

if ((recall ?? 0) < MIN_RECALL || stale.length > 0) process.exitCode = 1;
