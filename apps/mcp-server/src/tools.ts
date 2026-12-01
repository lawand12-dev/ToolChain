import type { BlueprintRequest } from "@toolchain/catalog-core";
import {
  checkVersionStatus,
  compareResources,
  prepareProjectBlueprint,
} from "@toolchain/catalog-core";
import type { Kind } from "@toolchain/catalog-schema";
import { CANONICAL_KINDS_V2 } from "@toolchain/catalog-schema";
import type { CatalogDb } from "@toolchain/catalog-store-sqlite";
import {
  allRecords,
  getCompatibilityEdges,
  getVersionSnapshot,
  resolveRedirectId,
  searchCatalogWithMeta,
  getCollection as storeGetCollection,
  getPlaybook as storeGetPlaybook,
  getResource as storeGetResource,
  listCollections as storeListCollections,
  listPlaybooks as storeListPlaybooks,
  listTaxonomy as storeListTaxonomy,
} from "@toolchain/catalog-store-sqlite";

export type SearchArgs = {
  query?: string;
  category?: string;
  subcategory?: string;
  kind?: Kind[];
  categories?: string[];
  tags?: string[];
  licenseSpdx?: string;
  compatibleWith?: string;
  limit?: number;
};

export type GetResourceOpts = {
  detail?: "summary" | "section" | "full";
  section?: string;
  softwareVersion?: string;
  installedVersion?: string;
};

/** Layer 0: Discover top-level categories, subcategories, resource counts, and kinds. */
export function listTaxonomyTool(c: CatalogDb, category?: string) {
  const tax = storeListTaxonomy(c);
  const records = allRecords(c);
  const filtered = category
    ? tax.filter((t) => t.slug.toLowerCase() === category.toLowerCase())
    : tax;

  const categories = filtered.map((cat) => {
    const catRecs = records.filter((r) => r.primary_category === cat.slug);
    return {
      slug: cat.slug,
      label: cat.label,
      description: cat.description,
      count: catRecs.length,
      subcategories: cat.subcategories.map((sub) => ({
        slug: sub.slug,
        label: sub.label,
        count: catRecs.filter((r) => r.subcategory === sub.slug).length,
      })),
    };
  });

  return {
    total_resources: records.length,
    kinds: [...CANONICAL_KINDS_V2],
    categories,
  };
}

/** Layer 1: Compact search discovery cards with hard pre-filtering. */
export function searchResources(c: CatalogDb, args: SearchArgs) {
  const limit = Math.min(args.limit ?? 5, 20);
  const result = searchCatalogWithMeta(c, {
    query: args.query,
    category: args.category,
    subcategory: args.subcategory,
    kind: args.kind,
    categories: args.categories,
    tags: args.tags,
    licenseSpdx: args.licenseSpdx,
    compatibleWith: args.compatibleWith,
    limit,
  });
  const items = result.items.map((s) => ({
    id: s.record.id,
    kind: s.record.kind,
    name: s.record.name,
    summary: s.record.summary,
    primary_category: s.record.primary_category ?? null,
    subcategory: s.record.subcategory ?? null,
    categories: s.record.categories,
    latest_stable: s.record.versions?.latest_stable ?? null,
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
  }));
  return {
    items,
    meta: {
      total: result.total,
      returned: items.length,
      has_more: result.has_more,
      query: result.query,
      ...(result.total === 0
        ? { hint: "No records matched. Try broader terms or call list_taxonomy first." }
        : {}),
    },
  };
}

