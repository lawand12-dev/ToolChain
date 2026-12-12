/**
 * Canonical entity resolution, disambiguation, and collision detection.
 * Resolves names, aliases, redirects, domains, PURLs, GitHub repos, and MCP registry names
 * without ever silently merging ambiguous matches.
 */
import type { CatalogRecord, RedirectsRegistry } from "@toolchain-run/catalog-schema";
import { extractHostDomain } from "@toolchain-run/catalog-schema/links";

export type EntityMatchKind =
  | "canonical_id"
  | "redirect_alias"
  | "external_id"
  | "official_domain"
  | "exact_name_or_alias"
  | "partial_candidate";

export type EntityResolutionCandidate = {
  id: string;
  name: string;
  kind: string;
  primary_category: string | null;
  official_site: string | null;
  match_reason: string;
};

export type EntityResolutionResult =
  | {
      status: "resolved";
      query: string;
      canonical_id: string;
      match_kind: Exclude<EntityMatchKind, "partial_candidate">;
      redirected_from: string | null;
      confidence: "high" | "medium";
      record: CatalogRecord;
    }
  | {
      status: "ambiguous";
      query: string;
      match_kind: EntityMatchKind;
      reason: string;
      candidates: EntityResolutionCandidate[];
    }
  | {
      status: "not_found";
      query: string;
      reason: string;
      suggestions: EntityResolutionCandidate[];
    };

export type IdentityCollision = {
  collision_type: "name_or_alias" | "shared_official_domain" | "external_id";
  key: string;
  resource_ids: string[];
  safe_multi_product_org: boolean;
  note: string;
};

function norm(s: string): string {
  return s.trim().toLowerCase();
}

function toCandidate(r: CatalogRecord, match_reason: string): EntityResolutionCandidate {
  return {
    id: r.id,
    name: r.name,
    kind: r.kind,
    primary_category: r.primary_category ?? null,
    official_site: r.links.official_site ?? null,
    match_reason,
  };
}

function matchExternalId(r: CatalogRecord, q: string): string | null {
  const ext = r.external_ids;
  if (!ext) return null;
  if (ext.purl && norm(ext.purl) === q) return `Matched PURL ${ext.purl}`;
  if (ext.github_repo && norm(ext.github_repo) === q) {
    return `Matched GitHub repo ${ext.github_repo}`;
  }
  if (ext.mcp_registry_name && norm(ext.mcp_registry_name) === q) {
    return `Matched MCP registry name ${ext.mcp_registry_name}`;
  }
  if (ext.wikidata_qid && norm(ext.wikidata_qid) === q) {
    return `Matched Wikidata QID ${ext.wikidata_qid}`;
  }
  return null;
}

