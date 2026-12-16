#!/usr/bin/env node
/**
 * Version-scoped OSV advisory hydrator for ToolChain catalog packages.
 *
 * Queries https://api.osv.dev/v1/querybatch with exact (ecosystem, package,
 * latest_stable) across npm, PyPI, crates.io, and Go packages, then fetches
 * full CVSS details from /v1/vulns/<id> only for active hits affecting
 * latest_stable. Writes knowledge/osv-advisories.json for deterministic
 * offline hydration during `npm run build:catalog`.
 *
 * Usage: npx tsx scripts/hydrate-osv.ts [--out knowledge/osv-advisories.json]
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import type { CatalogRecord } from "@toolchain-run/catalog-schema/types";
import { cvssBaseScore } from "./cvss-score";

type CatalogAdvisory = NonNullable<NonNullable<CatalogRecord["security"]>["advisories"]>[number];

const QUERYBATCH_URL = "https://api.osv.dev/v1/querybatch";
const VULN_URL = "https://api.osv.dev/v1/vulns/";
const BATCH_SIZE = 100;
const REQUEST_TIMEOUT_MS = 15_000;
const MAX_VULN_FETCHES = 200;

type OsvTarget = {
  recordId: string;
  ecosystem: "npm" | "PyPI" | "crates.io" | "Go";
  packageName: string;
  version: string;
};

type OsvVulnDetail = {
  id: string;
  summary?: string;
  severity?: { type?: string; score?: string }[];
  database_specific?: { severity?: string };
  references?: { type?: string; url?: string }[];
};

function cleanVersion(raw: string | null | undefined): string | null {
  if (!raw || typeof raw !== "string") return null;
  const trimmed = raw.trim().replace(/^v/i, "");
  if (!/^\d+(?:\.\d+){1,2}(?:[-+][0-9A-Za-z.-]+)?$/.test(trimmed)) return null;
  return trimmed;
}

function targetForRecord(rec: CatalogRecord): OsvTarget | null {
  const version = cleanVersion(rec.versions?.latest_stable);
  if (!version) return null;
  const ext = rec.external_ids as Record<string, string | null | undefined> | undefined;
  if (ext?.["npm_package"]?.trim()) {
    return {
      recordId: rec.id,
      ecosystem: "npm",
      packageName: ext["npm_package"].trim(),
      version,
    };
  }
  if (ext?.["pypi_package"]?.trim()) {
    return {
      recordId: rec.id,
      ecosystem: "PyPI",
      packageName: ext["pypi_package"].trim(),
      version,
    };
  }
  if (ext?.["crates_crate"]?.trim()) {
    return {
      recordId: rec.id,
      ecosystem: "crates.io",
      packageName: ext["crates_crate"].trim(),
      version,
    };
  }
  if (ext?.["go_module"]?.trim()) {
    return {
      recordId: rec.id,
      ecosystem: "Go",
      packageName: ext["go_module"].trim(),
      version: `v${version}`,
    };
  }
  return null;
}

function severityLabel(score: number | null, rawDbSeverity?: string): CatalogAdvisory["severity"] {
  if (score !== null) {
    if (score >= 9.0) return "critical";
    if (score >= 7.0) return "high";
    if (score >= 4.0) return "medium";
    return "low";
  }
  const lower = (rawDbSeverity ?? "").toLowerCase();
  if (lower === "critical") return "critical";
  if (lower === "high") return "high";
  if (lower === "moderate" || lower === "medium") return "medium";
  if (lower === "low") return "low";
  return null;
}

function extractCvss(vuln: OsvVulnDetail): { score: number | null; vector: string | null } {
  let bestScore: number | null = null;
  let bestVector: string | null = null;
  for (const s of vuln.severity ?? []) {
    if (!s.score) continue;
    const numeric = Number(s.score);
    const parsed = Number.isFinite(numeric) ? numeric : cvssBaseScore(s.score);
    if (parsed !== null && (bestScore === null || parsed > bestScore)) {
      bestScore = parsed;
      bestVector = Number.isFinite(numeric) ? null : s.score;
    }
  }
  return { score: bestScore, vector: bestVector };
}

async function fetchVulnDetail(id: string): Promise<OsvVulnDetail | null> {
  try {
    const res = await fetch(`${VULN_URL}${encodeURIComponent(id)}`, {
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
    if (!res.ok) return null;
    return (await res.json()) as OsvVulnDetail;
  } catch {
    return null;
  }
}

async function main(): Promise<void> {
  const outIdx = process.argv.indexOf("--out");
  const outPath =
    outIdx >= 0 && process.argv[outIdx + 1]
      ? process.argv[outIdx + 1]!
      : "knowledge/osv-advisories.json";

  if (!existsSync("generated/catalog.json")) {
    process.stderr.write("generated/catalog.json missing; run npm run build:catalog first.\n");
    process.exit(1);
  }
  const records = JSON.parse(readFileSync("generated/catalog.json", "utf8")) as CatalogRecord[];
  const targets = records.map(targetForRecord).filter((t): t is OsvTarget => t !== null);
  const checkedAt = new Date().toISOString().slice(0, 10);

  const hitsByRecord = new Map<string, { target: OsvTarget; vulnIds: string[] }>();
  const uniqueVulnIds = new Set<string>();
  let queried = 0;

  for (let i = 0; i < targets.length; i += BATCH_SIZE) {
    const slice = targets.slice(i, i + BATCH_SIZE);
    const res = await fetch(QUERYBATCH_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        queries: slice.map((t) => ({
          version: t.version,
          package: { ecosystem: t.ecosystem, name: t.packageName },
        })),
      }),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
    if (!res.ok) {
      throw new Error(`OSV querybatch failed (${res.status}) on batch ${i / BATCH_SIZE}`);
    }
    const payload = (await res.json()) as { results?: { vulns?: { id: string }[] }[] };
    const results = payload.results ?? [];
    for (let j = 0; j < slice.length; j += 1) {
      const target = slice[j]!;
      const vulnIds = (results[j]?.vulns ?? []).map((v) => v.id).filter(Boolean);
      hitsByRecord.set(target.recordId, { target, vulnIds });
      for (const vid of vulnIds) uniqueVulnIds.add(vid);
      queried += 1;
    }
  }

  const vulnDetails = new Map<string, OsvVulnDetail>();
  const toFetch = [...uniqueVulnIds].sort().slice(0, MAX_VULN_FETCHES);
  for (let i = 0; i < toFetch.length; i += 10) {
    const chunk = toFetch.slice(i, i + 10);
    const fetched = await Promise.all(chunk.map((id) => fetchVulnDetail(id)));
    for (let j = 0; j < chunk.length; j += 1) {
      const detail = fetched[j];
      if (detail) vulnDetails.set(chunk[j]!, detail);
    }
  }

  const outRecords: Record<
    string,
    {
      ecosystem: string;
      package_name: string;
      version: string;
      checked_at: string;
      advisories: CatalogAdvisory[];
    }
  > = {};

  let withAdvisories = 0;
  for (const recordId of [...hitsByRecord.keys()].sort()) {
    const { target, vulnIds } = hitsByRecord.get(recordId)!;
    const advisories: CatalogAdvisory[] = vulnIds.map((id) => {
      const detail = vulnDetails.get(id);
      const { score, vector } = detail ? extractCvss(detail) : { score: null, vector: null };
      return {
        id,
        severity: severityLabel(score, detail?.database_specific?.severity),
        cvss_score: score,
        ...(vector ? { cvss_vector: vector } : {}),
        ...(detail?.references?.[0]?.url ? { url: detail.references[0].url } : {}),
      };
    });
    if (advisories.length > 0) withAdvisories += 1;
    outRecords[recordId] = {
      ecosystem: target.ecosystem,
      package_name: target.packageName,
      version: target.version,
      checked_at: checkedAt,
      advisories,
    };
  }

  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(
    outPath,
    `${JSON.stringify(
      {
        schema_version: "1.0.0",
        generated_at: new Date().toISOString(),
        source: "https://api.osv.dev/v1/querybatch",
        records: outRecords,
      },
      null,
      2,
    )}\n`,
  );
  process.stdout.write(
    `Hydrated OSV advisories -> ${outPath}: queried=${queried}, with_active_advisories=${withAdvisories}, unique_vulns=${uniqueVulnIds.size}\n`,
  );
}

main().catch((err) => {
  process.stderr.write(`hydrate-osv failed: ${err instanceof Error ? err.message : String(err)}\n`);
  process.exit(1);
});
