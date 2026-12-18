/**
 * Source trustworthiness rules engine (ST-01 through ST-07).
 *
 * Pure, deterministic enforcement of `docs/system/operations/source-trust-and-data-rules.md`.
 * Used by `scripts/check-source-trust.ts` and catalog quality audits.
 */
import { canonicalizeUrl, extractHostDomain } from "./links.js";
import type { CatalogRecord, SourceTier } from "./types.js";

/** Directories, review aggregators, wikis, social networks, and self-published blogs
 *  forbidden as Tier 1 or Tier 2 sources unless the record describes that platform itself. */
export const DENIED_PRIMARY_DOMAINS: ReadonlySet<string> = new Set([
  // Startup / SaaS directories & review aggregators
  "ycombinator.com",
  "producthunt.com",
  "crunchbase.com",
  "g2.com",
  "capterra.com",
  "trustradius.com",
  "alternativeto.net",
  "stackshare.io",
  "slant.co",
  "saasworthy.com",
  "getapp.com",
  "softwareadvice.com",
  "theresanaiforthat.com",
  "futurepedia.io",
  "toolify.ai",
  "topai.tools",
  // Encyclopedias & wikis
  "wikipedia.org",
  "wikidata.org",
  "fandom.com",
  // Social networks & forums
  "x.com",
  "twitter.com",
  "reddit.com",
  "linkedin.com",
  "facebook.com",
  "instagram.com",
  "threads.net",
  "tiktok.com",
  "youtube.com",
  "youtu.be",
  "bsky.app",
  "discord.com",
  "discord.gg",
  // Self-published blogs & tutorial farms
  "medium.com",
  "substack.com",
  "dev.to",
  "hashnode.dev",
  "hashnode.com",
  "hackernoon.com",
  "freecodecamp.org",
  "geeksforgeeks.org",
  "baeldung.com",
]);

export const URL_SHORTENER_DOMAINS: ReadonlySet<string> = new Set([
  "bit.ly",
  "t.co",
  "tinyurl.com",
  "goo.gl",
  "ow.ly",
  "buff.ly",
  "rb.gy",
  "shorturl.at",
  "rebrand.ly",
  "is.gd",
]);

export const REGISTRY_DOMAINS: ReadonlySet<string> = new Set([
  "npmjs.com",
  "registry.npmjs.org",
  "api.npmjs.org",
  "pypi.org",
  "pypistats.org",
  "crates.io",
  "pkg.go.dev",
  "rubygems.org",
  "packagist.org",
  "nuget.org",
  "mvnrepository.com",
  "central.sonatype.com",
  "hub.docker.com",
  "ghcr.io",
  "hex.pm",
  "pub.dev",
  "formulae.brew.sh",
  "registry.modelcontextprotocol.io",
  "marketplace.visualstudio.com",
  "open-vsx.org",
  "chromewebstore.google.com",
]);

export const ADVISORY_DOMAINS: ReadonlySet<string> = new Set([
  "osv.dev",
  "api.osv.dev",
  "nvd.nist.gov",
  "cve.org",
  "cve.mitre.org",
  "cisa.gov",
  "endoflife.date",
  "deps.dev",
  "securityscorecards.dev",
  "api.securityscorecards.dev",
]);

export const STANDARDS_DOMAINS: ReadonlySet<string> = new Set([
  "ietf.org",
  "rfc-editor.org",
  "w3.org",
  "ecma-international.org",
  "iso.org",
  "openid.net",
  "spdx.org",
  "spdx.dev",
  "osi.org",
  "opensource.org",
  "cncf.io",
  "apache.org",
  "linuxfoundation.org",
  "eclipse.org",
  "gnu.org",
  "kernel.org",
  "opengroup.org",
  "oasis-open.org",
  "mozilla.org",
  "python.org",
  "rust-lang.org",
  "go.dev",
  "golang.org",
  "nodejs.org",
]);

const DOCS_PLATFORM_DOMAINS: ReadonlySet<string> = new Set([
  "readthedocs.io",
  "readthedocs.org",
  "github.io",
  "gitbook.io",
  "mintlify.app",
  "pages.dev",
  "vercel.app",
  "netlify.app",
  "docs.rs",
]);

const CODE_HOST_DOMAINS: ReadonlySet<string> = new Set([
  "github.com",
  "gitlab.com",
  "bitbucket.org",
  "codeberg.org",
  "sr.ht",
]);

const TRACKING_KEYS: ReadonlySet<string> = new Set([
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "ref",
  "fbclid",
  "gclid",
  "mc_cid",
  "mc_eid",
]);

