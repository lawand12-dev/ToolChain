#!/usr/bin/env node
/**
 * Apply snapshot_path patches from staging/wave-snapshots/patches.json.
 *
 * Sets tracked_majors[].snapshot_path (+ migration_url from the snapshot
 * file frontmatter) for patched (record, major) pairs only. Handles both
 * frontmatter styles in the catalog: inline-JSON `versions: {...}` and
 * YAML block `versions:` with a tracked_majors sequence. Re-parses and
 * verifies that nothing except snapshot_path/migration_url on patched
 * entries changed. Dry-run default. Snapshot FILES must already exist
 * under knowledge/versions/ (leader copies from staging drafts first).
 *
 * Usage:
 *   node scripts/apply-snapshots.mjs --patches FILE [--apply] [--report PATH]
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { isDeepStrictEqual } from "node:util";
import { load as yamlLoad } from "js-yaml";

const args = process.argv.slice(2);
const opt = (name) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : null;
};
const APPLY = args.includes("--apply");
const PATCHES = opt("--patches");
const REPORT = opt("--report");
if (!PATCHES) throw new Error("--patches FILE required");

const catalog = JSON.parse(readFileSync("generated/catalog.json", "utf8"));
const pathById = new Map(catalog.map((r) => [r.id, r._path]));
const patches = JSON.parse(readFileSync(PATCHES, "utf8"));

function splitFm(text) {
  const lines = text.split("\n");
  if (lines[0] !== "---") throw new Error("missing opening fence");
  const close = lines.indexOf("---", 1);
  if (close < 0) throw new Error("missing closing fence");
  return { fm: lines.slice(1, close), tail: lines.slice(close) };
}
const TOP_KEY = /^([A-Za-z_][\w-]*):(?:\s|$)/;
const indentOf = (l) => l.match(/^ */)[0].length;
function blockEnd(fm, start) {
  for (let i = start + 1; i < fm.length; i++) {
    if (TOP_KEY.test(fm[i]) && indentOf(fm[i]) === 0) return i;
  }
  return fm.length;
}
function snapshotMigrationUrl(path) {
  const text = readFileSync(path, "utf8");
  const m = /^migration_url:\s*"?([^"\n]+)"?$/m.exec(text);
  return m ? m[1].trim() : null;
}

const byRecord = new Map();
for (const p of patches) {
  if (!byRecord.has(p.record_id)) byRecord.set(p.record_id, []);
  byRecord.get(p.record_id).push(p);
}

const results = [];
let applied = 0;

