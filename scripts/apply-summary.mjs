#!/usr/bin/env node
/**
 * Apply reviewed summary staging drafts to knowledge frontmatter.
 *
 * apply-staging-drafts.ts does not map `summary`. This companion tool
 * replaces the top-level summary only when the current value exactly
 * equals the draft's `before` (conflict refusal otherwise), appends one
 * evidence entry per applied draft, and re-parses/verifies each edited
 * frontmatter block before writing. Dry-run default.
 *
 * Usage:
 *   node scripts/apply-summary.mjs --drafts FILE [--apply] [--report PATH]
 */
import { readFileSync, writeFileSync } from "node:fs";
import { isDeepStrictEqual } from "node:util";
import { dump as yamlDump, load as yamlLoad } from "js-yaml";

const args = process.argv.slice(2);
const opt = (name) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : null;
};
const APPLY = args.includes("--apply");
const DRAFTS = opt("--drafts");
const REPORT = opt("--report");
if (!DRAFTS) throw new Error("--drafts FILE required");

const catalog = JSON.parse(readFileSync("generated/catalog.json", "utf8"));
const pathById = new Map(catalog.map((r) => [r.id, r._path]));

const cap260 = (s) => (s.length <= 260 ? s : `${s.slice(0, 257).trimEnd()}…`);
const TOP_KEY = /^([A-Za-z_][\w-]*):(?:\s|$)/;
const indentOf = (l) => l.match(/^ */)[0].length;

function splitFm(text) {
  const lines = text.split("\n");
  if (lines[0] !== "---") throw new Error("missing opening fence");
  const close = lines.indexOf("---", 1);
  if (close < 0) throw new Error("missing closing fence");
  return { fm: lines.slice(1, close), tail: lines.slice(close) };
}
const topIndex = (fm, key) => fm.findIndex((l) => l.startsWith(`${key}:`));
function blockEnd(fm, start) {
  for (let i = start + 1; i < fm.length; i++) {
    if (TOP_KEY.test(fm[i]) && indentOf(fm[i]) === 0) return i;
  }
  return fm.length;
}
function nextEvId(parsed) {
  let max = 0;
  for (const e of parsed.evidence ?? []) {
    const m = /^ev-(\d+)$/.exec(e.id ?? "");
    if (m) max = Math.max(max, Number(m[1]));
  }
  return `ev-${String(max + 1).padStart(3, "0")}`;
}
function evidenceItemLines(fm, evStart, item) {
  const items = fm.slice(evStart + 1, blockEnd(fm, evStart)).filter((l) => /^\s*-(\s|$)/.test(l));
  const last = items[items.length - 1];
  if (last && last.trimStart().startsWith("- {")) {
    return [`${last.slice(0, last.indexOf("-"))}- ${JSON.stringify(item)}`];
  }
  const dumped = yamlDump([item], { lineWidth: 100000 }).trimEnd().split("\n");
  const base = last ? last.slice(0, last.indexOf("-")) : "  ";
  return dumped.map((l) => `${base}${l}`);
}
function appendEvidence(fm, evId, claim, sourceUrl, tier, observedAt) {
  const item = {
    id: evId,
    claim: cap260(claim),
    source_url: sourceUrl,
    source_tier: tier,
    version_scope: null,
    observed_at: observedAt,
  };
  const ei = topIndex(fm, "evidence");
  if (ei < 0) {
    fm.push(
      ...yamlDump({ evidence: [item] }, { lineWidth: 100000 })
        .trimEnd()
        .split("\n"),
    );
    return;
  }
  const inline = fm[ei].slice("evidence:".length).trim();
  if (inline === "[]") {
    fm.splice(
      ei,
      1,
      ...yamlDump({ evidence: [item] }, { lineWidth: 100000 })
        .trimEnd()
        .split("\n"),
    );
    return;
  }
  if (inline !== "") throw new Error("evidence inline non-empty unsupported");
  fm.splice(blockEnd(fm, ei), 0, ...evidenceItemLines(fm, ei, item));
}

const data = JSON.parse(readFileSync(DRAFTS, "utf8"));
const drafts = data.drafts ?? [];
const results = [];
let applied = 0;

for (const draft of drafts) {
  const rid = draft.record_id;
  const entry = { record_id: rid };
  try {
    const field = draft.fields?.summary;
    if (!field) throw new Error("missing fields.summary");
    const path = pathById.get(rid);
    if (!path) throw new Error("record not in catalog");
    const text = readFileSync(path, "utf8");
    const { fm, tail } = splitFm(text);
    const parsed = yamlLoad(fm.join("\n"));
    if (parsed.summary !== field.before) {
      entry.status = "conflict";
      entry.reason = `current summary ${JSON.stringify(parsed.summary)} != before ${JSON.stringify(field.before)}`;
      results.push(entry);
      continue;
    }
    const si = topIndex(fm, "summary");
    if (si < 0) throw new Error("no top-level summary line");
    const evId = nextEvId(parsed);
    const newFm = [...fm];
    newFm.splice(
      si,
      1,
      ...yamlDump({ summary: field.draft_after }, { lineWidth: 100000 }).trimEnd().split("\n"),
    );
    appendEvidence(
      newFm,
      evId,
      `Staging draft evidence: summary enriched from official page (source: ${draft.source_url}). ${field.evidence_note ?? ""}`,
      draft.source_url,
      "tier1_official_primary",
      draft.observed_at,
    );
    const before = { ...parsed };
    const after = yamlLoad(newFm.join("\n"));
    const afterSummary = after.summary;
    const afterEvLen = (after.evidence ?? []).length;
    delete before.summary;
    delete after.summary;
    delete before.evidence;
    delete after.evidence;
    if (!isDeepStrictEqual(before, after)) throw new Error("verify: non-summary keys changed");
    if (afterSummary !== field.draft_after) throw new Error("verify: summary mismatch");
    if (afterEvLen !== (parsed.evidence ?? []).length + 1)
      throw new Error("verify: evidence count");
    entry.status = APPLY ? "applied" : "planned";
    if (APPLY) {
      writeFileSync(path, ["---", ...newFm, ...tail].join("\n"));
      applied++;
    }
    results.push(entry);
  } catch (e) {
    entry.status = "error";
    entry.reason = String(e.message ?? e);
    results.push(entry);
  }
}

const summary = {
  mode: APPLY ? "apply" : "dry-run",
  drafts_processed: drafts.length,
  applied,
  planned: results.filter((r) => r.status === "planned").length,
  conflicts: results.filter((r) => r.status === "conflict").length,
  errors: results.filter((r) => r.status === "error").length,
};
console.log(JSON.stringify({ mode: summary.mode, summary }, null, 2));
if (REPORT) {
  writeFileSync(REPORT, JSON.stringify({ summary, results }, null, 2));
}
