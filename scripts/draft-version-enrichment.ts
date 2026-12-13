#!/usr/bin/env node
/**
 * Per-version npm enrichment drafts (staging only).
 *
 * Reads `generated/catalog.json` read-only, selects npm records
 * (`spec.package_ecosystem` = "npm" with `spec.package_name`) prioritized by
 * collection membership then id (`generated/indexes/collections.json`),
 * fetches each packument from the public npm registry sequentially, and
 * writes per-major enrichment to `staging/version-enrichment/<as-of>.json`
 * for human review. Never mutates `knowledge/resources/` or `generated/`.
 *
 * Per major (latest stable version only), drafts the facts the firewall
 * currently starves for: `publish_date` (-> firewall `published_at` /
 * `age_days`), `has_install_scripts` (-> firewall `install_scripts`), and
 * maintainer sets per major (comparable to the takeover diff's
 * `maintainers` field; firewall proposals have no maintainer input today).
 * Missing registry evidence is flagged `unverified`, never guessed.
 *
 * Major grouping follows the catalog convention: versions group by their
 * first component, so all `0.x` versions collapse into the single major
 * `"0"` (as in authored `tracked_majors` and draft-registry-backfill).
 *
 * Usage: npx tsx scripts/draft-version-enrichment.ts [--limit N] [--out DIR] [--as-of YYYY-MM-DD]
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import type { CatalogRecord } from "@toolchain-run/catalog-schema/types";

export const CATALOG_PATH = "generated/catalog.json";
export const COLLECTIONS_PATH = "generated/indexes/collections.json";
export const DEFAULT_LIMIT = 20;
export const MAX_LIMIT = 500;
export const DEFAULT_OUT_DIR = "staging/version-enrichment";

export type FetchResponse = {
  ok: boolean;
  status: number;
  json(): Promise<unknown>;
};

export type FetchFn = (
  input: string,
  init?: { headers?: Record<string, string> },
) => Promise<FetchResponse>;

export type VersionEnrichmentEntry = {
  major: string;
  latest_version: string;
  publish_date: string | null;
  has_install_scripts: boolean | null;
  install_script_names: string[];
  maintainer_count_at_latest: number | null;
  maintainer_names_at_latest: string[];
  maintainer_changed_vs_previous_major: boolean | null;
  previous_major: string | null;
  maintainer_names_previous_major: string[] | null;
  added_maintainers: string[];
  removed_maintainers: string[];
  unverified: string[];
};

export type DraftEntry = {
  record_id: string;
  package_name: string;
  observed_at: string;
  source_url: string;
  evidence: { source_url: string; observed_at: string };
  versions_enrichment: VersionEnrichmentEntry[];
};

export type DraftError = {
  record_id: string;
  package_name: string;
  source_url: string;
  reason: string;
};

export type RunSummary = {
  observed_at: string;
  limit: number;
  selected: number;
  succeeded: number;
  failed: number;
  majors_total: number;
  majors_with_install_scripts: number;
  majors_maintainer_changed: number;
  majors_unverified: number;
};

export type EnrichmentFile = {
  observed_at: string;
  source: string;
  generated_by: string;
  summary: RunSummary;
  drafts: DraftEntry[];
  errors: DraftError[];
};

export type CliArgs = {
  limit: number;
  outDir: string;
  asOf: string;
  help: boolean;
};

export type SelectedRecord = {
  record: CatalogRecord;
  packageName: string;
  collectionCount: number;
};

const INSTALL_SCRIPT_NAMES = ["preinstall", "install", "postinstall"] as const;

const compareStrings = (a: string, b: string): number => (a < b ? -1 : a > b ? 1 : 0);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function nonEmptyString(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

/** Error text safe to persist in a staging draft: single-line, capped at 300 chars. */
function persistedErrorReason(err: unknown): string {
  const raw = err instanceof Error ? err.message : String(err);
  return raw.replace(/\s+/g, " ").trim().slice(0, 300);
}

/** Build the public npm registry document URL for a package name (scoped names encoded). */
export function registryUrl(packageName: string): string {
  return `https://registry.npmjs.org/${encodeURIComponent(packageName)}`;
}