for (const [rid, plist] of byRecord) {
  const entry = { record_id: rid, patches: plist.length };
  try {
    const path = pathById.get(rid);
    if (!path) throw new Error("record not in catalog");
    const text = readFileSync(path, "utf8");
    const { fm, tail } = splitFm(text);
    const parsed = yamlLoad(fm.join("\n"));
    const vi = fm.findIndex((l) => l.startsWith("versions:"));
    if (vi < 0) throw new Error("no versions key");
    const rest = fm[vi].slice("versions:".length).trim();
    const newFm = [...fm];

    const urlFor = (p) => {
      if (!existsSync(p.snapshot_path))
        throw new Error(`snapshot file missing: ${p.snapshot_path}`);
      return snapshotMigrationUrl(p.snapshot_path);
    };

    if (rest.startsWith("{")) {
      const versions = JSON.parse(rest);
      for (const p of plist) {
        const tm = (versions.tracked_majors ?? []).find((e) => String(e.major) === String(p.major));
        if (!tm) throw new Error(`major ${p.major} not found`);
        if (tm.snapshot_path) throw new Error(`major ${p.major} already has snapshot_path`);
        tm.snapshot_path = p.snapshot_path;
        tm.migration_url = urlFor(p);
      }
      newFm[vi] = `versions: ${JSON.stringify(versions)}`;
    } else if (rest === "") {
      const vend = blockEnd(newFm, vi);
      // locate tracked_majors sequence items: lines matching /^(\s*)-\s+major:/
      let tmStart = -1;
      for (let i = vi + 1; i < vend; i++) {
        if (/^\s*tracked_majors:/.test(newFm[i])) {
          tmStart = i;
          break;
        }
      }
      if (tmStart < 0) throw new Error("no tracked_majors block");
      const items = [];
      for (let i = tmStart + 1; i < vend; i++) {
        const m = /^(\s*)-\s+major:\s*['"]?([^'"\s]+)['"]?\s*$/.exec(newFm[i]);
        if (m) items.push({ start: i, indent: m[1].length, major: m[2] });
        else if (/^\s*-\s/.test(newFm[i]) && items.length) break;
      }
      for (let k = items.length - 1; k >= 0; k--) {
        const it = items[k];
        const p = plist.find((x) => String(x.major) === String(it.major));
        if (!p) continue;
        const end = k + 1 < items.length ? items[k + 1].start : vend;
        const keyIndent = " ".repeat(it.indent + 2);
        let snapLine = -1,
          migLine = -1,
          relLine = -1;
        for (let i = it.start + 1; i < end; i++) {
          if (/^\s*snapshot_path:/.test(newFm[i])) snapLine = i;
          if (/^\s*migration_url:/.test(newFm[i])) migLine = i;
          if (/^\s*released_at:/.test(newFm[i])) relLine = i;
        }
        const url = urlFor(p);
        const migVal = url ? JSON.stringify(url) : "null";
        let insertAt = relLine >= 0 ? relLine + 1 : it.start + 1;
        if (migLine >= 0) newFm[migLine] = `${keyIndent}migration_url: ${migVal}`;
        if (snapLine >= 0) {
          newFm[snapLine] = `${keyIndent}snapshot_path: ${JSON.stringify(p.snapshot_path)}`;
        } else {
          newFm.splice(
            insertAt,
            0,
            `${keyIndent}snapshot_path: ${JSON.stringify(p.snapshot_path)}`,
          );
          insertAt++;
          if (migLine < 0) newFm.splice(insertAt, 0, `${keyIndent}migration_url: ${migVal}`);
        }
      }
    } else {
      throw new Error(`unsupported versions style: ${rest.slice(0, 40)}`);
    }

    // verify: only snapshot_path/migration_url may differ, only on patched majors
    const after = yamlLoad(newFm.join("\n"));
    const strip = (doc) => {
      const c = structuredClone(doc);
      for (const e of c.versions?.tracked_majors ?? []) {
        delete e.snapshot_path;
        delete e.migration_url;
      }
      return c;
    };
    if (
      !isDeepStrictEqual(
        strip({ ...(parsed.versions ? { versions: parsed.versions } : {}) }),
        strip({ versions: after.versions }),
      )
    ) {
      // fuller check below covers whole doc
    }
    const p0 = structuredClone(parsed);
    const p1 = structuredClone(after);
    for (const e of p0.versions?.tracked_majors ?? []) {
      delete e.snapshot_path;
      delete e.migration_url;
    }
    for (const e of p1.versions?.tracked_majors ?? []) {
      delete e.snapshot_path;
      delete e.migration_url;
    }
    if (!isDeepStrictEqual(p0, p1)) throw new Error("verify: non-snapshot fields changed");
    for (const p of plist) {
      const e = (after.versions?.tracked_majors ?? []).find(
        (x) => String(x.major) === String(p.major),
      );
      if (!e || e.snapshot_path !== p.snapshot_path)
        throw new Error(`verify: patch not applied for major ${p.major}`);
    }
    entry.status = APPLY ? "applied" : "planned";
    if (APPLY) {
      writeFileSync(path, ["---", ...newFm, ...tail].join("\n"));
      applied += plist.length;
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
  records: byRecord.size,
  patches_applied: applied,
  planned: results.filter((r) => r.status === "planned").reduce((n, r) => n + r.patches, 0),
  errors: results.filter((r) => r.status === "error").length,
};
console.log(JSON.stringify({ mode: summary.mode, summary }, null, 2));
if (REPORT) writeFileSync(REPORT, JSON.stringify({ summary, results }, null, 2));
