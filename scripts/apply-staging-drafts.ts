#!/usr/bin/env node
/**
 * Apply reviewed staging drafts to canonical catalog records (opt-in).
 *
 * Draft producers write staging-only JSON (`scripts/draft-registry-backfill.ts`
 * registry drafts and leader Context.dev pricing drafts). This tool maps
 * drafted fields onto `knowledge/resources/<cat>/<sub>/<slug>.md` frontmatter
 * (the YAML parsed by `scripts/build-catalog.ts`), preserving the rest of
 * each file byte-for-byte.
 *
 * Safety rules:
 * - Dry-run is the default. Files are written only with BOTH `--apply` and
 *   `--i-understand-reviewed`.
 * - A field is refused (conflict) when the record already has a non-empty
 *   value that differs from the draft. Empty/`null`/"unknown" placeholders
 *   and empty arrays are the only fillable states.
 * - The `unknowns:` array and the markdown body are never touched. The
 *   `evidence:` array is only appended to (one appended entry per draft
 *   that applied at least one field, when the draft gives a source URL).
 * - Edits are line-based inside the frontmatter fences. Block parents use
 *   2-space indentation; single-line flow parents are edited only by
 *   replacing one emptyish token (or one `[]`) on that line. Any other
 *   structure (block scalars, nested values, absent flow keys) is skipped
 *   and reported, never guessed. Every
 *   edited frontmatter block is re-parsed and verified before writing;
 *   a failed verification rolls that draft's edits back.
 * - `pricing.tiers` is applied only from context-research drafts
 *   (`tiers_draft`); `pricing.model` is never mapped.
 * - `edges` (per-draft `edges: [...]` or a flat top-level `edges: [...]`
 *   file as in `staging/dependency-edges/`) append to the frontmatter
 *   `relationships:` array only (never modify existing edges). Each edge
 *   first appends one evidence entry (claim from `evidence_note`, tier2
 *   registry source, draft date) and then references it via
 *   `evidence_ids`. Edges are deduped by (target_id, relation), skipped
 *   when the target is not in the catalog index, and skipped+reported
 *   when the `relationships:` block structure is unsupported.
 * - Context drafts with `confidence: "low-incomplete"` are skipped unless
 *   `--include-low` is given.
 * - Fields listed in `--skip-fields` are reported as skipped and never
 *   planned or written (e.g. `versions.tracked_majors` when its draft
 *   statuses are not schema-valid).
 *
 * Usage:
 *   npx tsx scripts/apply-staging-drafts.ts --drafts <file> [--drafts <file2>]
 *     [--records-dir DIR] [--limit N] [--include-low] [--report PATH]
 *     [--skip-fields versions.tracked_majors,versions.latest_stable]
 *   npx tsx scripts/apply-staging-drafts.ts --drafts <file> --apply
 *     --i-understand-reviewed
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { dump as yamlDump, load as yamlLoad } from "js-yaml";

export const DEFAULT_RECORDS_DIR = "knowledge/resources";
const CLAIM_PREFIX = "Staging draft evidence:";
/** Schema caps evidence.claim at 260 chars; truncate at a word boundary. */
const CLAIM_MAX_LENGTH = 260;
function capClaim(claim: string): string {
  if (claim.length <= CLAIM_MAX_LENGTH) return claim;
  const cut = claim.slice(0, CLAIM_MAX_LENGTH - 1);
  const boundary = cut.lastIndexOf(" ");
  const head = (boundary > 0 ? cut.slice(0, boundary) : cut).trimEnd();
  return `${head}…`;
}
const REGISTRY_SOURCE_TIER = "tier2_registry_advisory";
const CONTEXT_SOURCE_TIER = "tier1_official_primary";

const RELATION_VALUES = new Set([
  "requires",
  "works_with",
  "integrates_with",
  "alternative_to",
  "supersedes",
  "incompatible_with",
]);
const RELATION_STATUS_VALUES = new Set(["verified", "conditional", "unknown", "stale", "disputed"]);
const TARGET_ID_PATTERN = /^(tech|mcp|skill|plugin|resource):[a-z0-9]+(?:-[a-z0-9]+)*$/;

export type DraftKind = "registry" | "context";

export type MappedField =
  | "maintainer"
  | "license.spdx"
  | "links.documentation"
  | "links.repository"
  | "versions.latest_stable"
  | "versions.tracked_majors"
  | "pricing.tiers";

const REGISTRY_FIELDS = new Set<string>([
  "maintainer",
  "license.spdx",
  "links.documentation",
  "links.repository",
  "versions.latest_stable",
  "versions.tracked_majors",
  "pricing.tiers",
]);

export type NormalizedEntry = {
  field: MappedField;
  draft_after: unknown;
};

export type DraftEdge = {
  record_id: string;
  target_id: string;
  relation: string;
  status: string;
  evidence_note: string;
  source_url: string | null;
  observed_at: string | null;
};

export type NormalizedDraft = {
  record_id: string;
  kind: DraftKind;
  source_url: string | null;
  observed_at: string | null;
  confidence: string | null;
  entries: NormalizedEntry[];
  edges: DraftEdge[];
  unmapped_fields: string[];
  unrecognized: boolean;
};

export type ReportField = {
  field: MappedField;
  subfield?: string;
  before: unknown;
  draft_after: unknown;
};

export type EvidenceReport = {
  id: string;
  source_url: string;
  source_tier: string;
  observed_at: string;
  appended: boolean;
};

export type AppliedEdge = {
  target_id: string;
  relation: string;
  status: string;
  evidence_id: string;
};

export type AppliedEntry = {
  record_id: string;
  path: string;
  kind: DraftKind;
  fields: ReportField[];
  edges: AppliedEdge[];
  evidence: EvidenceReport | null;
  evidences: EvidenceReport[];
  evidence_skipped_reason?: string;
};

export type SkippedEntry = {
  record_id: string;
  path?: string;
  kind?: DraftKind;
  field?: string;
  subfield?: string;
  reason: string;
};

export type ConflictEntry = {
  record_id: string;
  path: string;
  field: MappedField;
  subfield?: string;
  before: unknown;
  draft_after: unknown;
  reason: string;
};

export type ApplyReport = {
  mode: "dry-run" | "apply";
  records_dir: string;
  draft_files: string[];
  include_low_confidence: boolean;
  limit: number | null;
  skip_fields: string[];
  applied: AppliedEntry[];
  skipped: SkippedEntry[];
  conflicts: ConflictEntry[];
  summary: {
    drafts_processed: number;
    applied_records: number;
    applied_fields: number;
    applied_edges: number;
    skipped_edges: number;
    skipped_entries: number;
    skipped_fields: number;
    conflict_fields: number;
    evidence_appended: number;
  };
};

export type CliArgs = {
  drafts: string[];
  dryRun: boolean;
  apply: boolean;
  iUnderstandReviewed: boolean;
  includeLow: boolean;
  recordsDir: string;
  limit: number | null;
  report: string | null;
  skipFields: string[];
  help: boolean;
};

/* ------------------------------------------------------------------ */
/* Small value helpers                                                 */
/* ------------------------------------------------------------------ */

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/** JSON-safe deep clone; YAML dates become `YYYY-MM-DD` strings. */
export function normalizeValue(value: unknown): unknown {
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  if (Array.isArray(value)) return value.map((item) => normalizeValue(item));
  if (isRecord(value)) {
    const out: Record<string, unknown> = {};
    for (const [key, entry] of Object.entries(value)) out[key] = normalizeValue(entry);
    return out;
  }
  return value === undefined ? null : value;
}

function stableStringify(value: unknown): string {
  const normalized = normalizeValue(value);
  if (Array.isArray(normalized)) return `[${normalized.map(stableStringify).join(",")}]`;
  if (isRecord(normalized)) {
    const keys = Object.keys(normalized).sort();
    return `{${keys.map((key) => `${JSON.stringify(key)}:${stableStringify(normalized[key])}`).join(",")}}`;
  }
  return JSON.stringify(normalized) ?? "null";
}

function deepEqual(a: unknown, b: unknown): boolean {
  return stableStringify(a) === stableStringify(b);
}

/** Fillable placeholder states: missing, null, `""`, `"unknown"`, empty array. */
function isEmptyish(value: unknown): boolean {
  if (value === null || value === undefined) return true;
  if (typeof value === "string" && (value === "" || value === "unknown")) return true;
  if (Array.isArray(value) && value.length === 0) return true;
  return false;
}

function getPath(frontmatter: Record<string, unknown>, path: string[]): unknown {
  let current: unknown = frontmatter;
  for (const key of path) {
    if (!isRecord(current)) return undefined;
    current = current[key];
  }
  return current;
}

function pickDate(value: unknown): string | null {
  if (typeof value !== "string") return null;
  return /^\d{4}-\d{2}-\d{2}/.test(value) ? value.slice(0, 10) : null;
}

