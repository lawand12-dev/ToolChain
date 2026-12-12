#!/usr/bin/env node
/**
 * Prints compatibility graph integrity: dangling targets, one-way edges,
 * missing evidence, duplicates, and contradictory relations.
 *
 * Usage: npm run report:graph
 */
import { readFileSync } from "node:fs";
import type { CatalogRecord } from "@toolchain-run/catalog-schema/types";
import { graphHealth } from "../packages/catalog-core/src/graph-health.js";

const records = JSON.parse(readFileSync("generated/catalog.json", "utf8")) as CatalogRecord[];
const health = graphHealth(records);

const sample = (edges: { source_id: string; target_id: string; relation: string }[]) =>
  edges
    .slice(0, 5)
    .map((edge) => `${edge.source_id} -${edge.relation}-> ${edge.target_id}`)
    .join("\n    ");

const rows: [string, string][] = [
  ["records", String(health.records)],
  ["edges", String(health.edges)],
  ["by relation", JSON.stringify(health.by_relation)],
  ["by status", JSON.stringify(health.by_status)],
  ["dangling", `${health.dangling.length}\n    ${sample(health.dangling)}`],
  ["one-way", `${health.one_way.length}\n    ${sample(health.one_way)}`],
  ["without evidence", `${health.without_evidence.length}\n    ${sample(health.without_evidence)}`],
  ["duplicates", String(health.duplicates.length)],
  ["conflicts", String(health.conflicts.length)],
];
for (const [label, value] of rows) process.stdout.write(`${label.padEnd(18)} ${value}\n`);

if (health.dangling.length || health.conflicts.length) process.exitCode = 1;
