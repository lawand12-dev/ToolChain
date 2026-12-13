#!/usr/bin/env node
/**
 * Other-ecosystem tracked-major drafts: Go, Maven Central, RubyGems,
 * NuGet, Hex, and Packagist.
 *
 * Reads `generated/catalog.json` read-only, selects records with an
 * identity in one of those registries (`spec.package_name` under a
 * matching `spec.package_ecosystem`, or a registry `external_ids.purl`
 * fallback) that still miss `versions.tracked_majors` and/or
 * `versions.latest_stable`, ordered by perfect-record popularity
 * (collections*3 + playbooks*2 + evals, via `catalog-core`
 * `rankTargets`), fetches each package from the ecosystem's official
 * registry API sequentially, and writes sourced drafts to
 * `staging/other-tracked/<observed_at>.json` for review. Never mutates
 * `knowledge/resources/` or `generated/`.
 *
 * Derivation rules (nothing guessed):
 * - Tracked majors come only from numeric-dotted stable versions
 *   (`1`, `1.2`, `1.2.3`), grouped by first component. Status is
 *   `current` for the major of the registry's latest version (when
 *   itself numeric-dotted stable) and `unknown` otherwise — support
 *   status is not derivable from registry metadata.
 * - `released_at` is the earliest registry date in the major when the
 *   API provides dates (Maven `timestamp`, RubyGems `created_at`, Hex
 *   `inserted_at`, Packagist `time`), else null. Go takes the date from
 *   `@latest` `Time` for that major only; NuGet flat-container lists
 *   carry no dates, so NuGet majors are always null.
 * - `latest_stable` is drafted only when the registry's latest version
 *   is numeric-dotted stable and the record still misses it.
 *
 * Registry endpoints:
 * - Go: `proxy.golang.org/{module}/@v/list` + `/@latest` (module paths
 *   escaped per the proxy protocol: `!` + lowercase for uppercase).
 * - Maven: `search.maven.org/solrsearch/select` with
 *   `q=g:{group}+AND+a:{artifact}&core=gav&rows=200&wt=json`.
 * - RubyGems: `rubygems.org/api/v1/versions/{name}.json`.
 * - NuGet: `api.nuget.org/v3-flatcontainer/{id-lower}/index.json` for
 *   the version list, `azuresearch-usnc.nuget.org/query` for latest.
 * - Hex: `hex.pm/api/packages/{name}`.
 * - Packagist: `packagist.org/packages/{vendor}/{project}.json`.
 *
 * Usage: npx tsx scripts/draft-other-tracked.ts [--limit N] [--out DIR] [--as-of DATE]
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import type { CatalogRecord } from "@toolchain-run/catalog-schema/types";
import {
  buildPopularity,
  classifyRecord,
  type PopularityCounts,
  rankTargets,
} from "../packages/catalog-core/src/perfect.js";

export const CATALOG_PATH = "generated/catalog.json";
export const DEFAULT_LIMIT = 200;
export const MAX_LIMIT = 500;
export const DEFAULT_OUT_DIR = "staging/other-tracked";
export const TIMEOUT_MS = 15_000;
export const USER_AGENT = "toolchain-other-tracked/0.1";
export const MAVEN_TIMEOUT_MS = 60_000;

export const ECOSYSTEM_KEYS = ["go", "maven", "nuget", "rubygems", "hex", "packagist"] as const;
export type EcosystemKey = (typeof ECOSYSTEM_KEYS)[number];

export type OtherFieldKey = "versions.tracked_majors" | "versions.latest_stable";

export type DraftField = { before: unknown; draft_after: unknown; evidence_note: string };
export type DraftFields = Partial<Record<OtherFieldKey, DraftField>>;

export type DraftEntry = {
  record_id: string;
  package_name: string;
  ecosystem: EcosystemKey;
  observed_at: string;
  source_url: string;
  fields: DraftFields;
};

export type DraftError = {
  record_id: string;
  package_name: string;
  ecosystem: EcosystemKey;
  source_url: string;
  reason: string;
};

export type EcosystemSummary = {
  selected: number;
  succeeded: number;
  failed: number;
  drafted_tracked_majors: number;
  drafted_latest_stable: number;
};

export type RunSummary = {
  observed_at: string;
  limit: number;
  selected: number;
  succeeded: number;
  failed: number;
  by_ecosystem: Record<EcosystemKey, EcosystemSummary>;
};

export type OtherTrackedFile = {
  observed_at: string;
  source: string;
  generated_by: string;
  summary: RunSummary | null;
  runs: RunSummary[];
  drafts: DraftEntry[];
  errors: DraftError[];
};

export type CliArgs = { limit: number; outDir: string; asOf: string; help: boolean };

export type FetchFn = (
  input: string,
  init?: { headers?: Record<string, string>; signal?: AbortSignal },
) => Promise<{
  ok: boolean;
  status: number;
  json: () => Promise<unknown>;
  text: () => Promise<string>;
}>;

export type DraftMajor = { major: string; status: string; released_at: string | null };
export type VersionEntry = { version: string; date: string | null };
export type PackageIdentity = { ecosystem: EcosystemKey; packageName: string };

const REGISTRY_LABEL: Record<EcosystemKey, string> = {
  go: "Go module proxy (proxy.golang.org)",
  maven: "Maven Central (search.maven.org)",
  nuget: "NuGet (api.nuget.org)",
  rubygems: "RubyGems (rubygems.org)",
  hex: "Hex (hex.pm)",
  packagist: "Packagist (packagist.org)",
};

const compareStrings = (a: string, b: string): number => (a < b ? -1 : a > b ? 1 : 0);

function nonEmptyString(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/** Numeric-dotted stable version only (`1`, `1.2`, `1.2.3`, ...). */
export function stableNumericVersion(value: unknown): string | null {
  const text = nonEmptyString(value);
  if (!text) return null;
  return /^\d+(?:\.\d+)*$/.test(text) ? text : null;
}

