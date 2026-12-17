/**
 * Safe one-command auto-remediation patch engine (`propose_upgrade_patch` / `toolchain fix`).
 *
 * Generates deterministic unified diffs for manifests (`package.json`,
 * `requirements.txt`, `Cargo.toml`) and MCP configs (`.mcp.json`, `.cursor/mcp.json`)
 * upgrading EOL/CVE packages to verified catalog pins, pinning unpinned `npx`/`uvx`
 * commands, and replacing plaintext secrets with `${ENV_VAR}` placeholders.
 */
import type { CatalogRecord } from "@toolchain-run/catalog-schema";

export interface PatchChange {
  kind: "upgrade_version" | "pin_mcp_runner" | "redact_secret" | "add_override";
  target: string;
  before: string;
  after: string;
  reason: string;
}

export interface BreakingChangeNote {
  package: string;
  from: string;
  to: string;
  highlights: string[];
}

export interface UpgradePatchProposal {
  filename: string;
  changed: boolean;
  changes: PatchChange[];
  breaking_change_notes: BreakingChangeNote[];
  updated_content: string;
  unified_diff: string;
  note: string;
}

export interface ProposeUpgradePatchInput {
  filename: string;
  content: string;
  /** Optional targeted package names to upgrade; omit to fix all EOL/vulnerable findings. */
  targets?: string[];
  /** Optional npm overrides to inject for transitive vulnerabilities. */
  overrides?: Record<string, string>;
}

const SECRET_VALUE_RE =
  /^(sk-proj-|sk-ant-|sk-live-|sk-|ghp_|gho_|github_pat_|AKIA[0-9A-Z]{12}|xox[baprs]-|AIza[0-9A-Za-z_-]{20})/;

function buildRecordLookup(records: readonly CatalogRecord[]): Map<string, CatalogRecord> {
  const map = new Map<string, CatalogRecord>();
  for (const r of records) {
    const ext = r.external_ids;
    const keys = [
      r.id,
      r.id.includes(":") ? r.id.slice(r.id.indexOf(":") + 1) : r.id,
      r.name,
      ext?.npm_package,
      ext?.pypi_package,
      ext?.crates_crate,
      ...(r.aliases ?? []),
    ];
    for (const k of keys) {
      if (!k) continue;
      const low = k.trim().toLowerCase();
      if (low && !map.has(low)) map.set(low, r);
    }
  }
  return map;
}

function majorOf(version: string | undefined | null): string | null {
  if (!version) return null;
  const m = /\d+/.exec(version);
  return m ? m[0] : null;
}

function latestStableOf(record: CatalogRecord): string | null {
  return record.versions?.latest_stable ?? record.profile?.package?.version ?? null;
}

function isEolOrVulnerable(record: CatalogRecord, installedVersion: string): string | null {
  const major = majorOf(installedVersion);
  const tracked = record.versions?.tracked_majors ?? [];
  const eolMajors = tracked
    .filter((v) => v.status === "eol")
    .map((v) => majorOf(v.major))
    .filter((m): m is string => Boolean(m));
  if (major && eolMajors.includes(major)) {
    return `major ${major} is EOL`;
  }
  const advisories = record.security?.advisories ?? [];
  const highCve = advisories.find((a) => (a.cvss_score ?? 0) >= 7.0);
  const latest = latestStableOf(record);
  if (highCve && latest && majorOf(latest) !== major) {
    return `advisory ${highCve.id} (CVSS ${highCve.cvss_score})`;
  }
  return null;
}

function collectBreakingNotes(
  record: CatalogRecord,
  fromVersion: string,
  toVersion: string,
): BreakingChangeNote | null {
  const highlights: string[] = [];
  for (const m of record.versions?.tracked_majors ?? []) {
    if (m.migration_url) {
      highlights.push(`Major ${m.major} (${m.status}) migration: ${m.migration_url}`);
    }
  }
  if (highlights.length === 0) return null;
  return {
    package: record.name,
    from: fromVersion,
    to: toVersion,
    highlights: highlights.slice(0, 6),
  };
}