function packageName(record: CatalogRecord): string | null {
  return nonEmptyString(record.spec?.["package_name"]);
}

/** Membership count per record id across all collections (deduped per collection). */
export function countCollectionMembership(
  collections: readonly { members?: readonly { id: string }[] }[],
): Map<string, number> {
  const counts = new Map<string, number>();
  for (const collection of collections) {
    for (const id of new Set((collection.members ?? []).map((member) => member.id))) {
      counts.set(id, (counts.get(id) ?? 0) + 1);
    }
  }
  return counts;
}

/**
 * Select npm records with a package name, collection members first
 * (higher membership count first), then by id. Capped at `limit`.
 */
export function selectRecords(
  records: CatalogRecord[],
  collectionCounts: Map<string, number>,
  limit: number,
): SelectedRecord[] {
  const capped = Number.isFinite(limit) ? Math.max(0, Math.floor(limit)) : DEFAULT_LIMIT;
  const selected: SelectedRecord[] = [];
  for (const record of records) {
    if (record.spec?.["package_ecosystem"] !== "npm") continue;
    const name = packageName(record);
    if (!name) continue;
    selected.push({
      record,
      packageName: name,
      collectionCount: collectionCounts.get(record.id) ?? 0,
    });
  }
  selected.sort(
    (a, b) =>
      Number(b.collectionCount > 0) - Number(a.collectionCount > 0) ||
      b.collectionCount - a.collectionCount ||
      compareStrings(a.record.id, b.record.id),
  );
  return selected.slice(0, capped);
}

function parseStableVersion(version: string): [number, number, number] | null {
  const match = /^(\d+)\.(\d+)\.(\d+)$/.exec(version);
  return match ? [Number(match[1]), Number(match[2]), Number(match[3])] : null;
}

function compareTuples(a: [number, number, number], b: [number, number, number]): number {
  return a[0] - b[0] || a[1] - b[1] || a[2] - b[2];
}

function publishDateOf(timeRaw: unknown, version: string): string | null {
  if (!isRecord(timeRaw)) return null;
  const iso = nonEmptyString(timeRaw[version]);
  if (!iso || !/^\d{4}-\d{2}-\d{2}T/.test(iso) || Number.isNaN(Date.parse(iso))) return null;
  const datePart = iso.slice(0, 10);
  const parsed = Date.parse(`${datePart}T00:00:00Z`);
  if (Number.isNaN(parsed) || new Date(parsed).toISOString().slice(0, 10) !== datePart) return null;
  return datePart;
}

function installScriptsOf(
  versionDoc: Record<string, unknown> | null,
  version: string,
  unverified: string[],
): { hasInstallScripts: boolean | null; names: string[] } {
  const scripts = versionDoc?.["scripts"];
  if (!isRecord(scripts)) {
    unverified.push(`scripts missing for ${version}; has_install_scripts unknown`);
    return { hasInstallScripts: null, names: [] };
  }
  const names = INSTALL_SCRIPT_NAMES.filter((name) => nonEmptyString(scripts[name]) !== null);
  return { hasInstallScripts: names.length > 0, names: [...names] };
}

type MaintainerSet = { names: string[]; byLower: Map<string, string> } | null;

function maintainersOf(
  versionDoc: Record<string, unknown> | null,
  version: string,
  unverified: string[],
): MaintainerSet {
  const raw = versionDoc?.["maintainers"];
  if (!Array.isArray(raw)) {
    unverified.push(`maintainers missing for ${version}; maintainer count unknown`);
    return null;
  }
  const byLower = new Map<string, string>();
  for (const entry of raw) {
    if (!isRecord(entry)) continue;
    const name = nonEmptyString(entry["name"]);
    if (name && !byLower.has(name.toLowerCase())) byLower.set(name.toLowerCase(), name);
  }
  if (byLower.size === 0) {
    unverified.push(`maintainers missing for ${version}; maintainer count unknown`);
    return null;
  }
  const names = [...byLower.values()].sort((a, b) =>
    compareStrings(a.toLowerCase(), b.toLowerCase()),
  );
  return { names, byLower };
}