/** Resolve any identifier, domain, name, or alias to a canonical resource or explicit ambiguity. */
export function resolveEntity(
  records: CatalogRecord[],
  redirects: RedirectsRegistry | null,
  rawQuery: string,
): EntityResolutionResult {
  const q = norm(rawQuery);
  if (!q) {
    return { status: "not_found", query: rawQuery, reason: "Empty query.", suggestions: [] };
  }

  const byId = new Map(records.map((r) => [norm(r.id), r]));
  const direct = byId.get(q);
  if (direct) {
    return {
      status: "resolved",
      query: rawQuery,
      canonical_id: direct.id,
      match_kind: "canonical_id",
      redirected_from: null,
      confidence: "high",
      record: direct,
    };
  }

  const red = redirects?.redirects.find((e) => e.from_id && norm(e.from_id) === q);
  if (red) {
    const target = byId.get(norm(red.to_id));
    if (target) {
      return {
        status: "resolved",
        query: rawQuery,
        canonical_id: target.id,
        match_kind: "redirect_alias",
        redirected_from: red.from_id ?? rawQuery,
        confidence: "high",
        record: target,
      };
    }
  }

  const extHits = records
    .map((r) => ({ r, reason: matchExternalId(r, q) }))
    .filter((x): x is { r: CatalogRecord; reason: string } => Boolean(x.reason));
  if (extHits.length === 1 && extHits[0]) {
    return {
      status: "resolved",
      query: rawQuery,
      canonical_id: extHits[0].r.id,
      match_kind: "external_id",
      redirected_from: null,
      confidence: "high",
      record: extHits[0].r,
    };
  }
  if (extHits.length > 1) {
    return {
      status: "ambiguous",
      query: rawQuery,
      match_kind: "external_id",
      reason: `External identifier "${rawQuery}" matched multiple records; manual review required.`,
      candidates: extHits.map((x) => toCandidate(x.r, x.reason)),
    };
  }

  let domainQuery: string | null = null;
  if (q.includes(".") && !q.includes(" ")) {
    let candidate = q;
    if (candidate.startsWith("https://")) candidate = candidate.slice("https://".length);
    else if (candidate.startsWith("http://")) candidate = candidate.slice("http://".length);
    if (candidate.startsWith("www.")) candidate = candidate.slice("www.".length);
    const slashIndex = candidate.indexOf("/");
    domainQuery = slashIndex >= 0 ? candidate.slice(0, slashIndex) : candidate;
  }
  if (domainQuery) {
    const domainHits = records.filter((r) => {
      const primaryHost = extractHostDomain(r.links.official_site);
      if (primaryHost === domainQuery) return true;
      const docsHost = extractHostDomain(r.links.documentation);
      return Boolean(docsHost && docsHost !== "github.com" && docsHost === domainQuery);
    });
    if (domainHits.length === 1 && domainHits[0]) {
      return {
        status: "resolved",
        query: rawQuery,
        canonical_id: domainHits[0].id,
        match_kind: "official_domain",
        redirected_from: null,
        confidence: "high",
        record: domainHits[0],
      };
    }
    if (domainHits.length > 1) {
      return {
        status: "ambiguous",
        query: rawQuery,
        match_kind: "official_domain",
        reason: `Domain "${domainQuery}" hosts multiple distinct products; refusing to merge.`,
        candidates: domainHits.map((r) => toCandidate(r, `Shares official domain ${domainQuery}`)),
      };
    }
  }

  const exactNameHits = records.filter(
    (r) =>
      norm(r.name) === q ||
      norm(r.id.split(":")[1] ?? "") === q ||
      (r.aliases ?? []).some((a) => norm(a) === q),
  );
  if (exactNameHits.length === 1 && exactNameHits[0]) {
    return {
      status: "resolved",
      query: rawQuery,
      canonical_id: exactNameHits[0].id,
      match_kind: "exact_name_or_alias",
      redirected_from: null,
      confidence: "medium",
      record: exactNameHits[0],
    };
  }
  if (exactNameHits.length > 1) {
    return {
      status: "ambiguous",
      query: rawQuery,
      match_kind: "exact_name_or_alias",
      reason: `Name or alias "${rawQuery}" matched multiple distinct resources; manual disambiguation required.`,
      candidates: exactNameHits.map((r) => toCandidate(r, "Exact name or alias match")),
    };
  }

  const partial = records
    .filter(
      (r) =>
        norm(r.name).includes(q) ||
        norm(r.id).includes(q) ||
        (r.aliases ?? []).some((a) => norm(a).includes(q)),
    )
    .slice(0, 6);
  if (partial.length > 1) {
    return {
      status: "ambiguous",
      query: rawQuery,
      match_kind: "partial_candidate",
      reason: `No exact match for "${rawQuery}"; ${partial.length} candidate resources contain that term.`,
      candidates: partial.map((r) => toCandidate(r, "Partial name/id/alias match")),
    };
  }
  return {
    status: "not_found",
    query: rawQuery,
    reason: `No canonical resource matched "${rawQuery}".`,
    suggestions: partial.map((r) => toCandidate(r, "Closest partial match")),
  };
}

/** Audit catalog records for colliding names, aliases, and shared official domains. */
export function detectIdentityCollisions(records: CatalogRecord[]): IdentityCollision[] {
  const collisions: IdentityCollision[] = [];
  const byName = new Map<string, string[]>();
  const byDomain = new Map<string, string[]>();

  for (const r of records) {
    const labels = new Set([norm(r.name), ...(r.aliases ?? []).map(norm)]);
    for (const label of labels) {
      byName.set(label, [...(byName.get(label) ?? []), r.id]);
    }
    const host = extractHostDomain(r.links.official_site);
    if (host && host !== "github.com") {
      byDomain.set(host, [...(byDomain.get(host) ?? []), r.id]);
    }
  }

  for (const [key, ids] of byName.entries()) {
    if (ids.length > 1) {
      collisions.push({
        collision_type: "name_or_alias",
        key,
        resource_ids: ids.sort(),
        safe_multi_product_org: false,
        note: "Shared display name or alias; keep distinct canonical IDs and require disambiguation.",
      });
    }
  }

  for (const [domain, ids] of byDomain.entries()) {
    if (ids.length > 1) {
      collisions.push({
        collision_type: "shared_official_domain",
        key: domain,
        resource_ids: ids.sort(),
        safe_multi_product_org: true,
        note: "Multiple distinct products share one organization domain; do not merge by domain alone.",
      });
    }
  }

  return collisions.sort(
    (a, b) => a.collision_type.localeCompare(b.collision_type) || a.key.localeCompare(b.key),
  );
}
