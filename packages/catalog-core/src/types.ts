import type { CatalogRecord, Kind } from "@toolchain-run/catalog-schema";

export type { CatalogRecord, Kind };

/** Search/filter input. All filters are HARD filters applied before ranking. */
export type SearchFilters = {
  query?: string;
  kind?: Kind[];
  category?: string;
  subcategory?: string;
  categories?: string[]; // OR within categories
  tags?: string[]; // AND within tags
  compatibleWith?: string;
  notCompatibleWith?: string;
  excludeKinds?: Kind[];
  excludeTags?: string[];
  excludeLicenseSpdx?: string[];
  excludePricingModels?: string[];
  excludeIds?: string[];
  /** Tracked-major status of the record's latest major must be in this set. */
  versionStatusIn?: Array<"current" | "supported" | "maintenance" | "eol" | "unknown">;
  /** Dotted-path equality over the record (e.g. "spec.read_only": true). */
  specEquals?: Record<string, unknown>;
  /**
   * Exclude records whose highest known advisory severity reaches any listed
   * level. Records with no advisory data pass (unknown ≠ clean).
   */
  excludeAdvisorySeverity?: Array<"critical" | "high" | "medium" | "low">;
  /** Attach facet counts over the query-matched candidate set to the result. */
  facets?: boolean;
  language?: string;
  platform?: string;
  ecosystem?: string;
  runtimeTarget?: string;
  hasOfficialMcp?: boolean;
  supportsWrite?: boolean;
  licenseSpdx?: string;
  pricingModel?: string;
  selfHostable?: boolean;
  openSource?: boolean;
  lifecycle?: CatalogRecord["lifecycle"]["status"][];
  limit?: number;
};

export type FitMatch = {
  matched: string[]; // human-readable reasons (never an unexplained score)
  matchedFields: string[];
};

export type ScoredRecord = {
  record: CatalogRecord;
  /** Deterministic relevance; only used for ORDERING, never shown as a score. */
  relevance: number;
  fit: FitMatch;
};

export type CompareResult = {
  ids: string[];
  records: CatalogRecord[];
  dimensions: string[];
};
