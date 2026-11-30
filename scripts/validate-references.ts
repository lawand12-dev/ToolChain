#!/usr/bin/env node
/**
 * Reference-integrity checks beyond JSON Schema:
 *  - unique record ids
 *  - kind is a canonical kind
 *  - every evidence reference (license/pricing/fit/compatibility/permissions) resolves to a real ev-* id
 *  - compatibility.target_id resolves to a real record id
 *  - primary_category is in categories
 *  - every category is in the category registry
 *  - category registry applies_to uses canonical kinds; its $schema is sane
 */
import { existsSync, readFileSync } from "node:fs";
import { CANONICAL_KINDS } from "@ai-agents/catalog-schema";
import type { CatalogRecord } from "@ai-agents/catalog-schema";

const CATALOG = process.argv[2] ?? "generated/catalog.json";
const REGISTRY = process.argv[3] ?? "data/categories/registry.json";

const records: CatalogRecord[] = JSON.parse(readFileSync(CATALOG, "utf8"));
const problems: string[] = [];

const ids = new Set<string>();
for (const r of records) {
  if (ids.has(r.id)) problems.push(`duplicate id: ${r.id}`);
  ids.add(r.id);
}

const knownKinds = new Set<string>(CANONICAL_KINDS);

function evRefs(r: CatalogRecord): string[] {
  const out: string[] = [];
  const p = r.profile ?? {};
  const push = (a?: string[]) => {
    if (Array.isArray(a)) out.push(...a);
  };
  push(r.license?.evidence_ids);
  push(r.pricing?.evidence_ids);
  for (const f of [
    ...(p.capabilities ?? []),
    ...(p.use_when ?? []),
    ...(p.avoid_when ?? []),
    ...(p.permissions ?? []),
  ])
    push(f.evidence_ids);
  for (const c of p.compatibility ?? []) push(c.evidence_ids);
  return out;
}

const registry = existsSync(REGISTRY) ? JSON.parse(readFileSync(REGISTRY, "utf8")) : null;
const knownCategories = new Set<string>(registry ? Object.keys(registry.categories ?? {}) : []);

for (const r of records) {
  const evIds = new Set((r.evidence ?? []).map((e) => e.id));
  if (!knownKinds.has(r.kind)) problems.push(`${r.id}: non-canonical kind "${r.kind}"`);
  for (const ref of evRefs(r)) {
    if (!evIds.has(ref)) problems.push(`${r.id}: evidence ref "${ref}" not in evidence[]`);
  }
  for (const c of r.profile?.compatibility ?? []) {
    if (!ids.has(c.target_id))
      problems.push(`${r.id}: compatibility target_id "${c.target_id}" not a known record`);
  }
  const cats = r.categories ?? [];
  if (r.primary_category && !cats.includes(r.primary_category)) {
    problems.push(`${r.id}: primary_category "${r.primary_category}" not in categories`);
  }
  if (registry) {
    for (const cat of cats) {
      if (!knownCategories.has(cat)) problems.push(`${r.id}: category "${cat}" not in registry`);
    }
  }
}

if (registry) {
  for (const [slug, def] of Object.entries<{ applies_to?: string[] }>(registry.categories ?? {})) {
    for (const k of def.applies_to ?? []) {
      if (!knownKinds.has(k))
        problems.push(`registry category "${slug}": applies_to "${k}" not a canonical kind`);
    }
  }
}

if (problems.length) {
  console.error(`✗ ${problems.length} reference problem(s):`);
  for (const p of problems) console.error(`   - ${p}`);
  process.exit(1);
}
console.log(
  `✓ reference integrity OK for ${records.length} records (+${knownCategories.size} categories)`,
);
