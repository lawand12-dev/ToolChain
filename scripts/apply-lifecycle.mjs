#!/usr/bin/env node
/**
 * Apply reviewed lifecycle tracked_majors replacements (wave-lifecycle).
 *
 * Drafts carry a full `after_tracked_majors` array per record. Safety:
 * dry-run default; refused unless the replacement is deep-equal to the
 * current tracked_majors except status/eol_at (majors, order, and all
 * other fields unchanged); one evidence entry appended per applied
 * draft; frontmatter re-parsed and verified before any write; body
 * after the closing fence stays byte-identical.
 *
 * Usage:
 *   node scripts/apply-lifecycle.mjs --drafts staging/wave-lifecycle/2026-12-14.json
 *     [--apply] [--report PATH]
 */
import { readFileSync, writeFileSync } from "node:fs";
import { isDeepStrictEqual } from "node:util";
import { dump as yamlDump, load as yamlLoad } from "js-yaml";

const args = process.argv.slice(2);
const opt = (n) => (args.includes(n) ? args[args.indexOf(n) + 1] : null);
const APPLY = args.includes("--apply");
const REPORT = opt("--report");
const DRAFTS = opt("--drafts");
if (!DRAFTS) {
  console.error("usage: --drafts <file> [--apply] [--report PATH]");
  process.exit(2);
}

const catalog = JSON.parse(readFileSync("generated/catalog.json", "utf8"));
const pathById = new Map(catalog.map((r) => [r.id, r._path]));
const TOP_KEY = /^([A-Za-z_][\w-]*):(?:\s|$)/;
const indentOf = (l) => l.match(/^ */)[0].length;
const cap = (s) => (s.length <= 260 ? s : `${s.slice(0, 257).trimEnd()}…`);

function splitFm(text) {
  const lines = text.split("\n");
  if (lines[0] !== "---") throw new Error("missing opening fence");
  const close = lines.indexOf("---", 1);
  if (close < 0) throw new Error("missing closing fence");
  return { fm: lines.slice(1, close), tail: lines.slice(close) };
}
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
function appendEvidence(fm, item) {
  const ei = fm.findIndex((l) => l.startsWith("evidence:"));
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
  const end = blockEnd(fm, ei);
  const items = fm.slice(ei + 1, end).filter((l) => /^\s*-(\s|$)/.test(l));
  const last = items[items.length - 1];
  let lines;
  if (last && last.trimStart().startsWith("- {")) {
    lines = [`${last.slice(0, last.indexOf("-"))}- ${JSON.stringify(item)}`];
  } else {
    const base = last ? last.slice(0, last.indexOf("-")) : "  ";
    lines = yamlDump([item], { lineWidth: 100000 })
      .trimEnd()
      .split("\n")
      .map((l) => `${base}${l}`);
  }
  fm.splice(end, 0, ...lines);
}

function replaceTrackedMajors(fm, after) {
  const vi = fm.findIndex((l) => l.startsWith("versions:"));
  if (vi < 0) throw new Error("no versions block");
  const rest = fm[vi].slice("versions:".length).trim();
  if (rest.startsWith("{")) {
    const obj = yamlLoad(rest);
    obj.tracked_majors = after;
    fm[vi] = `versions: ${JSON.stringify(obj)}`;
    return;
  }
  if (rest !== "") throw new Error("versions inline unsupported");
  const vend = blockEnd(fm, vi);
  const ti = fm.findIndex((l, i) => i > vi && i < vend && l.startsWith("  tracked_majors:"));
  const dumped = yamlDump({ tracked_majors: after }, { lineWidth: 100000 })
    .trimEnd()
    .split("\n")
    .map((l) => `  ${l}`);
  if (ti < 0) {
    fm.splice(vend, 0, ...dumped);
    return;
  }
  const inlineVal = fm[ti].slice("  tracked_majors:".length).trim();
  if (inlineVal.startsWith("[") || inlineVal === "") {
    let end = ti + 1;
    while (end < vend && indentOf(fm[end]) > 2) end++;
    fm.splice(ti, end - ti, ...dumped);
    return;
  }
  throw new Error("tracked_majors nested unsupported");
}

function assertOnlyStatusDelta(current, after) {
  if (!Array.isArray(current) || !Array.isArray(after))
    throw new Error("tracked_majors not arrays");
  if (current.length !== after.length) throw new Error("length changed");
  for (let i = 0; i < current.length; i++) {
    const { status: _s1, eol_at: _e1, ...a } = current[i];
    const { status: _s2, eol_at: _e2, ...b } = after[i];
    if (!isDeepStrictEqual(a, b)) throw new Error(`entry ${i} differs beyond status/eol_at`);
  }
}

const data = JSON.parse(readFileSync(DRAFTS, "utf8"));
const results = [];
for (const draft of data.drafts ?? []) {
  const id = draft.record_id;
  try {
    const fp = pathById.get(id);
    if (!fp) throw new Error("no catalog path");
    const text = readFileSync(fp, "utf8");
    const { fm, tail } = splitFm(text);
    const before = yamlLoad(fm.join("\n"));
    const current = before.versions?.tracked_majors ?? [];
    assertOnlyStatusDelta(current, draft.after_tracked_majors);
    const evId = nextEvId(before);
    replaceTrackedMajors(fm, draft.after_tracked_majors);
    appendEvidence(fm, {
      id: evId,
      claim: cap(
        `Staging draft evidence: lifecycle status classification from endoflife.date (source: ${draft.source_url}). ${draft.evidence_note ?? ""}`,
      ),
      source_url: draft.source_url,
      source_tier: "tier2_registry_advisory",
      version_scope: null,
      observed_at: draft.observed_at ?? "2026-12-14",
    });
    const after = yamlLoad(fm.join("\n"));
    const strip = (o, ks) => Object.fromEntries(Object.entries(o).filter(([k]) => !ks.includes(k)));
    const b2 = structuredClone(before.versions);
    if (before.versions) delete b2.tracked_majors;
    const a2 = structuredClone(after.versions);
    delete a2.tracked_majors;
    if (!isDeepStrictEqual(b2, a2)) throw new Error("unintended versions change");
    if (
      !isDeepStrictEqual(
        strip(before, ["versions", "evidence"]),
        strip(after, ["versions", "evidence"]),
      )
    ) {
      throw new Error("unintended key change");
    }
    if (
      !isDeepStrictEqual(
        after.versions.tracked_majors,
        yamlLoad(yamlDump(draft.after_tracked_majors)),
      )
    ) {
      throw new Error("tracked_majors mismatch");
    }
    const evs = after.evidence ?? [];
    if (evs[evs.length - 1]?.id !== evId) throw new Error("evidence append mismatch");
    if (APPLY) writeFileSync(fp, `---\n${fm.join("\n")}\n${tail.join("\n")}`);
    results.push({ record_id: id, status: APPLY ? "applied" : "planned", path: fp });
  } catch (e) {
    results.push({ record_id: id, status: "error", reason: String(e.message ?? e) });
  }
}
const summary = {};
for (const r of results) summary[r.status] = (summary[r.status] ?? 0) + 1;
if (REPORT)
  writeFileSync(
    REPORT,
    JSON.stringify({ mode: APPLY ? "apply" : "dry-run", summary, results }, null, 2),
  );
console.log(JSON.stringify({ mode: APPLY ? "apply" : "dry-run", summary }, null, 1));
for (const r of results.filter((x) => x.status === "error")) {
  console.log(`error ${r.record_id}: ${r.reason}`);
}