function majorOf(version: string): string {
  return version.split(".")[0] ?? version;
}

function dateOnly(value: unknown): string | null {
  const text = nonEmptyString(value);
  if (!text) return null;
  const match = /^(\d{4}-\d{2}-\d{2})/.exec(text);
  return match?.[1] ?? null;
}

/** Dotted-numeric compare: 1.10 > 1.9, missing components count as 0. */
export function compareVersions(a: string, b: string): number {
  const pa = a.split(".").map(Number);
  const pb = b.split(".").map(Number);
  const len = Math.max(pa.length, pb.length);
  for (let i = 0; i < len; i += 1) {
    const diff = (pa[i] ?? 0) - (pb[i] ?? 0);
    if (diff !== 0) return diff;
  }
  return 0;
}

/** Greatest numeric-dotted stable version among entries, else null. */
export function maxStableVersion(entries: VersionEntry[]): string | null {
  let best: string | null = null;
  for (const entry of entries) {
    const stable = stableNumericVersion(entry.version);
    if (!stable) continue;
    if (best === null || compareVersions(stable, best) > 0) best = stable;
  }
  return best;
}

/**
 * Tracked majors from version entries: numeric-dotted stable versions
 * only, grouped by first component. `released_at` is the earliest
 * entry date in the major (null when no entry carries one). Status is
 * `current` for the major of `latestVersion` when numeric-dotted
 * stable, else `unknown`.
 */
export function deriveTrackedMajors(entries: VersionEntry[], latestVersion: unknown): DraftMajor[] {
  const latestStable = stableNumericVersion(latestVersion);
  const latestMajor = latestStable ? majorOf(latestStable) : null;
  const datesByMajor = new Map<string, string[]>();
  for (const entry of entries) {
    const stable = stableNumericVersion(entry.version);
    if (!stable) continue;
    const major = majorOf(stable);
    const dates = datesByMajor.get(major) ?? [];
    if (entry.date) dates.push(entry.date);
    datesByMajor.set(major, dates);
  }
  return [...datesByMajor.keys()]
    .sort((a, b) => Number(a) - Number(b) || compareStrings(a, b))
    .map((major) => {
      const dates = [...(datesByMajor.get(major) ?? [])].sort();
      return {
        major,
        status: latestMajor === major ? "current" : "unknown",
        released_at: dates[0] ?? null,
      };
    });
}

// ---------------------------------------------------------------------------
// Identity
// ---------------------------------------------------------------------------

/** Ecosystem key from a raw `spec.package_ecosystem` value, else null. */
export function ecosystemKeyFromSpec(raw: unknown): EcosystemKey | null {
  const e = nonEmptyString(raw)?.toLowerCase();
  if (!e) return null;
  if (e.includes("maven")) return "maven";
  if (e.includes("nuget")) return "nuget";
  if (e.includes("packagist") || e.includes("composer")) return "packagist";
  if (e.includes("rubygems") || e === "gem") return "rubygems";
  if (e.includes("hex")) return "hex";
  // Token-aware "go" so "cargo" never matches.
  if (e === "go" || e.includes("golang") || e.startsWith("go ") || e.includes(" go ")) {
    return "go";
  }
  return null;
}

