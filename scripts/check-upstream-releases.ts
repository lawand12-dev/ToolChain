#!/usr/bin/env node
/**
 * Automated weekly upstream release, OSV advisory, OpenSSF Scorecard, and link-health checker.
 * Queries npm, PyPI, crates.io, Go proxy, GitHub Releases, and OSV.dev for canonical catalog
 * resources, computes downstream blast radius via analyzeChangeImpact, and writes UNVERIFIED
 * SourceObservations into staging/weekly-freshness/ for human review.
 * Never mutates knowledge/resources/.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { analyzeChangeImpact } from "@toolchain/catalog-core";
import type { CatalogRecord, CollectionManifest, PlaybookRecord } from "@toolchain/catalog-schema";
import type { FreshnessDiff, SourceObservation } from "@toolchain/source-adapters";
import {
  buildRegistryEndpoint,
  buildStagingMarkdownReport,
  classifyReleaseDiff,
  normalizeVersionTag,
  parseGithubUrl,
  parsePurl,
  toStaging,
} from "@toolchain/source-adapters";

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

async function checkSingleResource(
  rec: CatalogRecord,
  ghHeaders: Record<string, string>,
): Promise<{ diff: FreshnessDiff | null; observation: SourceObservation | null }> {
  const observedAt = new Date().toISOString().slice(0, 10);
  const recorded = rec.versions?.latest_stable ?? null;
  const purl = parsePurl(rec.external_ids?.purl);

  let source: FreshnessDiff["source"] | null = null;
  let sourceUrl = "";
  let observedVersion: string | null = null;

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
      const data = await fetchJson<{ tag_name?: string }>(sourceUrl, { headers: ghHeaders });
      observedVersion = normalizeVersionTag(data?.tag_name);
    }
  }

  if (!source || !observedVersion) return { diff: null, observation: null };

  const changeKind = classifyReleaseDiff(recorded, observedVersion);
  const significant =
    changeKind === "major" ||
    changeKind === "minor" ||
    changeKind === "changed" ||
    (INCLUDE_PATCH && changeKind === "patch");

  if (!significant) return { diff: null, observation: null };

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
  return { diff, observation };
}

async function checkScorecards(
  records: CatalogRecord[],
  observedAt: string,
): Promise<{ diffs: FreshnessDiff[]; observations: SourceObservation[] }> {
  const diffs: FreshnessDiff[] = [];
  const observations: SourceObservation[] = [];
  for (let i = 0; i < records.length; i += MAX_CONCURRENCY) {
    const batch = records.slice(i, i + MAX_CONCURRENCY);
    const resList = await Promise.all(
      batch.map(async (rec) => {
        const gh = getGithubCoords(rec);
        if (!gh) return null;
        const url = `https://api.securityscorecards.dev/projects/github.com/${gh.owner}/${gh.repo}`;
        const data = await fetchJson<{ score?: number }>(url);
        if (typeof data?.score !== "number") return null;
        const recordedScore = rec.security?.openssf_scorecard ?? null;
        if (recordedScore !== null && Math.abs(recordedScore - data.score) < 0.5) return null;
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
        diffs.push(item.diff);
        observations.push(item.observation);
      }
    }
  }
  return { diffs, observations };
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
    fixed_in: fixedIn,
    url: vuln.id ? `https://osv.dev/vulnerability/${vuln.id}` : "",
  };
}

async function checkOsvAdvisories(
  records: CatalogRecord[],
): Promise<{ ids: Map<string, string[]>; details: Map<string, AdvisoryDetail[]> }> {
  const queries: {
    resource_id: string;
    body: { version: string; package: { name: string; ecosystem: string } };
  }[] = [];
  for (const rec of records) {
    const purl = parsePurl(rec.external_ids?.purl);
    const ver = normalizeVersionTag(rec.versions?.latest_stable);
    if (!purl || !ver) continue;
    queries.push({
      resource_id: rec.id,
      body: { version: ver, package: { name: purl.name, ecosystem: purl.osvEcosystem } },
    });
  }
  const ids = new Map<string, string[]>();
  const details = new Map<string, AdvisoryDetail[]>();
  if (queries.length === 0) return { ids, details };

  const res = await fetchJson<{ results?: { vulns?: { id?: string }[] }[] }>(
    "https://api.osv.dev/v1/querybatch",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ queries: queries.map((q) => q.body) }),
    },
  );
  if (!res?.results) return { ids, details };
  const wanted = new Set<string>();
  res.results.forEach((item, idx) => {
    const itemIds = (item.vulns ?? []).map((v) => v.id).filter((id): id is string => Boolean(id));
    const q = queries[idx];
    if (q && itemIds.length > 0) {
      const sliced = itemIds.slice(0, 5);
      ids.set(q.resource_id, sliced);
      for (const id of sliced) wanted.add(id);
    }
  });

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
  return { ids, details };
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

  for (let i = 0; i < records.length; i += MAX_CONCURRENCY) {
    const batch = records.slice(i, i + MAX_CONCURRENCY);
    const results = await Promise.all(batch.map((rec) => checkSingleResource(rec, ghHeaders)));
    for (const r of results) {
      if (r.diff && r.observation) {
        diffs.push(r.diff);
        observations.push(r.observation);
      }
    }
  }

  const { ids: osvMap, details: osvDetails } = await checkOsvAdvisories(records);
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

  if (CHECK_SCORECARD) {
    const sc = await checkScorecards(records, observedAt);
    diffs.push(...sc.diffs);
    observations.push(...sc.observations);
  }

  if (CHECK_LINKS) {
    const lh = await checkLinkHealth(records, observedAt);
    diffs.push(...lh.diffs);
    observations.push(...lh.observations);
  }

  for (const diff of diffs) {
    diff.impact_summary = summarizeImpact(records, collections, playbooks, diff);
  }

  if (observations.length === 0) {
    process.stdout.write(
      `Weekly freshness check OK: 0 new major/minor releases or OSV advisories across ${records.length} resources.\n`,
    );
    return;
  }

  const stagedPath = toStaging(STAGING_ADAPTER, observations);
  const reportDir = join("staging", STAGING_ADAPTER);
  mkdirSync(reportDir, { recursive: true });
  const reportPath = join(reportDir, "LATEST-REPORT.md");
  writeFileSync(reportPath, buildStagingMarkdownReport(diffs, observedAt), "utf8");
  if (osvDetails.size > 0) {
    const stagedAdvisories = [...osvDetails.entries()].map(([resource_id, advisories]) => ({
      resource_id,
      for_version: records.find((r) => r.id === resource_id)?.versions?.latest_stable ?? null,
      advisories,
    }));
    writeFileSync(
      join(reportDir, "advisories.json"),
      JSON.stringify({ checked_at: observedAt, records: stagedAdvisories }, null, 2),
      "utf8",
    );
  }

  process.stdout.write(
    `Staged ${observations.length} unverified observations -> ${stagedPath} and ${reportPath}\n`,
  );
}

main().catch((err) => {
  process.stderr.write(`${err instanceof Error ? err.message : String(err)}\n`);
  process.exit(1);
});
