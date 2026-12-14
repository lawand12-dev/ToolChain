#!/usr/bin/env node
/**
 * Apply relationship edges to records whose frontmatter uses indentless
 * sequences (evidence items at column 0), which apply-staging-drafts.ts
 * refuses ("evidence block is not a sequence" — it requires indented
 * block items). Same safety posture: dry-run default, dedupe by
 * (target_id, relation), one appended evidence entry per new edge,
 * re-parse verification (only relationships/evidence may change),
 * body after closing fence byte-identical.
 *
 * Usage:
 *   node scripts/apply-edges-manual.mjs --edges <edges.json> --record <id>
 *     [--record <id2> ...] [--apply] [--report PATH]
 * Edges file format: {"edges":[{record_id,target_id,relation,status,
 *   evidence_note,source_url,observed_at}]}
 */
import { readFileSync, writeFileSync } from "node:fs";
import { isDeepStrictEqual } from "node:util";
import { dump as yamlDump, load as yamlLoad } from "js-yaml";

const args = process.argv.slice(2);
const optAll = (n) => args.flatMap((a, i) => (a === n ? [args[i + 1]] : []));
const EDGES = optAll("--edges");
const RECORDS = optAll("--record");
const APPLY = args.includes("--apply");
const REPORT = args.includes("--report") ? args[args.indexOf("--report") + 1] : null;
if (!EDGES.length || !RECORDS.length) {
  console.error("usage: --edges <file> --record <id> [--record ...] [--apply]");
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
function dashBase(lines) {
  const items = lines.filter((l) => /^\s*-(\s|$)/.test(l));
  const last = items[items.length - 1];
  if (!last) return "  ";
  if (last.trimStart().startsWith("- {")) return "FLOW";
  return last.slice(0, last.indexOf("-"));
}
function itemLines(obj, base) {
  if (base === "FLOW") return [`  - ${JSON.stringify(obj)}`];
  return yamlDump([obj], { lineWidth: 100000 })
    .trimEnd()
    .split("\n")
    .map((l) => `${base}${l}`);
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
  fm.splice(end, 0, ...itemLines(item, dashBase(fm.slice(ei + 1, end))));
}
function insertRelationships(fm, edges) {
  const ri = fm.findIndex((l) => l.startsWith("relationships:"));
  const lines = edges.flatMap((e) => itemLines(e, ""));
  const block = ["relationships:", ...lines];
  if (ri < 0) {
    fm.push(...block);
    return;
  }
  const inline = fm[ri].slice("relationships:".length).trim();
  if (inline === "[]") {
    fm.splice(ri, 1, ...block);
    return;
  }
  if (inline !== "") throw new Error("relationships inline non-empty unsupported");
  const end = blockEnd(fm, ri);
  const base = dashBase(fm.slice(ri + 1, end));
  const effBase = base === "FLOW" ? "  " : base;
  const effLines = edges.flatMap((e) =>
    base === "FLOW"
      ? [`  - ${JSON.stringify(e)}`]
      : yamlDump([e], { lineWidth: 100000 })
          .trimEnd()
          .split("\n")
          .map((l) => `${effBase}${l}`),
  );
  fm.splice(end, 0, ...effLines);
}

const allEdges = EDGES.flatMap((f) => JSON.parse(readFileSync(f, "utf8")).edges ?? []);
const results = [];
for (const id of RECORDS) {
  try {
    const fp = pathById.get(id);
    if (!fp) throw new Error("no catalog path");
    const text = readFileSync(fp, "utf8");
    const { fm, tail } = splitFm(text);
    const before = yamlLoad(fm.join("\n"));
    const existing = new Set(
      (before.relationships ?? []).map((e) => `${e.target_id}|${e.relation}`),
    );
    const fresh = allEdges.filter(
      (e) => e.record_id === id && !existing.has(`${e.target_id}|${e.relation}`),
    );
    if (!fresh.length) {
      results.push({ record_id: id, status: "skipped", reason: "no new edges" });
      continue;
    }
    const evs = before.evidence ?? [];
    let max = 0;
    for (const e of evs) {
      const m = /^ev-(\d+)$/.exec(e.id ?? "");
      if (m) max = Math.max(max, Number(m[1]));
    }
    const relObjs = [];
    for (const e of fresh) {
      max += 1;
      const evId = `ev-${String(max).padStart(3, "0")}`;
      appendEvidence(fm, {
        id: evId,
        claim: cap(
          `Staging draft evidence: relationship draft applied to ${id}: ${e.relation} -> ${e.target_id} (source: ${e.source_url}). ${e.evidence_note}`,
          260,
        ),
        source_url: e.source_url,
        source_tier: "tier2_registry_advisory",
        version_scope: null,
        observed_at: e.observed_at ?? "2026-12-14",
      });
      relObjs.push({
        target_id: e.target_id,
        relation: e.relation,
        source_version_range: null,
        target_version_range: null,
        conditions: cap(e.evidence_note, 240),
        status: e.status,
        evidence_ids: [evId],
      });
    }
    insertRelationships(fm, relObjs);
    const after = yamlLoad(fm.join("\n"));
    const strip = (o) =>
      Object.fromEntries(
        Object.entries(o).filter(([k]) => !["relationships", "evidence"].includes(k)),
      );
    if (!isDeepStrictEqual(strip(before), strip(after))) throw new Error("unintended key change");
    if ((after.relationships ?? []).length !== (before.relationships ?? []).length + fresh.length) {
      throw new Error("relationships count mismatch");
    }
    if ((after.evidence ?? []).length !== evs.length + fresh.length) {
      throw new Error("evidence count mismatch");
    }
    if (APPLY) writeFileSync(fp, `---\n${fm.join("\n")}\n${tail.join("\n")}`);
    results.push({
      record_id: id,
      status: APPLY ? "applied" : "planned",
      edges: fresh.length,
      path: fp,
    });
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
console.log(
  JSON.stringify(
    {
      mode: APPLY ? "apply" : "dry-run",
      summary,
      totalEdges: results.reduce((a, r) => a + (r.edges ?? 0), 0),
    },
    null,
    1,
  ),
);
for (const r of results.filter((x) => x.status !== "applied" && x.status !== "planned")) {
  console.log(`${r.status} ${r.record_id}: ${r.reason}`);
}
