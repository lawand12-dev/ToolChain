#!/usr/bin/env node
/**
 * Full referential, taxonomic, duplicate, redirect, collection, and content integrity checks.
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import type {
  CatalogRecord,
  CollectionManifest,
  RedirectsRegistry,
  TaxonomyRegistry,
} from "@toolchain-run/catalog-schema";
import {
  auditResourceLinks,
  CANONICAL_KINDS_V2,
  validateBrandAssets,
} from "@toolchain-run/catalog-schema";
import yaml from "js-yaml";
import { scanContentForInjection } from "./check-prompt-injection";

const TAXONOMY = "knowledge/taxonomy/categories.yaml";
const TAGS = "knowledge/taxonomy/tags.yaml";
const REDIRECTS = "knowledge/redirects.json";
const COLLECTIONS_DIR = "knowledge/collections";

const REQUIRED_SECTIONS = [
  "overview",
  "when-to-use",
  "when-to-avoid",
  "installation-and-setup",
  "configuration-and-usage",
  "limitations-and-trade-offs",
  "security-and-trust",
  "version-notes",
  "sources-and-unknowns",
];

export function normalizeUrl(u?: string | null): string | null {
  if (!u) return null;
  return u
    .trim()
    .toLowerCase()
    .replace(/\/+$/, "")
    .replace(/\.git$/, "")
    .replace(/\/+$/, "");
}

/**
 * Package identity used by the duplicate-repository rule: a record's
 * concrete package name, regardless of which field recorded it.
 * `spec.package_name` wins, then the npm/pypi/crates external ids.
 * Returns null when the record carries no package identity.
 */
export function packageIdentityKey(
  record: Pick<CatalogRecord, "spec" | "external_ids">,
): string | null {
  const raw =
    record.spec?.["package_name"] ??
    record.external_ids?.npm_package ??
    record.external_ids?.pypi_package ??
    record.external_ids?.crates_crate;
  if (typeof raw !== "string") return null;
  const trimmed = raw.trim().toLowerCase();
  return trimmed.length > 0 ? trimmed : null;
}

/**
 * Cross-record duplicate `links.repository` check.
 *
 * Distinct packages/products legitimately share one repository URL in
 * monorepos (aws-sdk-js-v3 packages, azure-sdk-for-js, DefinitelyTyped
 * `@types`, rollup/plugins, sentry-javascript, ...), so a shared
 * repository alone is only a warning. It is a problem only when the
 * records also share a non-null package identity
 * (`packageIdentityKey`) — a true duplicate-record suspect. When the
 * identity is unknown on either side we cannot prove duplication, so
 * it stays a warning.
 *
 * `skill:` records keep their historical exemption and are never
 * reported. The within-record duplicate-label rule (same canonical
 * URL under `documentation` and `repository` on one record) is
 * separate and unchanged: `auditResourceLinks` issues are problems.
 */
export function checkDuplicateRepositories(records: CatalogRecord[]): {
  problems: string[];
  warnings: string[];
} {
  const problems: string[] = [];
  const warnings: string[] = [];
  const byRepo = new Map<string, CatalogRecord[]>();
  for (const r of records) {
    if (r.id.startsWith("skill:")) continue;
    const repo = normalizeUrl(r.links?.repository);
    if (!repo) continue;
    byRepo.set(repo, [...(byRepo.get(repo) ?? []), r]);
  }
  for (const [repo, group] of byRepo) {
    for (let i = 0; i < group.length; i++) {
      for (let j = i + 1; j < group.length; j++) {
        const a = group[i];
        const b = group[j];
        if (!a || !b) continue;
        const aKey = packageIdentityKey(a);
        const bKey = packageIdentityKey(b);
        const detail = `duplicate repository URL "${repo}" between ${a.id} and ${b.id}`;
        if (aKey !== null && aKey === bKey) {
          problems.push(`${detail} (same package identity "${aKey}")`);
        } else {
          warnings.push(detail);
        }
      }
    }
  }
  return { problems, warnings };
}