const MULTI_PART_SLDS = new Set(["co.uk", "org.uk", "com.au", "co.jp", "com.br", "co.nz"]);

export type SourceTrustRuleCode =
  | "ST-01:denied_source_domain"
  | "ST-02:url_shortener"
  | "ST-02:non_https_source"
  | "ST-02:tracking_params"
  | "ST-03:registry_mislabeled_tier1"
  | "ST-04:third_party_mislabeled_tier1"
  | "ST-05:verified_without_tier1"
  | "ST-06:duplicate_evidence_entry"
  | "ST-07:future_observed_at";

export type EvidenceTrustIssue = {
  resource_id: string;
  evidence_id: string | null;
  severity: "error" | "warning";
  rule: SourceTrustRuleCode;
  source_url: string | null;
  detail: string;
};

export type AuditEvidenceTrustOptions = {
  /** UTC reference date (YYYY-MM-DD) for future-date checks. Defaults to today. */
  today?: string;
  /** Optional map of record ID -> base domains of its links.*, used to allow target domains on relationship evidence. */
  targetDomainsById?: ReadonlyMap<string, ReadonlySet<string>>;
};

/** Extract registrable base domain (e.g. `docs.nextjs.org` -> `nextjs.org`). */
export function extractBaseDomain(raw?: string | null): string | null {
  const host = extractHostDomain(raw);
  if (!host) return null;
  const parts = host.split(".");
  if (parts.length <= 2) return host;
  const lastTwo = parts.slice(-2).join(".");
  if (MULTI_PART_SLDS.has(lastTwo) && parts.length >= 3) {
    return parts.slice(-3).join(".");
  }
  return lastTwo;
}

/** Collect all registrable base domains declared in a record's `links` and `operations`. */
export function collectRecordDomains(
  record: Pick<CatalogRecord, "links" | "operations">,
): Set<string> {
  const domains = new Set<string>();
  const urls = [
    ...Object.values(record.links ?? {}),
    record.operations?.trust_center_url,
    record.operations?.status_page_url,
    record.operations?.iso27001_soa_url,
    record.operations?.subprocessors_url,
    record.operations?.dpa_url,
  ];
  for (const value of urls) {
    if (typeof value !== "string") continue;
    const base = extractBaseDomain(value);
    if (base) domains.add(base);
  }
  return domains;
}

function extractGithubRepoSlug(raw?: string | null): string | null {
  const canon = canonicalizeUrl(raw);
  if (!canon) return null;
  const parsed = new URL(canon);
  const host = parsed.hostname.replace(/^www\./, "");
  const parts = parsed.pathname.split("/").filter(Boolean);
  if (host === "github.com" && parts.length >= 2) {
    return `${parts[0]}/${parts[1]}`.toLowerCase();
  }
  if (host === "raw.githubusercontent.com" && parts.length >= 2) {
    return `${parts[0]}/${parts[1]}`.toLowerCase();
  }
  if (host === "api.github.com" && parts[0] === "repos" && parts.length >= 3) {
    return `${parts[1]}/${parts[2]}`.toLowerCase();
  }
  return null;
}

function hasTrackingParams(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    for (const key of parsed.searchParams.keys()) {
      if (TRACKING_KEYS.has(key.toLowerCase())) return true;
    }
  } catch {
    return false;
  }
  return false;
}

