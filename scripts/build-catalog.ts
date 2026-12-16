#!/usr/bin/env node
/**
 * Builds normalized catalog outputs and all 8 machine indexes + generated READMEs
 * from canonical v2.0.0 Markdown records in knowledge/resources/<category>/<subcategory>/<slug>.md.
 *
 * Emits:
 *   generated/catalog.json
 *   generated/indexes/{catalog-index,catalog-lite,categories,types,tags,collections,relationships,lifecycle,playbooks}.json
 *   CATALOG.md
 *   knowledge/resources/<category>/README.md
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { basename, join, relative } from "node:path";
import {
  enrichCatalogRecords,
  type McpHealthIndex,
  type OsvAdvisoryIndex,
  type TrapIntelligenceIndex,
} from "@toolchain-run/catalog-core";
import type {
  CatalogRecord,
  CollectionManifest,
  PlaybookManifest,
  PlaybookRecord,
  RedirectsRegistry,
  ResourceV2,
  TaxonomyRegistry,
  VersionSnapshot,
} from "@toolchain-run/catalog-schema";
import {
  normalizeV2Record,
  validateBrandAssets,
  validateCollection,
  validatePlaybook,
  validateRedirects,
  validateResourceV2,
  validateTaxonomy,
} from "@toolchain-run/catalog-schema";
import yaml from "js-yaml";

const RESOURCES_DIR = "knowledge/resources";
const TAXONOMY_FILE = "knowledge/taxonomy/categories.yaml";
const COLLECTIONS_DIR = "knowledge/collections";
const PROBLEMS_DIR = "knowledge/problems";
const REDIRECTS_FILE = "knowledge/redirects.json";
const BRAND_ICONS_FILE = "knowledge/brand-icons.json";
const OSV_ADVISORIES_FILE = "knowledge/osv-advisories.json";
const TRAP_INTELLIGENCE_FILE = "knowledge/trap-intelligence.json";
const MCP_HEALTH_FILE = "knowledge/mcp-health.json";
const OUT_JSON = "generated/catalog.json";
const INDEXES_DIR = "generated/indexes";
const RESOURCES_JSON_DIR = "generated/resources";
const FRONTMATTER_RE = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/;
const MAX_LINES = 600;
const MAX_BYTES = 49152;

/**
 * Stable build timestamp: SOURCE_DATE_EPOCH, else the last commit that touched
 * knowledge/, else HEAD, else wall-clock time. This keeps generated indexes
 * byte-identical across rebuilds and stops timestamp-only diffs in working trees.
 */
function getBuildTimestamp(): string {
  const epoch = process.env["SOURCE_DATE_EPOCH"];
  if (epoch && /^\d+$/.test(epoch)) {
    return new Date(Number(epoch) * 1000).toISOString();
  }
  for (const args of [
    ["log", "-1", "--format=%cI", "--", "knowledge"],
    ["log", "-1", "--format=%cI"],
  ]) {
    try {
      const iso = execFileSync("git", args, {
        encoding: "utf8",
        stdio: ["ignore", "pipe", "ignore"],
      }).trim();
      if (iso) return new Date(iso).toISOString();
    } catch {
      // Git is optional (e.g. tarball builds); fall back to wall-clock time.
    }
  }
  return new Date().toISOString();
}

type ParsedMd = {
  frontmatter: Record<string, unknown>;
  body: string;
  lines: number;
  bytes: number;
};
type Section = { name: string; file: string; body: string };

function readFrontmatter(filePath: string): ParsedMd {
  const content = readFileSync(filePath, "utf8")
    .replace(/^\uFEFF/, "")
    .replace(/\r\n/g, "\n");
  const m = content.match(FRONTMATTER_RE);
  if (!m) throw new Error(`Missing YAML frontmatter in ${filePath}`);
  const fm = (yaml.load(m[1] ?? "") as Record<string, unknown>) ?? {};
  return {
    frontmatter: fm,
    body: (m[2] ?? "").trim(),
    lines: content.split("\n").length,
    bytes: Buffer.byteLength(content, "utf8"),
  };
}