function isHttpUrl(value: unknown): value is string {
  if (typeof value !== "string" || value.trim() === "") return false;
  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

/** Render one YAML scalar; date-like strings are quoted to stay strings. */
export function yamlScalar(value: string | number | boolean | null): string {
  if (value === null) return "null";
  if (typeof value === "number") {
    if (!Number.isFinite(value)) throw new Error(`non-finite number: ${value}`);
    return String(value);
  }
  if (typeof value === "boolean") return value ? "true" : "false";
  if (/^\d{4}-\d{2}-\d{2}/.test(value)) return JSON.stringify(value);
  const dumped = yamlDump(value, { lineWidth: -1 }).trim();
  if (dumped === "" || dumped.includes("\n") || dumped.startsWith("|") || dumped.startsWith(">")) {
    return JSON.stringify(value);
  }
  return dumped;
}

/* ------------------------------------------------------------------ */
/* Frontmatter split / parse                                           */
/* ------------------------------------------------------------------ */

type SplitFrontmatter = { fmLines: string[]; restLines: string[] };

function splitFrontmatter(content: string): SplitFrontmatter | null {
  if (content.includes("\r")) return null;
  const lines = content.split("\n");
  if (lines[0] !== "---") return null;
  const closing = lines.findIndex((line, index) => index > 0 && line === "---");
  if (closing < 0) return null;
  return { fmLines: lines.slice(1, closing), restLines: lines.slice(closing + 1) };
}

function joinFrontmatter(split: SplitFrontmatter): string {
  return ["---", ...split.fmLines, "---", ...split.restLines].join("\n");
}

function parseFrontmatter(fmLines: string[]): Record<string, unknown> | null {
  try {
    const parsed: unknown = yamlLoad(fmLines.join("\n"));
    if (parsed === null || parsed === undefined) return {};
    return isRecord(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

/* ------------------------------------------------------------------ */
/* Line-based frontmatter editor                                       */
/* ------------------------------------------------------------------ */

type EditResult = { ok: true } | { ok: false; reason: string };
const ok: EditResult = { ok: true };
const fail = (reason: string): EditResult => ({ ok: false, reason });

function topKeyPattern(key: string): RegExp {
  return new RegExp(`^${key}:(?=\\s|$)`);
}

function findTop(lines: string[], key: string): number {
  return lines.findIndex((line) => topKeyPattern(key).test(line));
}

/** Index of the next top-level key after `start`, or end of frontmatter. */
function topBlockEnd(lines: string[], start: number): number {
  for (let i = start + 1; i < lines.length; i += 1) {
    const line = lines[i] ?? "";
    if (/^[A-Za-z0-9_-]+:(?=\s|$)/.test(line)) return i;
  }
  return lines.length;
}

function indentOf(line: string): number {
  return /^ */.exec(line)?.[0].length ?? 0;
}

/** End of a child block: first non-blank line indented <= 2 after the child. */
function childBlockEnd(lines: string[], childIdx: number, limit: number): number {
  for (let i = childIdx + 1; i < limit; i += 1) {
    const line = lines[i] ?? "";
    if (line.trim() === "") continue;
    if (indentOf(line) <= 2) return i;
  }
  return limit;
}

/** Insertion point at the end of a block, before its trailing blank lines. */
function blockInsertionPoint(lines: string[], blockStart: number, blockEnd: number): number {
  let idx = blockEnd;
  while (idx > blockStart && (lines[idx - 1] ?? "").trim() === "") idx -= 1;
  return idx;
}

function commentSuffix(rest: string): string {
  const idx = rest.search(/\s+#/);
  return idx >= 0 ? rest.slice(idx) : "";
}

function childLineRest(line: string, key: string): string {
  return line.slice(2 + key.length + 1);
}

function findChild(lines: string[], start: number, end: number, key: string): number {
  const pattern = new RegExp(`^  ${key}:(?=\\s|$)`);
  for (let i = start; i < end; i += 1) {
    if (pattern.test(lines[i] ?? "")) return i;
  }
  return -1;
}

function isUnsupportedInline(rest: string): boolean {
  const trimmed = rest.trim();
  return (
    trimmed.startsWith("{") ||
    trimmed.startsWith("[") ||
    trimmed.startsWith("|") ||
    trimmed.startsWith(">")
  );
}

const EMPTY_FLOW_TOKEN = `(null|~|""|''|"unknown"|'unknown'|unknown)`;

/**
 * Replace an emptyish value token for `key` inside a single-line flow
 * mapping line. Returns the new line, or null when the key/token shape is
 * not found exactly once (caller reports unsupported).
 */
function flowScalarReplacement(line: string, key: string, rawValue: string): string | null {
  const pattern = new RegExp(
    `(^|[,{]\\s*["']?${key}["']?\\s*:\\s*)${EMPTY_FLOW_TOKEN}(\\s*(?=[,}]))`,
    "g",
  );
  const matches = line.match(pattern);
  if (matches?.length !== 1) return null;
  const single = new RegExp(
    `(^|[,{]\\s*["']?${key}["']?\\s*:\\s*)${EMPTY_FLOW_TOKEN}(\\s*(?=[,}]))`,
  );
  return line.replace(single, (_m, prefix: string) => `${prefix}${JSON.stringify(rawValue)}`);
}

/** Set `parent.child: value` inside a block-style parent (or a flow parent line). */
function setChildScalar(
  lines: string[],
  parentKey: string,
  childKey: string,
  rawValue: string,
): EditResult {
  const topIdx = findTop(lines, parentKey);
  if (topIdx < 0) return fail(`parent "${parentKey}" not found`);
  const topRest = (lines[topIdx] ?? "").slice(parentKey.length + 1).trim();
  if (topRest.startsWith("{")) {
    const replaced = flowScalarReplacement(lines[topIdx] ?? "", childKey, rawValue);
    if (replaced === null) {
      return fail(`"${parentKey}.${childKey}" flow value is not a single emptyish token`);
    }
    lines[topIdx] = replaced;
    return ok;
  }
  if (topRest !== "") {
    return fail(`parent "${parentKey}" is inline (flow/null), expected a block`);
  }
  const valueText = yamlScalar(rawValue);
  const end = topBlockEnd(lines, topIdx);
  const childIdx = findChild(lines, topIdx + 1, end, childKey);
  if (childIdx >= 0) {
    const line = lines[childIdx] ?? "";
    const rest = childLineRest(line, childKey);
    if (isUnsupportedInline(rest)) {
      return fail(`"${parentKey}.${childKey}" uses flow/block-scalar style`);
    }
    const nestedEnd = childBlockEnd(lines, childIdx, end);
    const hasNested = lines.slice(childIdx + 1, nestedEnd).some((l) => l.trim() !== "");
    if (rest.trim() === "" && hasNested) {
      return fail(`"${parentKey}.${childKey}" has a nested block value`);
    }
    lines[childIdx] = `  ${childKey}: ${valueText}${commentSuffix(rest)}`;
    return ok;
  }
  const at = blockInsertionPoint(lines, topIdx + 1, end);
  lines.splice(at, 0, `  ${childKey}: ${valueText}`);
  return ok;
}

/** Set maintainer subfields (`name`/`type`/`url`); creates the block if absent/null. */
function setMaintainer(
  lines: string[],
  subs: ReadonlyArray<readonly [string, string]>,
): EditResult {
  if (subs.length === 0) return ok;
  const rendered = subs.map(([sub, raw]) => `  ${sub}: ${yamlScalar(raw)}`);
  const topIdx = findTop(lines, "maintainer");
  if (topIdx < 0) {
    lines.push("maintainer:", ...rendered);
    return ok;
  }
  const rest = (lines[topIdx] ?? "").slice("maintainer".length + 1);
  const trimmed = rest.trim();
  if (trimmed.startsWith("{")) {
    let nextLine = lines[topIdx] ?? "";
    for (const [sub, raw] of subs) {
      const replaced = flowScalarReplacement(nextLine, sub, raw);
      if (replaced === null) {
        return fail(`"maintainer.${sub}" flow value is not a single emptyish token`);
      }
      nextLine = replaced;
    }
    lines[topIdx] = nextLine;
    return ok;
  }
  if (trimmed === "null" || trimmed === "~") {
    lines.splice(topIdx, 1, "maintainer:", ...rendered);
    return ok;
  }
  if (trimmed !== "") return fail(`"maintainer" is inline (flow/scalar), expected a block`);
  // Pre-check every subfield so a maintainer edit is all-or-nothing.
  const end = topBlockEnd(lines, topIdx);
  for (const [sub] of subs) {
    const childIdx = findChild(lines, topIdx + 1, end, sub);
    if (childIdx < 0) continue;
    const child = lines[childIdx] ?? "";
    if (isUnsupportedInline(childLineRest(child, sub))) {
      return fail(`"maintainer.${sub}" uses flow/block-scalar style`);
    }
    const nestedEnd = childBlockEnd(lines, childIdx, end);
    const hasNested = lines.slice(childIdx + 1, nestedEnd).some((l) => l.trim() !== "");
    if (childLineRest(child, sub).trim() === "" && hasNested) {
      return fail(`"maintainer.${sub}" has a nested block value`);
    }
  }
  for (const [sub, raw] of subs) {
    const result = setChildScalar(lines, "maintainer", sub, raw);
    if (!result.ok) return result;
  }
  return ok;
}

/** Replace/insert a block sequence under `parent.child:` (e.g. tracked majors, tiers). */
function setSequenceField(
  lines: string[],
  parentKey: string,
  childKey: string,
  itemLines: string[],
  flowText: string | null,
): EditResult {
  const topIdx = findTop(lines, parentKey);
  if (topIdx < 0) return fail(`parent "${parentKey}" not found`);
  const topRest = (lines[topIdx] ?? "").slice(parentKey.length + 1).trim();
  if (topRest.startsWith("{")) {
    if (!flowText) return fail(`"${parentKey}.${childKey}" flow items could not be built`);
    const line = lines[topIdx] ?? "";
    const pattern = new RegExp(`(^|[,{]\\s*["']?${childKey}["']?\\s*:\\s*)\\[\\]`, "g");
    const matches = line.match(pattern);
    if (matches?.length === 1) {
      const single = new RegExp(`(^|[,{]\\s*["']?${childKey}["']?\\s*:\\s*)\\[\\]`);
      lines[topIdx] = line.replace(single, (_m, prefix: string) => `${prefix}${flowText}`);
      return ok;
    }
    // No existing `childKey: []` — insert the key into the flow map when it
    // is absent entirely (e.g. `pricing: {"model": ...}` with no tiers key).
    const keyPresent = new RegExp(`["']?${childKey}["']?\\s*:`).test(line);
    const closeIdx = line.lastIndexOf("}");
    if (!keyPresent && closeIdx > 0 && line.slice(closeIdx + 1).trim() === "") {
      const inner = line.slice(0, closeIdx).trimEnd();
      const quote = line.includes('"') ? '"' : "";
      const comma = inner.endsWith("{") ? "" : ", ";
      const renderedKey = quote ? `"${childKey}"` : childKey;
      lines[topIdx] = `${inner}${comma}${renderedKey}: ${flowText}}`;
      return ok;
    }
    return fail(`"${parentKey}.${childKey}" flow value is not a single []`);
  }
  if (topRest !== "") {
    return fail(`parent "${parentKey}" is inline (flow/null), expected a block`);
  }
  const end = topBlockEnd(lines, topIdx);
  const childIdx = findChild(lines, topIdx + 1, end, childKey);
  if (childIdx < 0) {
    const at = blockInsertionPoint(lines, topIdx + 1, end);
    lines.splice(at, 0, `  ${childKey}:`, ...itemLines);
    return ok;
  }
  const line = lines[childIdx] ?? "";
  const rest = childLineRest(line, childKey);
  const trimmed = rest.trim();
  if (trimmed === "[]") {
    lines.splice(childIdx, 1, `  ${childKey}:${commentSuffix(rest)}`, ...itemLines);
    return ok;
  }
  if (trimmed === "") {
    const nestedEnd = childBlockEnd(lines, childIdx, end);
    const hasItems = lines.slice(childIdx + 1, nestedEnd).some((l) => l.trim() !== "");
    if (hasItems) return fail(`"${parentKey}.${childKey}" already has sequence items`);
    lines.splice(childIdx + 1, 0, ...itemLines);
    return ok;
  }
  return fail(`"${parentKey}.${childKey}" is inline (flow/scalar), expected [] or a block`);
}

/** Append one block-style item to the top-level `evidence:` sequence. */
function appendEvidenceItem(lines: string[], itemLines: string[]): EditResult {
  const topIdx = findTop(lines, "evidence");
  if (topIdx < 0) {
    lines.push("evidence:", ...itemLines);
    return ok;
  }
  const line = lines[topIdx] ?? "";
  const rest = line.slice("evidence".length + 1);
  const trimmed = rest.trim();
  if (trimmed === "[]") {
    lines.splice(topIdx, 1, `evidence:${commentSuffix(rest)}`, ...itemLines);
    return ok;
  }
  if (trimmed !== "") return fail(`"evidence" is inline (flow), expected a block sequence`);
  const end = topBlockEnd(lines, topIdx);
  const firstContent = lines.slice(topIdx + 1, end).find((l) => l.trim() !== "");
  if (firstContent !== undefined && !/^ {2}-(\s|$)/.test(firstContent)) {
    return fail(`"evidence" block is not a sequence`);
  }
  const at = blockInsertionPoint(lines, topIdx + 1, end);
  lines.splice(at, 0, ...itemLines);
  return ok;
}

/** Non-mutating support check for appending to top-level `relationships:`. */
function checkRelationshipsAppend(lines: string[]): EditResult {
  const topIdx = findTop(lines, "relationships");
  if (topIdx < 0) return ok;
  const line = lines[topIdx] ?? "";
  const rest = line.slice("relationships".length + 1);
  const trimmed = rest.trim();
  if (trimmed === "[]") return ok;
  if (trimmed !== "") {
    return fail(`"relationships" is inline (flow), expected [] or a block sequence`);
  }
  const end = topBlockEnd(lines, topIdx);
  const firstContent = lines.slice(topIdx + 1, end).find((l) => l.trim() !== "");
  if (firstContent !== undefined && !/^ {2}-(\s|$)/.test(firstContent)) {
    return fail(`"relationships" block is not a sequence`);
  }
  return ok;
}

/** Append block-style item(s) to the top-level `relationships:` sequence. */
function appendRelationshipItems(lines: string[], itemLines: string[]): EditResult {
  const probe = checkRelationshipsAppend(lines);
  if (!probe.ok) return probe;
  const topIdx = findTop(lines, "relationships");
  if (topIdx < 0) {
    lines.push("relationships:", ...itemLines);
    return ok;
  }
  const line = lines[topIdx] ?? "";
  const rest = line.slice("relationships".length + 1);
  if (rest.trim() === "[]") {
    lines.splice(topIdx, 1, `relationships:${commentSuffix(rest)}`, ...itemLines);
    return ok;
  }
  const end = topBlockEnd(lines, topIdx);
  const at = blockInsertionPoint(lines, topIdx + 1, end);
  lines.splice(at, 0, ...itemLines);
  return ok;
}

/* ------------------------------------------------------------------ */
/* Draft item -> YAML line builders                                    */
/* ------------------------------------------------------------------ */

type ScalarValue = string | number | boolean | null;

function isScalarValue(value: unknown): value is ScalarValue {
  return (
    value === null ||
    typeof value === "string" ||
    typeof value === "boolean" ||
    (typeof value === "number" && Number.isFinite(value))
  );
}

function buildTrackedMajorLines(items: unknown): string[] | { error: string } {
  if (!Array.isArray(items) || items.length === 0) {
    return { error: "versions.tracked_majors draft is not a non-empty array" };
  }
  const lines: string[] = [];
  for (const item of items) {
    if (!isRecord(item)) return { error: "versions.tracked_majors item is not an object" };
    const major = item["major"];
    const status = item["status"];
    if (!(typeof major === "string" && major !== "") && typeof major !== "number") {
      return { error: "versions.tracked_majors item missing major" };
    }
    if (typeof status !== "string" || status === "") {
      return { error: "versions.tracked_majors item missing status" };
    }
    const entries = Object.entries(item).filter(([, v]) => v !== undefined);
    if (entries.length === 0) return { error: "versions.tracked_majors item is empty" };
    for (let index = 0; index < entries.length; index += 1) {
      const entry = entries[index];
      if (!entry) continue;
      const [key, value] = entry;
      if (!/^[A-Za-z0-9_-]+$/.test(key) || !isScalarValue(value)) {
        return { error: `versions.tracked_majors item has unsupported value for ${key}` };
      }
      const prefix = index === 0 ? "    - " : "      ";
      lines.push(`${prefix}${key}: ${yamlScalar(value)}`);
    }
  }
  return lines;
}

function buildTierLines(tiers: unknown): string[] | { error: string } {
  if (!Array.isArray(tiers) || tiers.length === 0) {
    return { error: "pricing.tiers draft is not a non-empty array" };
  }
  const lines: string[] = [];
  for (const tier of tiers) {
    if (!isRecord(tier)) return { error: "pricing.tiers item is not an object" };
    const name = tier["name"];
    const summary = tier["summary"];
    const price = tier["price_usd_month"];
    if (typeof name !== "string" || name.trim() === "") {
      return { error: "pricing.tiers item missing name" };
    }
    if (typeof summary !== "string") return { error: "pricing.tiers item missing summary" };
    if (
      price !== undefined &&
      price !== null &&
      (typeof price !== "number" || !Number.isFinite(price))
    ) {
      return { error: "pricing.tiers item has non-numeric price_usd_month" };
    }
    lines.push(`    - name: ${yamlScalar(name)}`);
    lines.push(`      price_usd_month: ${yamlScalar(price ?? null)}`);
    lines.push(`      summary: ${yamlScalar(summary)}`);
  }
  return lines;
}

/** Flow-safe scalar text (JSON-quoted strings) for single-line flow parents. */
function flowScalarText(value: ScalarValue): string {
  if (value === null) return "null";
  if (typeof value === "string") return JSON.stringify(value);
  return String(value);
}

function buildTrackedMajorFlowText(items: unknown): string | null {
  if (!Array.isArray(items) || items.length === 0) return null;
  const parts: string[] = [];
  for (const item of items) {
    if (!isRecord(item)) return null;
    const fields: string[] = [];
    for (const [key, value] of Object.entries(item)) {
      if (value === undefined) continue;
      if (!/^[A-Za-z0-9_-]+$/.test(key) || !isScalarValue(value)) return null;
      fields.push(`${key}: ${flowScalarText(value)}`);
    }
    if (fields.length === 0) return null;
    parts.push(`{${fields.join(", ")}}`);
  }
  return `[${parts.join(", ")}]`;
}

function buildTierFlowText(tiers: unknown): string | null {
  if (!Array.isArray(tiers) || tiers.length === 0) return null;
  const parts: string[] = [];
  for (const tier of tiers) {
    if (!isRecord(tier)) return null;
    const name = tier["name"];
    const summary = tier["summary"];
    const price = tier["price_usd_month"];
    if (typeof name !== "string" || typeof summary !== "string") return null;
    if (price !== undefined && price !== null && typeof price !== "number") return null;
    parts.push(
      `{name: ${flowScalarText(name)}, price_usd_month: ${flowScalarText(price ?? null)}, summary: ${flowScalarText(summary)}}`,
    );
  }
  return `[${parts.join(", ")}]`;
}

function buildEvidenceLines(entry: {
  id: string;
  claim: string;
  source_url: string;
  source_tier: string;
  observed_at: string;
}): string[] {
  const rows: Array<readonly [string, string | null]> = [
    ["id", entry.id],
    ["claim", entry.claim],
    ["source_url", entry.source_url],
    ["source_tier", entry.source_tier],
    ["version_scope", null],
    ["observed_at", entry.observed_at],
  ];
  return rows.map(([key, value], index) =>
    index === 0 ? `  - ${key}: ${yamlScalar(value)}` : `    ${key}: ${yamlScalar(value)}`,
  );
}

function buildRelationshipLines(edge: DraftEdge, evidenceId: string): string[] {
  return [
    `  - target_id: ${yamlScalar(edge.target_id)}`,
    `    relation: ${yamlScalar(edge.relation)}`,
    `    status: ${yamlScalar(edge.status)}`,
    `    evidence_ids: [${JSON.stringify(evidenceId)}]`,
  ];
}

/* ------------------------------------------------------------------ */
/* Draft parsing                                                       */
/* ------------------------------------------------------------------ */

function normalizeEdgeItem(
  rawEdge: unknown,
  inheritRecordId: string,
  inheritSourceUrl: string | null,
  inheritObservedAt: string | null,
): DraftEdge | null {
  if (!isRecord(rawEdge)) return null;
  const recordId =
    typeof rawEdge["record_id"] === "string" ? rawEdge["record_id"] : inheritRecordId;
  const targetId = typeof rawEdge["target_id"] === "string" ? rawEdge["target_id"] : "";
  const relationRaw = rawEdge["relation_candidate"] ?? rawEdge["relation"];
  const statusRaw = rawEdge["status_candidate"] ?? rawEdge["status"];
  const noteRaw = rawEdge["evidence_note"] ?? rawEdge["claim"];
  return {
    record_id: recordId,
    target_id: targetId,
    relation: typeof relationRaw === "string" ? relationRaw : "",
    status: typeof statusRaw === "string" ? statusRaw : "",
    evidence_note: typeof noteRaw === "string" ? noteRaw : "",
    source_url: isHttpUrl(rawEdge["source_url"]) ? rawEdge["source_url"] : inheritSourceUrl,
    observed_at: pickDate(rawEdge["observed_at"]) ?? inheritObservedAt,
  };
}

function normalizeDraftItem(item: unknown, fileObservedAt: string | null): NormalizedDraft {
  const fallback: NormalizedDraft = {
    record_id: "",
    kind: "registry",
    source_url: null,
    observed_at: fileObservedAt,
    confidence: null,
    entries: [],
    edges: [],
    unmapped_fields: [],
    unrecognized: true,
  };
  if (!isRecord(item)) return fallback;

  const recordId = typeof item["record_id"] === "string" ? item["record_id"] : "";
  const sourceUrl = isHttpUrl(item["source_url"]) ? item["source_url"] : null;
  const observedAt = pickDate(item["observed_at"]) ?? fileObservedAt;
  const confidence = typeof item["confidence"] === "string" ? item["confidence"] : null;

  const fieldsRaw = item["fields"];
  const tiersRaw = item["tiers_draft"];
  const edgesRaw = item["edges"];
  const hasFields = isRecord(fieldsRaw);
  const hasTiers = Array.isArray(tiersRaw);
  const hasEdges = Array.isArray(edgesRaw);
  if (!hasFields && !hasTiers && !hasEdges) {
    return {
      ...fallback,
      record_id: recordId,
      confidence,
      observed_at: observedAt,
      source_url: sourceUrl,
    };
  }

  const entries: NormalizedEntry[] = [];
  const unmapped: string[] = [];
  if (isRecord(fieldsRaw)) {
    for (const [key, value] of Object.entries(fieldsRaw)) {
      if (!REGISTRY_FIELDS.has(key)) {
        unmapped.push(key);
        continue;
      }
      const draftAfter =
        isRecord(value) && "draft_after" in value ? value["draft_after"] : undefined;
      entries.push({ field: key as MappedField, draft_after: draftAfter });
    }
  }
  if (hasTiers) {
    entries.push({ field: "pricing.tiers", draft_after: tiersRaw });
  }
  const edges: DraftEdge[] = hasEdges
    ? edgesRaw
        .map((edge): DraftEdge | null => normalizeEdgeItem(edge, recordId, sourceUrl, observedAt))
        .filter((edge): edge is DraftEdge => edge !== null)
    : [];
  return {
    record_id: recordId,
    kind: hasFields || hasEdges ? "registry" : "context",
    source_url: sourceUrl,
    observed_at: observedAt,
    confidence,
    entries,
    edges,
    unmapped_fields: unmapped,
    unrecognized: false,
  };
}

function isFlatEdgeItem(item: unknown): boolean {
  return isRecord(item) && "target_id" in item && "record_id" in item;
}

/** Group flat edge items (real dependency-edges shape) by record_id, first-seen order. */
function groupFlatEdges(
  items: unknown[],
  fileObservedAt: string | null,
  into: NormalizedDraft[],
): void {
  const byRecord = new Map<string, NormalizedDraft>();
  for (const draft of into) {
    if (draft.edges.length > 0 && !byRecord.has(draft.record_id))
      byRecord.set(draft.record_id, draft);
  }
  for (const item of items) {
    const edge = normalizeEdgeItem(item, "", null, fileObservedAt);
    if (!edge) continue;
    let draft = byRecord.get(edge.record_id);
    if (!draft) {
      draft = {
        record_id: edge.record_id,
        kind: "registry",
        source_url: edge.source_url,
        observed_at: edge.observed_at ?? fileObservedAt,
        confidence: null,
        entries: [],
        edges: [],
        unmapped_fields: [],
        unrecognized: false,
      };
      byRecord.set(edge.record_id, draft);
      into.push(draft);
    }
    draft.edges.push(edge);
  }
}

export function parseDraftFile(raw: unknown): NormalizedDraft[] {
  if (!isRecord(raw) && !Array.isArray(raw)) {
    throw new Error("draft file is not a JSON object or array");
  }
  const fileObservedAt = isRecord(raw)
    ? (pickDate(raw["observed_at"]) ?? pickDate(raw["generated_at"]))
    : null;
  const draftsRaw: unknown = Array.isArray(raw) ? raw : raw["drafts"];
  const out: NormalizedDraft[] = [];
  let hasDrafts = false;
  if (Array.isArray(draftsRaw)) {
    hasDrafts = true;
    const flatItems = draftsRaw.filter(isFlatEdgeItem);
    const regularItems = draftsRaw.filter((item) => !isFlatEdgeItem(item));
    // Preserve first-seen order when the list is purely flat edges.
    if (flatItems.length === draftsRaw.length) {
      groupFlatEdges(draftsRaw, fileObservedAt, out);
    } else {
      for (const item of regularItems) out.push(normalizeDraftItem(item, fileObservedAt));
      if (flatItems.length > 0) groupFlatEdges(flatItems, fileObservedAt, out);
    }
  }
  const topEdgesRaw: unknown = isRecord(raw) ? raw["edges"] : null;
  if (Array.isArray(topEdgesRaw) && topEdgesRaw.length > 0 && !Array.isArray(raw)) {
    // Real staging shape: {observed_at, edges:[{record_id,target_id,...}]}.
    // When drafts[] also exists, flat edges append to matching grouped drafts.
    groupFlatEdges(topEdgesRaw, fileObservedAt, out);
    hasDrafts = true;
  }
  if (!hasDrafts) throw new Error("draft file has no drafts array");
  return out;
}

/* ------------------------------------------------------------------ */
/* Record index                                                        */
/* ------------------------------------------------------------------ */

function walkRecordFiles(dir: string): string[] {
  if (!existsSync(dir)) return [];
  const files: string[] = [];
  const walk = (current: string): void => {
    for (const entry of readdirSync(current, { withFileTypes: true }).sort((a, b) =>
      a.name < b.name ? -1 : 1,
    )) {
      const full = join(current, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.isFile() && entry.name.endsWith(".md") && entry.name !== "README.md") {
        files.push(full);
      }
    }
  };
  walk(dir);
  return files;
}

/** Build frontmatter `id -> file path` index over the records directory. */
export function buildRecordIndex(recordsDir: string): Map<string, string> {
  const index = new Map<string, string>();
  for (const filePath of walkRecordFiles(recordsDir)) {
    try {
      const split = splitFrontmatter(readFileSync(filePath, "utf8"));
      if (!split) continue;
      const fm = parseFrontmatter(split.fmLines);
      const id = fm?.["id"];
      if (typeof id === "string" && id !== "" && !index.has(id)) index.set(id, filePath);
    } catch {
      // Unreadable/unparseable files are simply not indexed.
    }
  }
  return index;
}

/* ------------------------------------------------------------------ */
/* Planner                                                             */
/* ------------------------------------------------------------------ */

type PlannedField = {
  field: MappedField;
  subfield?: string;
  before: unknown;
  draft_after: unknown;
  action: "apply" | "already-present" | "conflict" | "invalid";
  reason?: string;
};

type RecordState = {
  path: string;
  relPath: string;
  split: SplitFrontmatter;
  frontmatter: Record<string, unknown>;
  dirty: boolean;
};

function loadState(path: string, recordsDir: string): RecordState | { error: string } {
  let content: string;
  try {
    content = readFileSync(path, "utf8");
  } catch (err) {
    return { error: `cannot read record: ${err instanceof Error ? err.message : String(err)}` };
  }
  const split = splitFrontmatter(content);
  if (!split) return { error: "record frontmatter fences not found (expected --- blocks, LF)" };
  const fm = parseFrontmatter(split.fmLines);
  if (!fm) return { error: "record frontmatter YAML failed to parse" };
  return { path, relPath: relative(recordsDir, path), split, frontmatter: fm, dirty: false };
}

function planScalar(
  field: MappedField,
  current: unknown,
  draftAfter: unknown,
  planned: PlannedField[],
): void {
  const before = normalizeValue(current);
  if (typeof draftAfter !== "string" || draftAfter.trim() === "" || draftAfter === "unknown") {
    planned.push({
      field,
      before,
      draft_after: draftAfter ?? null,
      action: "invalid",
      reason: "empty or non-string draft value",
    });
    return;
  }
  if (
    (field === "links.documentation" || field === "links.repository") &&
    !draftAfter.startsWith("https://")
  ) {
    // Catalog schema requires ^https:// for links.documentation and
    // links.repository; an http:// homepage/repo URL must never be written
    // verbatim (2026-12-13 incident: amqplib/better-sqlite3/chai fills
    // failed validation).
    planned.push({
      field,
      before,
      draft_after: draftAfter,
      action: "invalid",
      reason: "draft URL must use https:// (schema pattern)",
    });
    return;
  }
  if (isEmptyish(current)) {
    planned.push({ field, before, draft_after: draftAfter, action: "apply" });
  } else if (deepEqual(before, draftAfter)) {
    planned.push({ field, before, draft_after: draftAfter, action: "already-present" });
  } else {
    planned.push({
      field,
      before,
      draft_after: draftAfter,
      action: "conflict",
      reason: "record already has a non-empty differing value",
    });
  }
}

function planArray(
  field: MappedField,
  current: unknown,
  draftAfter: unknown,
  planned: PlannedField[],
): void {
  const before = normalizeValue(current);
  if (!Array.isArray(draftAfter) || draftAfter.length === 0) {
    planned.push({
      field,
      before,
      draft_after: draftAfter ?? null,
      action: "invalid",
      reason: "empty or non-array draft value",
    });
    return;
  }
  const normalizedDraft = normalizeValue(draftAfter);
  if (isEmptyish(current)) {
    planned.push({ field, before, draft_after: normalizedDraft, action: "apply" });
  } else if (deepEqual(before, normalizedDraft)) {
    planned.push({ field, before, draft_after: normalizedDraft, action: "already-present" });
  } else {
    planned.push({
      field,
      before,
      draft_after: normalizedDraft,
      action: "conflict",
      reason: "record already has a non-empty differing value",
    });
  }
}

const MAINTAINER_SUBS = ["name", "type", "url"] as const;

function planMaintainer(current: unknown, draftAfter: unknown, planned: PlannedField[]): void {
  const before = normalizeValue(current);
  if (!isRecord(draftAfter)) {
    planned.push({
      field: "maintainer",
      before,
      draft_after: draftAfter ?? null,
      action: "invalid",
      reason: "draft maintainer is not an object",
    });
    return;
  }
  const draftName = draftAfter["name"];
  if (typeof draftName !== "string" || draftName.trim() === "" || draftName === "unknown") {
    planned.push({
      field: "maintainer",
      subfield: "name",
      before,
      draft_after: draftAfter,
      action: "invalid",
      reason: "draft maintainer name is missing/unknown",
    });
    return;
  }
  if (current !== undefined && current !== null && !isRecord(current)) {
    planned.push({
      field: "maintainer",
      before,
      draft_after: draftAfter,
      action: "conflict",
      reason: "record maintainer is not an object",
    });
    return;
  }
  const currentRecord = isRecord(current) ? current : {};
  for (const sub of MAINTAINER_SUBS) {
    if (!(sub in draftAfter)) continue;
    const draftValue = draftAfter[sub];
    const currentValue = normalizeValue(currentRecord[sub]);
    if (typeof draftValue !== "string" || draftValue.trim() === "") {
      planned.push({
        field: "maintainer",
        subfield: sub,
        before: currentValue,
        draft_after: draftValue ?? null,
        action: "invalid",
        reason: "empty or non-string draft value",
      });
      continue;
    }
    if (draftValue === "unknown" && sub !== "name") {
      // Producer placeholder for "type unknown": fills an empty type, never
      // overwrites or conflicts with a real current value.
      if (isEmptyish(currentValue)) {
        planned.push({
          field: "maintainer",
          subfield: sub,
          before: currentValue,
          draft_after: draftValue,
          action: "apply",
        });
      } else {
        planned.push({
          field: "maintainer",
          subfield: sub,
          before: currentValue,
          draft_after: draftValue,
          action: "already-present",
        });
      }
      continue;
    }
    if (isEmptyish(currentValue)) {
      planned.push({
        field: "maintainer",
        subfield: sub,
        before: currentValue,
        draft_after: draftValue,
        action: "apply",
      });
    } else if (deepEqual(currentValue, draftValue)) {
      planned.push({
        field: "maintainer",
        subfield: sub,
        before: currentValue,
        draft_after: draftValue,
        action: "already-present",
      });
    } else {
      planned.push({
        field: "maintainer",
        subfield: sub,
        before: currentValue,
        draft_after: draftValue,
        action: "conflict",
        reason: "record already has a non-empty differing value",
      });
    }
  }
}

const FIELD_PATHS: Record<Exclude<MappedField, "maintainer">, string[]> = {
  "license.spdx": ["license", "spdx"],
  "links.documentation": ["links", "documentation"],
  "links.repository": ["links", "repository"],
  "versions.latest_stable": ["versions", "latest_stable"],
  "versions.tracked_majors": ["versions", "tracked_majors"],
  "pricing.tiers": ["pricing", "tiers"],
};

const SKIP_FIELD_VALUES = new Set<string>([
  ...REGISTRY_FIELDS,
  "maintainer.name",
  "maintainer.type",
  "maintainer.url",
]);

/** Normalize `--skip-fields` values (comma lists allowed); throws on unknown fields. */
export function normalizeSkipFields(values: readonly string[] | undefined): string[] {
  if (!values) return [];
  const out: string[] = [];
  for (const value of values) {
    for (const part of value.split(",")) {
      const field = part.trim();
      if (field === "") continue;
      if (!SKIP_FIELD_VALUES.has(field)) {
        throw new Error(
          `unknown --skip-fields field: ${field} (allowed: ${[...SKIP_FIELD_VALUES].join(", ")})`,
        );
      }
      if (!out.includes(field)) out.push(field);
    }
  }
  return out;
}

function isUserSkipped(item: PlannedField, skipSet: ReadonlySet<string>): boolean {
  return skipSet.has(item.field) || (item.subfield !== undefined && skipSet.has(fieldLabel(item)));
}

function maxEvidenceNumber(frontmatter: Record<string, unknown>): number {
  const evidence = frontmatter["evidence"];
  let max = 0;
  if (Array.isArray(evidence)) {
    for (const item of evidence) {
      if (!isRecord(item)) continue;
      const id = item["id"];
      const match = typeof id === "string" ? /^ev-(\d+)$/.exec(id) : null;
      if (match?.[1]) max = Math.max(max, Number(match[1]));
    }
  }
  return max;
}

function nextEvidenceId(frontmatter: Record<string, unknown>): string {
  return `ev-${String(maxEvidenceNumber(frontmatter) + 1).padStart(3, "0")}`;
}

function fieldLabel(planned: PlannedField): string {
  return planned.subfield ? `${planned.field}.${planned.subfield}` : planned.field;
}

export type ApplyOptions = {
  draftPaths: string[];
  recordsDir: string;
  dryRun: boolean;
  includeLowConfidence?: boolean;
  limit?: number | null;
  skipFields?: readonly string[];
};

export function applyStagingDrafts(options: ApplyOptions): ApplyReport {
  if (options.draftPaths.length === 0) {
    throw new Error("at least one --drafts file is required");
  }
  if (!existsSync(options.recordsDir)) {
    throw new Error(`records dir not found: ${options.recordsDir}`);
  }
  const includeLow = options.includeLowConfidence ?? false;
  const limit = options.limit ?? null;
  const skipFields = normalizeSkipFields(options.skipFields);
  const skipSet = new Set(skipFields);

  const drafts: NormalizedDraft[] = [];
  for (const draftPath of options.draftPaths) {
    let raw: unknown;
    try {
      raw = JSON.parse(readFileSync(draftPath, "utf8")) as unknown;
    } catch (err) {
      throw new Error(
        `cannot read draft file ${draftPath}: ${err instanceof Error ? err.message : String(err)}`,
      );
    }
    try {
      drafts.push(...parseDraftFile(raw));
    } catch (err) {
      throw new Error(
        `cannot parse draft file ${draftPath}: ${err instanceof Error ? err.message : String(err)}`,
      );
    }
  }
  const considered = limit === null ? drafts : drafts.slice(0, limit);

  const index = buildRecordIndex(options.recordsDir);
  const states = new Map<string, RecordState>();
  const report: ApplyReport = {
    mode: options.dryRun ? "dry-run" : "apply",
    records_dir: options.recordsDir,
    draft_files: [...options.draftPaths],
    include_low_confidence: includeLow,
    limit,
    skip_fields: skipFields,
    applied: [],
    skipped: [],
    conflicts: [],
    summary: {
      drafts_processed: 0,
      applied_records: 0,
      applied_fields: 0,
      applied_edges: 0,
      skipped_edges: 0,
      skipped_entries: 0,
      skipped_fields: 0,
      conflict_fields: 0,
      evidence_appended: 0,
    },
  };

  const loadCached = (recordId: string): RecordState | { error: string; path: string } | null => {
    const cached = states.get(recordId);
    if (cached) return cached;
    const path = index.get(recordId);
    if (!path) return null;
    const loaded = loadState(path, options.recordsDir);
    if ("error" in loaded) return { ...loaded, path };
    states.set(recordId, loaded);
    return loaded;
  };

  for (const draft of considered) {
    report.summary.drafts_processed += 1;

    if (draft.record_id === "") {
      report.skipped.push({
        record_id: "<missing>",
        kind: draft.kind,
        reason: "draft missing record_id",
      });
      continue;
    }
    if (draft.confidence === "low-incomplete" && !includeLow) {
      report.skipped.push({
        record_id: draft.record_id,
        kind: draft.kind,
        reason:
          "low-confidence draft (confidence=low-incomplete) skipped; pass --include-low to apply",
      });
      continue;
    }
    const stateOrError = loadCached(draft.record_id);
    if (stateOrError === null) {
      report.skipped.push({
        record_id: draft.record_id,
        kind: draft.kind,
        reason: `record not found in ${options.recordsDir}`,
      });
      continue;
    }
    if ("error" in stateOrError) {
      report.skipped.push({
        record_id: draft.record_id,
        path: relative(options.recordsDir, stateOrError.path),
        kind: draft.kind,
        reason: `unsupported record structure: ${stateOrError.error}`,
      });
      continue;
    }
    const state = stateOrError;
    if (draft.unrecognized) {
      report.skipped.push({
        record_id: draft.record_id,
        path: state.relPath,
        kind: draft.kind,
        reason: "unrecognized draft shape (expected registry fields, tiers_draft, or edges)",
      });
      continue;
    }
    for (const field of draft.unmapped_fields) {
      report.skipped.push({
        record_id: draft.record_id,
        path: state.relPath,
        kind: draft.kind,
        field,
        reason: "unmapped draft field ignored",
      });
    }

    const planned: PlannedField[] = [];
    for (const entry of draft.entries) {
      if (entry.field === "maintainer") {
        planMaintainer(getPath(state.frontmatter, ["maintainer"]), entry.draft_after, planned);
      } else if (entry.field === "versions.tracked_majors" || entry.field === "pricing.tiers") {
        planArray(
          entry.field,
          getPath(state.frontmatter, FIELD_PATHS[entry.field]),
          entry.draft_after,
          planned,
        );
      } else {
        planScalar(
          entry.field,
          getPath(state.frontmatter, FIELD_PATHS[entry.field]),
          entry.draft_after,
          planned,
        );
      }
    }

    const userSkipped = planned.filter((item) => isUserSkipped(item, skipSet));
    const effectivePlanned = planned.filter((item) => !isUserSkipped(item, skipSet));
    for (const item of userSkipped) {
      report.summary.skipped_fields += 1;
      report.skipped.push({
        record_id: draft.record_id,
        path: state.relPath,
        kind: draft.kind,
        field: fieldLabel(item),
        reason: `--skip-fields excludes ${fieldLabel(item)}`,
      });
    }

    for (const item of effectivePlanned) {
      if (item.action === "conflict") {
        report.conflicts.push({
          record_id: draft.record_id,
          path: state.relPath,
          field: item.field,
          ...(item.subfield ? { subfield: item.subfield } : {}),
          before: item.before,
          draft_after: item.draft_after,
          reason: item.reason ?? "conflict",
        });
      } else if (item.action === "invalid") {
        report.skipped.push({
          record_id: draft.record_id,
          path: state.relPath,
          kind: draft.kind,
          field: fieldLabel(item),
          reason: `invalid draft value: ${item.reason ?? "invalid"}`,
        });
      }
    }

    // Relationships edges: append-only planning (never conflicts).
    type EdgeCandidate = {
      edge: DraftEdge;
      source_url: string;
      observed_at: string;
      claim: string;
    };
    const edgeCandidates: EdgeCandidate[] = [];
    {
      const relRaw = state.frontmatter["relationships"];
      const existingPairs = new Set<string>();
      if (Array.isArray(relRaw)) {
        for (const rel of relRaw) {
          if (
            isRecord(rel) &&
            typeof rel["target_id"] === "string" &&
            typeof rel["relation"] === "string"
          ) {
            existingPairs.add(`${rel["target_id"]}|${rel["relation"]}`);
          }
        }
      } else if (relRaw !== undefined) {
        // Non-array relationships value: every edge is unsupported.
        existingPairs.add("__non_array_relationships__");
      }
      const plannedPairs = new Set<string>();
      for (const edge of draft.edges) {
        const subfield = edge.target_id === "" ? undefined : edge.target_id;
        const skipEdge = (reason: string): void => {
          report.summary.skipped_edges += 1;
          report.skipped.push({
            record_id: draft.record_id,
            path: state.relPath,
            kind: draft.kind,
            field: "relationships",
            ...(subfield ? { subfield } : {}),
            reason,
          });
        };
        if (edge.record_id !== "" && edge.record_id !== draft.record_id) {
          skipEdge(`edge record_id ${edge.record_id} does not match draft record_id`);
          continue;
        }
        if (!TARGET_ID_PATTERN.test(edge.target_id)) {
          skipEdge(`invalid draft edge: missing or invalid target_id "${edge.target_id}"`);
          continue;
        }
        if (!RELATION_VALUES.has(edge.relation)) {
          skipEdge(`invalid draft edge: invalid relation "${edge.relation}"`);
          continue;
        }
        if (!RELATION_STATUS_VALUES.has(edge.status)) {
          skipEdge(`invalid draft edge: invalid status "${edge.status}"`);
          continue;
        }
        if (edge.target_id === draft.record_id) {
          skipEdge("self-edge skipped");
          continue;
        }
        if (!index.has(edge.target_id)) {
          skipEdge(`target ${edge.target_id} not in catalog index`);
          continue;
        }
        const pair = `${edge.target_id}|${edge.relation}`;
        if (existingPairs.has(pair) || plannedPairs.has(pair)) {
          skipEdge(`edge already present on record (${edge.target_id} ${edge.relation})`);
          continue;
        }
        if (existingPairs.has("__non_array_relationships__")) {
          skipEdge(`unsupported structure: "relationships" is not an array`);
          continue;
        }
        const sourceUrl = edge.source_url ?? draft.source_url;
        const observedAt = edge.observed_at ?? draft.observed_at;
        if (!sourceUrl) {
          skipEdge("cannot append edge evidence: draft provides no source_url");
          continue;
        }
        if (!observedAt) {
          skipEdge(
            "cannot append edge evidence: draft provides no observed_at (draft or file level)",
          );
          continue;
        }
        const note =
          edge.evidence_note.trim() === "" ? "npm registry dependency" : edge.evidence_note.trim();
        const claim = capClaim(
          `${CLAIM_PREFIX} relationship ${edge.relation} ${edge.target_id} for ${draft.record_id}: ${note} (source: ${sourceUrl}).`,
        );
        plannedPairs.add(pair);
        edgeCandidates.push({ edge, source_url: sourceUrl, observed_at: observedAt, claim });
      }
    }

    const toApply = effectivePlanned.filter((item) => item.action === "apply");
    if (toApply.length === 0 && edgeCandidates.length === 0) {
      const present = effectivePlanned.filter((item) => item.action === "already-present").length;
      const conflicted = effectivePlanned.filter((item) => item.action === "conflict").length;
      const invalid = effectivePlanned.filter((item) => item.action === "invalid").length;
      report.skipped.push({
        record_id: draft.record_id,
        path: state.relPath,
        kind: draft.kind,
        reason: `no applicable fields (already-present=${present}, conflicts=${conflicted}, invalid=${invalid}, user-skipped=${userSkipped.length})`,
      });
      continue;
    }

    const lines = [...state.split.fmLines];
    const unsupported = new Map<PlannedField, string>();
    let maintainerDone = false;

    for (const item of toApply) {
      let result: EditResult;
      try {
        switch (item.field) {
          case "license.spdx":
            result = setChildScalar(lines, "license", "spdx", item.draft_after as string);
            break;
          case "links.documentation":
            result = setChildScalar(lines, "links", "documentation", item.draft_after as string);
            break;
          case "links.repository":
            result = setChildScalar(lines, "links", "repository", item.draft_after as string);
            break;
          case "versions.latest_stable":
            result = setChildScalar(lines, "versions", "latest_stable", item.draft_after as string);
            break;
          case "versions.tracked_majors": {
            const built = buildTrackedMajorLines(item.draft_after);
            result = Array.isArray(built)
              ? setSequenceField(
                  lines,
                  "versions",
                  "tracked_majors",
                  built,
                  buildTrackedMajorFlowText(item.draft_after),
                )
              : fail(built.error);
            break;
          }
          case "pricing.tiers": {
            const built = buildTierLines(item.draft_after);
            result = Array.isArray(built)
              ? setSequenceField(
                  lines,
                  "pricing",
                  "tiers",
                  built,
                  buildTierFlowText(item.draft_after),
                )
              : fail(built.error);
            break;
          }
          case "maintainer": {
            if (maintainerDone) {
              result = ok;
              break;
            }
            maintainerDone = true;
            const subs = toApply
              .filter((p) => p.field === "maintainer")
              .map((p) => [p.subfield ?? "", p.draft_after as string] as const);
            result = setMaintainer(lines, subs);
            if (!result.ok) {
              for (const p of toApply.filter((p) => p.field === "maintainer")) {
                unsupported.set(p, result.reason);
              }
            }
            break;
          }
        }
      } catch (err) {
        result = fail(err instanceof Error ? err.message : String(err));
      }
      if (!result.ok && !unsupported.has(item)) unsupported.set(item, result.reason);
    }

    const finalApplied = toApply.filter((item) => !unsupported.has(item));
    for (const [item, reason] of unsupported) {
      report.skipped.push({
        record_id: draft.record_id,
        path: state.relPath,
        kind: draft.kind,
        field: fieldLabel(item),
        reason: `unsupported structure: ${reason}`,
      });
    }
    if (finalApplied.length === 0 && edgeCandidates.length === 0) {
      report.skipped.push({
        record_id: draft.record_id,
        path: state.relPath,
        kind: draft.kind,
        reason: "no applicable fields (all candidate fields unsupported)",
      });
      continue;
    }

    // Evidence append (only when at least one field actually applies).
    let evidence: AppliedEntry["evidence"] = null;
    let evidenceSkippedReason: string | undefined;
    const linesBeforeEvidence = [...lines];
    if (finalApplied.length === 0) {
      // Edge-only drafts reference per-edge evidence below; no field-level evidence.
    } else if (!draft.source_url) {
      evidenceSkippedReason = "draft provides no source_url";
    } else if (!draft.observed_at) {
      evidenceSkippedReason = "draft provides no observed_at (draft or file level)";
    } else {
      const sourceTier = draft.kind === "registry" ? REGISTRY_SOURCE_TIER : CONTEXT_SOURCE_TIER;
      const claim = capClaim(
        `${CLAIM_PREFIX} ${draft.kind} draft applied to ${draft.record_id}: ${finalApplied.map(fieldLabel).join(", ")} (source: ${draft.source_url}).`,
      );
      const existing = state.frontmatter["evidence"];
      const duplicate = Array.isArray(existing)
        ? existing.find(
            (item) =>
              isRecord(item) &&
              item["source_url"] === draft.source_url &&
              typeof item["claim"] === "string" &&
              item["claim"].startsWith(CLAIM_PREFIX),
          )
        : undefined;
      if (duplicate && isRecord(duplicate) && typeof duplicate["id"] === "string") {
        evidence = {
          id: duplicate["id"],
          source_url: draft.source_url,
          source_tier: sourceTier,
          observed_at: draft.observed_at,
          appended: false,
        };
      } else {
        const evidenceEntry = {
          id: nextEvidenceId(state.frontmatter),
          claim,
          source_url: draft.source_url,
          source_tier: sourceTier,
          observed_at: draft.observed_at,
        };
        const appendResult = appendEvidenceItem(lines, buildEvidenceLines(evidenceEntry));
        if (appendResult.ok) {
          evidence = {
            id: evidenceEntry.id,
            source_url: evidenceEntry.source_url,
            source_tier: evidenceEntry.source_tier,
            observed_at: evidenceEntry.observed_at,
            appended: true,
          };
        } else {
          lines.splice(0, lines.length, ...linesBeforeEvidence);
          evidenceSkippedReason = `evidence append unsupported: ${appendResult.reason}`;
        }
      }
    }

    // Relationship edges: append per-edge evidence first, then the edge itself.
    const appliedEdges: AppliedEdge[] = [];
    const edgeEvidences: EvidenceReport[] = [];
    for (const candidate of edgeCandidates) {
      const { edge } = candidate;
      const skipAppliedEdge = (reason: string): void => {
        report.summary.skipped_edges += 1;
        report.skipped.push({
          record_id: draft.record_id,
          path: state.relPath,
          kind: draft.kind,
          field: "relationships",
          ...(edge.target_id !== "" ? { subfield: edge.target_id } : {}),
          reason,
        });
      };
      const relationshipSupported = checkRelationshipsAppend(lines);
      if (!relationshipSupported.ok) {
        skipAppliedEdge(`unsupported structure: ${relationshipSupported.reason}`);
        continue;
      }
      const evidenceEntry = {
        id: nextEvidenceId(parseFrontmatter(lines) ?? state.frontmatter),
        claim: candidate.claim,
        source_url: candidate.source_url,
        source_tier: draft.kind === "registry" ? REGISTRY_SOURCE_TIER : CONTEXT_SOURCE_TIER,
        observed_at: candidate.observed_at,
      };
      const linesBeforeEdge = [...lines];
      const appendResult = appendEvidenceItem(lines, buildEvidenceLines(evidenceEntry));
      if (!appendResult.ok) {
        lines.splice(0, lines.length, ...linesBeforeEdge);
        skipAppliedEdge(`evidence append unsupported: ${appendResult.reason}`);
        continue;
      }
      const relationshipResult = appendRelationshipItems(
        lines,
        buildRelationshipLines(edge, evidenceEntry.id),
      );
      if (!relationshipResult.ok) {
        lines.splice(0, lines.length, ...linesBeforeEdge);
        skipAppliedEdge(`unsupported structure: ${relationshipResult.reason}`);
        continue;
      }
      appliedEdges.push({
        target_id: edge.target_id,
        relation: edge.relation,
        status: edge.status,
        evidence_id: evidenceEntry.id,
      });
      edgeEvidences.push({
        id: evidenceEntry.id,
        source_url: evidenceEntry.source_url,
        source_tier: evidenceEntry.source_tier,
        observed_at: evidenceEntry.observed_at,
        appended: true,
      });
    }
    if (appliedEdges.length === 0 && finalApplied.length === 0) {
      report.skipped.push({
        record_id: draft.record_id,
        path: state.relPath,
        kind: draft.kind,
        reason: "no applicable fields (no relationship edges could be appended)",
      });
      continue;
    }

    // Verify the edited frontmatter parses and holds exactly the drafted values.
    const candidateSplit: SplitFrontmatter = { fmLines: lines, restLines: state.split.restLines };
    const reparsed = parseFrontmatter(lines);
    let verificationFailure: string | null = null;
    if (!reparsed) {
      verificationFailure = "edited frontmatter failed to re-parse";
    } else {
      for (const item of finalApplied) {
        const actual =
          item.field === "maintainer"
            ? getPath(reparsed, ["maintainer", item.subfield ?? ""])
            : getPath(reparsed, FIELD_PATHS[item.field]);
        if (!deepEqual(actual, item.draft_after)) {
          verificationFailure = `post-edit verification failed for ${fieldLabel(item)}`;
          break;
        }
      }
      if (!verificationFailure && evidence?.appended) {
        const evidenceNow = reparsed["evidence"];
        const found =
          Array.isArray(evidenceNow) &&
          evidenceNow.some((item) => isRecord(item) && item["id"] === evidence.id);
        if (!found) verificationFailure = "post-edit verification failed for appended evidence";
      }
      if (!verificationFailure && appliedEdges.length > 0) {
        const relationshipsNow = reparsed["relationships"];
        for (const edge of appliedEdges) {
          const found =
            Array.isArray(relationshipsNow) &&
            relationshipsNow.some(
              (item) =>
                isRecord(item) &&
                item["target_id"] === edge.target_id &&
                item["relation"] === edge.relation &&
                Array.isArray(item["evidence_ids"]) &&
                item["evidence_ids"].includes(edge.evidence_id),
            );
          if (!found) {
            verificationFailure = `post-edit verification failed for relationship ${edge.target_id} ${edge.relation}`;
            break;
          }
        }
      }
      if (!verificationFailure && edgeEvidences.length > 0) {
        const evidenceNow = reparsed["evidence"];
        for (const edgeEvidence of edgeEvidences) {
          const found =
            Array.isArray(evidenceNow) &&
            evidenceNow.some((item) => isRecord(item) && item["id"] === edgeEvidence.id);
          if (!found) {
            verificationFailure = `post-edit verification failed for relationship evidence ${edgeEvidence.id}`;
            break;
          }
        }
      }
    }
    if (verificationFailure || !reparsed) {
      for (const item of finalApplied) {
        report.skipped.push({
          record_id: draft.record_id,
          path: state.relPath,
          kind: draft.kind,
          field: fieldLabel(item),
          reason: `unsupported structure: ${verificationFailure ?? "verification failed"}`,
        });
      }
      for (const edge of appliedEdges) {
        report.summary.skipped_edges += 1;
        report.skipped.push({
          record_id: draft.record_id,
          path: state.relPath,
          kind: draft.kind,
          field: "relationships",
          subfield: edge.target_id,
          reason: `unsupported structure: ${verificationFailure ?? "verification failed"}`,
        });
      }
      report.skipped.push({
        record_id: draft.record_id,
        path: state.relPath,
        kind: draft.kind,
        reason: "no applicable fields (post-edit verification failed; edits rolled back)",
      });
      continue;
    }

    state.split = candidateSplit;
    state.frontmatter = reparsed;
    state.dirty = true;

    report.applied.push({
      record_id: draft.record_id,
      path: state.relPath,
      kind: draft.kind,
      fields: finalApplied.map((item) => ({
        field: item.field,
        ...(item.subfield ? { subfield: item.subfield } : {}),
        before: item.before,
        draft_after: item.draft_after,
      })),
      edges: appliedEdges,
      evidence,
      evidences: [...(evidence?.appended ? [evidence] : []), ...edgeEvidences],
      ...(evidenceSkippedReason ? { evidence_skipped_reason: evidenceSkippedReason } : {}),
    });
  }

  if (!options.dryRun) {
    for (const state of states.values()) {
      if (state.dirty) writeFileSync(state.path, joinFrontmatter(state.split), "utf8");
    }
  }

  report.summary.applied_records = report.applied.length;
  report.summary.applied_fields = report.applied.reduce((sum, e) => sum + e.fields.length, 0);
  report.summary.applied_edges = report.applied.reduce((sum, e) => sum + e.edges.length, 0);
  report.summary.skipped_entries = report.skipped.length;
  report.summary.conflict_fields = report.conflicts.length;
  report.summary.evidence_appended = report.applied.filter((e) => e.evidence?.appended).length;
  return report;
}

/* ------------------------------------------------------------------ */
/* CLI                                                                 */
/* ------------------------------------------------------------------ */

function flagValue(
  argv: string[],
  index: number,
  flag: string,
  inline: string | undefined,
): string {
  if (inline !== undefined) return inline;
  const next = argv[index + 1];
  if (next === undefined) throw new Error(`${flag} requires a value`);
  return next;
}

export function parseCliArgs(argv: string[]): CliArgs {
  const args: CliArgs = {
    drafts: [],
    dryRun: true,
    apply: false,
    iUnderstandReviewed: false,
    includeLow: false,
    recordsDir: DEFAULT_RECORDS_DIR,
    limit: null,
    report: null,
    skipFields: [],
    help: false,
  };
  let dryRunExplicit = false;
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i] as string;
    const eq = arg.indexOf("=");
    const flag = eq >= 0 ? arg.slice(0, eq) : arg;
    const inline = eq >= 0 ? arg.slice(eq + 1) : undefined;
    switch (flag) {
      case "--drafts": {
        const raw = flagValue(argv, i, flag, inline);
        if (inline === undefined) i += 1;
        if (!raw.trim()) throw new Error("--drafts requires a non-empty file");
        args.drafts.push(raw);
        break;
      }
      case "--dry-run":
        args.dryRun = true;
        dryRunExplicit = true;
        break;
      case "--apply":
        args.apply = true;
        break;
      case "--i-understand-reviewed":
        args.iUnderstandReviewed = true;
        break;
      case "--include-low":
        args.includeLow = true;
        break;
      case "--records-dir": {
        const raw = flagValue(argv, i, flag, inline);
        if (inline === undefined) i += 1;
        if (!raw.trim()) throw new Error("--records-dir requires a non-empty directory");
        args.recordsDir = raw;
        break;
      }
      case "--limit": {
        const raw = flagValue(argv, i, flag, inline);
        if (inline === undefined) i += 1;
        const value = Number(raw);
        if (!Number.isInteger(value) || value < 1) {
          throw new Error(`--limit must be a positive integer (got ${raw})`);
        }
        args.limit = value;
        break;
      }
      case "--report": {
        const raw = flagValue(argv, i, flag, inline);
        if (inline === undefined) i += 1;
        if (!raw.trim()) throw new Error("--report requires a non-empty path");
        args.report = raw;
        break;
      }
      case "--skip-fields": {
        const raw = flagValue(argv, i, flag, inline);
        if (inline === undefined) i += 1;
        if (!raw.trim()) throw new Error("--skip-fields requires a non-empty field list");
        args.skipFields = normalizeSkipFields([...args.skipFields, raw]);
        break;
      }
      case "--help":
      case "-h":
        args.help = true;
        break;
      default:
        throw new Error(`unknown argument: ${arg}`);
    }
  }
  if (args.apply && dryRunExplicit) {
    throw new Error("--dry-run and --apply are mutually exclusive");
  }
  if (args.apply && !args.iUnderstandReviewed) {
    throw new Error(
      "refusing to apply: --apply requires --i-understand-reviewed (drafts must be human-reviewed first)",
    );
  }
  if (args.apply) args.dryRun = false;
  return args;
}

const USAGE = `Usage: npx tsx scripts/apply-staging-drafts.ts --drafts <file> [--drafts <file2>]
  [--records-dir DIR] [--limit N] [--include-low] [--report PATH]
  [--skip-fields <comma-list>] [--apply --i-understand-reviewed]

Maps staging draft fields (registry backfill fields and context-research
pricing tiers) onto canonical record frontmatter. Dry-run is the default:
nothing is written unless both --apply and --i-understand-reviewed are
given. Prints a JSON report {applied[], skipped[], conflicts[]} to stdout
(and to --report PATH when given).

Options:
  --drafts <file>          Draft JSON file (repeatable, required)
  --dry-run                Show diffs only (default when --apply is absent)
  --apply                  Write changes (requires --i-understand-reviewed)
  --i-understand-reviewed  Confirm drafts were human-reviewed
  --include-low            Include confidence=low-incomplete drafts
  --records-dir <dir>      Records root (default ${DEFAULT_RECORDS_DIR})
  --limit <N>              Max drafts to process
  --report <path>          Also write the JSON report to this file
  --skip-fields <list>     Comma-list of fields to exclude (repeatable), e.g.
                           versions.tracked_majors,versions.latest_stable
  --help                   Show this help`;

export function printUsage(): void {
  process.stdout.write(`${USAGE}\n`);
}

function main(argv: string[] = process.argv.slice(2)): void {
  const args = parseCliArgs(argv);
  if (args.help) {
    printUsage();
    return;
  }
  if (args.drafts.length === 0) throw new Error("--drafts is required (see --help)");
  const report = applyStagingDrafts({
    draftPaths: args.drafts,
    recordsDir: args.recordsDir,
    dryRun: args.dryRun,
    includeLowConfidence: args.includeLow,
    limit: args.limit,
    skipFields: args.skipFields,
  });
  const json = `${JSON.stringify(report, null, 2)}\n`;
  process.stdout.write(json);
  if (args.report) {
    mkdirSync(dirname(resolve(args.report)), { recursive: true });
    writeFileSync(args.report, json, "utf8");
  }
}

const invokedPath = process.argv[1] ? resolve(process.argv[1]) : "";
if (invokedPath && invokedPath === resolve(fileURLToPath(import.meta.url))) {
  try {
    main();
  } catch (err: unknown) {
    process.stderr.write(`error: ${err instanceof Error ? err.message : String(err)}\n`);
    process.exitCode = 1;
  }
}
