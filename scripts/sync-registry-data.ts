#!/usr/bin/env node
/**
 * Fill missing `versions.latest_stable` and `license.spdx` from the primary
 * sources for catalog records that map to them: npm and PyPI registries first,
 * then GitHub latest release + repo license as fallback (--ecosystem github
 * forces GitHub only; set GITHUB_TOKEN for bulk GitHub runs).
 *
 * Conservative by design:
 * - Only fills null fields. Never overwrites an existing value.
 * - Only for scheme semver/major_minor records (latest_stable); license fill
 *   is scheme-independent.
 * - Every fill appends a tier2_registry_advisory evidence entry and bumps
 *   verification.last_verified_at to today; stale "version not pinned"
 *   unknowns lines are dropped when a version is filled.
 * - Dry-run by default. Pass --apply to write. --limit N caps fetches.
 *   --ecosystem npm|pypi restricts sources. Report lands in
 *   local-evidence/registry-sync-report.json (gitignored).
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const APPLY = process.argv.includes("--apply");
const limitArg = process.argv.find((a, i) => i >= 2 && a === "--limit");
const LIMIT = limitArg ? Number(process.argv[process.argv.indexOf("--limit") + 1]) : Infinity;
const ecoIdx = process.argv.findIndex((a, i) => i >= 2 && a === "--ecosystem");
const ecoArg = ecoIdx >= 0 ? process.argv[ecoIdx + 1] : undefined;
const ECOSYSTEM =
  ecoArg === "npm" || ecoArg === "pypi" || ecoArg === "github"
    ? ecoArg
    : ecoArg === undefined
      ? "all"
      : "invalid";
if (ECOSYSTEM === "invalid") {
  console.error("--ecosystem must be npm, pypi, github, or omitted");
  process.exit(2);
}
const TIMEOUT_MS = 10_000;
const TODAY = new Date().toISOString().slice(0, 10);

type Rec = {
  id: string;
  kind?: string;
  versions?: { latest_stable?: string | null; scheme?: string | null } | null;
  license?: { spdx?: string | null } | null;
  external_ids?: {
    npm_package?: string | null;
    pypi_package?: string | null;
    github_repo?: string | null;
  } | null;
};

async function fetchJson(url: string): Promise<Record<string, unknown> | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { "User-Agent": "ToolChain-Registry-Sync/2.1 (+https://toolchain.run)" },
    });
    if (!res.ok) return null;
    return (await res.json()) as Record<string, unknown>;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

function str(v: unknown): string | null {
  return typeof v === "string" && v.trim() ? v.trim() : null;
}

/** Accept only clean SPDX-looking license strings from npm. */
function cleanSpdx(raw: unknown): string | null {
  const value = typeof raw === "string" ? raw.trim() : null;
  if (!value || value.length < 2 || value.length > 80) return null;
  if (/^(unlicensed|see license|proprietary)/i.test(value)) return null;
  if (!/^[\w.\-+() ]+$/.test(value)) return null;
  return value;
}

const PYPI_CLASSIFIER_LICENSE: Record<string, string> = {
  "MIT License": "MIT",
  "Apache Software License": "Apache-2.0",
  "GNU General Public License v3 or later (GPLv3+)": "GPL-3.0-or-later",
  "GNU General Public License v2 or later (GPLv2+)": "GPL-2.0-or-later",
  "GNU Lesser General Public License v3 (LGPLv3)": "LGPL-3.0-only",
  "GNU Lesser General Public License v2 or later (LGPLv2+)": "LGPL-2.1-or-later",
  "Mozilla Public License 2.0 (MPL 2.0)": "MPL-2.0",
  "BSD 3-Clause License": "BSD-3-Clause",
  "BSD 2-Clause License": "BSD-2-Clause",
  "ISC License (ISCL)": "ISC",
  "Python Software Foundation License": "PSF-2.0",
};

type Fill = {
  latest_stable?: string;
  license_spdx?: string;
  source_url: string;
  ecosystem: "npm" | "pypi" | "github";
  package_name: string;
};

async function npmFill(
  pkg: string,
  wantVersion: boolean,
  wantLicense: boolean,
): Promise<Fill | null> {
  const encoded = encodeURIComponent(pkg);
  const data = await fetchJson(`https://registry.npmjs.org/${encoded}/latest`);
  if (!data) return null;
  const fill: Fill = {
    source_url: `https://registry.npmjs.org/${encoded}`,
    ecosystem: "npm",
    package_name: pkg,
  };
  const version = str(data["version"]);
  if (wantVersion && version && /^\d+\.\d+/.test(version)) fill.latest_stable = version;
  if (wantLicense) {
    const lic = cleanSpdx(data["license"]);
    if (lic) fill.license_spdx = lic;
  }
  return fill.latest_stable || fill.license_spdx ? fill : null;
}