function slugifyHeading(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function extractSections(body: string, filename: string): Section[] {
  const sections: Section[] = [];
  const lines = body.split("\n");
  let currentName: string | null = null;
  let buf: string[] = [];

  const flush = () => {
    if (currentName) {
      sections.push({ name: currentName, file: filename, body: buf.join("\n").trim() });
    }
  };

  let inFence = false;
  for (const line of lines) {
    if (/^\s*(```|~~~)/.test(line)) inFence = !inFence;
    const h2 = inFence ? null : line.match(/^##\s+(.+)$/);
    if (h2) {
      flush();
      currentName = slugifyHeading(h2[1] ?? "");
      buf = [];
    } else if (currentName) {
      buf.push(line);
    }
  }
  flush();
  return sections;
}

function walkResourceFiles(rootDir: string): string[] {
  if (!existsSync(rootDir)) return [];
  const files: string[] = [];
  const walk = (dir: string) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const full = join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(full);
      } else if (entry.isFile() && entry.name.endsWith(".md") && entry.name !== "README.md") {
        files.push(full);
      }
    }
  };
  walk(rootDir);
  return files.sort();
}

function loadVersionSnapshots(
  rec: ResourceV2,
  errors: string[],
  fileLabel: string,
): VersionSnapshot[] {
  const out: VersionSnapshot[] = [];
  for (const tm of rec.versions.tracked_majors ?? []) {
    if (!tm.snapshot_path) continue;
    if (!existsSync(tm.snapshot_path)) {
      errors.push(
        `${fileLabel}: snapshot_path points at missing file "${tm.snapshot_path}" (record ${rec.id} major ${tm.major})`,
      );
      continue;
    }
    const parsed = readFrontmatter(tm.snapshot_path);
    const fm = parsed.frontmatter;
    if (fm["resource_id"] != null && String(fm["resource_id"]) !== rec.id) {
      errors.push(
        `${fileLabel}: snapshot ${tm.snapshot_path} resource_id "${String(fm["resource_id"])}" != record ${rec.id}`,
      );
      continue;
    }
    if (fm["applies_to_major"] != null && String(fm["applies_to_major"]) !== tm.major) {
      errors.push(
        `${fileLabel}: snapshot ${tm.snapshot_path} applies_to_major "${String(fm["applies_to_major"])}" != tracked major ${tm.major}`,
      );
      continue;
    }
    out.push({
      resource_id: String(fm["resource_id"] ?? rec.id),
      applies_to_major: String(fm["applies_to_major"] ?? tm.major),
      status: String(fm["status"] ?? tm.status),
      superseded_by_major: (fm["superseded_by_major"] as string | null) ?? null,
      migration_url: (fm["migration_url"] as string | null) ?? tm.migration_url ?? null,
      last_verified_at: String(fm["last_verified_at"] ?? rec.verification.last_verified_at),
      body: parsed.body,
      path: tm.snapshot_path,
    });
  }
  return out;
}

function generateCategoryReadmes(taxonomy: TaxonomyRegistry, records: CatalogRecord[]): void {
  const byCat = new Map<string, CatalogRecord[]>();
  for (const r of records) {
    const cat = r.primary_category ?? "uncategorized";
    const list = byCat.get(cat) ?? [];
    list.push(r);
    byCat.set(cat, list);
  }

  for (const cat of taxonomy.categories) {
    const catDir = join(RESOURCES_DIR, cat.slug);
    mkdirSync(catDir, { recursive: true });
    const catRecords = byCat.get(cat.slug) ?? [];
    const lines: string[] = [
      "<!-- GENERATED BY scripts/build-catalog.ts. DO NOT EDIT MANUALLY. -->",
      `# ${cat.label}`,
      "",
      cat.description,
      "",
      `- **Include:** ${cat.include}`,
      `- **Exclude:** ${cat.exclude}`,
      "",
    ];

    for (const sub of cat.subcategories) {
      const subRecs = catRecords
        .filter((r) => r.subcategory === sub.slug)
        .sort((a, b) => a.name.localeCompare(b.name));
      if (subRecs.length === 0) continue;
      lines.push(`## ${sub.label} (\`${sub.slug}/\`)`, "");
      lines.push("| Resource | ID | Kind | Latest | License | Status | Summary |");
      lines.push("| :--- | :--- | :--- | :--- | :--- | :--- | :--- |");
      for (const r of subRecs) {
        const fileSlug = r._slug ?? r.id.split(":")[1] ?? r.id;
        const ver = r.versions?.latest_stable ?? "unknown";
        const lic = r.license?.spdx ?? "unknown";
        const st = `${r.software_status?.state ?? r.lifecycle.status} (${r.verification?.status ?? "unknown"})`;
        lines.push(
          `| [${r.name}](./${sub.slug}/${fileSlug}.md) | \`${r.id}\` | \`${r.kind}\` | \`${ver}\` | \`${lic}\` | ${st} | ${r.summary} |`,
        );
      }
      lines.push("");
    }
    writeFileSync(join(catDir, "README.md"), `${lines.join("\n")}\n`);
  }
}

function generateRootCatalogMd(
  taxonomy: TaxonomyRegistry,
  records: CatalogRecord[],
  collections: CollectionManifest[],
  playbooks: PlaybookRecord[],
): void {
  const lines: string[] = [
    "<!-- GENERATED BY scripts/build-catalog.ts. DO NOT EDIT MANUALLY. -->",
    "# ToolChain Engineering Knowledge Catalog",
    "",
    `Total verified canonical resources: **${records.length}** across **${taxonomy.categories.length}** top-level categories, **${collections.length}** curated collections, and **${playbooks.length}** engineering problem playbooks.`,
    "",
    "## Categories",
    "",
    "| Category | Subcategories | Resources | Scope |",
    "| :--- | :---: | :---: | :--- |",
  ];
  for (const cat of taxonomy.categories) {
    const count = records.filter((r) => r.primary_category === cat.slug).length;
    lines.push(
      `| [${cat.label}](./knowledge/resources/${cat.slug}/README.md) | ${cat.subcategories.length} | ${count} | ${cat.description} |`,
    );
  }
  if (collections.length > 0) {
    lines.push("", "## Curated collections", "");
    lines.push("| Collection | Type | Members | Summary |");
    lines.push("| :--- | :--- | :---: | :--- |");
    for (const col of collections) {
      lines.push(
        `| [\`${col.slug}\`](./knowledge/collections/${col.slug}.yaml) | \`${col.collection_type}\` | ${col.members.length} | ${col.summary} |`,
      );
    }
  }
  if (playbooks.length > 0) {
    lines.push("", "## Engineering problem playbooks", "");
    lines.push("| Playbook | Domain | Summary |");
    lines.push("| :--- | :--- | :--- |");
    for (const pb of playbooks) {
      lines.push(`| [\`${pb.slug}\`](./${pb.path}) | \`${pb.domain}\` | ${pb.summary} |`);
    }
  }
  lines.push("");
  writeFileSync("CATALOG.md", `${lines.join("\n")}\n`);
}

function writeIndexes(
  taxonomy: TaxonomyRegistry,
  records: CatalogRecord[],
  collections: CollectionManifest[],
  playbooks: PlaybookRecord[],
): void {
  mkdirSync(INDEXES_DIR, { recursive: true });
  const generatedAt = getBuildTimestamp();

  // 1. catalog-index.json (Layer 1 compact discovery)
  const catalogIndex = {
    generated_at: generatedAt,
    schema_version: "2.0.0",
    total_resources: records.length,
    items: records.map((r) => ({
      id: r.id,
      name: r.name,
      kind: r.kind,
      primary_category: r.primary_category ?? null,
      subcategory: r.subcategory ?? null,
      path: r._path ?? null,
      tags: r.tags ?? [],
      summary: r.summary,
      latest_stable: r.versions?.latest_stable ?? null,
      license_spdx: r.license?.spdx ?? null,
      software_status: r.software_status?.state ?? r.lifecycle.status,
      verification_status: r.verification?.status ?? "unknown",
      last_verified_at: r.verification?.last_verified_at ?? r.lifecycle.checked_at,
    })),
  };
  writeFileSync(
    join(INDEXES_DIR, "catalog-index.json"),
    `${JSON.stringify(catalogIndex, null, 2)}\n`,
  );

  // 2. categories.json (includes total_verified_edges so homepage skips loading 134KB relationships.json)
  const totalVerifiedEdges = records.reduce((sum, r) => sum + (r.relationships?.length ?? 0), 0);
  const categoriesIndex = {
    generated_at: generatedAt,
    taxonomy_version: taxonomy.taxonomy_version,
    total_verified_edges: totalVerifiedEdges,
    categories: taxonomy.categories.map((cat) => {
      const catRecs = records.filter((r) => r.primary_category === cat.slug);
      return {
        slug: cat.slug,
        label: cat.label,
        description: cat.description,
        count: catRecs.length,
        subcategories: cat.subcategories.map((sub) => {
          const subIds = catRecs.filter((r) => r.subcategory === sub.slug).map((r) => r.id);
          return { slug: sub.slug, label: sub.label, count: subIds.length, resource_ids: subIds };
        }),
      };
    }),
  };
  writeFileSync(
    join(INDEXES_DIR, "categories.json"),
    `${JSON.stringify(categoriesIndex, null, 2)}\n`,
  );

  // 2b. catalog-lite.json (minified deduplicated records without markdown bodies for fast web startup)
  const catalogLite = records.map(
    ({ _body: _b, _sections, _version_snapshots: _vs, profile, evidence, ...rest }) => ({
      ...rest,
      evidence: (evidence ?? []).map(({ id, source_url, verification, observed_at }) => ({
        id,
        source_url,
        verification,
        observed_at,
        claim: "",
      })),
      profile: {
        languages: profile?.languages ?? [],
        platforms: profile?.platforms ?? [],
      },
      _sections_count: (_sections ?? []).length,
    }),
  );
  writeFileSync(join(INDEXES_DIR, "catalog-lite.json"), `${JSON.stringify(catalogLite)}\n`);

  // 2c. Per-resource minified JSON files for instant DetailPage loads
  mkdirSync(RESOURCES_JSON_DIR, { recursive: true });
  const expectedResourceFiles = new Set(
    records.map((r) => `${r.id.replace(/[^a-zA-Z0-9._-]+/g, "--")}.json`),
  );
  for (const entry of readdirSync(RESOURCES_JSON_DIR)) {
    if (entry.endsWith(".json") && !expectedResourceFiles.has(entry)) {
      rmSync(join(RESOURCES_JSON_DIR, entry));
    }
  }
  for (const r of records) {
    const safeId = r.id.replace(/[^a-zA-Z0-9._-]+/g, "--");
    writeFileSync(join(RESOURCES_JSON_DIR, `${safeId}.json`), `${JSON.stringify(r)}\n`);
  }

  // 3. types.json
  const byType: Record<string, string[]> = {};
  for (const r of records) {
    byType[r.kind] = [...(byType[r.kind] ?? []), r.id];
  }
  writeFileSync(join(INDEXES_DIR, "types.json"), `${JSON.stringify(byType, null, 2)}\n`);

  // 4. tags.json
  const byTag: Record<string, string[]> = {};
  for (const r of records) {
    for (const tag of r.tags ?? []) {
      byTag[tag] = [...(byTag[tag] ?? []), r.id];
    }
  }
  writeFileSync(join(INDEXES_DIR, "tags.json"), `${JSON.stringify(byTag, null, 2)}\n`);

  // 5. collections.json
  const byId = new Map(records.map((r) => [r.id, r]));
  const collectionsIndex = collections.map((col) => ({
    ...col,
    resolved_members: col.members.map((m) => {
      const rec = byId.get(m.id);
      return {
        id: m.id,
        role: m.role,
        name: rec?.name ?? null,
        kind: rec?.kind ?? null,
        summary: rec?.summary ?? null,
        path: rec?._path ?? null,
        icon_url: rec?._icon_url ?? null,
        icon_mode: rec?._icon_mode ?? null,
      };
    }),
  }));
  writeFileSync(
    join(INDEXES_DIR, "collections.json"),
    `${JSON.stringify(collectionsIndex, null, 2)}\n`,
  );

  // 6. relationships.json
  const relGraph: Record<string, { outgoing: unknown[]; incoming: unknown[] }> = {};
  for (const r of records) {
    relGraph[r.id] = relGraph[r.id] ?? { outgoing: [], incoming: [] };
  }
  for (const r of records) {
    for (const edge of r.relationships ?? []) {
      relGraph[r.id]?.outgoing.push(edge);
      relGraph[edge.target_id] = relGraph[edge.target_id] ?? { outgoing: [], incoming: [] };
      relGraph[edge.target_id]?.incoming.push({ source_id: r.id, ...edge });
    }
  }
  writeFileSync(join(INDEXES_DIR, "relationships.json"), `${JSON.stringify(relGraph, null, 2)}\n`);

  // 7. lifecycle.json
  const lifecycleIndex = {
    generated_at: generatedAt,
    recently_verified: [...records]
      .sort((a, b) =>
        (b.verification?.last_verified_at ?? "").localeCompare(
          a.verification?.last_verified_at ?? "",
        ),
      )
      .map((r) => ({
        id: r.id,
        last_verified_at: r.verification?.last_verified_at ?? r.lifecycle.checked_at,
      })),
    stale_or_disputed: records
      .filter((r) => ["stale", "disputed", "unverified"].includes(r.verification?.status ?? ""))
      .map((r) => ({ id: r.id, verification_status: r.verification?.status })),
    deprecated_or_archived: records
      .filter((r) =>
        ["deprecated", "archived", "discontinued"].includes(r.software_status?.state ?? ""),
      )
      .map((r) => ({ id: r.id, software_status: r.software_status?.state })),
  };
  writeFileSync(
    join(INDEXES_DIR, "lifecycle.json"),
    `${JSON.stringify(lifecycleIndex, null, 2)}\n`,
  );

  // 8. playbooks.json (Engineering Problem Playbooks)
  const playbooksIndex = playbooks.map((pb) => ({
    ...pb,
    resolved_resources: pb.related_resource_ids.map((rid) => {
      const rec = byId.get(rid);
      return {
        id: rid,
        name: rec?.name ?? null,
        kind: rec?.kind ?? null,
        summary: rec?.summary ?? null,
        icon_url: rec?._icon_url ?? null,
        icon_mode: rec?._icon_mode ?? null,
      };
    }),
  }));
  writeFileSync(
    join(INDEXES_DIR, "playbooks.json"),
    `${JSON.stringify(playbooksIndex, null, 2)}\n`,
  );
}

function main(): void {
  const taxonomy = yaml.load(readFileSync(TAXONOMY_FILE, "utf8")) as TaxonomyRegistry;
  const taxVal = validateTaxonomy(taxonomy);
  if (!taxVal.valid) {
    throw new Error(`Invalid taxonomy: ${JSON.stringify(taxVal.errors)}`);
  }

  const redirects = JSON.parse(readFileSync(REDIRECTS_FILE, "utf8")) as RedirectsRegistry;
  const redVal = validateRedirects(redirects);
  if (!redVal.valid) {
    throw new Error(`Invalid redirects.json: ${JSON.stringify(redVal.errors)}`);
  }

  const collections: CollectionManifest[] = [];
  if (existsSync(COLLECTIONS_DIR)) {
    for (const file of readdirSync(COLLECTIONS_DIR)
      .filter((f) => f.endsWith(".yaml"))
      .sort()) {
      const col = yaml.load(
        readFileSync(join(COLLECTIONS_DIR, file), "utf8"),
      ) as CollectionManifest;
      const colVal = validateCollection(col);
      if (!colVal.valid) {
        throw new Error(`Invalid collection ${file}: ${JSON.stringify(colVal.errors)}`);
      }
      collections.push(col);
    }
  }

  let brandIcons: Record<string, { url: string; mode: "light" | "dark" | "opaque" }> = {};
  if (existsSync(BRAND_ICONS_FILE)) {
    const rawBrand = JSON.parse(readFileSync(BRAND_ICONS_FILE, "utf8")) as {
      icons?: Record<string, { url: string; mode: "light" | "dark" | "opaque" }>;
    };
    const brandVal = validateBrandAssets(rawBrand);
    if (!brandVal.valid) {
      throw new Error(`Invalid brand-icons.json: ${JSON.stringify(brandVal.errors)}`);
    }
    brandIcons = rawBrand.icons ?? {};
  }

  const resourceFiles = walkResourceFiles(RESOURCES_DIR);
  const outRecords: CatalogRecord[] = [];
  const errors: string[] = [];

  for (const filePath of resourceFiles) {
    const parsed = readFrontmatter(filePath);
    if (parsed.lines > MAX_LINES || parsed.bytes > MAX_BYTES) {
      errors.push(`${filePath}: exceeds size cap (${parsed.lines} lines / ${parsed.bytes} bytes)`);
    }
    const res = validateResourceV2(parsed.frontmatter);
    if (!res.valid) {
      for (const e of res.errors) errors.push(`${filePath}: ${e.path}: ${e.message}`);
      continue;
    }

    const v2 = parsed.frontmatter as unknown as ResourceV2;
    const relPath = relative(".", filePath).replace(/\\/g, "/");
    const slug = basename(filePath, ".md");
    const expectedPath = `${RESOURCES_DIR}/${v2.primary_category}/${v2.subcategory}/${v2.id.split(":")[1]}.md`;
    if (relPath !== expectedPath) {
      errors.push(`${relPath}: canonical path mismatch (expected ${expectedPath})`);
    }

    const sections = extractSections(parsed.body, `${slug}.md`);
    const record = normalizeV2Record(v2, { body: parsed.body, sections, path: relPath, slug });
    const icon = brandIcons[record.id];
    if (icon?.url) {
      record._icon_url = icon.url;
      record._icon_mode = icon.mode;
    }
    const snapshots = loadVersionSnapshots(v2, errors, relPath);
    if (snapshots.length > 0) record._version_snapshots = snapshots;
    outRecords.push(record);
  }

  if (errors.length > 0) {
    for (const err of errors) process.stderr.write(`INVALID: ${err}\n`);
    process.exit(1);
  }

  const playbooks: PlaybookRecord[] = [];
  if (existsSync(PROBLEMS_DIR)) {
    for (const file of readdirSync(PROBLEMS_DIR)
      .filter((f) => f.endsWith(".md") && f !== "README.md")
      .sort()) {
      const fullPath = join(PROBLEMS_DIR, file);
      const parsed = readFrontmatter(fullPath);
      const pbVal = validatePlaybook(parsed.frontmatter);
      if (!pbVal.valid) {
        throw new Error(`Invalid playbook ${file}: ${JSON.stringify(pbVal.errors)}`);
      }
      const manifest = parsed.frontmatter as unknown as PlaybookManifest;
      const expectedSlug = basename(file, ".md");
      if (manifest.slug !== expectedSlug) {
        throw new Error(
          `Playbook slug mismatch in ${file}: expected "${expectedSlug}", got "${manifest.slug}"`,
        );
      }
      playbooks.push({
        ...manifest,
        body: parsed.body,
        path: relative(".", fullPath).replace(/\\/g, "/"),
      });
    }
  }

  let osvIndex: OsvAdvisoryIndex | null = null;
  if (existsSync(OSV_ADVISORIES_FILE)) {
    osvIndex = JSON.parse(readFileSync(OSV_ADVISORIES_FILE, "utf8")) as OsvAdvisoryIndex;
  }
  let trapIndex: TrapIntelligenceIndex | null = null;
  if (existsSync(TRAP_INTELLIGENCE_FILE)) {
    trapIndex = JSON.parse(readFileSync(TRAP_INTELLIGENCE_FILE, "utf8")) as TrapIntelligenceIndex;
  }
  let mcpHealthIndex: McpHealthIndex | null = null;
  if (existsSync(MCP_HEALTH_FILE)) {
    mcpHealthIndex = JSON.parse(readFileSync(MCP_HEALTH_FILE, "utf8")) as McpHealthIndex;
  }
  const materialized = enrichCatalogRecords(outRecords, {
    osvIndex,
    trapIndex,
    mcpHealthIndex,
  });
  materialized.sort((a, b) => a.id.localeCompare(b.id));
  mkdirSync("generated", { recursive: true });
  writeFileSync(OUT_JSON, `${JSON.stringify(materialized, null, 2)}\n`);
  writeIndexes(taxonomy, materialized, collections, playbooks);
  generateCategoryReadmes(taxonomy, materialized);
  generateRootCatalogMd(taxonomy, materialized, collections, playbooks);

  process.stdout.write(
    `Built ${materialized.length} canonical resources + ${playbooks.length} problem playbooks -> ${OUT_JSON}, ${INDEXES_DIR}/ (8 indexes), CATALOG.md, and ${taxonomy.categories.length} category READMEs\n`,
  );
}

main();
