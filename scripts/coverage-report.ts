#!/usr/bin/env node
/**
 * Catalog coverage report: where more records or edges actually unlock
 * comparison. Run after `npm run build:catalog`.
 *
 * Usage: npm run report:coverage
 */
import { readFileSync } from "node:fs";

type Record = {
  id: string;
  kind: string;
  primary_category?: string | null;
  subcategory?: string | null;
  evidence?: unknown[];
  versions?: { tracked_majors?: unknown[] };
  profile?: { compatibility?: unknown[] };
  relationships?: unknown[];
  security?: unknown;
  _sections?: unknown[];
};

const records: Record[] = JSON.parse(readFileSync("generated/catalog.json", "utf8"));
const taxonomy = readFileSync("knowledge/taxonomy/categories.yaml", "utf8");
const subcategories = [...taxonomy.matchAll(/^ {6}- slug: (\S+)/gm)].map((match) => match[1] ?? "");

const counts = new Map<string, number>(subcategories.map((slug) => [slug, 0]));
for (const record of records) {
  const slug = record.subcategory;
  if (slug && counts.has(slug)) counts.set(slug, (counts.get(slug) ?? 0) + 1);
}

const buckets = {
  empty: [] as string[],
  single: [] as string[],
  pair: [] as string[],
  rich: [] as string[],
};
for (const [slug, count] of counts) {
  if (count === 0) buckets.empty.push(slug);
  else if (count === 1) buckets.single.push(slug);
  else if (count === 2) buckets.pair.push(slug);
  else buckets.rich.push(slug);
}

const edges = records.reduce(
  (total, record) =>
    total + (record.relationships?.length ?? record.profile?.compatibility?.length ?? 0),
  0,
);

const lines = [
  `records                ${records.length}`,
  `subcategories          ${subcategories.length}`,
  `  0 records            ${buckets.empty.length}`,
  `  1 record             ${buckets.single.length}`,
  `  2 records            ${buckets.pair.length}`,
  `  3+ records           ${buckets.rich.length}`,
  `compatibility edges    ${edges}`,
  `with evidence          ${records.filter((record) => record.evidence?.length).length}`,
  `with tracked majors    ${records.filter((record) => record.versions?.tracked_majors?.length).length}`,
  `with security block    ${records.filter((record) => Boolean(record.security)).length}`,
  `with sections          ${records.filter((record) => record._sections?.length).length}`,
  "",
  `next coverage win: add a second record in ${buckets.single.length} single-record subcategories`,
  `single-record subcats: ${buckets.single.join(", ")}`,
];

process.stdout.write(`${lines.join("\n")}\n`);