function main(): void {
  const CATALOG = process.argv[2] ?? "generated/catalog.json";
  const records: CatalogRecord[] = JSON.parse(readFileSync(CATALOG, "utf8"));
  const taxonomy = yaml.load(readFileSync(TAXONOMY, "utf8")) as TaxonomyRegistry;
  const tagsFile = yaml.load(readFileSync(TAGS, "utf8")) as { tags: { slug: string }[] };
  const redirects = JSON.parse(readFileSync(REDIRECTS, "utf8")) as RedirectsRegistry;

  const problems: string[] = [];
  const warnings: string[] = [];
  const knownKinds = new Set<string>(CANONICAL_KINDS_V2);
  const knownCats = new Map(
    taxonomy.categories.map((c) => [c.slug, new Set(c.subcategories.map((s) => s.slug))]),
  );
  const knownTags = new Set(tagsFile.tags.map((t) => t.slug));

  const ids = new Set<string>();
  const kindById = new Map<string, string>();
  const seenPurls = new Map<string, string>();
  const seenMcpNames = new Map<string, string>();

  for (const r of records) {
    if (ids.has(r.id)) problems.push(`duplicate id: ${r.id}`);
    ids.add(r.id);
    kindById.set(r.id, r.kind);

    const purl = r.external_ids?.purl;
    if (purl) {
      if (seenPurls.has(purl))
        problems.push(`duplicate PURL "${purl}" between ${seenPurls.get(purl)} and ${r.id}`);
      seenPurls.set(purl, r.id);
    }

    const mcpName = r.external_ids?.mcp_registry_name;
    if (mcpName) {
      if (seenMcpNames.has(mcpName)) {
        problems.push(
          `duplicate mcp_registry_name "${mcpName}" between ${seenMcpNames.get(mcpName)} and ${r.id}`,
        );
      }
      seenMcpNames.set(mcpName, r.id);
    }
  }

  const duplicateRepositories = checkDuplicateRepositories(records);
  problems.push(...duplicateRepositories.problems);
  warnings.push(...duplicateRepositories.warnings);

  for (const r of records) {
    if (!knownKinds.has(r.kind)) problems.push(`${r.id}: non-canonical v2 kind "${r.kind}"`);

    const subSet = r.primary_category ? knownCats.get(r.primary_category) : undefined;
    if (!subSet) {
      problems.push(`${r.id}: unknown primary_category "${r.primary_category}"`);
    } else if (!r.subcategory || !subSet.has(r.subcategory)) {
      problems.push(
        `${r.id}: unknown subcategory "${r.subcategory}" under "${r.primary_category}"`,
      );
    }

    for (const t of r.tags ?? []) {
      if (!knownTags.has(t))
        problems.push(`${r.id}: uncontrolled tag "${t}" (add to knowledge/taxonomy/tags.yaml)`);
    }

    const evIds = new Set((r.evidence ?? []).map((e) => e.id));
    const refs = [
      ...(r.license?.evidence_ids ?? []),
      ...(r.pricing?.evidence_ids ?? []),
      ...(r.fit?.use_when ?? []).flatMap((f) => f.evidence_ids),
      ...(r.fit?.avoid_when ?? []).flatMap((f) => f.evidence_ids),
      ...(r.fit?.tradeoffs ?? []).flatMap((f) => f.evidence_ids),
      ...(r.profile?.capabilities ?? []).flatMap((c) => c.evidence_ids ?? []),
      ...(r.relationships ?? []).flatMap((c) => c.evidence_ids),
    ];
    for (const ref of refs) {
      if (!evIds.has(ref)) problems.push(`${r.id}: evidence ref "${ref}" not found in evidence[]`);
    }

    for (const rel of r.relationships ?? []) {
      if (!ids.has(rel.target_id)) {
        problems.push(`${r.id}: relationship target_id "${rel.target_id}" does not exist`);
      } else if (rel.relation === "controlled_by_mcp") {
        if (!rel.target_id.startsWith("mcp:") || kindById.get(rel.target_id) !== "mcp_server") {
          problems.push(
            `${r.id}: controlled_by_mcp target "${rel.target_id}" must be a valid mcp:* mcp_server record`,
          );
        }
      }
    }

    const accessMcpId = r.agent_access?.mcp_server_id;
    if (accessMcpId) {
      if (!ids.has(accessMcpId) || kindById.get(accessMcpId) !== "mcp_server") {
        problems.push(
          `${r.id}: agent_access.mcp_server_id "${accessMcpId}" must reference an existing mcp_server record`,
        );
      } else if (
        !(r.relationships ?? []).some(
          (rel) => rel.relation === "controlled_by_mcp" && rel.target_id === accessMcpId,
        )
      ) {
        problems.push(
          `${r.id}: agent_access.mcp_server_id "${accessMcpId}" must mirror a controlled_by_mcp relationship edge`,
        );
      }
    }

    if (r.target_ecosystems && r.target_ecosystems.length > 0) {
      const ecos = new Set(r.target_ecosystems);
      if (r.external_ids?.crates_crate && !ecos.has("rust") && !ecos.has("polyglot")) {
        problems.push(
          `${r.id}: external_ids.crates_crate requires "rust" or "polyglot" in target_ecosystems`,
        );
      }
      if (
        r.external_ids?.npm_package &&
        !ecos.has("javascript-typescript") &&
        !ecos.has("polyglot")
      ) {
        problems.push(
          `${r.id}: external_ids.npm_package requires "javascript-typescript" or "polyglot" in target_ecosystems`,
        );
      }
      if (r.external_ids?.pypi_package && !ecos.has("python") && !ecos.has("polyglot")) {
        problems.push(
          `${r.id}: external_ids.pypi_package requires "python" or "polyglot" in target_ecosystems`,
        );
      }
    }

    const positiveTargets = new Set(
      (r.relationships ?? [])
        .filter((rel) => rel.relation === "works_with" || rel.relation === "integrates_with")
        .map((rel) => rel.target_id),
    );
    for (const rel of r.relationships ?? []) {
      if (
        rel.relation === "incompatible_with" &&
        positiveTargets.has(rel.target_id) &&
        rel.status !== "disputed" &&
        !rel.source_version_range &&
        !rel.target_version_range
      ) {
        problems.push(
          `${r.id}: contradictory unscoped incompatible_with and positive edge to "${rel.target_id}" without version range or disputed status`,
        );
      }
    }

    for (const linkIssue of auditResourceLinks(r)) {
      problems.push(`${r.id}: ${linkIssue.detail}`);
    }

    const sectionNames = new Set((r._sections ?? []).map((s) => s.name));
    for (const reqSec of REQUIRED_SECTIONS) {
      if (!sectionNames.has(reqSec))
        problems.push(`${r.id}: missing required H2 section "## ${reqSec}"`);
    }

    const hits = scanContentForInjection(r._body ?? "");
    for (const h of hits) problems.push(`${r.id}: prompt-injection check failed (${h})`);
  }

  for (const red of redirects.redirects) {
    if (!ids.has(red.to_id)) {
      problems.push(`redirects.json: target to_id "${red.to_id}" does not exist`);
    }
    if (red.from_id && ids.has(red.from_id)) {
      problems.push(`redirects.json: from_id "${red.from_id}" collides with active canonical id`);
    }
  }

  if (existsSync(COLLECTIONS_DIR)) {
    for (const file of readdirSync(COLLECTIONS_DIR).filter((f) => f.endsWith(".yaml"))) {
      const col = yaml.load(
        readFileSync(join(COLLECTIONS_DIR, file), "utf8"),
      ) as CollectionManifest;
      for (const m of col.members) {
        if (!ids.has(m.id)) problems.push(`collection ${col.slug}: unknown member id "${m.id}"`);
      }
    }
  }

  const PLAYBOOKS_INDEX = "generated/indexes/playbooks.json";
  if (existsSync(PLAYBOOKS_INDEX)) {
    const playbooks = JSON.parse(readFileSync(PLAYBOOKS_INDEX, "utf8")) as {
      slug: string;
      related_resource_ids: string[];
      body?: string;
    }[];
    for (const pb of playbooks) {
      for (const rid of pb.related_resource_ids) {
        if (!ids.has(rid))
          problems.push(`playbook ${pb.slug}: unknown related_resource_id "${rid}"`);
      }
      const hits = scanContentForInjection(pb.body ?? "");
      for (const h of hits)
        problems.push(`playbook ${pb.slug}: prompt-injection check failed (${h})`);
    }
  }

  const BRAND_ICONS_FILE = "knowledge/brand-icons.json";
  if (existsSync(BRAND_ICONS_FILE)) {
    const brandJson = JSON.parse(readFileSync(BRAND_ICONS_FILE, "utf8")) as {
      icons?: Record<string, unknown>;
    };
    const brandVal = validateBrandAssets(brandJson);
    if (!brandVal.valid) {
      for (const err of brandVal.errors) {
        problems.push(`brand-icons.json: ${err.path}: ${err.message}`);
      }
    }
    for (const iconId of Object.keys(brandJson.icons ?? {})) {
      if (!ids.has(iconId)) {
        problems.push(`brand-icons.json: orphan asset key "${iconId}" does not exist in catalog`);
      }
    }
  }

  for (const extraFile of ["AGENTS.md", "skills/catalog-research/SKILL.md"]) {
    if (!existsSync(extraFile)) continue;
    const hits = scanContentForInjection(readFileSync(extraFile, "utf8"));
    for (const h of hits) problems.push(`${extraFile}: prompt-injection check failed (${h})`);
  }

  if (warnings.length > 0) {
    process.stdout.write(
      `${warnings.length} duplicate-repository warning(s) (non-failing; distinct packages may share a monorepo repository):\n`,
    );
    for (const w of warnings) process.stdout.write(`  - ${w}\n`);
  }

  if (problems.length > 0) {
    process.stderr.write(`${problems.length} reference/integrity problem(s):\n`);
    for (const p of problems) process.stderr.write(`  - ${p}\n`);
    process.exit(1);
  }

  process.stdout.write(
    `Reference, taxonomy, duplicate, redirect, collection, and security checks OK for ${records.length} records\n`,
  );
}

const invokedPath = process.argv[1] ? resolve(process.argv[1]) : "";
if (invokedPath && invokedPath === resolve(fileURLToPath(import.meta.url))) {
  main();
}
