#!/usr/bin/env node
/**
 * Automated weekly upstream release, OSV advisory, OpenSSF Scorecard, and link-health checker.
 * Queries npm, PyPI, crates.io, Go proxy, GitHub Releases, and OSV.dev for canonical catalog
 * resources, computes downstream blast radius via analyzeChangeImpact, and writes UNVERIFIED
 * SourceObservations into staging/weekly-freshness/ for human review. With --scorecard it also
 * stages staging/weekly-freshness/scorecard.json, and it writes unverified version-delta
 * drafts for snapshot-less majors into staging/version-drafts/.
 * Never mutates knowledge/resources/.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { analyzeChangeImpact } from "@toolchain-run/catalog-core";
import type {
  CatalogRecord,
  CollectionManifest,
  PlaybookRecord,
} from "@toolchain-run/catalog-schema";
import type { FreshnessDiff, SourceObservation } from "@toolchain-run/source-adapters";
import {
  buildRegistryEndpoint,
  buildStagingMarkdownReport,
  classifyReleaseDiff,
  normalizeVersionTag,
  parseGithubUrl,
  parsePurl,
  toStaging,
} from "@toolchain-run/source-adapters";
import { cvssBaseScore } from "./cvss-score";

const CATALOG_FILE =
  process.argv.find((a, idx) => idx >= 2 && !a.startsWith("--")) ?? "generated/catalog.json";
const COLLECTIONS_FILE = "generated/indexes/collections.json";
const PLAYBOOKS_FILE = "generated/indexes/playbooks.json";
const STAGING_ADAPTER = "weekly-freshness";
const INCLUDE_PATCH = process.argv.includes("--include-patch");
const CHECK_SCORECARD = process.argv.includes("--scorecard");
const CHECK_LINKS = process.argv.includes("--check-links");
const MAX_CONCURRENCY = 6;
const TIMEOUT_MS = 10_000;

async function fetchJson<T>(url: string, init?: RequestInit): Promise<T | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      ...init,
      signal: controller.signal,
      headers: {
        "User-Agent": "ToolChain-Freshness-Bot/2.1 (+https://toolchain.run)",
        Accept: "application/json",
        ...(init?.headers ?? {}),
      },
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function probeUrl(url: string): Promise<number | "network_error"> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      method: "HEAD",
      redirect: "follow",
      signal: controller.signal,
      headers: { "User-Agent": "ToolChain-Link-Health/2.1 (+https://toolchain.run)" },
    });
    if (res.status === 405 || res.status === 403) {
      const getRes = await fetch(url, {
        method: "GET",
        redirect: "follow",
        signal: controller.signal,
        headers: { "User-Agent": "ToolChain-Link-Health/2.1 (+https://toolchain.run)" },
      });
      return getRes.status;
    }
    return res.status;
  } catch {
    return "network_error";
  } finally {
    clearTimeout(timer);
  }
}

function getGithubCoords(rec: CatalogRecord): { owner: string; repo: string } | null {
  if (rec.external_ids?.github_repo?.includes("/")) {
    const [owner = "", repo = ""] = rec.external_ids.github_repo.split("/");
    if (owner && repo) return { owner, repo };
  }
  return parseGithubUrl(rec.links.repository);
}

type ReleaseInfo = {
  name: string | null;
  tag: string | null;
  published_at: string | null;
  html_url: string | null;
  body: string | null;
};

async function checkSingleResource(
  rec: CatalogRecord,
  ghHeaders: Record<string, string>,
): Promise<{
  diff: FreshnessDiff | null;
  observation: SourceObservation | null;
  releaseInfo: ReleaseInfo | null;
}> {
  const observedAt = new Date().toISOString().slice(0, 10);
  const recorded = rec.versions?.latest_stable ?? null;
  const purl = parsePurl(rec.external_ids?.purl);

  let source: FreshnessDiff["source"] | null = null;
  let sourceUrl = "";
  let observedVersion: string | null = null;
  let releaseInfo: ReleaseInfo | null = null;

  if (purl) {
    const ep = buildRegistryEndpoint(purl);
    source = ep.source;
    sourceUrl = ep.url;
    if (purl.ecosystem === "npm") {
      const data = await fetchJson<{ version?: string }>(sourceUrl);
      observedVersion = normalizeVersionTag(data?.version);
    } else if (purl.ecosystem === "pypi") {
      const data = await fetchJson<{ info?: { version?: string } }>(sourceUrl);
      observedVersion = normalizeVersionTag(data?.info?.version);
    } else if (purl.ecosystem === "cargo") {
      const data = await fetchJson<{
        crate?: { max_stable_version?: string; newest_version?: string };
      }>(sourceUrl);
      observedVersion = normalizeVersionTag(
        data?.crate?.max_stable_version ?? data?.crate?.newest_version,
      );
    } else if (purl.ecosystem === "golang") {
      const data = await fetchJson<{ Version?: string }>(sourceUrl);
      observedVersion = normalizeVersionTag(data?.Version);
    }
  } else {
    const gh = getGithubCoords(rec);
    if (gh?.owner && gh.repo) {
      source = "github";
      sourceUrl = `https://api.github.com/repos/${gh.owner}/${gh.repo}/releases/latest`;
      const data = await fetchJson<{
        tag_name?: string;
        name?: string;
        published_at?: string;
        html_url?: string;
        body?: string;
      }>(sourceUrl, { headers: ghHeaders });
      observedVersion = normalizeVersionTag(data?.tag_name);
      if (data) {
        releaseInfo = {
          name: data.name ?? null,
          tag: data.tag_name ?? null,
          published_at: data.published_at ?? null,
          html_url: data.html_url ?? null,
          body: data.body ?? null,
        };
      }
    }
  }

  if (!source || !observedVersion) return { diff: null, observation: null, releaseInfo: null };

  const changeKind = classifyReleaseDiff(recorded, observedVersion);
  const significant =
    changeKind === "major" ||
    changeKind === "minor" ||
    changeKind === "changed" ||
    (INCLUDE_PATCH && changeKind === "patch");

  if (!significant) return { diff: null, observation: null, releaseInfo: null };

  const diff: FreshnessDiff = {
    resource_id: rec.id,
    name: rec.name,
    source,
    source_url: sourceUrl,
    recorded_version: recorded,
    observed_version: observedVersion,
    change_kind: changeKind,
    advisories: [],
  };
  const observation: SourceObservation = {
    source_url: sourceUrl,
    source_type: `${source}_release`,
    observed_at: observedAt,
    raw: diff,
    verification: "unknown",
    confidence: "low",
  };
  return { diff, observation, releaseInfo };
}

type ScorecardEntry = {
  resource_id: string;
  github_repo: string;
  score: number;
  checked_at: string;
};

async function checkScorecards(
  records: CatalogRecord[],
  observedAt: string,
): Promise<{
  diffs: FreshnessDiff[];
  observations: SourceObservation[];
  entries: ScorecardEntry[];
}> {
  const diffs: FreshnessDiff[] = [];
  const observations: SourceObservation[] = [];
  const entries: ScorecardEntry[] = [];
  for (let i = 0; i < records.length; i += MAX_CONCURRENCY) {
    const batch = records.slice(i, i + MAX_CONCURRENCY);
    const resList = await Promise.all(
      batch.map(async (rec) => {
        const gh = getGithubCoords(rec);
        if (!gh) return null;
        const url = `https://api.securityscorecards.dev/projects/github.com/${gh.owner}/${gh.repo}`;
        const data = await fetchJson<{ score?: number }>(url);
        if (typeof data?.score !== "number") return null;
        const entry: ScorecardEntry = {
          resource_id: rec.id,
          github_repo: `${gh.owner}/${gh.repo}`,
          score: data.score,
          checked_at: observedAt,
        };
        const recordedScore = rec.security?.openssf_scorecard ?? null;
        if (recordedScore !== null && Math.abs(recordedScore - data.score) < 0.5) {
          return { entry, diff: null, observation: null };
        }
        const diff: FreshnessDiff = {
          resource_id: rec.id,
          name: rec.name,
          source: "scorecard",
          source_url: url,
          recorded_version: recordedScore !== null ? String(recordedScore) : null,
          observed_version: data.score.toFixed(1),
          change_kind: "changed",
          advisories: [],
          scorecard_score: data.score,
        };
        return {
          entry,
          diff,
          observation: {
            source_url: url,
            source_type: "openssf_scorecard",
            observed_at: observedAt,
            raw: diff,
            verification: "unknown" as const,
            confidence: "low" as const,
          },
        };
      }),
    );
    for (const item of resList) {
      if (item) {
        entries.push(item.entry);
        if (item.diff && item.observation) {
          diffs.push(item.diff);
          observations.push(item.observation);
        }
      }
    }
  }
  return { diffs, observations, entries };
}

async function checkLinkHealth(
  records: CatalogRecord[],
  observedAt: string,
): Promise<{ diffs: FreshnessDiff[]; observations: SourceObservation[] }> {
  const diffs: FreshnessDiff[] = [];
  const observations: SourceObservation[] = [];
  const checks: { rec: CatalogRecord; field: string; url: string }[] = [];
  for (const rec of records) {
    for (const field of ["official_site", "documentation", "repository"] as const) {
      const url = rec.links[field];
      if (url) checks.push({ rec, field, url });
    }
    if (rec._icon_url) checks.push({ rec, field: "brand_icon", url: rec._icon_url });
  }
  for (let i = 0; i < checks.length; i += MAX_CONCURRENCY) {
    const batch = checks.slice(i, i + MAX_CONCURRENCY);
    const statuses = await Promise.all(
      batch.map(async (c) => ({ ...c, status: await probeUrl(c.url) })),
    );
    for (const item of statuses) {
      if (typeof item.status === "number" && item.status >= 200 && item.status < 400) continue;
      const diff: FreshnessDiff = {
        resource_id: item.rec.id,
        name: item.rec.name,
        source: "link_health",
        source_url: item.url,
        recorded_version: `links.${item.field}: ok`,
        observed_version: `http:${item.status}`,
        change_kind: "changed",
        advisories: [],
      };
      diffs.push(diff);
      observations.push({
        source_url: item.url,
        source_type: "link_health_probe",
        observed_at: observedAt,
        raw: diff,
        verification: "unknown",
        confidence: "low",
      });
    }
  }
  return { diffs, observations };
}

type AdvisoryDetail = {
  id: string;
  severity: "critical" | "high" | "medium" | "low" | null;
  cvss_vector: string | null;
  cvss_score: number | null;
  fixed_in: string | null;
  url: string;
};

type OsvVuln = {
  id?: string;
  aliases?: string[];
  database_specific?: { severity?: string };
  severity?: { type?: string; score?: string }[];
  affected?: { ranges?: { events?: { type?: string; introduced?: string; fixed?: string }[] }[] }[];
};

function osvSeverity(vuln: OsvVuln): AdvisoryDetail {
  const raw = (vuln.database_specific?.severity ?? "").toUpperCase();
  const mapped: Record<string, AdvisoryDetail["severity"]> = {
    CRITICAL: "critical",
    HIGH: "high",
    MODERATE: "medium",
    MEDIUM: "medium",
    LOW: "low",
  };
  const vector = vuln.severity?.find((s) => s.type?.startsWith("CVSS"))?.score ?? null;
  let fixedIn: string | null = null;
  for (const aff of vuln.affected ?? []) {
    for (const range of aff.ranges ?? []) {
      for (const ev of range.events ?? []) {
        if (ev.type === "fixed" && ev.fixed) fixedIn = ev.fixed;
      }
    }
  }
  return {
    id: vuln.id ?? "",
    severity: mapped[raw] ?? null,
    cvss_vector: vector,
    cvss_score: cvssBaseScore(vector),
    fixed_in: fixedIn,
    url: vuln.id ? `https://osv.dev/vulnerability/${vuln.id}` : "",
  };
}

const OSV_QUERYBATCH_CHUNK_SIZE = 250;

function osvPackageForRecord(rec: CatalogRecord): { name: string; ecosystem: string } | null {
  const purl = parsePurl(rec.external_ids?.purl);
  if (purl) return { name: purl.name, ecosystem: purl.osvEcosystem };
  if (rec.external_ids?.npm_package?.trim()) {
    return { name: rec.external_ids.npm_package.trim(), ecosystem: "npm" };
  }
  if (rec.external_ids?.pypi_package?.trim()) {
    return { name: rec.external_ids.pypi_package.trim(), ecosystem: "PyPI" };
  }
  if (rec.external_ids?.crates_crate?.trim()) {
    return { name: rec.external_ids.crates_crate.trim(), ecosystem: "crates.io" };
  }
  return null;
}

async function checkOsvAdvisories(records: CatalogRecord[]): Promise<{
  ids: Map<string, string[]>;
  details: Map<string, AdvisoryDetail[]>;
  checkedIds: Set<string>;
}> {
  const queries: {
    resource_id: string;
    body: { version: string; package: { name: string; ecosystem: string } };
  }[] = [];
  for (const rec of records) {
    const pkg = osvPackageForRecord(rec);
    const ver = normalizeVersionTag(rec.versions?.latest_stable);
    if (!pkg || !ver) continue;
    queries.push({
      resource_id: rec.id,
      body: { version: ver, package: pkg },
    });
  }
  const ids = new Map<string, string[]>();
  const details = new Map<string, AdvisoryDetail[]>();
  const checkedIds = new Set<string>();
  if (queries.length === 0) return { ids, details, checkedIds };

  const wanted = new Set<string>();
  for (let i = 0; i < queries.length; i += OSV_QUERYBATCH_CHUNK_SIZE) {
    const chunk = queries.slice(i, i + OSV_QUERYBATCH_CHUNK_SIZE);
    const res = await fetchJson<{ results?: { vulns?: { id?: string }[] }[] }>(
      "https://api.osv.dev/v1/querybatch",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ queries: chunk.map((q) => q.body) }),
      },
    );
    if (!res?.results) continue;
    res.results.forEach((item, idx) => {
      const q = chunk[idx];
      if (!q) return;
      checkedIds.add(q.resource_id);
      const itemIds = (item.vulns ?? []).map((v) => v.id).filter((id): id is string => Boolean(id));
      if (itemIds.length > 0) {
        const sliced = itemIds.slice(0, 5);
        ids.set(q.resource_id, sliced);
        for (const id of sliced) wanted.add(id);
      }
    });
  }

  // Detail pass (severity/CVSS vector/fixed version), capped to stay polite.
  const detailList = [...wanted].slice(0, 200);
  const byId = new Map<string, AdvisoryDetail>();
  for (let i = 0; i < detailList.length; i += MAX_CONCURRENCY) {
    const batch = detailList.slice(i, i + MAX_CONCURRENCY);
    const fetched = await Promise.all(
      batch.map(async (vid) => {
        const vuln = await fetchJson<OsvVuln>(
          `https://api.osv.dev/v1/vulns/${encodeURIComponent(vid)}`,
        );
        return vuln ? osvSeverity(vuln) : null;
      }),
    );
    for (const d of fetched) if (d?.id) byId.set(d.id, d);
  }
  for (const [rid, advIds] of ids.entries()) {
    const list = advIds.map((id) => byId.get(id)).filter((d): d is AdvisoryDetail => Boolean(d));
    if (list.length > 0) details.set(rid, list);
  }
  return { ids, details, checkedIds };
}

const VERSION_DRAFTS_DIR = join("staging", "version-drafts");

function resourceSlug(id: string): string {
  return id.replace(/:/g, "-");
}

function majorOfVersion(version: string | null): string | null {
  if (!version) return null;
  const major = version.trim().replace(/^v/i, "").split(".")[0]?.split("-")[0]?.split("+")[0];
  return major && major.length > 0 ? major : null;
}

function hasVersionSnapshot(rec: CatalogRecord, major: string): boolean {
  if ((rec._version_snapshots ?? []).some((s) => String(s.applies_to_major) === major)) {
    return true;
  }
  if (existsSync(join("knowledge", "versions", resourceSlug(rec.id), `${major}.md`))) {
    return true;
  }
  const tracked = rec.versions?.tracked_majors?.find((m) => String(m.major) === major);
  return Boolean(tracked?.snapshot_path && existsSync(tracked.snapshot_path));
}

function writeVersionDrafts(
  diffs: FreshnessDiff[],
  records: CatalogRecord[],
  releaseInfoById: Map<string, ReleaseInfo>,
  observedAt: string,
): string[] {
  const byId = new Map(records.map((r) => [r.id, r]));
  const seen = new Set<string>();
  const written: string[] = [];
  for (const diff of diffs) {
    if (diff.change_kind !== "major") continue;
    if (!["npm", "pypi", "cargo", "golang", "github"].includes(diff.source)) continue;
    const major = majorOfVersion(diff.observed_version);
    if (!major) continue;
    const key = `${diff.resource_id}:${major}`;
    if (seen.has(key)) continue;
    seen.add(key);
    const rec = byId.get(diff.resource_id);
    if (!rec || hasVersionSnapshot(rec, major)) continue;

    const tracked = rec.versions?.tracked_majors?.find((m) => String(m.major) === major);
    const statusGuess = tracked?.status ?? "current";
    const release = releaseInfoById.get(diff.resource_id) ?? null;
    const migrationUrl =
      tracked?.migration_url ?? release?.html_url ?? rec.links.changelog ?? diff.source_url;
    const draftDir = join(VERSION_DRAFTS_DIR, resourceSlug(rec.id));
    const draftPath = join(draftDir, `${major}.md`);
    if (existsSync(draftPath)) continue;

    const rawBody = (release?.body ?? "").replace(/\r\n?/g, "\n").trim();
    const excerpt =
      rawBody.length > 0
        ? rawBody.slice(0, 2000) +
          (rawBody.length > 2000 ? "\n\n... (truncated; see source URL)" : "")
        : "_No upstream release body was available from this observation (registry sources do not return release notes). Reviewer must consult the official changelog/release notes._";
    const observedName = release?.name ?? release?.tag ?? diff.observed_version ?? "unknown";
    const lines = [
      "---",
      `resource_id: ${JSON.stringify(rec.id)}`,
      `applies_to_major: ${JSON.stringify(major)}`,
      `status: ${JSON.stringify(statusGuess)}`,
      `migration_url: ${JSON.stringify(migrationUrl)}`,
      "---",
      "",
      `# ${rec.name} ${major} version delta (DRAFT - unverified)`,
      "",
      "> AUTO-GENERATED DRAFT from the weekly upstream freshness check. This file is",
      "> unverified and must not be copied into `knowledge/versions/` as a verified",
      "> snapshot until a reviewer checks every claim against primary sources.",
      "",
      "<!--",
      "TODO(reviewer): Verify `status` against tracked_majors and the upstream EOL/support policy.",
      "TODO(reviewer): Confirm `applies_to_major` is the correct major for the observed release.",
      "TODO(reviewer): Replace `migration_url` with the official upgrade/migration guide if it points at a generic release page.",
      "TODO(reviewer): Summarize breaking changes from the official upgrade guide; do not treat the release-body excerpt below as a verified delta.",
      "TODO(reviewer): Fill in support status, breaking differences, and the recommended upgrade path below.",
      "TODO(reviewer): Remove the DRAFT/unverified labeling only after checking primary sources, then promote via the normal record review process.",
      "-->",
      "",
      "## Observed release",
      `- Resource: \`${rec.id}\` (${rec.name})`,
      `- Applies to major: \`${major}\` (guessed status: \`${statusGuess}\`)`,
      `- Observed release: ${observedName}`,
      `- Observed version: \`${diff.observed_version ?? "unknown"}\` (recorded: \`${diff.recorded_version ?? "unknown"}\`, change: \`${diff.change_kind}\`)`,
      `- Published at: ${release?.published_at ?? "unknown"}`,
      `- Source: ${diff.source_url}`,
      `- Migration URL (unverified): ${migrationUrl}`,
      `- Draft generated at: ${observedAt}`,
      "",
      "## Upstream release notes (excerpt, unverified)",
      "",
      excerpt,
      "",
      "## Support status",
      "",
      "TODO(reviewer): State whether this major is current, supported, maintenance, or EOL, with a primary source.",
      "",
      "## Breaking differences vs the recorded major",
      "",
      "TODO(reviewer): List verified breaking changes only; cite the official upgrade guide.",
      "",
      "## Recommended upgrade path",
      "",
      "TODO(reviewer): Describe the verified step-by-step upgrade path.",
      "",
    ];
    mkdirSync(draftDir, { recursive: true });
    writeFileSync(draftPath, lines.join("\n"), "utf8");
    written.push(draftPath);
  }
  return written;
}

function summarizeImpact(
  records: CatalogRecord[],
  collections: CollectionManifest[],
  playbooks: PlaybookRecord[],
  diff: FreshnessDiff,
): string {
  const eventKind =
    diff.advisories.length > 0 || diff.source === "osv" ? "security_advisory" : "version_upgrade";
  const report = analyzeChangeImpact(records, collections, playbooks, [], {
    resource_id: diff.resource_id,
    event_kind: eventKind,
    from_version: diff.recorded_version,
    to_version: diff.observed_version,
    advisory_id: diff.advisories[0] ?? null,
    summary: `Upstream ${diff.source} observation (${diff.change_kind})`,
  });
  const highRiskCount = report.affected_resources.filter(
    (r) => r.invalidation_risk === "high",
  ).length;
  const parts: string[] = [];
  if (report.affected_resources.length > 0) {
    parts.push(
      `${report.affected_resources.length} resource(s)${highRiskCount > 0 ? ` (${highRiskCount} high-risk)` : ""}`,
    );
  }
  if (report.affected_collections.length > 0) {
    parts.push(`${report.affected_collections.length} stack(s)`);
  }
  if (report.affected_playbooks.length > 0) {
    parts.push(`${report.affected_playbooks.length} playbook(s)`);
  }
  return parts.length > 0 ? parts.join(", ") : "isolated";
}

async function main(): Promise<void> {
  if (!existsSync(CATALOG_FILE)) {
    throw new Error(`Missing ${CATALOG_FILE}. Run npm run build:catalog first.`);
  }
  const records = JSON.parse(readFileSync(CATALOG_FILE, "utf8")) as CatalogRecord[];
  const collections = existsSync(COLLECTIONS_FILE)
    ? (JSON.parse(readFileSync(COLLECTIONS_FILE, "utf8")) as CollectionManifest[])
    : [];
  const playbooks = existsSync(PLAYBOOKS_FILE)
    ? (JSON.parse(readFileSync(PLAYBOOKS_FILE, "utf8")) as PlaybookRecord[])
    : [];
  const ghHeaders: Record<string, string> = process.env["GITHUB_TOKEN"]
    ? { Authorization: `Bearer ${process.env["GITHUB_TOKEN"]}` }
    : {};

  const diffs: FreshnessDiff[] = [];
  const observations: SourceObservation[] = [];
  const releaseInfoById = new Map<string, ReleaseInfo>();

  for (let i = 0; i < records.length; i += MAX_CONCURRENCY) {
    const batch = records.slice(i, i + MAX_CONCURRENCY);
    const results = await Promise.all(batch.map((rec) => checkSingleResource(rec, ghHeaders)));
    for (const r of results) {
      if (r.diff && r.observation) {
        diffs.push(r.diff);
        observations.push(r.observation);
        if (r.releaseInfo) releaseInfoById.set(r.diff.resource_id, r.releaseInfo);
      }
    }
  }

  const {
    ids: osvMap,
    details: osvDetails,
    checkedIds: osvCheckedIds,
  } = await checkOsvAdvisories(records);
  const observedAt = new Date().toISOString().slice(0, 10);
  for (const [rid, advIds] of osvMap.entries()) {
    const existing = diffs.find((d) => d.resource_id === rid);
    if (existing) {
      existing.advisories = advIds;
    } else {
      const rec = records.find((r) => r.id === rid);
      if (!rec) continue;
      const advDiff: FreshnessDiff = {
        resource_id: rid,
        name: rec.name,
        source: "osv",
        source_url: "https://api.osv.dev/v1/querybatch",
        recorded_version: rec.versions?.latest_stable ?? null,
        observed_version: rec.versions?.latest_stable ?? null,
        change_kind: "changed",
        advisories: advIds,
      };
      diffs.push(advDiff);
      observations.push({
        source_url: "https://api.osv.dev/v1/querybatch",
        source_type: "osv_advisory",
        observed_at: observedAt,
        raw: advDiff,
        verification: "unknown",
        confidence: "low",
      });
    }
  }

  let scorecardEntries: ScorecardEntry[] = [];
  if (CHECK_SCORECARD) {
    const sc = await checkScorecards(records, observedAt);
    diffs.push(...sc.diffs);
    observations.push(...sc.observations);
    scorecardEntries = sc.entries;
  }

  if (CHECK_LINKS) {
    const lh = await checkLinkHealth(records, observedAt);
    diffs.push(...lh.diffs);
    observations.push(...lh.observations);
  }

  for (const diff of diffs) {
    diff.impact_summary = summarizeImpact(records, collections, playbooks, diff);
  }

  const draftPaths = writeVersionDrafts(diffs, records, releaseInfoById, observedAt);

  const reportDir = join("staging", STAGING_ADAPTER);
  mkdirSync(reportDir, { recursive: true });
  if (osvCheckedIds.size > 0) {
    const byRecordId = new Map(records.map((r) => [r.id, r]));
    const stagedAdvisories = [...osvCheckedIds].sort().map((resource_id) => ({
      resource_id,
      for_version: byRecordId.get(resource_id)?.versions?.latest_stable ?? null,
      advisories: osvDetails.get(resource_id) ?? [],
    }));
    writeFileSync(
      join(reportDir, "advisories.json"),
      JSON.stringify({ checked_at: observedAt, records: stagedAdvisories }, null, 2),
      "utf8",
    );
  }
  if (CHECK_SCORECARD && scorecardEntries.length > 0) {
    writeFileSync(
      join(reportDir, "scorecard.json"),
      JSON.stringify(scorecardEntries, null, 2),
      "utf8",
    );
  }

  if (observations.length === 0) {
    process.stdout.write(
      `Weekly freshness check OK: 0 new major/minor releases or OSV advisories across ${records.length} resources. Wrote ${draftPaths.length} version draft(s).\n`,
    );
    return;
  }

  const stagedPath = toStaging(STAGING_ADAPTER, observations);
  const reportPath = join(reportDir, "LATEST-REPORT.md");
  writeFileSync(reportPath, buildStagingMarkdownReport(diffs, observedAt), "utf8");

  process.stdout.write(
    `Staged ${observations.length} unverified observations -> ${stagedPath} and ${reportPath}; wrote ${draftPaths.length} version draft(s) to ${VERSION_DRAFTS_DIR}\n`,
  );
}

main().catch((err) => {
  process.stderr.write(`${err instanceof Error ? err.message : String(err)}\n`);
  process.exit(1);
});
