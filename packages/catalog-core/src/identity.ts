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

type ExternalHit = { r: CatalogRecord; reason: string };

type RecordsIndex = {
  byId: Map<string, CatalogRecord>;
  byExternalId: Map<string, ExternalHit[]>;
  byDomain: Map<string, CatalogRecord[]>;
  byExactName: Map<string, CatalogRecord[]>;
  partialKeys: { name: string; id: string; aliases: string[] }[];
};

// Lookup structures for a records array, built once and reused across
// resolveEntity calls. The cached snapshot is element-compared on every hit
// so in-place pushes/shrinks/replacements rebuild instead of going stale.
const recordsIndexCache = new WeakMap<
  CatalogRecord[],
  { index: RecordsIndex; snapshot: CatalogRecord[] }
>();

function pushToListMap<K, V>(map: Map<K, V[]>, key: K, value: V): void {
  const list = map.get(key);
  if (list) list.push(value);
  else map.set(key, [value]);
}

/** [normalized key, reason] per external id, in matchExternalId precedence order. */
function externalIdEntries(r: CatalogRecord): [string, string][] {
  const ext = r.external_ids;
  if (!ext) return [];
  const entries: [string, string][] = [];
  if (ext.purl) entries.push([norm(ext.purl), `Matched PURL ${ext.purl}`]);
  if (ext.github_repo)
    entries.push([norm(ext.github_repo), `Matched GitHub repo ${ext.github_repo}`]);
  if (ext.mcp_registry_name) {
    entries.push([
      norm(ext.mcp_registry_name),
      `Matched MCP registry name ${ext.mcp_registry_name}`,
    ]);
  }
  if (ext.wikidata_qid) {
    entries.push([norm(ext.wikidata_qid), `Matched Wikidata QID ${ext.wikidata_qid}`]);
  }
  return entries;
}

const redirectsIndexCache = new WeakMap<
  RedirectsRegistry,
  Map<string, RedirectsRegistry["redirects"][number]>
>();

function redirectsByFromId(
  redirects: RedirectsRegistry | null,
): Map<string, RedirectsRegistry["redirects"][number]> | null {
  if (!redirects) return null;
  let map = redirectsIndexCache.get(redirects);
  if (!map) {
    map = new Map();
    for (const e of redirects.redirects) {
      if (e.from_id) {
        const k = norm(e.from_id);
        if (!map.has(k)) map.set(k, e);
      }
    }
    redirectsIndexCache.set(redirects, map);
  }
  return map;
}

function recordsIndex(records: CatalogRecord[]): RecordsIndex {
  const cached = recordsIndexCache.get(records);
  if (
    cached &&
    (Object.isFrozen(records) ||
      (cached.snapshot.length === records.length &&
        cached.snapshot.every((r, i) => r === records[i])))
  ) {
    return cached.index;
  }

  // Map constructor semantics preserved: a later record with the same
  // normalized id overwrites an earlier one.
  const byId = new Map(records.map((r) => [norm(r.id), r]));
  const byExternalId = new Map<string, ExternalHit[]>();
  const byDomain = new Map<string, CatalogRecord[]>();
  const byExactName = new Map<string, CatalogRecord[]>();
  const partialKeys: RecordsIndex["partialKeys"] = [];

  for (const r of records) {
    // First external-id field (precedence order) wins per key per record,
    // matching the old per-query matchExternalId scan.
    const seenExternal = new Set<string>();
    for (const [key, reason] of externalIdEntries(r)) {
      if (seenExternal.has(key)) continue;
      seenExternal.add(key);
      pushToListMap(byExternalId, key, { r, reason });
    }

    const primaryHost = extractHostDomain(r.links.official_site);
    if (primaryHost) pushToListMap(byDomain, primaryHost, r);
    const docsHost = extractHostDomain(r.links.documentation);
    if (docsHost && docsHost !== "github.com" && docsHost !== primaryHost) {
      pushToListMap(byDomain, docsHost, r);
    }

    const exactKeys = new Set([
      norm(r.name),
      norm(r.id.split(":")[1] ?? ""),
      ...(r.aliases ?? []).map(norm),
    ]);
    for (const key of exactKeys) pushToListMap(byExactName, key, r);

    partialKeys.push({
      name: norm(r.name),
      id: norm(r.id),
      aliases: (r.aliases ?? []).map(norm),
    });
  }

  const index: RecordsIndex = { byId, byExternalId, byDomain, byExactName, partialKeys };
  recordsIndexCache.set(records, {
    index,
    snapshot: Object.isFrozen(records) ? records : [...records],
  });
  return index;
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

  const index = recordsIndex(records);
  const byId = index.byId;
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

  const redMap = redirectsByFromId(redirects);
  let red = redMap?.get(q);
  if (red) {
    const redirectedFrom = red.from_id ?? rawQuery;
    const visited = new Set<string>();
    while (red && visited.size <= 16) {
      const targetId = norm(red.to_id);
      if (visited.has(targetId)) break;
      visited.add(targetId);
      const target = byId.get(targetId);
      if (target) {
        return {
          status: "resolved",
          query: rawQuery,
          canonical_id: target.id,
          match_kind: "redirect_alias",
          redirected_from: redirectedFrom,
          confidence: "high",
          record: target,
        };
      }
      red = redMap?.get(targetId);
    }
  }

  const extHits = index.byExternalId.get(q) ?? [];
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
    const domainHits = index.byDomain.get(domainQuery) ?? [];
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

  const exactNameHits = index.byExactName.get(q) ?? [];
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

  const partial: CatalogRecord[] = [];
  for (let i = 0; i < records.length && partial.length < 6; i += 1) {
    const keys = index.partialKeys[i];
    const r = records[i];
    if (!keys || !r) continue;
    if (keys.name.includes(q) || keys.id.includes(q) || keys.aliases.some((a) => a.includes(q))) {
      partial.push(r);
    }
  }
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
      const list = byName.get(label);
      if (list) list.push(r.id);
      else byName.set(label, [r.id]);
    }
    const host = extractHostDomain(r.links.official_site);
    if (host && host !== "github.com") {
      const list = byDomain.get(host);
      if (list) list.push(r.id);
      else byDomain.set(host, [r.id]);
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
