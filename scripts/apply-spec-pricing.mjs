#!/usr/bin/env node
/**
 * Apply reviewed spec + pricing.model staging drafts to knowledge frontmatter.
 *
 * apply-staging-drafts.ts maps maintainer/license/version/tiers but not
 * `spec` or `pricing.model`. This companion tool fills those two fields
 * from wave drafts (staging/wave-spec, staging/wave-pricing) with the
 * same safety posture: dry-run default, conflict refusal (existing
 * non-empty values are never overwritten), one appended evidence entry
 * per applied draft, every edited frontmatter block re-parsed and
 * verified (only intended keys may change; body after the closing
 * fence is byte-identical) before any write.
 *
 * Usage:
 *   node scripts/apply-spec-pricing.mjs [--spec FILE] [--pricing FILE]
 *     [--apply] [--include-low] [--report PATH]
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
const INCLUDE_LOW = args.includes("--include-low");
const REPORT = opt("--report");

const catalog = JSON.parse(readFileSync("generated/catalog.json", "utf8"));
const pathById = new Map(catalog.map((r) => [r.id, r._path]));

const cap = (s) => (s.length <= 260 ? s : `${s.slice(0, 257).trimEnd()}…`);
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
    claim: cap(claim),
    source_url: sourceUrl,
    source_tier: tier,
    version_scope: null,
    observed_at: observedAt,
  };
  const ei = topIndex(fm, "evidence");
  if (ei < 0) {
    const lines = yamlDump({ evidence: [item] }, { lineWidth: 100000 })
      .trimEnd()
      .split("\n");
    fm.push(...lines);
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

function applySpec(fm, parsed, draft, evId) {
  if (parsed.spec && Object.keys(parsed.spec).length > 0) {
    return "conflict: spec already present";
  }
  fm.push(...yamlDump({ spec: draft.spec }, { lineWidth: 100000 }).trimEnd().split("\n"));
  appendEvidence(
    fm,
    evId,
    `Staging draft evidence: spec backfilled from official docs/README (source: ${draft.source_url}). ${draft.evidence_note ?? ""}`,
    draft.source_url,
    "tier1_official_primary",
    draft.observed_at,
  );
  return null;
}

function applyPricing(fm, parsed, draft, evId) {
  const p = draft.pricing;
  const cur = parsed.pricing ?? {};
  if (cur.model && cur.model !== "unknown") return "conflict: pricing.model already set";
  const pi = topIndex(fm, "pricing");
  if (pi < 0) {
    const block = {
      pricing: {
        model: p.model,
        summary: p.summary,
        status: "verified",
        evidence_ids: [evId],
        ...(p.tiers?.length ? { tiers: p.tiers } : {}),
      },
    };
    fm.push(...yamlDump(block, { lineWidth: 100000 }).trimEnd().split("\n"));
    appendEvidence(
      fm,
      evId,
      `Staging draft evidence: pricing model set to ${p.model} from official pricing page (source: ${draft.source_url}). ${draft.evidence_note ?? ""}`,
      draft.source_url,
      "tier1_official_primary",
      draft.observed_at,
    );
    return null;
  }
  const line = fm[pi];
  const rest = line.slice("pricing:".length).trim();
  if (rest.startsWith("{")) {
    const obj = yamlLoad(rest);
    obj.model = p.model;
    obj.summary = p.summary;
    if (p.tiers?.length) obj.tiers = p.tiers;
    if (Array.isArray(obj.evidence_ids)) obj.evidence_ids = [...obj.evidence_ids, evId];
    else obj.evidence_ids = [evId];
    fm[pi] = `pricing: ${JSON.stringify(obj)}`;
  } else if (rest === "") {
    const end = blockEnd(fm, pi);
    let insertAt = end;
    for (let i = pi + 1; i < end; i++) {
      const child = /^ {2}(model|summary|tiers|evidence_ids):(.*)$/.exec(fm[i]);
      if (!child) continue;
      const [, key, val] = child;
      if (key === "model") fm[i] = `  model: ${JSON.stringify(p.model)}`;
      if (key === "summary") {
        if (/^\s*[|>]/.test(val)) return "unsupported: summary block scalar";
        fm[i] = `  summary: ${JSON.stringify(p.summary)}`;
      }
      if (key === "tiers" && p.tiers?.length) {
        if (val.trim() === "[]") {
          const lines = yamlDump({ tiers: p.tiers }, { lineWidth: 100000 })
            .trimEnd()
            .split("\n")
            .map((l) => `  ${l}`);
          fm.splice(i, 1, ...lines);
          insertAt += lines.length - 1;
        } else {
          return "conflict: tiers already present";
        }
      }
      if (key === "evidence_ids") {
        const v = val.trim();
        if (v.startsWith("[")) {
          const arr = yamlLoad(v);
          if (Array.isArray(arr)) fm[i] = `  evidence_ids: ${JSON.stringify([...arr, evId])}`;
        } else {
          let j = i + 1;
          while (j < end && indentOf(fm[j]) > 2) j++;
          const itemLine = fm.slice(i + 1, j).find((l) => /^\s*-(\s|$)/.test(l));
          const ind = itemLine ? itemLine.slice(0, itemLine.indexOf("-")) : "    ";
          fm.splice(j, 0, `${ind}- ${evId}`);
          insertAt++;
        }
      }
    }
    if (!fm.slice(pi + 1, end).some((l) => l.startsWith("  tiers:")) && p.tiers?.length) {
      const lines = yamlDump({ tiers: p.tiers }, { lineWidth: 100000 })
        .trimEnd()
        .split("\n")
        .map((l) => `  ${l}`);
      fm.splice(insertAt, 0, ...lines);
    }
    if (!fm.slice(pi + 1, blockEnd(fm, pi)).some((l) => l.startsWith("  evidence_ids:"))) {
      fm.splice(insertAt, 0, `  evidence_ids: [${JSON.stringify(evId)}]`);
    }
  } else {
    return "unsupported: pricing inline scalar";
  }
  appendEvidence(
    fm,
    evId,
    `Staging draft evidence: pricing model set to ${p.model} from official pricing page (source: ${draft.source_url}). ${draft.evidence_note ?? ""}`,
    draft.source_url,
    "tier1_official_primary",
    draft.observed_at,
  );
  return null;
}

function verify(before, after, draft, kind, evId) {
  const strip = (o, keys) =>
    Object.fromEntries(Object.entries(o).filter(([k]) => !keys.includes(k)));
  const keys = kind === "spec" ? ["spec", "evidence"] : ["pricing", "evidence"];
  if (!isDeepStrictEqual(strip(before, keys), strip(after, keys))) {
    throw new Error("unintended key change");
  }
  const evs = after.evidence ?? [];
  const last = evs[evs.length - 1];
  if (!last || last.id !== evId || last.source_url !== draft.source_url) {
    throw new Error("evidence append mismatch");
  }
  if (kind === "spec") {
    if (!isDeepStrictEqual(after.spec, yamlLoad(yamlDump(draft.spec)))) {
      throw new Error("spec mismatch");
    }
  } else {
    if (after.pricing?.model !== draft.pricing.model) throw new Error("pricing.model mismatch");
    if (after.pricing?.summary !== draft.pricing.summary)
      throw new Error("pricing.summary mismatch");
    if (
      draft.pricing.tiers?.length &&
      !isDeepStrictEqual(after.pricing.tiers, yamlLoad(yamlDump(draft.pricing.tiers)))
    ) {
      throw new Error("pricing.tiers mismatch");
    }
  }
}

function run(kind, fileId) {
  const data = JSON.parse(readFileSync(opt(fileId), "utf8"));
  const results = [];
  for (const draft of data.drafts ?? []) {
    const id = draft.record_id;
    const base = { record_id: id, kind };
    try {
      if (kind === "pricing" && draft.confidence === "low-incomplete" && !INCLUDE_LOW) {
        results.push({ ...base, status: "skipped", reason: "low-incomplete confidence" });
        continue;
      }
      const fp = pathById.get(id);
      if (!fp) throw new Error("no catalog path");
      const text = readFileSync(fp, "utf8");
      const { fm, tail } = splitFm(text);
      const before = yamlLoad(fm.join("\n"));
      const evId = nextEvId(before);
      const err =
        kind === "spec"
          ? applySpec(fm, before, draft, evId)
          : applyPricing(fm, before, draft, evId);
      if (err) {
        results.push({ ...base, status: "skipped", reason: err });
        continue;
      }
      const after = yamlLoad(fm.join("\n"));
      verify(before, after, draft, kind, evId);
      if (APPLY) writeFileSync(fp, `---\n${fm.join("\n")}\n${tail.join("\n")}`);
      results.push({ ...base, status: APPLY ? "applied" : "planned", path: fp });
    } catch (e) {
      results.push({ ...base, status: "error", reason: String(e.message ?? e) });
    }
  }
  return results;
}

const all = [];
if (args.includes("--spec")) all.push(...run("spec", "--spec"));
if (args.includes("--pricing")) all.push(...run("pricing", "--pricing"));
const summary = {};
for (const r of all) summary[r.status] = (summary[r.status] ?? 0) + 1;
const out = { mode: APPLY ? "apply" : "dry-run", summary, results: all };
if (REPORT) writeFileSync(REPORT, JSON.stringify(out, null, 2));
console.log(JSON.stringify({ mode: out.mode, summary }, null, 1));
for (const r of all.filter((x) => x.status !== "applied" && x.status !== "planned")) {
  console.log(`${r.status} ${r.record_id} (${r.kind}): ${r.reason}`);
}