/** Layer 2 / 3 / 4: Progressive resource retrieval with redirect and major-version support. */
export function getResource(c: CatalogDb, id: string, sectionOrOpts?: string | GetResourceOpts) {
  const opts: GetResourceOpts =
    typeof sectionOrOpts === "string"
      ? { detail: "section", section: sectionOrOpts }
      : (sectionOrOpts ?? {});
  const { canonicalId, redirectedFrom } = resolveRedirectId(c, id);
  const rec = storeGetResource(c, canonicalId);
  if (!rec) return { found: false as const, id, error: `not found: ${id}` };

  const availableSections = (rec._sections ?? []).map((s) => s.name);
  const queriedVersion = opts.installedVersion ?? opts.softwareVersion;
  const versionDelta = queriedVersion
    ? getVersionSnapshot(
        c,
        rec.id,
        queriedVersion.replace(/^v/i, "").split(".")[0] ?? queriedVersion,
      )
    : null;
  const versionCheck = opts.installedVersion
    ? checkVersionStatus(rec, opts.installedVersion)
    : null;

  const baseMeta = {
    found: true as const,
    id: rec.id,
    resolved_from: redirectedFrom,
    record_revision: rec.record_revision ?? 1,
    latest_stable: rec.versions?.latest_stable ?? null,
    recommended_version: rec.versions?.recommended_version ?? null,
    minimum_supported: rec.versions?.minimum_supported ?? null,
    lts: rec.versions?.lts ?? null,
    software_status: rec.software_status?.state ?? rec.lifecycle.status,
    verification_status: rec.verification?.status ?? "unknown",
    last_verified_at: rec.verification?.last_verified_at ?? rec.lifecycle.checked_at,
    content_trust: "reviewed_catalog_record" as const,
    version_check: versionCheck
      ? {
          installed_version: versionCheck.installed_version,
          installed_major: versionCheck.installed_major,
          installed_status: versionCheck.installed_status,
          upgrade_recommended: versionCheck.upgrade_recommended,
          migration_url: versionCheck.migration_url,
          docs_url: versionCheck.docs_url,
          advisory: versionCheck.advisory,
        }
      : null,
    version_snapshot: versionDelta
      ? {
          applies_to_major: versionDelta.applies_to_major,
          status: versionDelta.status,
          migration_url: versionDelta.migration_url,
          body: versionDelta.body,
        }
      : null,
  };

  if (opts.section || opts.detail === "section") {
    const wanted = opts.section ?? "";
    const found = (rec._sections ?? []).find((s) => s.name.toLowerCase() === wanted.toLowerCase());
    if (!found) {
      return {
        ...baseMeta,
        section: wanted,
        error: `no section "${wanted}"`,
        available_sections: availableSections,
      };
    }
    return {
      ...baseMeta,
      section: found.name,
      body: found.body,
      available_sections: availableSections,
      links: { documentation: rec.links.documentation ?? null },
    };
  }

  if (opts.detail === "summary") {
    return {
      ...baseMeta,
      name: rec.name,
      kind: rec.kind,
      primary_category: rec.primary_category ?? null,
      subcategory: rec.subcategory ?? null,
      summary: rec.summary,
      license: rec.license ?? null,
      pricing: rec.pricing ?? null,
      platforms: rec.profile?.platforms ?? [],
      languages: rec.profile?.languages ?? [],
      fit: rec.fit ?? {
        use_when: rec.profile?.use_when ?? [],
        avoid_when: rec.profile?.avoid_when ?? [],
        tradeoffs: rec.profile?.tradeoffs ?? [],
      },
      security: rec.security ?? null,
      unknowns: rec.unknowns ?? rec.profile?.unknowns ?? [],
      available_sections: availableSections,
      links: rec.links,
    };
  }

  return { ...baseMeta, resource: rec };
}

/** Side-by-side factual comparison for 2-5 resources. Never declares a winner. */
export function compareResourcesTool(c: CatalogDb, ids: string[], dimensions?: string[]) {
  const records = allRecords(c);
  const resolved = ids.map((raw) => resolveRedirectId(c, raw).canonicalId);
  const known = resolved.filter((id) => records.some((r) => r.id === id));
  const missing = ids.filter((_, idx) => !records.some((r) => r.id === resolved[idx]));
  const result = compareResources(records, known.slice(0, 5), dimensions);
  return { ...result, missing_ids: missing, note: "No winner is declared; the caller decides." };
}