async function pypiFill(
  pkg: string,
  wantVersion: boolean,
  wantLicense: boolean,
): Promise<Fill | null> {
  const encoded = encodeURIComponent(pkg);
  const data = await fetchJson(`https://pypi.org/pypi/${encoded}/json`);
  const info = (data?.["info"] ?? null) as Record<string, unknown> | null;
  if (!info) return null;
  const fill: Fill = {
    source_url: `https://pypi.org/pypi/${encoded}/json`,
    ecosystem: "pypi",
    package_name: pkg,
  };
  const version = str(info["version"]);
  if (wantVersion && version && /^\d+\.\d+/.test(version)) fill.latest_stable = version;
  if (wantLicense) {
    const expr = cleanSpdx(info["license_expression"]);
    if (expr) {
      fill.license_spdx = expr;
    } else {
      const classifiers = Array.isArray(info["classifiers"]) ? info["classifiers"] : [];
      for (const c of classifiers) {
        if (typeof c !== "string") continue;
        const m = /^License :: OSI Approved :: (.+)$/.exec(c);
        const spdx = m ? PYPI_CLASSIFIER_LICENSE[m[1] ?? ""] : undefined;
        if (spdx) {
          fill.license_spdx = spdx;
          break;
        }
      }
    }
  }
  return fill.latest_stable || fill.license_spdx ? fill : null;
}

/**
 * GitHub fallback for records with no registry package: latest non-prerelease
 * release tag plus repo license. Unauthenticated GitHub API allows 60 req/hr;
 * set GITHUB_TOKEN for bulk runs.
 */
async function githubFill(
  repo: string,
  wantVersion: boolean,
  wantLicense: boolean,
): Promise<Fill | null> {
  const headers: Record<string, string> = { Accept: "application/vnd.github+json" };
  const token = process.env["GITHUB_TOKEN"];
  if (token) headers["Authorization"] = `Bearer ${token}`;
  const fetchGh = async (url: string): Promise<Record<string, unknown> | null> => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    try {
      const res = await fetch(url, { signal: controller.signal, headers });
      if (!res.ok) return null;
      return (await res.json()) as Record<string, unknown>;
    } catch {
      return null;
    } finally {
      clearTimeout(timer);
    }
  };

  const encodedRepo = repo.split("/").map(encodeURIComponent).join("/");
  const fill: Fill = {
    source_url: `https://github.com/${encodedRepo}/releases/latest`,
    ecosystem: "github",
    package_name: repo,
  };
  if (wantVersion) {
    const rel = await fetchGh(`https://api.github.com/repos/${encodedRepo}/releases/latest`);
    const tag = str(rel?.["tag_name"]);
    const version = tag?.replace(/^v/i, "");
    if (version && /^\d+\.\d+/.test(version)) {
      fill.latest_stable = version;
      const encodedTag = (tag ?? "").split("/").map(encodeURIComponent).join("/");
      fill.source_url = `https://github.com/${encodedRepo}/releases/tag/${encodedTag}`;
    }
  }
  if (wantLicense) {
    const info = await fetchGh(`https://api.github.com/repos/${encodedRepo}`);
    const license = (info?.["license"] ?? null) as Record<string, unknown> | null;
    const spdx = cleanSpdx(license?.["spdx_id"]);
    if (spdx && spdx.toUpperCase() !== "NOASSERTION") fill.license_spdx = spdx;
    if (!fill.latest_stable && !fill.source_url.endsWith("/releases/latest")) {
      fill.source_url = `https://github.com/${encodedRepo}`;
    }
  }
  return fill.latest_stable || fill.license_spdx ? fill : null;
}

/** Map canonical record id -> knowledge file path by scanning frontmatter. */
function fileMap(): Map<string, string> {
  const map = new Map<string, string>();
  const roots = ["knowledge/resources"];
  const walk = (dir: string) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const path = join(dir, entry.name);
      if (entry.isDirectory()) walk(path);
      else if (entry.name.endsWith(".md")) {
        const head = readFileSync(path, "utf8").slice(0, 4000);
        const m = /^id:\s*"?([^"\n]+)"?\s*$/m.exec(head);
        if (m?.[1]) map.set(m[1].trim(), path);
      }
    }
  };
  for (const root of roots) if (existsSync(root)) walk(root);
  return map;
}