/**
 * Derive per-major enrichment from one npm packument: latest stable version
 * per major (`0.x` collapses into major `"0"`), publish date from the `time`
 * map, install scripts and maintainers from that version's registry object.
 * Maintainer change compares against the previous major present in the
 * packument, only when both sides list at least one maintainer.
 */
export function deriveVersionsEnrichment(docRaw: unknown): VersionEnrichmentEntry[] {
  if (!isRecord(docRaw)) throw new Error("registry response is not a JSON object");
  const versions = docRaw["versions"];
  if (!isRecord(versions)) return [];

  const latestByMajor = new Map<number, { version: string; tuple: [number, number, number] }>();
  for (const version of Object.keys(versions)) {
    const tuple = parseStableVersion(version);
    if (!tuple) continue;
    const major = tuple[0];
    const existing = latestByMajor.get(major);
    if (!existing || compareTuples(tuple, existing.tuple) > 0) {
      latestByMajor.set(major, { version, tuple });
    }
  }

  const entries: VersionEnrichmentEntry[] = [];
  let previous: { major: string; maintainers: MaintainerSet } | null = null;
  for (const majorNum of [...latestByMajor.keys()].sort((a, b) => a - b)) {
    const latest = latestByMajor.get(majorNum)?.version ?? "";
    const versionDocRaw = versions[latest];
    const versionDoc = isRecord(versionDocRaw) ? versionDocRaw : null;
    const unverified: string[] = [];

    const publishDate = publishDateOf(docRaw["time"], latest);
    if (publishDate === null) {
      unverified.push(`publish_date missing or invalid in registry time map for ${latest}`);
    }

    const { hasInstallScripts, names: installNames } = installScriptsOf(
      versionDoc,
      latest,
      unverified,
    );
    const maintainers = maintainersOf(versionDoc, latest, unverified);

    let changed: boolean | null = null;
    let previousNames: string[] | null = null;
    let added: string[] = [];
    let removed: string[] = [];
    if (previous !== null) {
      const prevMaintainers = previous.maintainers;
      previousNames = prevMaintainers?.names ?? null;
      if (maintainers !== null && prevMaintainers !== null) {
        added = maintainers.names
          .filter((name) => !prevMaintainers.byLower.has(name.toLowerCase()))
          .sort((a, b) => compareStrings(a.toLowerCase(), b.toLowerCase()));
        removed = prevMaintainers.names
          .filter((name) => !maintainers.byLower.has(name.toLowerCase()))
          .sort((a, b) => compareStrings(a.toLowerCase(), b.toLowerCase()));
        changed = added.length > 0 || removed.length > 0;
      } else {
        unverified.push(
          `maintainer change vs previous major ${previous.major} not comparable: maintainers missing`,
        );
        added = [];
        removed = [];
      }
    }

    entries.push({
      major: String(majorNum),
      latest_version: latest,
      publish_date: publishDate,
      has_install_scripts: hasInstallScripts,
      install_script_names: installNames,
      maintainer_count_at_latest: maintainers ? maintainers.names.length : null,
      maintainer_names_at_latest: maintainers?.names ?? [],
      maintainer_changed_vs_previous_major: changed,
      previous_major: previous?.major ?? null,
      maintainer_names_previous_major: previousNames,
      added_maintainers: added,
      removed_maintainers: removed,
      unverified,
    });
    previous = { major: String(majorNum), maintainers };
  }
  return entries;
}

/** Build one staging draft entry from a record and its npm registry document. */
export function buildDraft(record: CatalogRecord, docRaw: unknown, observedAt: string): DraftEntry {
  const name = packageName(record);
  if (!name) throw new Error("missing spec.package_name");
  const sourceUrl = registryUrl(name);
  return {
    record_id: record.id,
    package_name: name,
    observed_at: observedAt,
    source_url: sourceUrl,
    evidence: { source_url: sourceUrl, observed_at: observedAt },
    versions_enrichment: deriveVersionsEnrichment(docRaw),
  };
}