function decodeSegment(segment: string): string {
  try {
    return decodeURIComponent(segment);
  } catch {
    return segment;
  }
}

function stripPurlVersion(segment: string): string {
  return segment.replace(/@[^/]*$/, "");
}

const PURL_TYPES: Record<string, EcosystemKey> = {
  maven: "maven",
  golang: "go",
  nuget: "nuget",
  gem: "rubygems",
  hex: "hex",
  composer: "packagist",
};

/** Package identity decoded from a `pkg:` purl, else null. */
export function identityFromPurl(raw: unknown): PackageIdentity | null {
  const text = nonEmptyString(raw);
  if (!text) return null;
  const match = /^pkg:([a-z0-9.+-]+)\/(.+)$/i.exec(text.split(/[?#]/)[0] ?? "");
  if (!match) return null;
  const ecosystem = PURL_TYPES[(match[1] ?? "").toLowerCase()];
  if (!ecosystem) return null;
  const parts = (match[2] ?? "").split("/").filter(Boolean).map(decodeSegment);
  if (ecosystem === "maven" || ecosystem === "packagist") {
    const [head, tail] = parts;
    if (!head || !tail) return null;
    const separator = ecosystem === "maven" ? ":" : "/";
    return { ecosystem, packageName: `${head}${separator}${stripPurlVersion(tail)}` };
  }
  if (ecosystem === "go") {
    const modulePath = (match[2] ?? "").split("/").map(decodeSegment).join("/");
    const cleaned = modulePath.replace(/@[^/@]*$/, "");
    return cleaned ? { ecosystem, packageName: cleaned } : null;
  }
  const name = stripPurlVersion(parts[0] ?? "");
  return name ? { ecosystem, packageName: name } : null;
}

/** Registry identity for a record: spec first, purl fallback. */
export function packageIdentity(record: CatalogRecord): PackageIdentity | null {
  const name = nonEmptyString(record.spec?.["package_name"]);
  if (name) {
    const ecosystem = ecosystemKeyFromSpec(record.spec?.["package_ecosystem"]);
    if (ecosystem) return { ecosystem, packageName: name };
  }
  return identityFromPurl(record.external_ids?.purl);
}

/** `group:artifact` coordinates from a Maven package name, else null. */
export function mavenCoordinates(packageName: string): { group: string; artifact: string } | null {
  const match = /^([^:\s/]+):([^:\s/]+)$/.exec(packageName.trim());
  if (!match) return null;
  return { group: match[1] as string, artifact: match[2] as string };
}

/** `vendor/project` coordinates from a Packagist package name, else null. */
export function packagistCoordinates(
  packageName: string,
): { vendor: string; project: string } | null {
  const match = /^([^/\s]+)\/([^/\s]+)$/.exec(packageName.trim());
  if (!match) return null;
  return { vendor: match[1] as string, project: match[2] as string };
}

/** True when the record still misses tracked majors and/or latest stable. */
export function hasOtherGap(record: CatalogRecord): boolean {
  return !record.versions?.tracked_majors?.length || !record.versions?.latest_stable;
}

export function selectRecords(
  records: CatalogRecord[],
  limit: number,
  popularity: Map<string, PopularityCounts> = new Map(),
): CatalogRecord[] {
  const capped = Number.isFinite(limit) ? Math.max(0, Math.floor(limit)) : DEFAULT_LIMIT;
  const eligible = records.filter(
    (record) => packageIdentity(record) !== null && hasOtherGap(record),
  );
  if (eligible.length === 0) return [];
  const ranked = rankTargets(eligible.map(classifyRecord), popularity, eligible.length);
  const rankById = new Map(ranked.map((target, index) => [target.id, index]));
  return [...eligible]
    .sort(
      (a, b) =>
        (rankById.get(a.id) ?? Number.MAX_SAFE_INTEGER) -
          (rankById.get(b.id) ?? Number.MAX_SAFE_INTEGER) || compareStrings(a.id, b.id),
    )
    .slice(0, capped);
}

// ---------------------------------------------------------------------------
// Per-ecosystem parsing / derivation
// ---------------------------------------------------------------------------

function stripLeadingV(version: string): string {
  return version.startsWith("v") ? version.slice(1) : version;
}

/** Escape a Go module path per the module proxy protocol (`!x` form). */
export function escapeGoModulePath(modulePath: string): string {
  let escaped = "";
  for (const ch of modulePath) {
    if (ch === "!") escaped += "!!";
    else if (ch >= "A" && ch <= "Z") escaped += `!${ch.toLowerCase()}`;
    else escaped += ch;
  }
  return escaped;
}

export function goListUrl(modulePath: string): string {
  return `https://proxy.golang.org/${escapeGoModulePath(modulePath)}/@v/list`;
}

export function goLatestUrl(modulePath: string): string {
  return `https://proxy.golang.org/${escapeGoModulePath(modulePath)}/@latest`;
}

/** Versions from a Go `@v/list` body (one per line). */
export function parseGoVersionList(text: unknown): string[] {
  if (typeof text !== "string") return [];
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

/** Stamp `date` as `released_at` on the major of `latestVersion`. */
export function stampLatestDate(
  majors: DraftMajor[],
  latestVersion: unknown,
  date: string | null,
): DraftMajor[] {
  const latestStable = stableNumericVersion(
    typeof latestVersion === "string" ? stripLeadingV(latestVersion) : latestVersion,
  );
  if (!latestStable || !date) return majors;
  const latestMajor = majorOf(latestStable);
  for (const entry of majors) {
    if (entry.major === latestMajor) entry.released_at = date;
  }
  return majors;
}

/**
 * Go tracked majors: dates come only from `@latest` `Time`, stamped on
 * that version's major; every other major keeps `released_at: null`.
 */
export function deriveGoTrackedMajors(
  listText: unknown,
  latestVersion: unknown,
  latestTime: unknown,
): DraftMajor[] {
  const entries = parseGoVersionList(listText).map((version) => ({
    version: stripLeadingV(version),
    date: null,
  }));
  const latest = typeof latestVersion === "string" ? stripLeadingV(latestVersion) : latestVersion;
  return stampLatestDate(deriveTrackedMajors(entries, latest), latest, dateOnly(latestTime));
}

export function mavenApiUrl(group: string, artifact: string): string {
  return (
    `https://search.maven.org/solrsearch/select` +
    `?q=g:${encodeURIComponent(group)}+AND+a:${encodeURIComponent(artifact)}` +
    `&core=gav&rows=200&wt=json`
  );
}

/** Version entries from a Maven Solr `gav` response document. */
export function mavenEntries(doc: unknown): VersionEntry[] {
  if (!isRecord(doc) || !isRecord(doc["response"]) || !Array.isArray(doc["response"]["docs"])) {
    return [];
  }
  const entries: VersionEntry[] = [];
  for (const raw of doc["response"]["docs"]) {
    if (!isRecord(raw)) continue;
    const version = nonEmptyString(raw["v"]);
    if (!version) continue;
    const ts = raw["timestamp"];
    let date: string | null = null;
    if (typeof ts === "number" && Number.isFinite(ts)) {
      const parsed = new Date(ts).toISOString().slice(0, 10);
      date = /^\d{4}-\d{2}-\d{2}$/.test(parsed) ? parsed : null;
    }
    entries.push({ version, date });
  }
  return entries;
}

export function deriveMavenTrackedMajors(doc: unknown): {
  majors: DraftMajor[];
  latestStable: string | null;
} {
  const entries = mavenEntries(doc);
  const latestStable = maxStableVersion(entries);
  return { majors: deriveTrackedMajors(entries, latestStable), latestStable };
}

export function rubygemsVersionsUrl(packageName: string): string {
  return `https://rubygems.org/api/v1/versions/${encodeURIComponent(packageName)}.json`;
}

/** Version entries from a RubyGems versions-array document. */
export function rubygemsEntries(doc: unknown): VersionEntry[] {
  if (!Array.isArray(doc)) return [];
  const entries: VersionEntry[] = [];
  for (const raw of doc) {
    if (!isRecord(raw)) continue;
    const version = nonEmptyString(raw["number"]);
    if (!version) continue;
    entries.push({ version, date: dateOnly(raw["created_at"]) ?? dateOnly(raw["built_at"]) });
  }
  return entries;
}

export function nugetFlatUrl(packageId: string): string {
  return `https://api.nuget.org/v3-flatcontainer/${packageId.toLowerCase()}/index.json`;
}

export function nugetSearchUrl(packageId: string): string {
  return `https://azuresearch-usnc.nuget.org/query?q=packageid:${encodeURIComponent(packageId)}`;
}

/** Version entries (dateless) from a NuGet flat-container document. */
export function nugetEntries(doc: unknown): VersionEntry[] {
  if (!isRecord(doc) || !Array.isArray(doc["versions"])) return [];
  const entries: VersionEntry[] = [];
  for (const raw of doc["versions"]) {
    const version = nonEmptyString(raw);
    if (version) entries.push({ version, date: null });
  }
  return entries;
}

/** Latest version from a NuGet search document, id-guarded, else null. */
export function nugetLatestVersion(doc: unknown, packageId: string): string | null {
  if (!isRecord(doc) || !Array.isArray(doc["data"]) || doc["data"].length === 0) return null;
  const first = doc["data"][0];
  if (!isRecord(first)) return null;
  const id = nonEmptyString(first["id"]);
  if (!id || id.toLowerCase() !== packageId.toLowerCase()) return null;
  return nonEmptyString(first["version"]);
}

export function hexApiUrl(packageName: string): string {
  return `https://hex.pm/api/packages/${encodeURIComponent(packageName)}`;
}

/** Version entries from a Hex package document. */
export function hexEntries(doc: unknown): VersionEntry[] {
  if (!isRecord(doc) || !Array.isArray(doc["releases"])) return [];
  const entries: VersionEntry[] = [];
  for (const raw of doc["releases"]) {
    if (!isRecord(raw)) continue;
    const version = nonEmptyString(raw["version"]);
    if (!version) continue;
    entries.push({ version, date: dateOnly(raw["inserted_at"]) });
  }
  return entries;
}

export function packagistApiUrl(vendor: string, project: string): string {
  return `https://packagist.org/packages/${encodeURIComponent(vendor)}/${encodeURIComponent(project)}.json`;
}

/** Version entries from a Packagist package document. */
export function packagistEntries(doc: unknown): VersionEntry[] {
  if (!isRecord(doc) || !isRecord(doc["package"]) || !isRecord(doc["package"]["versions"])) {
    return [];
  }
  const entries: VersionEntry[] = [];
  for (const [key, raw] of Object.entries(doc["package"]["versions"])) {
    if (!isRecord(raw)) continue;
    const version = stripLeadingV(nonEmptyString(raw["version"]) ?? key);
    entries.push({
      version,
      date: dateOnly(raw["time"]) ?? dateOnly(raw["published-time"]),
    });
  }
  return entries;
}

export function derivePackagistTrackedMajors(doc: unknown): {
  majors: DraftMajor[];
  latestStable: string | null;
} {
  const entries = packagistEntries(doc);
  const latestStable = maxStableVersion(entries);
  return { majors: deriveTrackedMajors(entries, latestStable), latestStable };
}

// ---------------------------------------------------------------------------
// Fetching (sequential, one package at a time)
// ---------------------------------------------------------------------------

export type FetchedPackage = {
  ecosystem: EcosystemKey;
  packageName: string;
  sourceUrl: string;
  entries: VersionEntry[];
  latestVersion: string | null;
  latestDate: string | null;
};

async function fetchOnce(
  fetchFn: FetchFn,
  url: string,
  accept: string,
  timeoutMs: number,
): Promise<{
  ok: boolean;
  status: number;
  json: () => Promise<unknown>;
  text: () => Promise<string>;
}> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetchFn(url, {
      headers: { Accept: accept, "User-Agent": USER_AGENT },
      signal: controller.signal,
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response;
  } finally {
    clearTimeout(timer);
  }
}

/**
 * One fetch with timeout; network/abort failures (not HTTP statuses)
 * retry once — search.maven.org in particular is intermittently slow.
 */
async function fetchWithTimeout(
  fetchFn: FetchFn,
  url: string,
  accept: string,
  timeoutMs: number = TIMEOUT_MS,
): Promise<{
  ok: boolean;
  status: number;
  json: () => Promise<unknown>;
  text: () => Promise<string>;
}> {
  try {
    return await fetchOnce(fetchFn, url, accept, timeoutMs);
  } catch (err) {
    if (err instanceof Error && err.message.startsWith("HTTP ")) throw err;
    return fetchOnce(fetchFn, url, accept, timeoutMs);
  }
}

async function fetchGoPackage(
  identity: PackageIdentity,
  fetchFn: FetchFn,
): Promise<FetchedPackage> {
  const listUrl = goListUrl(identity.packageName);
  const listResponse = await fetchWithTimeout(fetchFn, listUrl, "text/plain");
  const listText = await listResponse.text();
  let latestVersion: string | null = null;
  let latestDate: string | null = null;
  try {
    const latestResponse = await fetchWithTimeout(
      fetchFn,
      goLatestUrl(identity.packageName),
      "application/json",
    );
    const doc: unknown = await latestResponse.json();
    if (isRecord(doc)) {
      const version = nonEmptyString(doc["Version"]);
      latestVersion = version ? stripLeadingV(version) : null;
      latestDate = dateOnly(doc["Time"]);
    }
  } catch {
    latestVersion = null;
    latestDate = null;
  }
  return {
    ecosystem: "go",
    packageName: identity.packageName,
    sourceUrl: listUrl,
    entries: parseGoVersionList(listText).map((version) => ({
      version: stripLeadingV(version),
      date: null,
    })),
    latestVersion,
    latestDate,
  };
}

async function fetchMavenPackage(
  identity: PackageIdentity,
  fetchFn: FetchFn,
): Promise<FetchedPackage> {
  const coords = mavenCoordinates(identity.packageName) as { group: string; artifact: string };
  const url = mavenApiUrl(coords.group, coords.artifact);
  const response = await fetchWithTimeout(fetchFn, url, "application/json", MAVEN_TIMEOUT_MS);
  const doc: unknown = await response.json();
  const entries = mavenEntries(doc);
  return {
    ecosystem: "maven",
    packageName: identity.packageName,
    sourceUrl: url,
    entries,
    latestVersion: maxStableVersion(entries),
    latestDate: null,
  };
}

async function fetchRubygemsPackage(
  identity: PackageIdentity,
  fetchFn: FetchFn,
): Promise<FetchedPackage> {
  const url = rubygemsVersionsUrl(identity.packageName);
  const response = await fetchWithTimeout(fetchFn, url, "application/json");
  const doc: unknown = await response.json();
  const entries = rubygemsEntries(doc);
  return {
    ecosystem: "rubygems",
    packageName: identity.packageName,
    sourceUrl: url,
    entries,
    latestVersion: entries[0]?.version ?? null,
    latestDate: null,
  };
}

async function fetchNugetPackage(
  identity: PackageIdentity,
  fetchFn: FetchFn,
): Promise<FetchedPackage> {
  const flatUrl = nugetFlatUrl(identity.packageName);
  const flatResponse = await fetchWithTimeout(fetchFn, flatUrl, "application/json");
  const flatDoc: unknown = await flatResponse.json();
  let latestVersion: string | null = null;
  try {
    const searchResponse = await fetchWithTimeout(
      fetchFn,
      nugetSearchUrl(identity.packageName),
      "application/json",
    );
    const searchDoc: unknown = await searchResponse.json();
    latestVersion = nugetLatestVersion(searchDoc, identity.packageName);
  } catch {
    latestVersion = null;
  }
  return {
    ecosystem: "nuget",
    packageName: identity.packageName,
    sourceUrl: flatUrl,
    entries: nugetEntries(flatDoc),
    latestVersion,
    latestDate: null,
  };
}

async function fetchHexPackage(
  identity: PackageIdentity,
  fetchFn: FetchFn,
): Promise<FetchedPackage> {
  const url = hexApiUrl(identity.packageName);
  const response = await fetchWithTimeout(fetchFn, url, "application/json");
  const doc: unknown = await response.json();
  const entries = hexEntries(doc);
  return {
    ecosystem: "hex",
    packageName: identity.packageName,
    sourceUrl: url,
    entries,
    latestVersion: entries[0]?.version ?? null,
    latestDate: null,
  };
}

async function fetchPackagistPackage(
  identity: PackageIdentity,
  fetchFn: FetchFn,
): Promise<FetchedPackage> {
  const coords = packagistCoordinates(identity.packageName) as { vendor: string; project: string };
  const url = packagistApiUrl(coords.vendor, coords.project);
  const response = await fetchWithTimeout(fetchFn, url, "application/json");
  const doc: unknown = await response.json();
  const entries = packagistEntries(doc);
  return {
    ecosystem: "packagist",
    packageName: identity.packageName,
    sourceUrl: url,
    entries,
    latestVersion: maxStableVersion(entries),
    latestDate: null,
  };
}

async function fetchPackage(identity: PackageIdentity, fetchFn: FetchFn): Promise<FetchedPackage> {
  switch (identity.ecosystem) {
    case "go":
      return fetchGoPackage(identity, fetchFn);
    case "maven":
      return fetchMavenPackage(identity, fetchFn);
    case "nuget":
      return fetchNugetPackage(identity, fetchFn);
    case "rubygems":
      return fetchRubygemsPackage(identity, fetchFn);
    case "hex":
      return fetchHexPackage(identity, fetchFn);
    case "packagist":
      return fetchPackagistPackage(identity, fetchFn);
  }
}

// ---------------------------------------------------------------------------
// Draft building / collection
// ---------------------------------------------------------------------------

/**
 * Build one draft entry from a fetched package, including only fields
 * the record still misses. Returns null when nothing is draftable.
 */
export function buildDraft(
  record: CatalogRecord,
  fetched: FetchedPackage,
  observedAt: string,
): DraftEntry | null {
  const fields: DraftFields = {};
  const label = REGISTRY_LABEL[fetched.ecosystem];

  if (!record.versions?.tracked_majors?.length) {
    const derived = deriveTrackedMajors(fetched.entries, fetched.latestVersion);
    const majors =
      fetched.ecosystem === "go"
        ? stampLatestDate(derived, fetched.latestVersion, fetched.latestDate)
        : derived;
    if (majors.length > 0) {
      fields["versions.tracked_majors"] = {
        before: record.versions?.tracked_majors ?? [],
        draft_after: majors,
        evidence_note: `${label} version history for ${fetched.packageName}: ${majors.length} major(s) (${majors.map((m) => m.major).join(", ")})`,
      };
    }
  }
  if (!record.versions?.latest_stable) {
    const latest = stableNumericVersion(fetched.latestVersion);
    if (latest) {
      fields["versions.latest_stable"] = {
        before: record.versions?.latest_stable ?? null,
        draft_after: latest,
        evidence_note: `${label} latest version for ${fetched.packageName}: ${latest}`,
      };
    }
  }
  if (Object.keys(fields).length === 0) return null;
  return {
    record_id: record.id,
    package_name: fetched.packageName,
    ecosystem: fetched.ecosystem,
    observed_at: observedAt,
    source_url: fetched.sourceUrl,
    fields,
  };
}

function persistedErrorReason(err: unknown): string {
  const raw = err instanceof Error ? err.message : String(err);
  return raw.replace(/\s+/g, " ").trim().slice(0, 300);
}

function emptyEcosystemSummary(): EcosystemSummary {
  return {
    selected: 0,
    succeeded: 0,
    failed: 0,
    drafted_tracked_majors: 0,
    drafted_latest_stable: 0,
  };
}

function shapeError(identity: PackageIdentity): string | null {
  if (identity.ecosystem === "maven" && !mavenCoordinates(identity.packageName)) {
    return `package_name "${identity.packageName}" is not group:artifact shaped; skipped`;
  }
  if (identity.ecosystem === "packagist" && !packagistCoordinates(identity.packageName)) {
    return `package_name "${identity.packageName}" is not vendor/project shaped; skipped`;
  }
  return null;
}

/** Fetch packages sequentially and build drafts; failures never abort. */
export async function collectDrafts(
  records: CatalogRecord[],
  options: {
    fetchFn: FetchFn;
    limit?: number;
    observedAt: string;
    popularity?: Map<string, PopularityCounts>;
  },
): Promise<{ drafts: DraftEntry[]; errors: DraftError[]; summary: RunSummary }> {
  const limit = options.limit ?? DEFAULT_LIMIT;
  const selected = selectRecords(records, limit, options.popularity);
  const drafts: DraftEntry[] = [];
  const errors: DraftError[] = [];
  const byEcosystem = {} as Record<EcosystemKey, EcosystemSummary>;
  for (const key of ECOSYSTEM_KEYS) byEcosystem[key] = emptyEcosystemSummary();

  for (const record of selected) {
    const identity = packageIdentity(record) as PackageIdentity;
    const bucket = byEcosystem[identity.ecosystem];
    bucket.selected += 1;
    const shape = shapeError(identity);
    if (shape) {
      bucket.failed += 1;
      errors.push({
        record_id: record.id,
        package_name: identity.packageName,
        ecosystem: identity.ecosystem,
        source_url: "",
        reason: shape,
      });
      continue;
    }
    try {
      const fetched = await fetchPackage(identity, options.fetchFn);
      const draft = buildDraft(record, fetched, options.observedAt);
      if (draft) {
        drafts.push(draft);
        bucket.succeeded += 1;
        if (draft.fields["versions.tracked_majors"]) bucket.drafted_tracked_majors += 1;
        if (draft.fields["versions.latest_stable"]) bucket.drafted_latest_stable += 1;
      } else {
        bucket.failed += 1;
        errors.push({
          record_id: record.id,
          package_name: identity.packageName,
          ecosystem: identity.ecosystem,
          source_url: fetched.sourceUrl,
          reason: "no draftable fields in registry document (all gaps underivable)",
        });
      }
    } catch (err) {
      bucket.failed += 1;
      errors.push({
        record_id: record.id,
        package_name: identity.packageName,
        ecosystem: identity.ecosystem,
        source_url: "",
        reason: persistedErrorReason(err),
      });
    }
  }
  drafts.sort((a, b) => compareStrings(a.record_id, b.record_id));
  errors.sort((a, b) => compareStrings(a.record_id, b.record_id));
  return {
    drafts,
    errors,
    summary: {
      observed_at: options.observedAt,
      limit,
      selected: selected.length,
      succeeded: drafts.length,
      failed: errors.length,
      by_ecosystem: byEcosystem,
    },
  };
}

/** Popularity from generated indexes + evals (same inputs as report-perfect). */
function loadPopularity(): Map<string, PopularityCounts> {
  const readJson = <T>(path: string): T => JSON.parse(readFileSync(path, "utf8")) as T;
  try {
    const collections = readJson<{ members: { id: string }[] }[]>(
      "generated/indexes/collections.json",
    );
    const playbooks = readJson<{ related_resource_ids?: string[] }[]>(
      "generated/indexes/playbooks.json",
    );
    const evalEntries: { expected_ids?: string[] }[] = [];
    for (const file of ["evals/queries.jsonl", "evals/tasks.jsonl"]) {
      for (const line of readFileSync(file, "utf8").split("\n")) {
        if (line.trim()) evalEntries.push(JSON.parse(line) as { expected_ids?: string[] });
      }
    }
    return buildPopularity(collections, playbooks, evalEntries);
  } catch {
    return new Map();
  }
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

function isRealCalendarDate(value: string): boolean {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return false;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day
  );
}

export function parseCliArgs(argv: string[]): CliArgs {
  const args: CliArgs = {
    limit: DEFAULT_LIMIT,
    outDir: DEFAULT_OUT_DIR,
    asOf: new Date().toISOString().slice(0, 10),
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
        if (!isRealCalendarDate(raw)) {
          throw new Error(`--as-of must be a real YYYY-MM-DD calendar date (got ${raw})`);
        }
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

const USAGE = `Usage: npx tsx scripts/draft-other-tracked.ts [--limit N] [--out DIR] [--as-of DATE]

Reads ${CATALOG_PATH}, selects records with a Go, Maven, NuGet, RubyGems,
Hex, or Packagist identity still missing tracked majors or latest stable
(ordered by perfect popularity, score-primary), fetches each registry
sequentially, and writes staging drafts to <out>/<asOf>.json for review.
Never mutates knowledge/resources/ or generated/.

Options:
  --limit <N>     Max records to process (default ${DEFAULT_LIMIT}, max ${MAX_LIMIT})
  --out <DIR>     Output directory (default ${DEFAULT_OUT_DIR})
  --as-of <DATE>  YYYY-MM-DD output date (default today, UTC)
  --help          Show this help`;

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
  const nodeFetch: FetchFn = async (input, init) => fetch(input, init);
  const { drafts, errors, summary } = await collectDrafts(records, {
    fetchFn: nodeFetch,
    limit: args.limit,
    observedAt: args.asOf,
    popularity: loadPopularity(),
  });

  mkdirSync(args.outDir, { recursive: true });
  const outPath = join(args.outDir, `${args.asOf}.json`);
  if (existsSync(outPath)) {
    throw new Error(`${outPath} already exists; pass --out <DIR> for a fresh batch`);
  }
  const file: OtherTrackedFile = {
    observed_at: args.asOf,
    source:
      "official registries (proxy.golang.org, search.maven.org, rubygems.org, api.nuget.org, hex.pm, packagist.org)",
    generated_by: "scripts/draft-other-tracked.ts",
    summary,
    runs: [summary],
    drafts,
    errors,
  };
  writeFileSync(outPath, `${JSON.stringify(file, null, 2)}\n`, "utf8");

  const lines = [
    `observed_at ${args.asOf}`,
    `selected    ${summary.selected}`,
    `succeeded   ${summary.succeeded}`,
    `failed      ${summary.failed}`,
    ...ECOSYSTEM_KEYS.map((key) => {
      const b = summary.by_ecosystem[key];
      return `${key} selected=${b.selected} succeeded=${b.succeeded} failed=${b.failed} tracked_majors=${b.drafted_tracked_majors} latest_stable=${b.drafted_latest_stable}`;
    }),
    `file        ${outPath}`,
  ];
  process.stdout.write(`${lines.join("\n")}\n`);
}

const invokedPath = process.argv[1] ? resolve(process.argv[1]) : "";
if (invokedPath && invokedPath === resolve(fileURLToPath(import.meta.url))) {
  main().catch((err: unknown) => {
    process.stderr.write(`error: ${err instanceof Error ? err.message : String(err)}\n`);
    process.exitCode = 1;
  });
}
