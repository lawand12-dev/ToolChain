import type { CatalogRecord, Kind } from "@toolchain/catalog-schema";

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
  language?: string;
  platform?: string;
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