function summarizeRun(
  observedAt: string,
  limit: number,
  selected: number,
  drafts: DraftEntry[],
  errors: DraftError[],
): RunSummary {
  let majorsTotal = 0;
  let majorsWithInstallScripts = 0;
  let majorsMaintainerChanged = 0;
  let majorsUnverified = 0;
  for (const draft of drafts) {
    for (const entry of draft.versions_enrichment) {
      majorsTotal += 1;
      if (entry.has_install_scripts === true) majorsWithInstallScripts += 1;
      if (entry.maintainer_changed_vs_previous_major === true) majorsMaintainerChanged += 1;
      if (entry.unverified.length > 0) majorsUnverified += 1;
    }
  }
  return {
    observed_at: observedAt,
    limit,
    selected,
    succeeded: drafts.length,
    failed: errors.length,
    majors_total: majorsTotal,
    majors_with_install_scripts: majorsWithInstallScripts,
    majors_maintainer_changed: majorsMaintainerChanged,
    majors_unverified: majorsUnverified,
  };
}

/**
 * Fetch registry documents sequentially (no parallel burst) and build drafts.
 * Per-record failures are collected in `errors` and never abort the run.
 */
export async function collectDrafts(
  records: CatalogRecord[],
  collectionCounts: Map<string, number>,
  options: { fetchFn: FetchFn; limit?: number; observedAt: string },
): Promise<{ drafts: DraftEntry[]; errors: DraftError[]; summary: RunSummary }> {
  const limit = options.limit ?? DEFAULT_LIMIT;
  const selected = selectRecords(records, collectionCounts, limit);
  const drafts: DraftEntry[] = [];
  const errors: DraftError[] = [];

  for (const candidate of selected) {
    const sourceUrl = registryUrl(candidate.packageName);
    try {
      const response = await options.fetchFn(sourceUrl, {
        headers: {
          Accept: "application/json",
          "User-Agent": "toolchain-version-enrichment/0.1",
        },
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const doc = await response.json();
      drafts.push(buildDraft(candidate.record, doc, options.observedAt));
    } catch (err) {
      errors.push({
        record_id: candidate.record.id,
        package_name: candidate.packageName,
        source_url: sourceUrl,
        reason: persistedErrorReason(err),
      });
    }
  }

  drafts.sort((a, b) => compareStrings(a.record_id, b.record_id));
  errors.sort((a, b) => compareStrings(a.record_id, b.record_id));
  return {
    drafts,
    errors,
    summary: summarizeRun(options.observedAt, limit, selected.length, drafts, errors),
  };
}

/** Recursively sort object keys so output JSON is byte-deterministic. */
export function sortDeep(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(sortDeep);
  if (typeof value === "object" && value !== null) {
    const out: Record<string, unknown> = {};
    for (const key of Object.keys(value).sort()) {
      out[key] = sortDeep((value as Record<string, unknown>)[key]);
    }
    return out;
  }
  return value;
}

export function stableStringify(value: unknown): string {
  return `${JSON.stringify(sortDeep(value), null, 2)}\n`;
}

function flagValue(
  argv: string[],
  index: number,
  flag: string,
  inline: string | undefined,
): string {
  if (inline !== undefined) return inline;
  const next = argv[index + 1];
  if (next === undefined) throw new Error(`${flag} requires a value`);
  return next;
}

export function todayUtc(): string {
  return new Date().toISOString().slice(0, 10);
}

function isValidAsOf(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = Date.parse(`${value}T00:00:00Z`);
  return !Number.isNaN(parsed) && new Date(parsed).toISOString().slice(0, 10) === value;
}

export function parseCliArgs(argv: string[], defaultAsOf: string = todayUtc()): CliArgs {
  const args: CliArgs = {
    limit: DEFAULT_LIMIT,
    outDir: DEFAULT_OUT_DIR,
    asOf: defaultAsOf,
    help: false,
  };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i] as string;
    const eq = arg.indexOf("=");
    const flag = eq >= 0 ? arg.slice(0, eq) : arg;
    const inline = eq >= 0 ? arg.slice(eq + 1) : undefined;
    switch (flag) {
      case "--limit": {
        const raw = flagValue(argv, i, flag, inline);
        if (inline === undefined) i += 1;
        const value = Number(raw);
        if (!Number.isInteger(value) || value < 1) {
          throw new Error(`--limit must be a positive integer (got ${raw})`);
        }
        args.limit = Math.min(value, MAX_LIMIT);
        break;
      }
      case "--out": {
        const raw = flagValue(argv, i, flag, inline);
        if (inline === undefined) i += 1;
        if (!raw.trim()) throw new Error("--out requires a non-empty directory");
        args.outDir = raw;
        break;
      }
      case "--as-of": {
        const raw = flagValue(argv, i, flag, inline);
        if (inline === undefined) i += 1;
        if (!isValidAsOf(raw)) throw new Error(`--as-of must be a YYYY-MM-DD date (got ${raw})`);
        args.asOf = raw;
        break;
      }
      case "--help":
      case "-h":
        args.help = true;
        break;
      default:
        throw new Error(`unknown argument: ${arg}`);
    }
  }
  return args;
}