/** Directed compatibility & relationship graph traversal. */
export function getCompatibilityTool(
  c: CatalogDb,
  id: string,
  opts: { targetId?: string; relation?: string[] } = {},
) {
  const { canonicalId, redirectedFrom } = resolveRedirectId(c, id);
  const rec = storeGetResource(c, canonicalId);
  if (!rec) return { found: false as const, id, error: `not found: ${id}` };
  const edges = getCompatibilityEdges(c, canonicalId, opts);
  return {
    found: true as const,
    id: canonicalId,
    resolved_from: redirectedFrom,
    latest_stable: rec.versions?.latest_stable ?? null,
    edges,
  };
}

/** List curated collections or fetch one collection with hydrated Layer 1 members. */
export function getCollectionTool(c: CatalogDb, slug?: string) {
  if (!slug) {
    const all = storeListCollections(c);
    return {
      total: all.length,
      collections: all.map((col) => ({
        slug: col.slug,
        title: col.title,
        collection_type: col.collection_type,
        summary: col.summary,
        member_count: col.members.length,
      })),
    };
  }
  const col = storeGetCollection(c, slug);
  if (!col) return { found: false as const, slug, error: `collection not found: ${slug}` };
  const members = col.members.map((m) => {
    const rec = storeGetResource(c, m.id);
    return {
      id: m.id,
      role: m.role,
      name: rec?.name ?? null,
      kind: rec?.kind ?? null,
      summary: rec?.summary ?? null,
      latest_stable: rec?.versions?.latest_stable ?? null,
      software_status: rec?.software_status?.state ?? rec?.lifecycle.status ?? "unknown",
    };
  });
  return { found: true as const, collection: { ...col, members } };
}

/** Deterministic project preparation blueprint across architecture layers, skills, and MCP servers. */
export function prepareProjectBlueprintTool(c: CatalogDb, request: BlueprintRequest) {
  const records = allRecords(c);
  const collections = storeListCollections(c);
  return prepareProjectBlueprint(records, collections, request);
}

/** List engineering problem playbooks or retrieve a specific playbook by slug or keyword query. */
export function getPlaybookTool(c: CatalogDb, opts: { slug?: string; query?: string } = {}) {
  if (opts.slug) {
    const pb = storeGetPlaybook(c, opts.slug);
    if (!pb)
      return { found: false as const, slug: opts.slug, error: `playbook not found: ${opts.slug}` };
    const related_resources = pb.related_resource_ids.map((rid) => {
      const rec = storeGetResource(c, rid);
      return {
        id: rid,
        name: rec?.name ?? null,
        kind: rec?.kind ?? null,
        latest_stable: rec?.versions?.latest_stable ?? null,
      };
    });
    return { found: true as const, playbook: { ...pb, related_resources } };
  }

  let list = storeListPlaybooks(c);
  if (opts.query?.trim()) {
    const q = opts.query.trim().toLowerCase();
    const tokens = q.split(/\s+/).filter(Boolean);
    list = list.filter((pb) => {
      const hay = [
        pb.slug,
        pb.title,
        pb.domain,
        pb.summary,
        ...pb.symptoms,
        ...pb.pitfalls.map((p) => `${p.title} ${p.detail}`),
        ...pb.related_resource_ids,
      ]
        .join(" ")
        .toLowerCase();
      return tokens.every((t) => hay.includes(t));
    });
  }
  return {
    total: list.length,
    playbooks: list.map((pb) => ({
      slug: pb.slug,
      title: pb.title,
      domain: pb.domain,
      summary: pb.summary,
      pitfall_count: pb.pitfalls.length,
      related_resource_ids: pb.related_resource_ids,
      last_reviewed_at: pb.last_reviewed_at,
    })),
  };
}
