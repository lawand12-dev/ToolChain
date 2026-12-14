#!/usr/bin/env node
/**
 * Apply versions.scheme -> "unversioned" proposals (wave-unversioned).
 *
 * Only for records with no latest_stable and no tracked_majors (asserted);
 * refusals otherwise. Dry-run default; one evidence entry appended per
 * applied record; frontmatter re-parsed and verified (only
 * versions.scheme + evidence may change); body byte-identical.
 *
 * Usage:
 *   node scripts/apply-scheme.mjs --proposals staging/wave-unversioned/2026-12-14.json
 *     [--apply] [--report PATH]
 */
import { readFileSync, writeFileSync } from "node:fs";
import { isDeepStrictEqual } from "node:util";
import { dump as yamlDump, load as yamlLoad } from "js-yaml";

const args = process.argv.slice(2);
const opt = (n) => (args.includes(n) ? args[args.indexOf(n) + 1] : null);
const APPLY = args.includes("--apply");
const REPORT = opt("--report");
const PROPOSALS = opt("--proposals");
if (!PROPOSALS) {
  console.error("usage: --proposals <file> [--apply] [--report PATH]");
  process.exit(2);
}

const catalog = JSON.parse(readFileSync("generated/catalog.json", "utf8"));
const pathById = new Map(catalog.map((r) => [r.id, r._path]));
const TOP_KEY = /^([A-Za-z_][\w-]*):(?:\s|$)/;
const indentOf = (l) => l.match(/^ */)[0].length;
const cap = (s, n) => (s.length <= n ? s : `${s.slice(0, n - 1).trimEnd()}…`);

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

const data = JSON.parse(readFileSync(PROPOSALS, "utf8"));
const proposals = (data.proposals ?? []).filter((p) => p.kind === "unversioned");
const results = [];
for (const p of proposals) {
  const id = p.record_id;
  try {
    const fp = pathById.get(id);
    if (!fp) throw new Error("no catalog path");
    const text = readFileSync(fp, "utf8");
    const { fm, tail } = splitFm(text);
    const before = yamlLoad(fm.join("\n"));
    const v = before.versions ?? {};
    if (v.latest_stable) throw new Error("latest_stable present, refusing");
    if ((v.tracked_majors ?? []).length) throw new Error("tracked_majors present, refusing");
    if (v.scheme === "unversioned") {
      results.push({ record_id: id, status: "skipped", reason: "already unversioned" });
      continue;
    }
    const vi = fm.findIndex((l) => l.startsWith("versions:"));
    if (vi < 0) throw new Error("no versions block");
    const rest = fm[vi].slice("versions:".length).trim();
    if (rest.startsWith("{")) {
      const obj = yamlLoad(rest);
      obj.scheme = "unversioned";
      fm[vi] = `versions: ${JSON.stringify(obj)}`;
    } else if (rest === "") {
      const vend = blockEnd(fm, vi);
      const si = fm.findIndex((l, i) => i > vi && i < vend && l.startsWith("  scheme:"));
      if (si < 0) throw new Error("no scheme line in versions block");
      fm[si] = `  scheme: "unversioned"`;
    } else {
      throw new Error("versions inline unsupported");
    }
    const evId = nextEvId(before);
    appendEvidence(fm, {
      id: evId,
      claim: cap(
        `Staging draft evidence: versions.scheme set to unversioned; no product version numbering found (source: ${p.source_url}). ${p.evidence_note}`,
        260,
      ),
      source_url: p.source_url,
      source_tier: "tier1_official_primary",
      version_scope: null,
      observed_at: "2026-12-14",
    });
    const after = yamlLoad(fm.join("\n"));
    const strip = (o, ks) => Object.fromEntries(Object.entries(o).filter(([k]) => !ks.includes(k)));
    if (
      !isDeepStrictEqual(
        strip(before, ["versions", "evidence"]),
        strip(after, ["versions", "evidence"]),
      )
    ) {
      throw new Error("unintended key change");
    }
    const bv = { ...before.versions };
    const av = { ...after.versions };
    delete bv.scheme;
    delete av.scheme;
    if (!isDeepStrictEqual(bv, av)) throw new Error("unintended versions change");
    if (after.versions.scheme !== "unversioned") throw new Error("scheme mismatch");
    const evs = after.evidence ?? [];
    if (evs[evs.length - 1]?.id !== evId) throw new Error("evidence mismatch");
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
for (const r of results.filter((x) => x.status === "error" || x.status === "skipped")) {
  console.log(`${r.status} ${r.record_id}: ${r.reason}`);
}
