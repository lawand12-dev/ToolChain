#!/usr/bin/env node
/**
 * Apply reviewed links.repository replacement drafts (wave-linkfix).
 *
 * Replaces links.repository only when the current value exactly equals
 * the draft's `before`; mirrors external_ids.github_repo when it holds
 * the same dead slug. Appends one evidence entry per applied draft and
 * re-parses/verifies each block before writing. Dry-run default.
 *
 * Usage:
 *   node scripts/apply-links.mjs --drafts FILE [--apply] [--report PATH]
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
function slugOf(url) {
  const m = /github\.com\/([^/\s]+)\/([^/\s]+?)(?:\.git)?(?:\/|$)/.exec(url ?? "");
  return m ? `${m[1]}/${m[2]}` : null;
}
function patchBlockChild(fm, blockKey, childKey, newValJson) {
  const bi = topIndex(fm, blockKey);
  if (bi < 0) return false;
  const rest = fm[bi].slice(`${blockKey}:`.length).trim();
  if (rest.startsWith("{")) {
    let obj;
    try {
      obj = JSON.parse(rest);
    } catch {
      obj = yamlLoad(rest);
    }
    if (!obj || !(childKey in obj)) return false;
    obj[childKey] = JSON.parse(newValJson);
    fm[bi] = `${blockKey}: ${JSON.stringify(obj)}`;
    return true;
  }
  if (rest !== "") throw new Error(`${blockKey} inline non-empty unsupported`);
  const end = blockEnd(fm, bi);
  for (let i = bi + 1; i < end; i++) {
    const m = /^(\s*)(\S[^:]*):(.*)$/.exec(fm[i]);
    if (m && m[2] === childKey) {
      fm[i] = `${m[1]}${childKey}: ${newValJson}`;
      return true;
    }
    if (indentOf(fm[i]) === 0 && fm[i].trim() !== "") break;
  }
  return false;
}

const data = JSON.parse(readFileSync(DRAFTS, "utf8"));
const drafts = data.drafts ?? [];
const results = [];
let applied = 0;

for (const draft of drafts) {
  const rid = draft.record_id;
  const entry = { record_id: rid };
  try {
    const field = draft.fields?.["links.repository"];
    if (!field) throw new Error("missing fields['links.repository']");
    const path = pathById.get(rid);
    if (!path) throw new Error("record not in catalog");
    const text = readFileSync(path, "utf8");
    const { fm, tail } = splitFm(text);
    const parsed = yamlLoad(fm.join("\n"));
    if (parsed.links?.repository !== field.before) {
      entry.status = "conflict";
      entry.reason = `current repository ${JSON.stringify(parsed.links?.repository)} != before ${JSON.stringify(field.before)}`;
      results.push(entry);
      continue;
    }
    const newFm = [...fm];
    if (!patchBlockChild(newFm, "links", "repository", JSON.stringify(field.draft_after)))
      throw new Error("links.repository line not patched");
    const oldSlug = slugOf(field.before);
    const newSlug = slugOf(field.draft_after);
    const curSlug = parsed.external_ids?.github_repo;
    if (curSlug && oldSlug && curSlug === oldSlug && newSlug) {
      patchBlockChild(newFm, "external_ids", "github_repo", JSON.stringify(newSlug));
    }
    const evId = nextEvId(parsed);
    appendEvidence(
      newFm,
      evId,
      `Staging draft evidence: dead repository link replaced with registry-evidenced successor (source: ${draft.source_url}). ${field.evidence_note ?? ""}`,
      draft.source_url,
      "tier2_registry_advisory",
      draft.observed_at,
    );
    const after = yamlLoad(newFm.join("\n"));
    const strip = (doc) => {
      const c = structuredClone(doc);
      if (c.links) delete c.links.repository;
      if (c.external_ids) delete c.external_ids.github_repo;
      delete c.evidence;
      return c;
    };
    if (!isDeepStrictEqual(strip(parsed), strip(after)))
      throw new Error("verify: non-link fields changed");
    if (after.links?.repository !== field.draft_after)
      throw new Error("verify: repository mismatch");
    if (curSlug && oldSlug && curSlug === oldSlug && after.external_ids?.github_repo !== newSlug)
      throw new Error("verify: github_repo mismatch");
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
if (REPORT) writeFileSync(REPORT, JSON.stringify({ summary, results }, null, 2));
