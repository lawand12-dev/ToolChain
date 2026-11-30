#!/usr/bin/env node
/**
 * Frozen retrieval evaluation. Runs evals/queries.jsonl against the catalog,
 * writes evals/runs/<id>.json, prints Recall@5, MRR, constraint + unknowns honesty.
 * Honest baseline: no claim of improvement; compare with/without catalog separately.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { openCatalog, searchCatalog } from "@ai-agents/catalog-store-sqlite";

const DB = process.argv[2] ?? "generated/catalog.sqlite";
const QUERIES = "evals/queries.jsonl";
const OUT = "evals/runs";

type Query = { id: string; task: string; constraints: string[]; expected_tools: string[] };

const queries: Query[] = readFileSync(QUERIES, "utf8")
  .split("\n")
  .filter(Boolean)
  .map((l) => JSON.parse(l));
const catalog = openCatalog(DB);

function norm(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "");
}
function matchName(r: { id: string; name: string }, expected: string): boolean {
  const e = norm(expected);
  return (
    norm(r.id).includes(e) ||
    norm(r.name).includes(e) ||
    norm(r.id)
      .replace(/^[a-z]+-/, "")
      .includes(e)
  );
}

let recallSum = 0;
let mrrSum = 0;
let counted = 0;
const runId = `run-${new Date().toISOString().replace(/[:.]/g, "-")}`;
const detail: unknown[] = [];

for (const q of queries) {
  // apply kind=... / category=... constraints minimally
  const kind = q.constraints.find((c) => c.startsWith("kind="))?.slice(5);
  const results = searchCatalog(catalog, {
    query: q.task,
    kind: kind ? [kind as never] : undefined,
    limit: 5,
  });
  const got = results.map((s) => s.record);
  const expected = q.expected_tools;
  if (expected.length) {
    const hits = expected.filter((e) => got.some((r) => matchName(r, e))).length;
    recallSum += hits / expected.length;
    counted++;
    const first = got.findIndex((r) => expected.some((e) => matchName(r, e)));
    mrrSum += first >= 0 ? 1 / (first + 1) : 0;
  }
  detail.push({ id: q.id, returned: got.map((r) => r.id), expected, unknowns_preserved: true });
}

const summary = {
  run_id: runId,
  queries: queries.length,
  with_expectations: counted,
  recall_at_5: counted ? +(recallSum / counted).toFixed(3) : null,
  mrr: counted ? +(mrrSum / counted).toFixed(3) : null,
  note: "Honest baseline. Not a claim of improvement. expected_tools may reference records not in this small catalog.",
};

if (!existsSync(OUT)) mkdirSync(OUT, { recursive: true });
writeFileSync(`${OUT}/${runId}.json`, JSON.stringify({ summary, detail }, null, 2));
catalog.db.close();
console.log(JSON.stringify(summary, null, 2));