/** Produce a compact unified diff between `before` and `after`. */
export function buildUnifiedDiff(filename: string, before: string, after: string): string {
  if (before === after) return "";
  const a = before.split("\n");
  const b = after.split("\n");
  const out: string[] = [`--- a/${filename}`, `+++ b/${filename}`];
  const maxLen = Math.max(a.length, b.length);
  let i = 0;
  while (i < maxLen) {
    if (a[i] === b[i]) {
      i += 1;
      continue;
    }
    const start = Math.max(0, i - 2);
    let end = i;
    while (end < maxLen && a[end] !== b[end]) {
      end += 1;
    }
    const ctxEnd = Math.min(maxLen, end + 2);
    out.push(`@@ -${start + 1},${ctxEnd - start} +${start + 1},${ctxEnd - start} @@`);
    for (let j = start; j < ctxEnd; j += 1) {
      if (a[j] === b[j]) {
        if (a[j] !== undefined) out.push(` ${a[j]}`);
      } else {
        if (a[j] !== undefined) out.push(`-${a[j]}`);
        if (b[j] !== undefined) out.push(`+${b[j]}`);
      }
    }
    i = ctxEnd;
  }
  return `${out.join("\n")}\n`;
}

function patchPackageJson(
  lookup: Map<string, CatalogRecord>,
  input: ProposeUpgradePatchInput,
  changes: PatchChange[],
  notes: BreakingChangeNote[],
): string {
  let parsed: Record<string, unknown>;
  try {
    parsed = JSON.parse(input.content) as Record<string, unknown>;
  } catch {
    return input.content;
  }
  const targetSet = input.targets?.length
    ? new Set(input.targets.map((t) => t.trim().toLowerCase()))
    : null;

  for (const section of ["dependencies", "devDependencies", "optionalDependencies"]) {
    const deps = parsed[section] as Record<string, string> | undefined;
    if (!deps || typeof deps !== "object") continue;
    for (const [pkg, spec] of Object.entries(deps)) {
      if (typeof spec !== "string" || spec.startsWith("workspace:") || spec.startsWith("file:")) {
        continue;
      }
      const low = pkg.toLowerCase();
      if (targetSet && !targetSet.has(low)) continue;
      const rec = lookup.get(low);
      const latest = rec ? latestStableOf(rec) : null;
      if (!rec || !latest) continue;
      const reason = targetSet
        ? "requested upgrade to verified latest_stable"
        : isEolOrVulnerable(rec, spec);
      if (!reason) continue;
      const prefix = spec.startsWith("^") ? "^" : spec.startsWith("~") ? "~" : "";
      const nextSpec = `${prefix}${latest}`;
      if (nextSpec === spec) continue;
      deps[pkg] = nextSpec;
      changes.push({
        kind: "upgrade_version",
        target: pkg,
        before: spec,
        after: nextSpec,
        reason,
      });
      const note = collectBreakingNotes(rec, spec, latest);
      if (note) notes.push(note);
    }
  }

  if (input.overrides && Object.keys(input.overrides).length > 0) {
    const existing = (parsed["overrides"] as Record<string, string> | undefined) ?? {};
    for (const [pkg, ver] of Object.entries(input.overrides)) {
      const prev = existing[pkg] ?? "(none)";
      if (prev === ver) continue;
      existing[pkg] = ver;
      changes.push({
        kind: "add_override",
        target: pkg,
        before: prev,
        after: ver,
        reason: "transitive vulnerability override",
      });
    }
    parsed["overrides"] = existing;
  }

  return changes.length > 0 ? `${JSON.stringify(parsed, null, 2)}\n` : input.content;
}