const USAGE = `Usage: npx tsx scripts/draft-version-enrichment.ts [--limit N] [--out DIR] [--as-of YYYY-MM-DD]

Reads ${CATALOG_PATH}, selects npm records prioritized by collection
membership then id, fetches registry.npmjs.org sequentially, and writes
per-major enrichment (latest stable per major: publish_date,
has_install_scripts, maintainer change vs previous major) to
<out>/<as-of>.json for human review. Never mutates knowledge/resources/
or generated/.

Options:
  --limit <N>       Max records to process (default ${DEFAULT_LIMIT}, max ${MAX_LIMIT})
  --out <DIR>       Output directory (default ${DEFAULT_OUT_DIR})
  --as-of <DATE>    Observation date YYYY-MM-DD (default today)
  --help            Show this help`;

export function printUsage(): void {
  process.stdout.write(`${USAGE}\n`);
}

async function main(argv: string[] = process.argv.slice(2)): Promise<void> {
  const args = parseCliArgs(argv);
  if (args.help) {
    printUsage();
    return;
  }

  const records = JSON.parse(readFileSync(CATALOG_PATH, "utf8")) as CatalogRecord[];
  const collections = JSON.parse(readFileSync(COLLECTIONS_PATH, "utf8")) as {
    members?: { id: string }[];
  }[];
  const nodeFetch: FetchFn = async (input, init) => fetch(input, init);
  const { drafts, errors, summary } = await collectDrafts(
    records,
    countCollectionMembership(collections),
    {
      fetchFn: nodeFetch,
      limit: args.limit,
      observedAt: args.asOf,
    },
  );

  const payload: EnrichmentFile = {
    observed_at: args.asOf,
    source: "npm registry (registry.npmjs.org)",
    generated_by: "scripts/draft-version-enrichment.ts",
    summary,
    drafts,
    errors,
  };
  mkdirSync(args.outDir, { recursive: true });
  const outPath = join(args.outDir, `${args.asOf}.json`);
  writeFileSync(outPath, stableStringify(payload), "utf8");

  const lines = [
    `observed_at ${args.asOf}`,
    `selected    ${summary.selected}`,
    `succeeded   ${summary.succeeded}`,
    `failed      ${summary.failed}`,
    `majors      total=${summary.majors_total} install_scripts=${summary.majors_with_install_scripts} maintainer_changed=${summary.majors_maintainer_changed} unverified=${summary.majors_unverified}`,
    `file        ${outPath}`,
  ];
  for (const error of errors) {
    lines.push(`error ${error.record_id} (${error.package_name}): ${error.reason}`);
  }
  process.stdout.write(`${lines.join("\n")}\n`);
}

const invokedPath = process.argv[1] ? resolve(process.argv[1]) : "";
if (invokedPath && invokedPath === resolve(fileURLToPath(import.meta.url))) {
  main().catch((err: unknown) => {
    process.stderr.write(`error: ${err instanceof Error ? err.message : String(err)}\n`);
    process.exitCode = 1;
  });
}
