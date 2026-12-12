#!/usr/bin/env node
/**
 * Task-level eval: is a retrieved payload enough to make a decision?
 *
 * Retrieval recall only proves the right record appeared. This runs each task
 * through the same tools an agent would call (search, then a summary or full
 * fetch) and measures which required decision facts actually survived at each
 * summary depth, plus the token cost of getting them.
 *
 * Deterministic by design: no model in the loop, no judged prose. A fact counts
 * only when the field is present and non-empty.
 *
 * Usage: npx tsx scripts/eval-tasks.ts [--verbose]
 */
import { readFileSync } from "node:fs";
import { openCatalog } from "@toolchain-run/catalog-store-sqlite";
import { sqliteSource } from "../apps/mcp-server/src/source-sqlite.js";
import type { SearchArgs } from "../apps/mcp-server/src/tools.js";
import { getResource, searchResources } from "../apps/mcp-server/src/tools.js";

type Task = {
  id: string;
  task: string;
  constraints: string[];
  expected_ids: string[];
  required_paths: string[];
};

const MIN_RECALL = Number(process.env["EVAL_MIN_RECALL"] ?? 0.9);
const MIN_COVERAGE = Number(process.env["EVAL_MIN_COVERAGE"] ?? 0.9);
const verbose = process.argv.includes("--verbose");

const tasks: Task[] = readFileSync("evals/tasks.jsonl", "utf8")
  .split("\n")
  .filter((line) => line.trim())
  .map((line) => JSON.parse(line) as Task);

const source = sqliteSource(openCatalog("generated/catalog.sqlite"));
const bytes = (value: unknown) => Buffer.byteLength(JSON.stringify(value), "utf8");
const tokens = (value: unknown) => Math.ceil(bytes(value) / 4);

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

function readPath(record: unknown, path: string): unknown {
  return path.split(".").reduce<unknown>((acc, key) => {
    if (acc && typeof acc === "object" && Object.hasOwn(acc, key)) {
      return (acc as Record<string, unknown>)[key];
    }
    return null;
  }, record);
}

function present(value: unknown): boolean {
  if (value === null || value === undefined || value === "") return false;
  if (Array.isArray(value)) return value.length > 0;
  if (typeof value === "object") return Object.keys(value as object).length > 0;
  return true;
}

type Row = {
  id: string;
  rank: number | null;
  facts: number;
  total: number;
  tokens: number;
};

const rows: Row[] = [];
for (const task of tasks) {
  const result = searchResources(source, {
    query: task.task,
    limit: 5,
    ...filtersFor(task.constraints),
  });
  const ids = result.items.map((item) => item.id);
  const index = ids.findIndex((id) => task.expected_ids.includes(id));
  const rank = index === -1 ? null : index + 1;
  const chosen = rank === null ? (ids[0] ?? null) : (ids[index] as string);

  const summary = chosen ? getResource(source, chosen, { detail: "summary" }) : {};
  const facts = task.required_paths.filter((path) => present(readPath(summary, path))).length;

  rows.push({
    id: task.id,
    rank,
    facts,
    total: task.required_paths.length,
    tokens: tokens(result) + tokens(summary),
  });
}

const hits = rows.filter((row) => row.rank !== null);
const recall = hits.length / rows.length;
const paths = rows.reduce((sum, row) => sum + row.total, 0);
const facts = rows.reduce((sum, row) => sum + row.facts, 0);
const cost = rows.reduce((sum, row) => sum + row.tokens, 0);
const coverage = paths ? facts / paths : 0;
const perK = (facts: number, cost: number) => (cost ? ((facts / cost) * 1000).toFixed(2) : "0");

for (const row of rows) {
  if (verbose || row.rank === null) {
    process.stdout.write(
      `${row.id} ${row.rank === null ? "MISS" : `rank ${row.rank}`} ${row.facts}/${row.total} facts ~${row.tokens} tok\n`,
    );
  }
}

process.stdout.write(
  [
    `tasks               ${rows.length}`,
    `recall@5            ${(recall * 100).toFixed(1)}% (${hits.length}/${rows.length})`,
    `fact coverage       ${(coverage * 100).toFixed(1)}% (${facts}/${paths}) ~${cost} tok, ${perK(facts, cost)} facts/1k`,
    `gates               recall >= ${(MIN_RECALL * 100).toFixed(0)}%, coverage >= ${(MIN_COVERAGE * 100).toFixed(0)}%`,
    "",
  ].join("\n"),
);

if (recall < MIN_RECALL || coverage < MIN_COVERAGE) process.exitCode = 1;
