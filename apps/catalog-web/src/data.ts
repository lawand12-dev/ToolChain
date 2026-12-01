import type { CatalogRecord } from "@toolchain/catalog-schema";
import type { CatalogRepository } from "@toolchain/catalog-ui";
import { StaticCatalogRepository } from "@toolchain/catalog-ui";

export const repo: CatalogRepository = new StaticCatalogRepository("/catalog.json");

export type CategorySummary = {
  slug: string;
  label: string;
  description: string;
  count: number;
  subcategories: {
    slug: string;
    label: string;
    count: number;
    resource_ids: string[];
  }[];
};

export type CategoriesIndexPayload = {
  generated_at: string;
  taxonomy_version: string;
  categories: CategorySummary[];
};

export type HydratedCollection = {
  slug: string;
  title: string;
  collection_type: "use_case" | "reference_stack";
  summary: string;
  last_reviewed_at: string;
  resolved_members: {
    id: string;
    role: string;
    name: string | null;
    kind: string | null;
    summary: string | null;
  }[];
};

let categoriesPromise: Promise<CategoriesIndexPayload> | null = null;
let collectionsPromise: Promise<HydratedCollection[]> | null = null;

export function fetchCategoriesIndex(): Promise<CategoriesIndexPayload> {
  if (!categoriesPromise) {
    categoriesPromise = fetch("/indexes/categories.json").then((res) => {
      if (!res.ok) throw new Error(`Failed to load categories index (${res.status})`);
      return res.json() as Promise<CategoriesIndexPayload>;
    });
  }
  return categoriesPromise;
}

export function fetchCollectionsIndex(): Promise<HydratedCollection[]> {
  if (!collectionsPromise) {
    collectionsPromise = fetch("/indexes/collections.json").then((res) => {
      if (!res.ok) throw new Error(`Failed to load collections index (${res.status})`);
      return res.json() as Promise<HydratedCollection[]>;
    });
  }
  return collectionsPromise;
}

export function formatKindLabel(kind: string): string {
  return kind.replace(/_/g, " ");
}

export function getRecordVersion(r: CatalogRecord): string {
  return r.versions?.latest_stable ?? "unknown";
}
