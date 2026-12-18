#!/usr/bin/env node
/**
 * Catalog quality gate.
 *
 * Schema validation proves shape, not sense. This checks the cross-record
 * facts a schema cannot: alias collisions, evidence references that point at
 * nothing, relationships to missing IDs, taxonomy drift, and stale membership.
 *
 * Errors fail the run. Warnings are printed and counted.
 *
 * Usage: npm run check:data
 */
import { existsSync, readFileSync } from "node:fs";
import type {
  CatalogRecord,
  CollectionManifest,
  PlaybookManifest,
} from "@toolchain-run/catalog-schema/types";

type TaxonomyIndex = {
  categories: { slug: string; subcategories: { slug: string; resource_ids: string[] }[] }[];
};

const read = <T>(path: string): T => JSON.parse(readFileSync(path, "utf8")) as T;

const records = read<CatalogRecord[]>("generated/catalog.json");
const taxonomy = read<TaxonomyIndex>("generated/indexes/categories.json");
const collections = read<CollectionManifest[]>("generated/indexes/collections.json");
const playbooks = read<PlaybookManifest[]>("generated/indexes/playbooks.json");

const errors: string[] = [];
const warnings: string[] = [];

const byId = new Map(records.map((record) => [record.id, record]));
const evidenceIds = (record: CatalogRecord) =>
  new Set((record.evidence ?? []).map((item) => item.id));

// Aliases are lookup keys: two records claiming one alias makes resolution a coin flip.
const aliasOwners = new Map<string, string[]>();
for (const record of records) {
  for (const alias of [record.id, ...(record.aliases ?? [])]) {
    const key = alias.trim().toLowerCase();
    aliasOwners.set(key, [...(aliasOwners.get(key) ?? []), record.id]);
  }
}
for (const [alias, owners] of aliasOwners) {
  if (new Set(owners).size > 1) {
    errors.push(`alias collision "${alias}": ${[...new Set(owners)].join(", ")}`);
  }
}

const subcategoriesByCategory = new Map(
  taxonomy.categories.map(
    (category) => [category.slug, new Set(category.subcategories.map((sub) => sub.slug))] as const,
  ),
);
const subcategoryCount = new Map<string, number>();
for (const record of records) {
  if (record.subcategory) {
    subcategoryCount.set(record.subcategory, (subcategoryCount.get(record.subcategory) ?? 0) + 1);
    const allowed = record.primary_category
      ? subcategoriesByCategory.get(record.primary_category)
      : undefined;
    if (!allowed?.has(record.subcategory)) {
      errors.push(
        `${record.id}: unknown subcategory "${record.subcategory}" under "${record.primary_category}"`,
      );
    }
  }

  const known = evidenceIds(record);
  const referenced = [
    ...(record.license?.evidence_ids ?? []),
    ...(record.pricing?.evidence_ids ?? []),
    ...(record.pricing?.cost_checkpoints?.evidence_ids ?? []),
    ...(record.fit?.use_when ?? []),
    ...(record.fit?.avoid_when ?? []),
    ...(record.fit?.tradeoffs ?? []),
    ...(record.profile?.capabilities ?? []),
    ...(record.capabilities ?? []).map((c) => c.evidence_id),
    ...(record.decision_events ?? []).map((e) => e.evidence_id),
    ...(record.fit?.runtime_constraints ?? []).map((c) => c.evidence_id),
  ].flatMap((item) => (typeof item === "string" ? [item] : (item.evidence_ids ?? [])));
  for (const edge of record.relationships ?? []) {
    referenced.push(...(edge.evidence_ids ?? []));
    if (!byId.has(edge.target_id)) {
      errors.push(`${record.id}: relationship target missing "${edge.target_id}"`);
    }
  }
  for (const id of new Set(referenced)) {
    if (!known.has(id)) errors.push(`${record.id}: referenced evidence "${id}" not in record`);
  }
  for (const item of record.evidence ?? []) {
    if (!/^https?:\/\//.test(item.source_url)) {
      errors.push(`${record.id}: evidence ${item.id} has non-HTTP source "${item.source_url}"`);
    }
  }
  const interval = record.verification?.review_interval_days;
  if (interval !== undefined && (interval < 30 || interval > 365)) {
    errors.push(`${record.id}: review interval ${interval} outside 30-365`);
  }
  for (const major of record.versions?.tracked_majors ?? []) {
    if (major.status !== "current" && !major.snapshot_path) {
      warnings.push(`${record.id}: ${major.major} is ${major.status} without a version delta`);
    }
  }
  const recVer = record.versions?.recommended_version;
  if (typeof recVer === "string" && /[\s;()]/.test(recVer.trim())) {
    warnings.push(
      `${record.id}: prose recommended_version "${recVer}" is not a machine-parseable SemVer pin`,
    );
  }
  if ((record.relationships ?? []).length === 0) warnings.push(`${record.id}: no relationships`);
  // subcategoryCount is a running tally inside this loop, so the sole-record
  // check must run after the loop against final counts (see below).
}

// Final-count sole-record pass: a subcategory with exactly one record overall
// is a real thin spot; the first record seen in a healthy subcategory is not.
for (const record of records) {
  if (record.subcategory && subcategoryCount.get(record.subcategory) === 1) {
    warnings.push(`${record.id}: sole record in "${record.subcategory}"`);
  }
}