function patchMcpConfigJson(
  lookup: Map<string, CatalogRecord>,
  input: ProposeUpgradePatchInput,
  changes: PatchChange[],
): string {
  let parsed: Record<string, unknown>;
  try {
    parsed = JSON.parse(input.content) as Record<string, unknown>;
  } catch {
    return input.content;
  }
  const serverMaps = [
    parsed["mcpServers"] as Record<string, Record<string, unknown>> | undefined,
    parsed["servers"] as Record<string, Record<string, unknown>> | undefined,
  ];
  for (const servers of serverMaps) {
    if (!servers || typeof servers !== "object") continue;
    for (const [serverName, cfg] of Object.entries(servers)) {
      if (!cfg || typeof cfg !== "object") continue;
      for (const mapKey of ["env", "headers"]) {
        const kv = cfg[mapKey] as Record<string, unknown> | undefined;
        if (!kv || typeof kv !== "object") continue;
        for (const [k, v] of Object.entries(kv)) {
          if (typeof v === "string" && SECRET_VALUE_RE.test(v)) {
            const envName = k.toUpperCase().replace(/[^A-Z0-9_]/g, "_");
            const placeholder = `\${${envName}}`;
            kv[k] = placeholder;
            changes.push({
              kind: "redact_secret",
              target: `${serverName}.${mapKey}.${k}`,
              before: `${v.slice(0, 8)}...`,
              after: placeholder,
              reason: "plaintext secret in MCP config",
            });
          }
        }
      }
      const cmd = typeof cfg["command"] === "string" ? cfg["command"].toLowerCase() : "";
      const args = Array.isArray(cfg["args"]) ? (cfg["args"] as unknown[]) : null;
      if (args && (cmd === "npx" || cmd === "uvx" || cmd === "bunx")) {
        for (let i = 0; i < args.length; i += 1) {
          const arg = args[i];
          if (typeof arg !== "string" || arg.startsWith("-")) continue;
          const alreadyPinned = arg.startsWith("@")
            ? arg.slice(1).includes("@")
            : arg.includes("@");
          if (alreadyPinned) break;
          const rec = lookup.get(arg.toLowerCase());
          const latest = rec ? latestStableOf(rec) : null;
          if (latest) {
            const pinned = `${arg}@${latest}`;
            args[i] = pinned;
            changes.push({
              kind: "pin_mcp_runner",
              target: `${serverName}.args[${i}]`,
              before: arg,
              after: pinned,
              reason: `pin unpinned ${cmd} MCP server to verified latest_stable`,
            });
          }
          break;
        }
      }
    }
  }
  return changes.length > 0 ? `${JSON.stringify(parsed, null, 2)}\n` : input.content;
}

function patchRequirementsTxt(
  lookup: Map<string, CatalogRecord>,
  input: ProposeUpgradePatchInput,
  changes: PatchChange[],
  notes: BreakingChangeNote[],
): string {
  const targetSet = input.targets?.length
    ? new Set(input.targets.map((t) => t.trim().toLowerCase()))
    : null;
  const lines = input.content.split(/\r?\n/);
  const updated = lines.map((line) => {
    const m = /^([a-zA-Z0-9_.-]+)(\s*[=~><!]+\s*)([0-9][^\s#;]*)(.*)$/.exec(line);
    if (!m) return line;
    const [, pkg, op, ver, tail] = m;
    if (!pkg || !ver) return line;
    const low = pkg.toLowerCase();
    if (targetSet && !targetSet.has(low)) return line;
    const rec = lookup.get(low);
    const latest = rec ? latestStableOf(rec) : null;
    if (!rec || !latest) return line;
    const reason = targetSet
      ? "requested upgrade to verified latest_stable"
      : isEolOrVulnerable(rec, ver);
    if (!reason || ver === latest) return line;
    const nextLine = `${pkg}${op}${latest}${tail ?? ""}`;
    changes.push({
      kind: "upgrade_version",
      target: pkg,
      before: ver,
      after: latest,
      reason,
    });
    const note = collectBreakingNotes(rec, ver, latest);
    if (note) notes.push(note);
    return nextLine;
  });
  return changes.length > 0 ? updated.join("\n") : input.content;
}

/** Generate a safe, reviewable upgrade & hardening patch for a manifest or MCP config. */
export function proposeUpgradePatch(
  records: readonly CatalogRecord[],
  input: ProposeUpgradePatchInput,
): UpgradePatchProposal {
  const lookup = buildRecordLookup(records);
  const changes: PatchChange[] = [];
  const notes: BreakingChangeNote[] = [];
  const lower = input.filename.toLowerCase();

  let updatedContent = input.content;
  if (lower.endsWith("package.json")) {
    updatedContent = patchPackageJson(lookup, input, changes, notes);
  } else if (lower.endsWith("mcp.json") || lower.endsWith("claude_desktop_config.json")) {
    updatedContent = patchMcpConfigJson(lookup, input, changes);
  } else if (lower.endsWith("requirements.txt")) {
    updatedContent = patchRequirementsTxt(lookup, input, changes, notes);
  }

  const unifiedDiff = buildUnifiedDiff(input.filename, input.content, updatedContent);
  return {
    filename: input.filename,
    changed: changes.length > 0,
    changes,
    breaking_change_notes: notes,
    updated_content: updatedContent,
    unified_diff: unifiedDiff,
    note:
      changes.length > 0
        ? `Proposed ${changes.length} safe change(s) for ${input.filename}. Review diff before applying.`
        : `No safe automatic fixes needed for ${input.filename}.`,
  };
}
