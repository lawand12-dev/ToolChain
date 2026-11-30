#!/usr/bin/env node
/**
 * Builds normalized catalog output from data/entries/.
 *
 * Supports BOTH forms:
 *   1. single-file:  data/entries/<kind>/<slug>.md           (frontmatter + body)
 *   2. folder-form:  data/entries/<kind>/<slug>/_index.md    + numbered NN-*.md sections
 *
 * Validates YAML frontmatter against packages/catalog-schema/resource.schema.json,
 * canonicalizes kind (kinds.ts), emits:
 *   generated/catalog/<kind>/<slug>.md   normalized single markdown
 *   generated/catalog.json               machine-readable array of records
 *
 * Run: npx tsx scripts/build-catalog.ts
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { basename, join } from "node:path";
import { canonicalKind, validateResource } from "@ai-agents/catalog-schema";
import type { Kind } from "@ai-agents/catalog-schema";
import yaml from "js-yaml";

const ENTRIES_DIR = "data/entries";
const TEMPLATES_DIR = join(ENTRIES_DIR, "templates");
const OUT_DIR = "generated/catalog";
const OUT_JSON = "generated/catalog.json";
const FRONTMATTER_RE = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/;

type RawEntry = { frontmatter: Record<string, unknown>; body: string };
type Section = { name: string; file: string; body: string };
type Entry = {
  frontmatter: Record<string, unknown>;
  body: string;
  sections: Section[];
  kind: string;
  slug: string;
  form: "folder" | "single-file";
};

function isIgnored(p: string): boolean {
  return (
    p.includes("templates") ||
    basename(p) === "README.md" ||
    basename(p) === "TEMPLATE.md" ||
    basename(p) === "_index.template.md"
  );
}

function readFrontmatter(filePath: string): RawEntry {
  const content = readFileSync(filePath, "utf8");
  const m = content.match(FRONTMATTER_RE);
  if (!m) return { frontmatter: {}, body: content.trim() };
  let fm: Record<string, unknown> = {};
  try {
    fm = (yaml.load(m[1] ?? "") as Record<string, unknown>) ?? {};
  } catch (e) {
    throw new Error(`YAML error in ${filePath}: ${(e as Error).message}`);
  }
  return { frontmatter: fm, body: (m[2] ?? "").trim() };
}

function listKindDirs(): string[] {
  return readdirSync(ENTRIES_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory() && d.name !== "templates")
    .map((d) => d.name);
}

const sectionSort = (a: string, b: string) => a.localeCompare(b, undefined, { numeric: true });

function buildFolderEntry(folderPath: string, kind: string): Entry {
  const { frontmatter } = readFrontmatter(join(folderPath, "_index.md"));
  const slug = basename(folderPath);
  const sectionFiles = readdirSync(folderPath)
    .filter(
      (f) => f.endsWith(".md") && f !== "_index.md" && f !== "CONTRIBUTING.md" && f !== "README.md",
    )
    .sort(sectionSort);
  const sections: Section[] = sectionFiles.map((file) => ({
    name: file.replace(/\.md$/, "").replace(/^\d+[-_]?/, ""),
    file,
    body: readFileSync(join(folderPath, file), "utf8").trim(),
  }));
  const body = sections
    .map((s) => s.body)
    .filter(Boolean)
    .join("\n\n");
  return { frontmatter, body, sections, kind, slug, form: "folder" };
}

function buildSingleEntry(filePath: string, kind: string): Entry {
  const { frontmatter, body } = readFrontmatter(filePath);
  const slug = basename(filePath, ".md");
  const sections: Section[] = body ? [{ name: "main", file: `${slug}.md`, body }] : [];
  return { frontmatter, body, sections, kind, slug, form: "single-file" };
}

function collectEntries(): Entry[] {
  const entries: Entry[] = [];
  for (const kind of listKindDirs()) {
    const kindDir = join(ENTRIES_DIR, kind);
    for (const child of readdirSync(kindDir, { withFileTypes: true })) {
      const full = join(kindDir, child.name);
      if (isIgnored(full)) continue;
      if (child.isDirectory()) {
        if (existsSync(join(full, "_index.md"))) entries.push(buildFolderEntry(full, kind));
      } else if (child.isFile() && child.name.endsWith(".md")) {
        if (child.name === "README.md" || child.name === "TEMPLATE.md") continue;
        entries.push(buildSingleEntry(full, kind));
      }
    }
  }
  return entries;
}

function main(): void {
  void TEMPLATES_DIR;
  const entries = collectEntries();
  const outRecords: Record<string, unknown>[] = [];
  const errors: { slug: string; kind: string; errors: unknown }[] = [];

  rmSync(OUT_DIR, { recursive: true, force: true });
  mkdirSync(OUT_DIR, { recursive: true });

  for (const entry of entries) {
    const record: Record<string, unknown> = { ...entry.frontmatter };
    const rawKind = (record["kind"] as string) ?? entry.kind;
    const kind: Kind | null = canonicalKind(rawKind) ?? canonicalKind(entry.kind);
    if (kind) record["kind"] = kind;
    if (!record["kind"]) record["kind"] = rawKind;
    if (!record["id"]) record["id"] = `${record["kind"] ?? entry.kind}-${entry.slug}`;

    const canonKind = String(record["kind"] ?? entry.kind);
    const slug = entry.slug;
    const { valid, errors: verrs } = validateResource(record);
    if (!valid) {
      errors.push({ slug, kind: canonKind, errors: verrs });
      console.error(`✗ INVALID ${canonKind}/${slug}`);
      for (const e of verrs) console.error(`   - ${e.path}: ${e.message}`);
    }

    const fmYaml = (yaml.dump(record, { lineWidth: -1 }) as string).trim();
    const md = `---\n${fmYaml}\n---\n\n${entry.body}\n`;
    const outKindDir = join(OUT_DIR, canonKind);
    mkdirSync(outKindDir, { recursive: true });
    writeFileSync(join(outKindDir, `${slug}.md`), md);

    outRecords.push({
      ...record,
      _body: entry.body,
      _sections: entry.sections,
      _form: entry.form,
      _kind_dir: entry.kind,
      _slug: slug,
    });
  }

  outRecords.sort((a, b) => String(a["id"] ?? "").localeCompare(String(b["id"] ?? "")));
  writeFileSync(OUT_JSON, `${JSON.stringify(outRecords, null, 2)}\n`);

  console.log(`✓ Built ${outRecords.length} entries → ${OUT_DIR} + ${OUT_JSON}`);
  if (errors.length) {
    console.error(`\n✗ ${errors.length} invalid entr${errors.length === 1 ? "y" : "ies"}`);
    process.exit(1);
  }
  console.log(`✓ All ${outRecords.length} entries validate against the schema`);
}

main();
