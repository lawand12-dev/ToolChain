#!/usr/bin/env node
/**
 * Fill missing `spec` blocks for library records from npm / PyPI registry
 * metadata: package_ecosystem, package_name, install_command, module_formats.
 * Modeled on scripts/sync-registry-data.ts (fileMap / nextEvidenceId /
 * evidence-insertion / dry-run + --apply + --limit + --ecosystem patterns).
 *
 * Conservative by design:
 * - Only targets kind=library records with no spec and an npm/PyPI package id.
 * - module_formats derived from registry metadata only. A record with no
 *   determinable format (or no registry data) is skipped, never guessed.
 * - Every fill appends ONE tier2_registry_advisory evidence entry and bumps
 *   verification.last_verified_at to today. Per sync-registry-data precedent
 *   (and check-record-revisions.ts, which only gates committed diffs against
 *   a base ref), record_revision is NOT bumped.
 * - Dry-run by default. Pass --apply to write. --limit N caps fetches.
 *   --ecosystem npm|pypi restricts sources. Report lands in
 *   local-evidence/backfill-spec-report.json (gitignored).
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const APPLY = process.argv.includes("--apply");
const limitArg = process.argv.find((a, i) => i >= 2 && a === "--limit");
const LIMIT = limitArg ? Number(process.argv[process.argv.indexOf("--limit") + 1]) : Infinity;
const ecoIdx = process.argv.findIndex((a, i) => i >= 2 && a === "--ecosystem");
const ecoArg = ecoIdx >= 0 ? process.argv[ecoIdx + 1] : undefined;
const ECOSYSTEM =
  ecoArg === "npm" || ecoArg === "pypi" ? ecoArg : ecoArg === undefined ? "all" : "invalid";
if (ECOSYSTEM === "invalid") {
  console.error("--ecosystem must be npm, pypi, or omitted");
  process.exit(2);
}
const TIMEOUT_MS = 10_000;
const FETCH_CONCURRENCY = 8;
const TODAY = new Date().toISOString().slice(0, 10);

type Rec = {
  id: string;
  kind?: string;
  spec?: unknown;
  external_ids?: {
    npm_package?: string | null;
    pypi_package?: string | null;
  } | null;
};

type SpecFill = {
  ecosystem: "npm" | "pypi";
  package_ecosystem: string;
  package_name: string;
  install_command: string;
  module_formats: string[];
  source_url: string;
  version: string | null;
};

function str(v: unknown): string | null {
  return typeof v === "string" && v.trim() ? v.trim() : null;
}

const fetchCache = new Map<string, Promise<Record<string, unknown> | null>>();

async function fetchJson(url: string): Promise<Record<string, unknown> | null> {
  const cached = fetchCache.get(url);
  if (cached) return cached;
  const promise = (async () => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    try {
      const res = await fetch(url, {
        signal: controller.signal,
        headers: { "User-Agent": "ToolChain-Spec-Backfill/1.0 (+https://toolchain.run)" },
      });
      if (!res.ok) return null;
      return (await res.json()) as Record<string, unknown>;
    } catch {
      return null;
    } finally {
      clearTimeout(timer);
    }
  })();
  fetchCache.set(url, promise);
  return promise;
}

/**
 * npm module formats from registry metadata only:
 * - `module` field present -> esm
 * - `main` field present -> cjs (esm instead when type=module and the entry
 *   is not a .cjs file: Node treats that entry as ESM, not CJS)
 * - exports conditions: import/default -> .mjs/.esm (esm), require/default
 *   -> .js/.cjs (cjs); .js under an explicit import/require condition
 *   follows that condition; a bare/default .js follows `type`
 *   (type=module -> esm, otherwise cjs).
 */
function npmFormats(data: Record<string, unknown>): string[] {
  const found = new Set<string>();
  const isModuleType = data["type"] === "module";

  const visit = (node: unknown, ctx: string | null): void => {
    if (typeof node === "string") {
      const value = node.toLowerCase().split("?")[0] ?? "";
      if (/\.(mjs|esm|mts)$/.test(value)) found.add("esm");
      else if (/\.(cjs|cts)$/.test(value)) found.add("cjs");
      else if (value.endsWith(".js")) {
        if (ctx === "import") found.add("esm");
        else if (ctx === "require") found.add("cjs");
        else found.add(isModuleType ? "esm" : "cjs");
      }
      return;
    }
    if (Array.isArray(node)) {
      for (const item of node) visit(item, ctx);
      return;
    }
    if (node && typeof node === "object") {
      for (const [key, value] of Object.entries(node as Record<string, unknown>)) {
        if (key === "import") visit(value, "import");
        else if (key === "require") visit(value, "require");
        else if (key === "default") visit(value, "default");
        else visit(value, ctx);
      }
    }
  };
  visit(data["exports"], null);

  if (str(data["module"])) found.add("esm");
  const main = str(data["main"]);
  if (main) {
    if (/\.cjs$/i.test(main)) found.add("cjs");
    else found.add(isModuleType ? "esm" : "cjs");
  }

  return ["esm", "cjs"].filter((f) => found.has(f));
}

