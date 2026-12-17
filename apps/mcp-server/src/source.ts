/**
 * Backend-agnostic catalog access for the MCP tools, prompts, and resources.
 *
 * The stdio server reads a SQLite snapshot while the Vercel HTTP server reads
 * the generated JSON artifacts. Both expose the same `CatalogSource`, so the
 * tool implementations in `tools.ts` and the registrations in `register.ts`
 * are shared and cannot drift.
 */
import type { CatalogSearchResult, SearchFilters } from "@toolchain-run/catalog-core";
import { searchResourcesWithMeta } from "@toolchain-run/catalog-core";
import type {
  CatalogRecord,
  CollectionManifest,
  PlaybookRecord,
  RedirectsRegistry,
} from "@toolchain-run/catalog-schema/types";

/** The taxonomy fields the tools actually read, independent of index shape. */
export type TaxonomyEntry = {
  slug: string;
  label: string;
  description: string;
  subcategories: { slug: string; label: string }[];
};

export type CatalogSource = {
  records: CatalogRecord[];
  taxonomy: TaxonomyEntry[];
  collections: CollectionManifest[];
  playbooks: PlaybookRecord[];
  redirects: RedirectsRegistry;
  skillMarkdown: string;
  /** Resolve an alias/redirect to its canonical record ID. */
  resolveId(raw: string): { canonicalId: string; redirectedFrom: string | null };
  /** Full search with pagination metadata. */
  search(filters: SearchFilters): CatalogSearchResult;
  /** Optional O(1) lookup avoiding full-catalog materialization on SQLite backends. */
  getRecord?(id: string): CatalogRecord | undefined;
  /** Optional O(K log N) lookup by normalized keys (names, aliases, npm/pypi/cargo/purl/domain). */
  resolveByKeys?(keys: string[]): CatalogRecord[] | null;
  /** Optional indexed lookup by resource kind (e.g. `mcp_server`). */
  recordsByKind?(kind: string): CatalogRecord[];
  /** Optional O(1) total record count. */
  recordCount?(): number;
  /** Optional sorted canonical IDs without deserializing full records. */
  recordIds?(): string[];
  /** Optional (id, record_revision) pairs for O(1) snapshot fingerprinting. */
  recordRevisions?(): { id: string; record_revision: number }[];
  /** Optional subcategory counts computed directly in SQL. */
  subcategoryCounts?(): Map<string, number>;
  /** Optional latest lifecycle_checked_at day (YYYY-MM-DD). */
  latestCheckedAt?(): string;
};

export type JsonCatalogData = {
  records: CatalogRecord[];
  taxonomy: TaxonomyEntry[];
  collections: CollectionManifest[];
  playbooks: PlaybookRecord[];
  redirects: Map<string, string>;
  redirectsRegistry: RedirectsRegistry;
  skillMarkdown: string;
};

/** Build a source over the generated JSON artifacts used by the HTTP transport. */
export function jsonSource(data: JsonCatalogData): CatalogSource {
  return {
    records: data.records,
    taxonomy: data.taxonomy,
    collections: data.collections,
    playbooks: data.playbooks,
    redirects: data.redirectsRegistry,
    skillMarkdown: data.skillMarkdown,
    resolveId(raw) {
      const canonicalId = data.redirects.get(raw) ?? raw;
      return { canonicalId, redirectedFrom: canonicalId === raw ? null : raw };
    },
    search(filters) {
      return searchResourcesWithMeta(data.records, filters);
    },
  };
}