function nextEvidenceId(text: string): string {
  let max = 0;
  for (const m of text.matchAll(/"?id"?:\s*"?(ev-(\d+))/g)) max = Math.max(max, Number(m[2]));
  return `ev-${String(max + 1).padStart(3, "0")}`;
}

const NOT_PINNED = /latest (stable )?version[^\n]*(not pinned|was not pinned|not[^\n]*recorded)/i;

function applyFill(text: string, fill: Fill): string | null {
  const lines = text.split("\n");
  let changed = false;

  const replaceNullField = (field: string, value: string): boolean => {
    for (let i = 0; i < lines.length; i++) {
      const m = new RegExp(`^(\\s+)${field}:\\s*null\\s*$`).exec(lines[i] ?? "");
      if (m?.[1]) {
        lines[i] = `${m[1]}${field}: "${value}"`;
        return true;
      }
    }
    // Inline flow-map form, e.g. `versions: {scheme: "semver", latest_stable: null, ...}`.
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i] ?? "";
      if (line.includes(`${field}: null`)) {
        lines[i] = line.replace(`${field}: null`, `${field}: "${value}"`);
        return true;
      }
    }
    return false;
  };

  if (fill.latest_stable && replaceNullField("latest_stable", fill.latest_stable)) {
    changed = true;
    // Drop stale "version not pinned" unknowns list items (single-line items).
    const drop: number[] = [];
    let inUnknowns = false;
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i] ?? "";
      if (/^unknowns:/.test(line)) {
        inUnknowns = true;
        continue;
      }
      if (inUnknowns && /^[a-z_]+:/.test(line)) break;
      if (inUnknowns && /^\s*-\s/.test(line) && NOT_PINNED.test(line)) drop.push(i);
    }
    for (let i = drop.length - 1; i >= 0; i--) lines.splice(drop[i]!, 1);
    // Emptying the list would leave `unknowns:` null; schema requires an array.
    const unknownsAt = lines.findIndex((l) => /^unknowns:/.test(l));
    if (unknownsAt >= 0) {
      const next = lines[unknownsAt + 1] ?? "";
      if (!/^\s*-\s/.test(next) && !/^unknowns:\s*\[\s*\]/.test(lines[unknownsAt] ?? "")) {
        lines[unknownsAt] = "unknowns: []";
      }
    }
  }
  if (fill.license_spdx && replaceNullField("spdx", fill.license_spdx)) changed = true;
  if (!changed) return null;

  const verifiedIdx = lines.findIndex((l) => /^\s+last_verified_at:/.test(l));
  if (verifiedIdx >= 0) {
    lines[verifiedIdx] = lines[verifiedIdx]!.replace(
      /last_verified_at:.*$/,
      `last_verified_at: '${TODAY}'`,
    );
  }

  const evId = nextEvidenceId(lines.join("\n"));
  const facts: string[] = [];
  if (fill.latest_stable) facts.push(`latest stable version ${fill.latest_stable}`);
  if (fill.license_spdx) facts.push(`license ${fill.license_spdx}`);
  const sourceLabel =
    fill.ecosystem === "npm"
      ? "npm registry confirms"
      : fill.ecosystem === "pypi"
        ? "PyPI registry confirms"
        : "GitHub latest release confirms";
  const entry = {
    id: evId,
    claim: `${sourceLabel} ${fill.package_name} ${facts.join(" and ")} (accessed ${TODAY}).`,
    source_url: fill.source_url,
    source_tier: "tier2_registry_advisory",
    version_scope: fill.latest_stable ?? null,
    observed_at: TODAY,
  };
  const evidenceAt = lines.findIndex((l) => /^evidence:/.test(l));
  if (evidenceAt >= 0) {
    let insertAt = lines.length;
    for (let i = evidenceAt + 1; i < lines.length; i++) {
      if (/^[a-z_]+:/.test(lines[i] ?? "")) {
        insertAt = i;
        break;
      }
    }
    // Mimic the file's existing evidence style (indent + flow/block); mixing
    // styles breaks YAML in files with indented evidence lists.
    let indent = "";
    let flow = true;
    for (let i = evidenceAt + 1; i < insertAt; i++) {
      const m = /^(\s*)-\s/.exec(lines[i] ?? "");
      if (m) {
        indent = m[1] ?? "";
        flow = (lines[i] ?? "").slice((m[0] ?? "").length).startsWith("{");
        break;
      }
    }
    if (flow) {
      lines.splice(insertAt, 0, `${indent}- ${JSON.stringify(entry)}`);
    } else {
      const keyIndent = `${indent}  `;
      lines.splice(
        insertAt,
        0,
        `${indent}- id: ${entry.id}`,
        `${keyIndent}claim: ${JSON.stringify(entry.claim)}`,
        `${keyIndent}source_url: ${entry.source_url}`,
        `${keyIndent}source_tier: ${entry.source_tier}`,
        `${keyIndent}version_scope: ${entry.version_scope === null ? "null" : JSON.stringify(entry.version_scope)}`,
        `${keyIndent}observed_at: '${entry.observed_at}'`,
      );
    }
  }
  return lines.join("\n");
}

