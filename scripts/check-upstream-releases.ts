#!/usr/bin/env node
/**
 * Automated weekly upstream release & OSV advisory checker.
 * Queries npm, PyPI, GitHub Releases, and OSV.dev for canonical catalog resources
 * and writes UNVERIFIED SourceObservations into staging/weekly-freshness/ for human review.
 * Never mutates knowledge/resources/.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import type { CatalogRecord } from "@toolchain/catalog-schema";
import type { FreshnessDiff, SourceObservation } from "@toolchain/source-adapters";
import {
  buildStagingMarkdownReport,
  classifyReleaseDiff,
  normalizeVersionTag,
  parseGithubUrl,
  parsePurl,
  toStaging,
} from "@toolchain/source-adapters";

const CATALOG_FILE = process.argv[2] ?? "generated/catalog.json";
const STAGING_ADAPTER = "weekly-freshness";
const INCLUDE_PATCH = process.argv.includes("--include-patch");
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

  if (purl?.ecosystem === "npm") {
    source = "npm";
    sourceUrl = `https://registry.npmjs.org/${encodeURIComponent(purl.name)}/latest`;
    const data = await fetchJson<{ version?: string }>(sourceUrl);
    observedVersion = normalizeVersionTag(data?.version);
  } else if (purl?.ecosystem === "pypi") {
    source = "pypi";
    sourceUrl = `https://pypi.org/pypi/${encodeURIComponent(purl.name)}/json`;
    const data = await fetchJson<{ info?: { version?: string } }>(sourceUrl);
    observedVersion = normalizeVersionTag(data?.info?.version);
  } else {
    const gh = rec.external_ids?.github_repo?.includes("/")
      ? {
          owner: rec.external_ids.github_repo.split("/")[0] ?? "",
          repo: rec.external_ids.github_repo.split("/")[1] ?? "",
        }
      : parseGithubUrl(rec.links.repository);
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

async function checkOsvAdvisories(records: CatalogRecord[]): Promise<Map<string, string[]>> {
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
  const map = new Map<string, string[]>();
  if (queries.length === 0) return map;

  const res = await fetchJson<{ results?: { vulns?: { id?: string }[] }[] }>(
    "https://api.osv.dev/v1/querybatch",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ queries: queries.map((q) => q.body) }),
    },
  );
  if (!res?.results) return map;
  res.results.forEach((item, idx) => {
    const ids = (item.vulns ?? []).map((v) => v.id).filter((id): id is string => Boolean(id));
    const q = queries[idx];
    if (q && ids.length > 0) map.set(q.resource_id, ids.slice(0, 5));
  });
  return map;
}

async function main(): Promise<void> {
  if (!existsSync(CATALOG_FILE)) {
    throw new Error(`Missing ${CATALOG_FILE}. Run npm run build:catalog first.`);
  }
  const records = JSON.parse(readFileSync(CATALOG_FILE, "utf8")) as CatalogRecord[];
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

  const osvMap = await checkOsvAdvisories(records);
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

  process.stdout.write(
    `Staged ${observations.length} unverified observations -> ${stagedPath} and ${reportPath}\n`,
  );
}

main().catch((err) => {
  process.stderr.write(`${err instanceof Error ? err.message : String(err)}\n`);
  process.exit(1);
});
