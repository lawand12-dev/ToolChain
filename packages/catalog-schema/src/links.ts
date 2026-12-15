/**
 * Canonical URL normalization, source authority classification, and link deduplication audit.
 * Pure, deterministic helpers used by build validation and Engineering Intelligence tools.
 */
import type { CatalogRecord, Links } from "./types.js";

const TRACKING_PARAMS = new Set([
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

const REGISTRY_HOSTS = new Set([
  "npmjs.com",
  "www.npmjs.com",
  "registry.npmjs.org",
  "pypi.org",
  "crates.io",
  "pkg.go.dev",
  "hub.docker.com",
  "registry.modelcontextprotocol.io",
]);

const ADVISORY_HOSTS = new Set([
  "osv.dev",
  "api.osv.dev",
  "nvd.nist.gov",
  "cve.org",
  "www.cve.org",
]);

/** Code hosts whose per-repo /security/advisories pages count as advisories. */
const ADVISORY_PATH_HOSTS = new Set(["github.com", "gitlab.com", "bitbucket.org"]);

export type SourceAuthorityClass =
  | "official_primary"
  | "official_repository"
  | "package_registry"
  | "security_advisory"
  | "third_party";

export type LinkAuditIssue = {
  resource_id: string;
  severity: "error" | "warning";
  kind: "invalid_url" | "duplicate_canonical_url" | "repo_duplicated_as_official_site";
  fields: string[];
  canonical_url: string;
  detail: string;
};

/** Normalize an HTTPS/HTTP URL for deduplication and canonical comparison. */
export function canonicalizeUrl(raw?: string | null): string | null {
  if (!raw?.trim()) return null;
  let parsed: URL;
  try {
    parsed = new URL(raw.trim());
  } catch {
    return null;
  }
  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return null;
  parsed.hostname = parsed.hostname.toLowerCase();
  if (
    (parsed.protocol === "https:" && parsed.port === "443") ||
    (parsed.protocol === "http:" && parsed.port === "80")
  ) {
    parsed.port = "";
  }
  for (const key of [...parsed.searchParams.keys()]) {
    if (TRACKING_PARAMS.has(key.toLowerCase())) parsed.searchParams.delete(key);
  }
  parsed.searchParams.sort();
  parsed.hash = "";
  let pathname = parsed.pathname;
  if (pathname.length > 1) pathname = pathname.replace(/\/+$/, "");
  pathname = pathname.replace(/\.git$/i, "");
  if (pathname.length > 1) pathname = pathname.replace(/\/+$/, "");
  parsed.pathname = pathname || "/";
  const base = `${parsed.protocol}//${parsed.host}${pathname === "/" ? "" : pathname}`;
  const qs = parsed.searchParams.toString();
  return qs ? `${base}?${qs}` : base;
}

/** Extract bare lowercase registrable/host domain without leading www. */
export function extractHostDomain(raw?: string | null): string | null {
  const canon = canonicalizeUrl(raw);
  if (!canon) return null;
  return new URL(canon).hostname.replace(/^www\./, "");
}

/** Classify a source URL relative to a resource's official site and repository. */
export function classifySourceAuthority(sourceUrl: string, links: Links): SourceAuthorityClass {
  const host = extractHostDomain(sourceUrl);
  if (!host) return "third_party";
  if (
    ADVISORY_HOSTS.has(host) ||
    (ADVISORY_PATH_HOSTS.has(host) && sourceUrl.includes("/security/advisories"))
  ) {
    return "security_advisory";
  }
  if (REGISTRY_HOSTS.has(host)) return "package_registry";

  const repoCanon = canonicalizeUrl(links.repository);
  const srcCanon = canonicalizeUrl(sourceUrl);
  if (
    repoCanon &&
    srcCanon &&
    (srcCanon === repoCanon ||
      srcCanon.startsWith(`${repoCanon}/`) ||
      srcCanon.startsWith(`${repoCanon}?`))
  ) {
    return "official_repository";
  }
  const officialHost = extractHostDomain(links.official_site);
  const docsHost = extractHostDomain(links.documentation);
  if (
    (officialHost && (host === officialHost || host.endsWith(`.${officialHost}`))) ||
    (docsHost && (host === docsHost || host.endsWith(`.${docsHost}`)))
  ) {
    return "official_primary";
  }
  return "third_party";
}

/** Audit a single resource's links for invalid URLs and duplicate canonical destinations. */
export function auditResourceLinks(record: CatalogRecord): LinkAuditIssue[] {
  const issues: LinkAuditIssue[] = [];
  const entries = Object.entries(record.links ?? {}).filter(
    ([k, v]) => typeof v === "string" && v.trim().length > 0 && k !== "advisories",
  ) as [string, string][];

  const byCanonical = new Map<string, string[]>();
  for (const [field, url] of entries) {
    const canon = canonicalizeUrl(url);
    if (!canon) {
      issues.push({
        resource_id: record.id,
        severity: "error",
        kind: "invalid_url",
        fields: [field],
        canonical_url: url,
        detail: `Unparseable or non-HTTP(S) URL in links.${field}`,
      });
      continue;
    }
    const list = byCanonical.get(canon) ?? [];
    list.push(field);
    byCanonical.set(canon, list);
  }

  for (const [canon, fields] of byCanonical.entries()) {
    if (fields.length < 2) continue;
    const isRepoSitePair =
      fields.length === 2 && fields.includes("official_site") && fields.includes("repository");
    issues.push({
      resource_id: record.id,
      severity: "warning",
      kind: isRepoSitePair ? "repo_duplicated_as_official_site" : "duplicate_canonical_url",
      fields,
      canonical_url: canon,
      detail: isRepoSitePair
        ? "Repository URL is repeated as official_site; display repository once as primary source."
        : `Same canonical URL appears under multiple labels (${fields.join(", ")}).`,
    });
  }

  return issues;
}