async function main() {
  const catalog = JSON.parse(readFileSync("generated/catalog.json", "utf8")) as Rec[];
  const files = fileMap();
  const targets = catalog.filter((r) => {
    const scheme = r.versions?.scheme;
    const wantVersion =
      !r.versions?.latest_stable && (scheme === "semver" || scheme === "major_minor");
    const wantLicense = !r.license?.spdx;
    if (!wantVersion && !wantLicense) return false;
    if (ECOSYSTEM === "npm") return Boolean(r.external_ids?.npm_package);
    if (ECOSYSTEM === "pypi") return Boolean(r.external_ids?.pypi_package);
    if (ECOSYSTEM === "github") return Boolean(r.external_ids?.github_repo);
    return Boolean(
      r.external_ids?.npm_package || r.external_ids?.pypi_package || r.external_ids?.github_repo,
    );
  });

  const report = {
    generated_at: new Date().toISOString(),
    apply: APPLY,
    ecosystem: ECOSYSTEM,
    candidates: targets.length,
    filled_version: 0,
    filled_license: 0,
    filled_both: 0,
    no_registry_data: 0,
    no_file: 0,
    edited: [] as string[],
    skipped: [] as { id: string; reason: string }[],
  };

  let fetched = 0;
  for (const rec of targets) {
    if (fetched >= LIMIT) break;
    const wantVersion =
      !rec.versions?.latest_stable &&
      (rec.versions?.scheme === "semver" || rec.versions?.scheme === "major_minor");
    const wantLicense = !rec.license?.spdx;
    const npmPkg =
      ECOSYSTEM === "all" || ECOSYSTEM === "npm" ? str(rec.external_ids?.npm_package) : null;
    const pypiPkg =
      ECOSYSTEM === "all" || ECOSYSTEM === "pypi" ? str(rec.external_ids?.pypi_package) : null;
    const ghRepo =
      ECOSYSTEM === "all" || ECOSYSTEM === "github" ? str(rec.external_ids?.github_repo) : null;
    fetched++;

    let fill: Fill | null = null;
    if (npmPkg) fill = await npmFill(npmPkg, wantVersion, wantLicense);
    if (!fill && pypiPkg) fill = await pypiFill(pypiPkg, wantVersion, wantLicense);
    if (!fill && ghRepo) fill = await githubFill(ghRepo, wantVersion, wantLicense);
    if (!fill?.latest_stable && !fill?.license_spdx) {
      report.no_registry_data++;
      report.skipped.push({ id: rec.id, reason: "registry returned no usable version/license" });
      continue;
    }
    if (wantVersion && !fill.latest_stable) fill.latest_stable = undefined;
    if (wantLicense && !fill.license_spdx) fill.license_spdx = undefined;

    const path = files.get(rec.id);
    if (!path) {
      report.no_file++;
      report.skipped.push({ id: rec.id, reason: "no knowledge file found" });
      continue;
    }
    if (fill.latest_stable) report.filled_version++;
    if (fill.license_spdx) report.filled_license++;
    if (fill.latest_stable && fill.license_spdx) report.filled_both++;

    if (APPLY) {
      const before = readFileSync(path, "utf8");
      const after = applyFill(before, fill);
      if (!after) {
        report.skipped.push({ id: rec.id, reason: "frontmatter fields not found as null" });
        continue;
      }
      writeFileSync(path, after);
      report.edited.push(rec.id);
    }
  }

  mkdirSync("local-evidence", { recursive: true });
  writeFileSync("local-evidence/registry-sync-report.json", `${JSON.stringify(report, null, 2)}\n`);
  console.log(
    `${APPLY ? "APPLIED" : "DRY-RUN"} candidates=${report.candidates} fetched=${fetched} ` +
      `version=${report.filled_version} license=${report.filled_license} both=${report.filled_both} ` +
      `no_registry_data=${report.no_registry_data} no_file=${report.no_file} edited=${report.edited.length}`,
  );
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