type FetchOutcome = { fill: SpecFill } | { skip: "no-format" | "no-registry"; reason: string };

async function npmSpec(pkg: string): Promise<FetchOutcome> {
  const encoded = encodeURIComponent(pkg);
  const data = await fetchJson(`https://registry.npmjs.org/${encoded}/latest`);
  if (!data) return { skip: "no-registry", reason: "npm registry returned no data" };
  const formats = npmFormats(data);
  if (formats.length === 0) {
    return {
      skip: "no-format",
      reason: "no module format determinable from npm metadata (no module/main/exports format)",
    };
  }
  return {
    fill: {
      ecosystem: "npm",
      package_ecosystem: "npm",
      package_name: pkg,
      install_command: `npm install ${pkg}`,
      module_formats: formats,
      source_url: `https://registry.npmjs.org/${encoded}`,
      version: str(data["version"]),
    },
  };
}

async function pypiSpec(pkg: string): Promise<FetchOutcome> {
  const encoded = encodeURIComponent(pkg);
  const data = await fetchJson(`https://pypi.org/pypi/${encoded}/json`);
  const info = (data?.["info"] ?? null) as Record<string, unknown> | null;
  if (!info) return { skip: "no-registry", reason: "PyPI registry returned no data" };

  const artifacts = Array.isArray(data?.["urls"]) ? (data["urls"] as unknown[]) : [];
  const found = new Set<string>();
  for (const artifact of artifacts) {
    if (!artifact || typeof artifact !== "object") continue;
    const rec = artifact as Record<string, unknown>;
    const filename = (str(rec["filename"]) ?? "").toLowerCase();
    const packagetype = (str(rec["packagetype"]) ?? "").toLowerCase();
    if (filename.endsWith(".whl") || packagetype === "bdist_wheel") found.add("wheel");
    if (filename.endsWith(".tar.gz") || filename.endsWith(".zip") || packagetype === "sdist") {
      found.add("sdist");
    }
  }
  const formats = ["wheel", "sdist"].filter((f) => found.has(f));
  if (formats.length === 0) {
    return { skip: "no-format", reason: "no wheel/sdist artifacts on PyPI" };
  }
  return {
    fill: {
      ecosystem: "pypi",
      package_ecosystem: "PyPI",
      package_name: pkg,
      install_command: `pip install ${pkg}`,
      module_formats: formats,
      source_url: `https://pypi.org/pypi/${encoded}/json`,
      version: str(info["version"]),
    },
  };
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

function applySpec(text: string, fill: SpecFill): string | null {
  const lines = text.split("\n");
  let closeIdx = -1;
  for (let i = 1; i < lines.length; i++) {
    if (/^---\s*$/.test(lines[i] ?? "")) {
      closeIdx = i;
      break;
    }
  }
  if (closeIdx < 0) return null;
  for (let i = 1; i < closeIdx; i++) {
    if (/^spec:/.test(lines[i] ?? "")) return null;
  }

  // Bump last_verified_at (block or inline flow form), like sync-registry-data.
  for (let i = 1; i < closeIdx; i++) {
    const line = lines[i] ?? "";
    if (line.includes("last_verified_at:")) {
      lines[i] = line.replace(
        /last_verified_at:\s*("[^"]*"|'[^']*'|[^\s,}]+)/,
        `last_verified_at: '${TODAY}'`,
      );
      break;
    }
  }

  // Append ONE tier2_registry_advisory evidence entry, mimicking file style.
  const evId = nextEvidenceId(lines.join("\n"));
  const sourceLabel = fill.ecosystem === "npm" ? "npm registry confirms" : "PyPI registry confirms";
  const entry = {
    id: evId,
    claim: `${sourceLabel} ${fill.package_name} module formats ${fill.module_formats.join(", ")} (accessed ${TODAY}).`,
    source_url: fill.source_url,
    source_tier: "tier2_registry_advisory",
    version_scope: fill.version,
    observed_at: TODAY,
  };
  const evidenceAt = lines.findIndex((l) => /^evidence:/.test(l));
  if (evidenceAt >= 0) {
    let insertAt = closeIdx;
    for (let i = evidenceAt + 1; i < closeIdx; i++) {
      if (/^[a-z_]+:/.test(lines[i] ?? "")) {
        insertAt = i;
        break;
      }
    }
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

  // Insert spec block before the closing --- of frontmatter (2-space indent,
  // matching hand-written library specs). record_revision intentionally not
  // bumped (sync-registry-data precedent).
  let newCloseIdx = -1;
  for (let i = 1; i < lines.length; i++) {
    if (/^---\s*$/.test(lines[i] ?? "")) {
      newCloseIdx = i;
      break;
    }
  }
  if (newCloseIdx < 0) return null;
  lines.splice(
    newCloseIdx,
    0,
    "spec:",
    `  package_ecosystem: ${JSON.stringify(fill.package_ecosystem)}`,
    `  package_name: ${JSON.stringify(fill.package_name)}`,
    `  install_command: ${JSON.stringify(fill.install_command)}`,
    `  module_formats: [${fill.module_formats.map((f) => JSON.stringify(f)).join(", ")}]`,
  );
  return lines.join("\n");
}

async function main() {
  const catalog = JSON.parse(readFileSync("generated/catalog.json", "utf8")) as Rec[];
  const files = fileMap();
  const targets = catalog.filter((r) => {
    if (r.kind !== "library" || r.spec) return false;
    if (ECOSYSTEM === "npm") return Boolean(r.external_ids?.npm_package);
    if (ECOSYSTEM === "pypi") return Boolean(r.external_ids?.pypi_package);
    return Boolean(r.external_ids?.npm_package || r.external_ids?.pypi_package);
  });

  const report = {
    generated_at: new Date().toISOString(),
    apply: APPLY,
    ecosystem: ECOSYSTEM,
    candidates: targets.length,
    fetched: 0,
    filled: 0,
    filled_npm: 0,
    filled_pypi: 0,
    skipped_no_format: 0,
    skipped_no_registry: 0,
    skipped_no_file: 0,
    edited: [] as string[],
    skipped: [] as { id: string; ecosystem?: string; package_name?: string; reason: string }[],
  };

  // Fetch phase (batched concurrency; fixed batches keep it modest and each
  // record targets a distinct file, so no write races).
  type Job = { rec: Rec; pkg: string; ecosystem: "npm" | "pypi" };
  const jobs: Job[] = [];
  for (const rec of targets) {
    if (jobs.length >= LIMIT) break;
    const npmPkg =
      ECOSYSTEM === "all" || ECOSYSTEM === "npm" ? str(rec.external_ids?.npm_package) : null;
    const pypiPkg =
      ECOSYSTEM === "all" || ECOSYSTEM === "pypi" ? str(rec.external_ids?.pypi_package) : null;
    if (npmPkg) jobs.push({ rec, pkg: npmPkg, ecosystem: "npm" });
    else if (pypiPkg) jobs.push({ rec, pkg: pypiPkg, ecosystem: "pypi" });
  }

  const outcomes = new Map<string, FetchOutcome>();
  for (let i = 0; i < jobs.length; i += FETCH_CONCURRENCY) {
    const batch = jobs.slice(i, i + FETCH_CONCURRENCY);
    const results = await Promise.all(
      batch.map(async (job) => {
        report.fetched++;
        const outcome = job.ecosystem === "npm" ? await npmSpec(job.pkg) : await pypiSpec(job.pkg);
        return { job, outcome };
      }),
    );
    for (const { job, outcome } of results) outcomes.set(job.rec.id, outcome);
  }

  for (const job of jobs) {
    const outcome = outcomes.get(job.rec.id) ?? {
      skip: "no-registry" as const,
      reason: "registry returned no data",
    };
    if ("skip" in outcome) {
      if (outcome.skip === "no-format") report.skipped_no_format++;
      else report.skipped_no_registry++;
      report.skipped.push({
        id: job.rec.id,
        ecosystem: job.ecosystem,
        package_name: job.pkg,
        reason: outcome.reason,
      });
      continue;
    }
    const path = files.get(job.rec.id);
    if (!path) {
      report.skipped_no_file++;
      report.skipped.push({ id: job.rec.id, reason: "no knowledge file found" });
      continue;
    }
    report.filled++;
    if (outcome.fill.ecosystem === "npm") report.filled_npm++;
    else report.filled_pypi++;

    if (APPLY) {
      const before = readFileSync(path, "utf8");
      const after = applySpec(before, outcome.fill);
      if (!after) {
        report.skipped.push({
          id: job.rec.id,
          reason: "spec already present or frontmatter invalid",
        });
        continue;
      }
      writeFileSync(path, after);
      report.edited.push(job.rec.id);
    }
  }

  mkdirSync("local-evidence", { recursive: true });
  writeFileSync("local-evidence/backfill-spec-report.json", `${JSON.stringify(report, null, 2)}\n`);
  console.log(
    `${APPLY ? "APPLIED" : "DRY-RUN"} candidates=${report.candidates} fetched=${report.fetched} ` +
      `filled=${report.filled} (npm=${report.filled_npm} pypi=${report.filled_pypi}) ` +
      `skipped_no_format=${report.skipped_no_format} skipped_no_registry=${report.skipped_no_registry} ` +
      `skipped_no_file=${report.skipped_no_file} edited=${report.edited.length}`,
  );
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