function isFutureDate(dateStr: string | undefined, todayIso: string): boolean {
  if (!dateStr || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return false;
  const observedMs = Date.parse(`${dateStr}T00:00:00Z`);
  const todayMs = Date.parse(`${todayIso}T00:00:00Z`);
  if (Number.isNaN(observedMs) || Number.isNaN(todayMs)) return false;
  const ONE_DAY_MS = 86_400_000;
  return observedMs > todayMs + ONE_DAY_MS;
}

function isPrimaryOrRegistryTier(tier?: SourceTier): boolean {
  return tier === "tier1_official_primary" || tier === "tier2_registry_advisory";
}

function isRegistryOrAdvisoryUrl(host: string, base: string, rawUrl: string): boolean {
  if (REGISTRY_DOMAINS.has(host) || REGISTRY_DOMAINS.has(base)) return true;
  if (ADVISORY_DOMAINS.has(host) || ADVISORY_DOMAINS.has(base)) return true;
  if (CODE_HOST_DOMAINS.has(base) && rawUrl.includes("/security/advisories")) return true;
  return false;
}

function buildRelationshipEvidenceDomains(
  record: CatalogRecord,
  targetDomainsById?: ReadonlyMap<string, ReadonlySet<string>>,
): Map<string, Set<string>> {
  const allowedByEvId = new Map<string, Set<string>>();
  if (!targetDomainsById) return allowedByEvId;
  for (const rel of record.relationships ?? []) {
    const targetDomains = targetDomainsById.get(rel.target_id);
    if (!targetDomains) continue;
    for (const evId of rel.evidence_ids ?? []) {
      const set = allowedByEvId.get(evId) ?? new Set<string>();
      for (const d of targetDomains) set.add(d);
      allowedByEvId.set(evId, set);
    }
  }
  return allowedByEvId;
}

function matchesOwnRepoOrDomain(
  sourceUrl: string,
  host: string,
  base: string,
  ownDomains: ReadonlySet<string>,
  ownGithubSlug: string | null,
): boolean {
  if (ownDomains.has(base)) return true;
  if (STANDARDS_DOMAINS.has(host) || STANDARDS_DOMAINS.has(base)) return true;
  if (DOCS_PLATFORM_DOMAINS.has(host) || DOCS_PLATFORM_DOMAINS.has(base)) return true;
  if (CODE_HOST_DOMAINS.has(base)) return true;
  if (host === "raw.githubusercontent.com" || host === "api.github.com") {
    const srcSlug = extractGithubRepoSlug(sourceUrl);
    if (!ownGithubSlug || !srcSlug || srcSlug === ownGithubSlug) return true;
  }
  return false;
}

/** Audit one catalog record against source trustworthiness rules ST-01 through ST-07. */
export function auditEvidenceTrust(
  record: CatalogRecord,
  options: AuditEvidenceTrustOptions = {},
): EvidenceTrustIssue[] {
  const issues: EvidenceTrustIssue[] = [];
  const todayIso = options.today ?? new Date().toISOString().slice(0, 10);
  const ownDomains = collectRecordDomains(record);
  const officialBase = extractBaseDomain(record.links?.official_site);
  const ownGithubSlug = extractGithubRepoSlug(record.links?.repository);
  const relDomainsByEv = buildRelationshipEvidenceDomains(record, options.targetDomainsById);
  const seenPairs = new Set<string>();
  let validTier1Count = 0;

  if (isFutureDate(record.verification?.last_verified_at, todayIso)) {
    issues.push({
      resource_id: record.id,
      evidence_id: null,
      severity: "error",
      rule: "ST-07:future_observed_at",
      source_url: null,
      detail: `verification.last_verified_at "${record.verification?.last_verified_at}" is in the future (today: ${todayIso})`,
    });
  }

  for (const ev of record.evidence ?? []) {
    const tier = ev.source_tier;
    const rawUrl = ev.source_url ?? "";
    const host = extractHostDomain(rawUrl);
    const base = extractBaseDomain(rawUrl);
    let itemHasHardError = false;

    if (!rawUrl.startsWith("https://") || !host || !base) {
      itemHasHardError = true;
      issues.push({
        resource_id: record.id,
        evidence_id: ev.id,
        severity: "error",
        rule: "ST-02:non_https_source",
        source_url: rawUrl,
        detail: `Evidence ${ev.id} must use a valid https:// URL`,
      });
      continue;
    }

    if (URL_SHORTENER_DOMAINS.has(host) || URL_SHORTENER_DOMAINS.has(base)) {
      itemHasHardError = true;
      issues.push({
        resource_id: record.id,
        evidence_id: ev.id,
        severity: "error",
        rule: "ST-02:url_shortener",
        source_url: rawUrl,
        detail: `Evidence ${ev.id} uses URL shortener "${base}"; replace with canonical destination`,
      });
    }

    if (hasTrackingParams(rawUrl)) {
      issues.push({
        resource_id: record.id,
        evidence_id: ev.id,
        severity: "warning",
        rule: "ST-02:tracking_params",
        source_url: rawUrl,
        detail: `Evidence ${ev.id} URL contains tracking query parameters`,
      });
    }

    const isSelfPlatform = officialBase !== null && officialBase === base;
    if (
      isPrimaryOrRegistryTier(tier) &&
      !isSelfPlatform &&
      (DENIED_PRIMARY_DOMAINS.has(host) || DENIED_PRIMARY_DOMAINS.has(base))
    ) {
      itemHasHardError = true;
      issues.push({
        resource_id: record.id,
        evidence_id: ev.id,
        severity: "error",
        rule: "ST-01:denied_source_domain",
        source_url: rawUrl,
        detail: `Evidence ${ev.id} cites "${base}" as ${tier}; directories, social sites, wikis, and blogs cannot be Tier 1 or Tier 2`,
      });
    }

    if (
      tier === "tier1_official_primary" &&
      !isSelfPlatform &&
      isRegistryOrAdvisoryUrl(host, base, rawUrl)
    ) {
      itemHasHardError = true;
      issues.push({
        resource_id: record.id,
        evidence_id: ev.id,
        severity: "error",
        rule: "ST-03:registry_mislabeled_tier1",
        source_url: rawUrl,
        detail: `Evidence ${ev.id} cites registry/advisory "${host}" as tier1_official_primary; reclassify as tier2_registry_advisory`,
      });
    }

    if (tier === "tier1_official_primary" && !itemHasHardError) {
      const relAllowed = relDomainsByEv.get(ev.id)?.has(base) ?? false;
      const owned = matchesOwnRepoOrDomain(rawUrl, host, base, ownDomains, ownGithubSlug);
      if (!owned && !relAllowed) {
        issues.push({
          resource_id: record.id,
          evidence_id: ev.id,
          severity: "warning",
          rule: "ST-04:third_party_mislabeled_tier1",
          source_url: rawUrl,
          detail: `Evidence ${ev.id} cites third-party domain "${base}" as tier1_official_primary (not in links.* or referenced relationship targets)`,
        });
      }
      validTier1Count += 1;
    }

    const canon = canonicalizeUrl(rawUrl) ?? rawUrl;
    const normClaim = (ev.claim ?? "").trim().toLowerCase().replace(/\s+/g, " ");
    const pairKey = `${canon}::${normClaim}`;
    if (seenPairs.has(pairKey)) {
      issues.push({
        resource_id: record.id,
        evidence_id: ev.id,
        severity: "error",
        rule: "ST-06:duplicate_evidence_entry",
        source_url: rawUrl,
        detail: `Evidence ${ev.id} duplicates an earlier evidence entry with identical URL and claim`,
      });
    }
    seenPairs.add(pairKey);

    if (isFutureDate(ev.observed_at, todayIso)) {
      issues.push({
        resource_id: record.id,
        evidence_id: ev.id,
        severity: "error",
        rule: "ST-07:future_observed_at",
        source_url: rawUrl,
        detail: `Evidence ${ev.id} observed_at "${ev.observed_at}" is in the future (today: ${todayIso})`,
      });
    }
  }

  for (const [idx, regret] of (record.known_regrets ?? []).entries()) {
    const rawUrl = regret.source_url ?? "";
    const host = extractHostDomain(rawUrl);
    const base = extractBaseDomain(rawUrl);
    if (!rawUrl.startsWith("https://") || !host || !base) {
      issues.push({
        resource_id: record.id,
        evidence_id: `known_regrets[${idx}]`,
        severity: "error",
        rule: "ST-02:non_https_source",
        source_url: rawUrl,
        detail: `known_regrets[${idx}] must use a valid https:// URL`,
      });
    } else if (URL_SHORTENER_DOMAINS.has(host) || URL_SHORTENER_DOMAINS.has(base)) {
      issues.push({
        resource_id: record.id,
        evidence_id: `known_regrets[${idx}]`,
        severity: "error",
        rule: "ST-02:url_shortener",
        source_url: rawUrl,
        detail: `known_regrets[${idx}] uses URL shortener "${base}"`,
      });
    }
    if (isFutureDate(regret.observed_at, todayIso)) {
      issues.push({
        resource_id: record.id,
        evidence_id: `known_regrets[${idx}]`,
        severity: "error",
        rule: "ST-07:future_observed_at",
        source_url: rawUrl,
        detail: `known_regrets[${idx}].observed_at "${regret.observed_at}" is in the future`,
      });
    }
    if (isFutureDate(regret.resolved_at ?? undefined, todayIso)) {
      issues.push({
        resource_id: record.id,
        evidence_id: `known_regrets[${idx}]`,
        severity: "error",
        rule: "ST-07:future_observed_at",
        source_url: regret.resolution_url ?? rawUrl,
        detail: `known_regrets[${idx}].resolved_at "${regret.resolved_at}" is in the future`,
      });
    }
  }

  if (record.verification?.status === "verified" && validTier1Count === 0) {
    issues.push({
      resource_id: record.id,
      evidence_id: null,
      severity: "error",
      rule: "ST-05:verified_without_tier1",
      source_url: null,
      detail: `Record is verification.status="verified" but has zero valid tier1_official_primary evidence`,
    });
  }

  return issues;
}