for (const collection of collections) {
  for (const member of collection.members) {
    if (!byId.has(member.id)) {
      errors.push(`collection ${collection.slug}: member missing "${member.id}"`);
    }
  }
}
for (const playbook of playbooks) {
  for (const id of playbook.related_resource_ids ?? []) {
    if (!byId.has(id)) errors.push(`playbook ${playbook.slug}: related resource missing "${id}"`);
  }
}

for (const file of ["evals/queries.jsonl", "evals/tasks.jsonl"]) {
  if (!existsSync(file)) continue;
  for (const line of readFileSync(file, "utf8").split("\n")) {
    if (!line.trim()) continue;
    const query = JSON.parse(line) as { id: string; expected_ids?: string[] };
    for (const id of query.expected_ids ?? []) {
      if (!byId.has(id)) errors.push(`eval ${query.id}: expected ID missing "${id}"`);
    }
  }
}

// Docs-count drift guard: shipped counts live in these files, so stale
// numbers there fail the gate instead of quietly misleading agents.
// Static patterns catch yesterday's numbers; the dynamic checks compare
// stated counts against the live catalog/taxonomy so the NEXT growth wave
// fails here first instead of in a reader's head.
const docsStalePatterns: (string | RegExp)[] = [
  "288 verified",
  "2002 verified",
  "2002 canonical",
  "60-subcategory",
  "60 subcategories",
  "81-subcategory",
  "81 subcategories",
  /\b15 tools\b/,
  /\b17 tools\b/,
  /\b18 (read-only )?tools\b/,
  /\b5-tool\b/,
];
const expectedSubcategories = taxonomy.categories.reduce(
  (sum, category) => sum + category.subcategories.length,
  0,
);
const guardedFiles = [
  "README.md",
  "docs/plans/ROADMAP.md",
  "docs/README.md",
  "docs/getting-started.md",
  "docs/guides/mcp-and-agent-serving.md",
  "skills/catalog-research/SKILL.md",
  "apps/catalog-web/src/pages/DocsPage.tsx",
  "apps/catalog-web/src/pages/LandingPage.tsx",
  "apps/catalog-web/src/pages/PreparePage.tsx",
  "apps/mcp-server/src/skill.ts",
  "apps/mcp-server/src/contract.ts",
  "apps/mcp-server/src/register.ts",
  "scripts/prerender-seo.mjs",
  "scripts/new-entry.js",
];
for (const file of guardedFiles) {
  if (!existsSync(file)) continue;
  for (const [index, line] of readFileSync(file, "utf8").split("\n").entries()) {
    if (line.includes("archive/")) continue;
    for (const pattern of docsStalePatterns) {
      const hit = typeof pattern === "string" ? line.includes(pattern) : pattern.test(line);
      if (hit) errors.push(`docs drift ${file}:${index + 1}: stale count "${String(pattern)}"`);
    }
    const subHit = /(\d+)[- ]subcategor/.exec(line);
    if (subHit && Number(subHit[1]) !== expectedSubcategories) {
      errors.push(
        `docs drift ${file}:${index + 1}: states ${subHit[1]} subcategories, taxonomy has ${expectedSubcategories}`,
      );
    }
    if (file === "README.md") {
      const countHit =
        /\*\*(\d+)\*\* verified Markdown profiles/.exec(line) ?? /all (\d+) records\./.exec(line);
      if (countHit && Number(countHit[1]) !== records.length) {
        errors.push(
          `docs drift ${file}:${index + 1}: states ${countHit[1]} records, catalog has ${records.length}`,
        );
      }
    }
  }
}

// Coverage metrics: printed every run so backfill waves (spec, maintainer,
// relationships, pricing tiers, versions, licenses) show up as numbers
// moving, not vibes. Counts only; gates above stay the source of truth.
const coverage = {
  no_spec: records.filter((r) => !r.spec).length,
  no_maintainer: records.filter((r) => !r.maintainer).length,
  no_relationships: records.filter((r) => (r.relationships ?? []).length === 0).length,
  license_unknown: records.filter((r) => !r.license?.spdx).length,
  version_unpinned: records.filter(
    (r) => (r.versions?.scheme ?? "") !== "unversioned" && !r.versions?.latest_stable,
  ).length,
  pricing_unknown: records.filter((r) => !r.pricing?.model || r.pricing.model === "unknown").length,
  pricing_no_tiers: records.filter(
    (r) =>
      ["paid", "freemium", "usage_based", "enterprise"].includes(r.pricing?.model ?? "") &&
      !(r.pricing?.tiers ?? []).length,
  ).length,
};

process.stdout.write(`records ${records.length}, aliases ${aliasOwners.size}\n`);
for (const [key, value] of Object.entries(coverage)) {
  process.stdout.write(`coverage ${key.padEnd(18)} ${value}\n`);
}
process.stdout.write(`errors   ${errors.length}\n`);
for (const error of errors) process.stdout.write(`  ERROR ${error}\n`);
process.stdout.write(`warnings ${warnings.length}\n`);
for (const warning of warnings.slice(0, 10)) process.stdout.write(`  warn  ${warning}\n`);
if (warnings.length > 10) process.stdout.write(`  ... ${warnings.length - 10} more\n`);

if (errors.length > 0) process.exitCode = 1;
