import type { CatalogRecord } from "@toolchain-run/catalog-schema";
import type { CatalogRepository } from "@toolchain-run/catalog-ui";
import { StaticCatalogRepository } from "@toolchain-run/catalog-ui";

export const repo: CatalogRepository = new StaticCatalogRepository(
  "/indexes/catalog-lite.json",
  "catalog.choices.v1",
  "/downloads/latest/redirects.json",
  "/resources-data",
);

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
  total_verified_edges?: number;
  categories: CategorySummary[];
};

export type HydratedCollection = {
  slug: string;
  title: string;
  collection_type: "use_case" | "reference_stack";
  summary: string;
  problem_statement?: string;
  architecture_notes?: string;
  tradeoffs?: string[];
  setup_order?: string[];
  last_reviewed_at: string;
  resolved_members: {
    id: string;
    role: string;
    name: string | null;
    kind: string | null;
    summary: string | null;
    icon_url?: string | null;
    icon_mode?: "light" | "dark" | "opaque" | null;
  }[];
};

export type HydratedPlaybook = {
  slug: string;
  title: string;
  domain: string;
  summary: string;
  symptoms: string[];
  pitfalls: { title: string; detail: string }[];
  recommended_patterns: string[];
  related_resource_ids: string[];
  verification_checklist: string[];
  sources: { label: string; url: string }[];
  last_reviewed_at: string;
  body: string;
  path: string;
  resolved_resources: {
    id: string;
    name: string | null;
    kind: string | null;
    summary: string | null;
    icon_url?: string | null;
    icon_mode?: "light" | "dark" | "opaque" | null;
  }[];
};

export type RelationshipEdge = {
  source_id?: string;
  target_id: string;
  relation: string;
  source_version_range?: string | null;
  target_version_range?: string | null;
  version_constraint?: string | null;
  conditions?: string | null;
  status: string;
  evidence_ids: string[];
};

export type RelationshipsGraph = Record<
  string,
  { outgoing: RelationshipEdge[]; incoming: RelationshipEdge[] }
>;

let categoriesPromise: Promise<CategoriesIndexPayload> | null = null;
let collectionsPromise: Promise<HydratedCollection[]> | null = null;
let playbooksPromise: Promise<HydratedPlaybook[]> | null = null;
let relationshipsPromise: Promise<RelationshipsGraph> | null = null;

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

export function fetchPlaybooksIndex(): Promise<HydratedPlaybook[]> {
  if (!playbooksPromise) {
    playbooksPromise = fetch("/indexes/playbooks.json").then((res) => {
      if (!res.ok) throw new Error(`Failed to load playbooks index (${res.status})`);
      return res.json() as Promise<HydratedPlaybook[]>;
    });
  }
  return playbooksPromise;
}

export function fetchRelationshipsIndex(): Promise<RelationshipsGraph> {
  if (!relationshipsPromise) {
    relationshipsPromise = fetch("/indexes/relationships.json").then((res) => {
      if (!res.ok) throw new Error(`Failed to load relationships index (${res.status})`);
      return res.json() as Promise<RelationshipsGraph>;
    });
  }
  return relationshipsPromise;
}

export function formatKindLabel(kind: string): string {
  return kind.replace(/_/g, " ");
}

export function formatPricingModel(model?: string | null): string {
  if (!model) return "Not verified";
  const labels: Record<string, string> = {
    open_source_free: "Open source (free)",
    free: "Free",
    freemium: "Freemium",
    paid: "Paid",
    usage_based: "Usage-based",
    enterprise: "Enterprise",
    unknown: "Not verified",
  };
  return labels[model] ?? model.replace(/_/g, " ");
}

export function getRecordVersion(r: CatalogRecord): string {
  return r.versions?.latest_stable ?? "unknown";
}

export function getDomainFromUrl(url?: string | null): string {
  if (!url) return "";
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}
