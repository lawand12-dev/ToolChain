/**
 * Transport-neutral MCP payload shapers.
 *
 * Kept free of `node:sqlite` and store imports so the Vercel HTTP bundle can
 * reuse them without pulling the SQLite driver into the serverless function.
 */
import type { CatalogSearchResult, ScoredRecord, SearchResultItem } from "@toolchain/catalog-core";
import { encodeCursorV2 } from "./payload";

export type DiscoveryCardDetail = "card" | "full";

/**
 * Shape one ranked record into a Layer 1 discovery card. Default "card" is
 * the slim token-light shape; "full" restores every field for callers that
 * render cards for humans.
 */
export function toDiscoveryCard(s: ScoredRecord, detail: DiscoveryCardDetail = "card") {
  const match = (s as SearchResultItem).match;
  if (detail === "card") {
    // Undefined fields serialize away, keeping the slim wire shape.
    return {
      id: s.record.id,
      kind: s.record.kind,
      name: s.record.name,
      summary: s.record.summary,
      primary_category: s.record.primary_category ?? undefined,
      latest_stable: s.record.versions?.latest_stable ?? undefined,
      license_spdx: s.record.license?.spdx ?? undefined,
      pricing_model: s.record.pricing?.model ?? "unknown",
      lifecycle_status: s.record.lifecycle.status,
      match,
      match_reasons: s.fit.matched,
      evidence_count: (s.record.evidence ?? []).length,
    };
  }
  return {
    id: s.record.id,
    kind: s.record.kind,
    name: s.record.name,
    summary: s.record.summary,
    primary_category: s.record.primary_category ?? null,
    subcategory: s.record.subcategory ?? null,
    categories: s.record.categories,
    latest_stable: s.record.versions?.latest_stable ?? null,
    match: match ?? null,
    match_reasons: s.fit.matched,
    matched_fields: s.fit.matchedFields,
    license_spdx: s.record.license?.spdx ?? null,
    license_status: s.record.license?.status ?? "unknown",
    pricing_model: s.record.pricing?.model ?? "unknown",
    lifecycle_status: s.record.lifecycle.status,
    software_status: s.record.software_status?.state ?? s.record.lifecycle.status,
    verification_status: s.record.verification?.status ?? "unknown",
    freshness: `checked ${s.record.verification?.last_verified_at ?? s.record.lifecycle.checked_at}`,
    evidence_ids: (s.record.evidence ?? []).map((e) => e.id),
    links: {
      official_site: s.record.links?.official_site ?? null,
      documentation: s.record.links?.documentation ?? null,
    },
  };
}

export type SearchPage = {
  offset?: number;
  limit?: number;
  detail?: DiscoveryCardDetail;
  cursorFilterHash?: string;
  catalogVersion?: string;
};

/**
 * Build the search payload (items + pagination metadata) shared by all transports.
 *
 * Pagination is offset-based with an opaque `next_cursor`, so an agent can walk
 * results without re-sending filters or guessing page sizes.
 */
export function buildSearchPayload(result: CatalogSearchResult, page: SearchPage = {}) {
  const offset = Math.max(0, page.offset ?? 0);
  const limit = page.limit ?? result.items.length;
  const items = result.items
    .slice(offset, offset + limit)
    .map((s) => toDiscoveryCard(s, page.detail ?? "card"));
  const nextOffset = offset + items.length;
  const hasMore = result.total > nextOffset;
  return {
    items,
    meta: {
      total: result.total,
      returned: items.length,
      offset,
      has_more: hasMore,
      next_cursor: hasMore
        ? page.cursorFilterHash && page.catalogVersion
          ? encodeCursorV2(nextOffset, page.cursorFilterHash, page.catalogVersion)
          : Buffer.from(String(nextOffset), "utf8").toString("base64url")
        : null,
      query: result.query,
      ...(result.query
        ? { match_summary: result.match_summary, weak_only: result.weak_only }
        : {}),
      ...(result.total === 0
        ? {
            hint: "No records matched. Try broader terms or call list_taxonomy first.",
            ...(result.diagnostics ? { diagnostics: result.diagnostics } : {}),
          }
        : {}),
      ...(result.facets ? { facets: result.facets } : {}),
    },
  };
}
