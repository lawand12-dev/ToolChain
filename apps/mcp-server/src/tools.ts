import { createHash } from "node:crypto";
import type {
  BlueprintRequest,
  ChangeEventKind,
  DependencyProposal,
  LicensePolicy,
  LockPinsInput,
  LockToolPin,
  ManifestInput,
  McpConfigEntry,
  NeverUseForOptions,
  PersonaView,
  PinForOptions,
  PreflightRequest,
  RepoContextFileInput,
  ToolLike,
  ToolNameServer,
  VerifyCompletionInput,
} from "@toolchain-run/catalog-core";
import {
  analyzeChangeImpact,
  analyzeStackHealth,
  auditMcpConfigs,
  auditProjectManifests,
  buildPreflightReceipt,
  buildUpgradePlan,
  COMPARE_DIMENSION_CATALOG,
  checkVersionStatus,
  compareResources,
  computeProvenanceScore,
  conflictsFor,
  contextPack,
  detectRepoContext,
  estimateStackCost,
  evaluateDependencyProposals,
  evaluateRepoFit,
  evaluateToolDecision,
  extractDecisionSignals,
  findConsolidationOpportunities,
  findDependencyPath,
  formatHumanComparisonBrief,
  generateDecisionAdr,
  getEcosystemView,
  getStackRecipe,
  getVersionDelta,
  listStackRecipes,
  maintenanceRiskFor,
  neverUseFor,
  personaCompareDimensions,
  pinFor,
  planMigration,
  preflightTask,
  prepareProjectBlueprint,
  recordEdges,
  recordFreshness,
  resolveEntity,
  revisitTriggersFor,
  selectStack,
  sliceResourceView,
  traverseCompatibilityGraph,
  verifyCompletion,
  vetMcpServer,
} from "@toolchain-run/catalog-core";
import { CANONICAL_KINDS_V2 } from "@toolchain-run/catalog-schema/kinds";
import { canonicalJson } from "@toolchain-run/catalog-schema/security";
import { satisfiesVersionRange } from "@toolchain-run/catalog-schema/semver";
import type { CatalogRecord, CollectionManifest } from "@toolchain-run/catalog-schema/types";
import { buildSearchPayload } from "./cards";
import { catalogMeta } from "./catalog-meta";
import type { CatalogSource } from "./source";

export type SearchArgs = {
  query?: string;
  category?: string;
  subcategory?: string;
  kind?: string[];
  categories?: string[];
  tags?: string[];
  licenseSpdx?: string;
  compatibleWith?: string;
  notCompatibleWith?: string;
  excludeKinds?: string[];
  excludeTags?: string[];
  excludeLicenseSpdx?: string[];
  excludePricingModels?: string[];
  excludeIds?: string[];
  versionStatusIn?: Array<"current" | "supported" | "maintenance" | "eol" | "unknown">;
  specEquals?: Record<string, unknown>;
  excludeAdvisorySeverity?: Array<"critical" | "high" | "medium" | "low">;
  facets?: boolean;
  language?: string;
  platform?: string;
  ecosystem?: string;
  runtimeTarget?: string;
  hasOfficialMcp?: boolean;
  supportsWrite?: boolean;
  pricingModel?: string;
  openSource?: boolean;
  selfHostable?: boolean;
  lifecycle?: string[];
  detail?: "card" | "full";
  limit?: number;
  offset?: number;
};

export type GetResourceOpts = {
  detail?: "summary" | "sections" | "section" | "spec" | "delta" | "decision" | "full";
  view?: PersonaView;
  knownSectionHashes?: Record<string, string>;
  section?: string;
  softwareVersion?: string;
  installedVersion?: string;
};

/** Drop null/undefined keys so payloads carry only signal. */
function dropNulls(input: Record<string, unknown>): Record<string, unknown> {
  return Object.fromEntries(
    Object.entries(input).filter(([, value]) => value !== null && value !== undefined),
  );
}

/** Statements plus the deduped evidence IDs behind them. */
function leanFit(
  source:
    | {
        use_when?: { statement: string; evidence_ids: string[] }[];
        avoid_when?: { statement: string; evidence_ids: string[] }[];
        tradeoffs?: { statement: string; evidence_ids: string[] }[];
      }
    | undefined,
) {
  const useWhen = source?.use_when ?? [];
  const avoidWhen = source?.avoid_when ?? [];
  const tradeoffs = source?.tradeoffs ?? [];
  const evidenceIds = [
    ...new Set([...useWhen, ...avoidWhen, ...tradeoffs].flatMap((item) => item.evidence_ids ?? [])),
  ];
  return {
    use_when: useWhen.map((item) => item.statement),
    avoid_when: avoidWhen.map((item) => item.statement),
    tradeoffs: tradeoffs.map((item) => item.statement),
    evidence_ids: evidenceIds,
  };
}

/** Deduped evidence references for the given records, keyed by evidence ID. */
export function evidenceRefs(source: CatalogSource, ids: string[]) {
  const refs: Record<string, { claim: string; source_url: string; observed_at: string }> = {};
  for (const id of ids) {
    const record = recordById(source, id);
    for (const item of record?.evidence ?? []) {
      refs[item.id] = {
        claim: item.claim,
        source_url: item.source_url,
        observed_at: item.observed_at,
      };
    }
  }
  return refs;
}

const FORBIDDEN_PATH_SEGMENTS = new Set(["__proto__", "constructor", "prototype"]);

/** Read a dotted dimension path (`license.spdx`) from a record. */
export function readPath(record: unknown, path: string): unknown {
  return path.split(".").reduce<unknown>((acc, key) => {
    if (
      !FORBIDDEN_PATH_SEGMENTS.has(key) &&
      acc &&
      typeof acc === "object" &&
      Object.hasOwn(acc, key)
    ) {
      return (acc as Record<string, unknown>)[key];
    }
    return null;
  }, record);
}

/** Load only the requested subset of records when backed by an indexed SQLite store. */
function subsetForIds(source: CatalogSource, ids: string[]): CatalogRecord[] {
  if (!source.getRecord) return source.records;
  const out: CatalogRecord[] = [];
  const seen = new Set<string>();
  for (const id of ids) {
    if (seen.has(id)) continue;
    seen.add(id);
    const rec = source.getRecord(id);
    if (rec) out.push(rec);
  }
  return out;
}

/** Load only candidate records matching normalized keys when backed by SQLite `resource_lookup_keys`. */
function subsetForKeys(source: CatalogSource, keys: string[]): CatalogRecord[] {
  if (!source.resolveByKeys) return source.records;
  const hits = source.resolveByKeys(keys);
  return hits === null ? source.records : hits;
}

/**
 * How much comparison this record actually supports.
 *
 * A subcategory with a single record cannot answer "X vs Y"; saying so beats
 * returning one candidate and letting the caller infer a winner.
 */
const asOfCache = new WeakMap<CatalogSource, string>();

const byIdCache = new WeakMap<CatalogSource, Map<string, CatalogRecord>>();
const subcategoryCountCache = new WeakMap<CatalogSource, Map<string, number>>();

/** O(1) record lookup cached per source; prefers lazy SQLite lookup when available. */
export function recordById(source: CatalogSource, id: string): CatalogRecord | undefined {
  if (source.getRecord) return source.getRecord(id);
  let byId = byIdCache.get(source);
  if (!byId) {
    byId = new Map(source.records.map((record) => [record.id, record]));
    byIdCache.set(source, byId);
  }
  return byId.get(id);
}

function subcategoryCounts(source: CatalogSource): Map<string, number> {
  let counts = subcategoryCountCache.get(source);
  if (!counts) {
    if (source.subcategoryCounts) {
      counts = source.subcategoryCounts();
    } else {
      counts = new Map();
      for (const record of source.records) {
        if (record.subcategory) {
          counts.set(record.subcategory, (counts.get(record.subcategory) ?? 0) + 1);
        }
      }
    }
    subcategoryCountCache.set(source, counts);
  }
  return counts;
}

/** Snapshot date = latest lifecycle check in the catalog (deterministic, cached per source). */
export function catalogAsOf(source: CatalogSource): string {
  const cached = asOfCache.get(source);
  if (cached) return cached;
  if (source.latestCheckedAt) {
    const asOf = source.latestCheckedAt();
    asOfCache.set(source, asOf);
    return asOf;
  }
  let latest = "";
  for (const r of source.records) {
    const day = (r.lifecycle?.checked_at ?? "").slice(0, 10);
    if (day > latest) latest = day;
  }
  const asOf = latest || "1970-01-01";
  asOfCache.set(source, asOf);
  return asOf;
}

export function coverageFor(source: CatalogSource, id: string, asOf?: string) {
  const record = recordById(source, id);
  const subcategory = record?.subcategory ?? null;
  const siblings = subcategory ? (subcategoryCounts(source).get(subcategory) ?? 0) : 0;
  const freshness = record ? recordFreshness(record, asOf ?? catalogAsOf(source)) : null;
  return {
    subcategory,
    records_in_subcategory: siblings,
    comparable: siblings > 1,
    last_verified_at:
      record?.verification?.last_verified_at ?? record?.lifecycle.checked_at ?? null,
    ...(freshness ? { freshness } : {}),
  };
}

/** Echo the caller's opaque state token unchanged (stateless continuity). */
export function withState<T extends Record<string, unknown>>(out: T, state?: string) {
  return state ? { ...out, state } : out;
}

function editDistance(a: string, b: string): number {
  const prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    let diag = prev[0] ?? 0;
    prev[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const tmp = prev[j] ?? 0;
      prev[j] = Math.min(
        (prev[j] ?? 0) + 1,
        (prev[j - 1] ?? 0) + 1,
        diag + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
      diag = tmp;
    }
  }
  return prev[b.length] ?? 0;
}

/** Slug near-misses for collections/playbooks: substring hits, then typo rescue. */
function suggestSlugs(slugs: string[], query: string, limit = 5): string[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const hits = slugs.filter((slug) => slug.toLowerCase().includes(q));
  if (hits.length >= limit || q.length > 64) return hits.slice(0, limit);
  const threshold = q.length >= 5 ? 2 : 1;
  const near = slugs.filter((slug) => {
    if (hits.includes(slug)) return false;
    const lowered = slug.toLowerCase();
    return (
      Math.abs(lowered.length - q.length) <= threshold && editDistance(q, lowered) <= threshold
    );
  });
  return [...hits, ...near].slice(0, limit);
}

/** Prefix/substring matches across IDs, names, and aliases (never a merge). */
export function suggestIds(source: CatalogSource, query: string, limit = 5): string[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const hits: string[] = [];
  for (const record of source.records) {
    const keys = [record.id, record.name, ...(record.aliases ?? [])];
    if (keys.some((key) => key.toLowerCase().includes(q))) hits.push(record.id);
    if (hits.length >= limit) break;
  }
  if (hits.length >= limit) return hits;
  // Typo rescue: nearest keys by edit distance, threshold scales with length.
  // Length cap: edit distance is O(|target| x |part|) per record, so an
  // unbounded unknown id would burn seconds of CPU per request (DoS).
  const target = q.split(/[:\s]+/).pop() ?? q;
  if (target.length > 64) return hits;
  const threshold = target.length >= 5 ? 2 : 1;
  const ranked: { id: string; distance: number }[] = [];
  for (const record of source.records) {
    if (hits.includes(record.id)) continue;
    const keys = [
      record.id,
      record.name.toLowerCase(),
      ...(record.aliases ?? []).map((a) => a.toLowerCase()),
    ];
    let best = Infinity;
    for (const key of keys) {
      for (const part of key.split(/[^a-z0-9]+/).filter(Boolean)) {
        // Length-difference bound: distance >= |len diff|, so parts outside
        // the threshold band can never qualify.
        if (Math.abs(part.length - target.length) > threshold) continue;
        best = Math.min(best, editDistance(target, part));
      }
    }
    if (best <= threshold) ranked.push({ id: record.id, distance: best });
  }
  ranked.sort((a, b) => a.distance - b.distance || a.id.localeCompare(b.id));
  for (const r of ranked) {
    if (hits.length >= limit) break;
    hits.push(r.id);
  }
  return hits;
}

/**
 * Layer 0: categories, subcategories, counts, and kinds.
 *
 * Default output is a routing table: slugs and counts only, with
 * subcategories as a `slug: count` map. Labels, descriptions, and the
 * subcategory label are behind `detail: "full"`, because an agent filters on
 * slugs and should not pay for prose it cannot use.
 */
export function listTaxonomyTool(
  source: CatalogSource,
  category?: string,
  detail: "compact" | "full" = "compact",
) {
  const records = source.records;
  const filtered = category
    ? source.taxonomy.filter((t) => t.slug.toLowerCase() === category.toLowerCase())
    : source.taxonomy;

  const categories = filtered.map((cat) => {
    const catRecs = records.filter((r) => r.primary_category === cat.slug);
    const subcategories = Object.fromEntries(
      cat.subcategories.map((sub) => [
        sub.slug,
        catRecs.filter((r) => r.subcategory === sub.slug).length,
      ]),
    );
    if (detail === "compact") {
      return { slug: cat.slug, count: catRecs.length, subcategories };
    }
    return {
      slug: cat.slug,
      label: cat.label,
      description: cat.description,
      count: catRecs.length,
      subcategories: cat.subcategories.map((sub) => ({
        slug: sub.slug,
        label: sub.label,
        count: subcategories[sub.slug] ?? 0,
      })),
    };
  });

  return {
    total_resources: records.length,
    kinds: [...CANONICAL_KINDS_V2],
    categories,
  };
}

/** Short hash of the filter material a cursor is bound to (limit/offset/detail excluded). */
export function searchFilterHash(args: SearchArgs): string {
  const material = {
    query: args.query ?? null,
    category: args.category ?? null,
    subcategory: args.subcategory ?? null,
    kind: args.kind ?? null,
    categories: args.categories ?? null,
    tags: args.tags ?? null,
    licenseSpdx: args.licenseSpdx ?? null,
    compatibleWith: args.compatibleWith ?? null,
    notCompatibleWith: args.notCompatibleWith ?? null,
    excludeKinds: args.excludeKinds ?? null,
    excludeTags: args.excludeTags ?? null,
    excludeLicenseSpdx: args.excludeLicenseSpdx ?? null,
    excludePricingModels: args.excludePricingModels ?? null,
    excludeIds: args.excludeIds ?? null,
    versionStatusIn: args.versionStatusIn ?? null,
    specEquals: args.specEquals ?? null,
    excludeAdvisorySeverity: args.excludeAdvisorySeverity ?? null,
    language: args.language ?? null,
    platform: args.platform ?? null,
    ecosystem: args.ecosystem ?? null,
    runtimeTarget: args.runtimeTarget ?? null,
    hasOfficialMcp: args.hasOfficialMcp ?? null,
    supportsWrite: args.supportsWrite ?? null,
    pricingModel: args.pricingModel ?? null,
    openSource: args.openSource ?? null,
    selfHostable: args.selfHostable ?? null,
    lifecycle: args.lifecycle ?? null,
  };
  return createHash("sha256").update(canonicalJson(material)).digest("hex").slice(0, 16);
}

/** Layer 1: Compact search discovery cards with hard pre-filtering. */
export function searchResources(source: CatalogSource, args: SearchArgs) {
  const limit = Math.min(args.limit ?? 5, 20);
  const offset = Math.max(0, Math.trunc(args.offset ?? 0));
  const result = source.search({
    query: args.query,
    category: args.category,
    subcategory: args.subcategory,
    kind: args.kind as never,
    categories: args.categories,
    tags: args.tags,
    licenseSpdx: args.licenseSpdx,
    compatibleWith: args.compatibleWith,
    notCompatibleWith: args.notCompatibleWith,
    excludeKinds: args.excludeKinds as never,
    excludeTags: args.excludeTags,
    excludeLicenseSpdx: args.excludeLicenseSpdx,
    excludePricingModels: args.excludePricingModels,
    excludeIds: args.excludeIds,
    versionStatusIn: args.versionStatusIn,
    specEquals: args.specEquals,
    excludeAdvisorySeverity: args.excludeAdvisorySeverity,
    facets: args.facets,
    language: args.language,
    platform: args.platform,
    ecosystem: args.ecosystem,
    runtimeTarget: args.runtimeTarget,
    hasOfficialMcp: args.hasOfficialMcp,
    supportsWrite: args.supportsWrite,
    pricingModel: args.pricingModel,
    openSource: args.openSource,
    selfHostable: args.selfHostable,
    lifecycle: args.lifecycle as never,
    limit: offset + limit,
  });
  return buildSearchPayload(result, {
    offset,
    limit,
    detail: args.detail,
    cursorFilterHash: searchFilterHash(args),
    catalogVersion: catalogMeta(source).version,
  });
}

export type GetDocsHandoffOptions = {
  installed_versions?: Record<string, string>;
  installedVersions?: Record<string, string>;
};

function installedVersionsMap(
  opts: GetDocsHandoffOptions | Record<string, string>,
): Record<string, string> {
  const wrapped = opts as GetDocsHandoffOptions;
  if (wrapped.installed_versions) return wrapped.installed_versions;
  if (wrapped.installedVersions) return wrapped.installedVersions;
  // Bare map form: getDocsHandoffTool(source, ids, { "lib:x": "1.2.3" }).
  return opts as Record<string, string>;
}

/**
 * Context7 handoff bundle: everything needed for a follow-up version-scoped
 * docs lookup per record, in one call. Missing ids land in missing_ids;
 * records without a context7_id get an explicit null (docs URL fallback)
 * plus an additive CONTEXT7_ID_MISSING error with a resolve next_action.
 * `version_for_context7` is the query-ready version (installed/lock pin if
 * supplied, else recommended, else latest stable, else null = latest),
 * passed to Context7 as a separate `version` arg in `next_call`.
 */
export function getDocsHandoffTool(
  source: CatalogSource,
  ids: string[],
  opts: GetDocsHandoffOptions | Record<string, string> = {},
) {
  const installed = installedVersionsMap(opts);
  const requested = ids.slice(0, 10);
  const items = requested.map((raw) => {
    const { canonicalId, redirectedFrom } = source.resolveId(raw);
    const rec = recordById(source, canonicalId) ?? null;
    if (!rec)
      return {
        id: raw,
        found: false as const,
        error_code: "RESOURCE_NOT_FOUND" as const,
        error: `not found: ${raw}`,
        did_you_mean: suggestIds(source, raw),
        next_actions: [{ tool: "search_resources", args: { query: raw, limit: 5 } }],
      };
    const latestMajor = rec.versions?.latest_stable
      ? rec.versions.latest_stable.replace(/^v/i, "").split(".")[0]
      : null;
    const tracked = rec.versions?.tracked_majors ?? [];
    const latestStatus = tracked.find((m) => m.major === latestMajor)?.status ?? null;
    const context7Id = rec.external_ids?.context7_id ?? null;
    const context7IdKind: "website" | "llmstxt" | "github" | "unknown" = !context7Id
      ? "unknown"
      : context7Id.startsWith("/websites/")
        ? "website"
        : context7Id.includes("llmstxt")
          ? "llmstxt"
          : context7Id.startsWith("/")
            ? "github"
            : "unknown";
    const installedRaw = installed[rec.id] ?? installed[raw];
    const versionForContext7 =
      (typeof installedRaw === "string" && installedRaw.trim() ? installedRaw.trim() : null) ??
      rec.versions?.recommended_version ??
      rec.versions?.latest_stable ??
      null;
    const resolveCall = {
      tool: "resolve-library-id",
      args: { libraryName: rec.name },
    };
    const base = {
      id: rec.id,
      found: true as const,
      resolved_from: redirectedFrom,
      context7_id: context7Id,
      context7_id_kind: context7IdKind,
      documentation_url: rec.links.documentation ?? null,
      latest_stable: rec.versions?.latest_stable ?? null,
      recommended_version: rec.versions?.recommended_version ?? null,
      latest_major_status: latestStatus,
      version_for_context7: versionForContext7,
      next_call: context7Id
        ? {
            tool: "query-docs",
            args: {
              libraryId: context7Id,
              ...(versionForContext7 !== null ? { version: versionForContext7 } : {}),
            },
          }
        : resolveCall,
    };
    if (context7Id) return base;
    return {
      ...base,
      error: {
        code: "CONTEXT7_ID_MISSING",
        message: `${rec.name} (${rec.id}) has no context7_id in the catalog; resolve it before querying docs.`,
        retryable: false,
        next_action: resolveCall,
      },
    };
  });
  return {
    count: items.length,
    missing_ids: items.filter((i) => !i.found).map((i) => i.id),
    items,
  };
}

/** Layer 2 / 3 / 4: Progressive resource retrieval with redirect and major-version support. */
export function getResource(
  source: CatalogSource,
  id: string,
  sectionOrOpts?: string | GetResourceOpts,
) {
  const opts: GetResourceOpts =
    typeof sectionOrOpts === "string"
      ? { detail: "section", section: sectionOrOpts }
      : (sectionOrOpts ?? {});
  const { canonicalId, redirectedFrom } = source.resolveId(id);
  const rec = recordById(source, canonicalId) ?? null;
  if (!rec) {
    return {
      found: false as const,
      id,
      error_code: "RESOURCE_NOT_FOUND" as const,
      error: `not found: ${id}`,
      did_you_mean: suggestIds(source, id),
      next_actions: [{ tool: "search_resources", args: { query: id, limit: 5 } }],
    };
  }

  const availableSections = (rec._sections ?? []).map((s) => s.name);
  const queriedVersion = opts.installedVersion ?? opts.softwareVersion;
  const major = queriedVersion?.replace(/^v/i, "").split(".")[0];
  const versionDelta = major
    ? ((rec._version_snapshots ?? []).find((s) => s.applies_to_major === major) ?? null)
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
      const section = availableSections.find((name) =>
        name.toLowerCase().includes(wanted.toLowerCase()),
      );
      return {
        ...baseMeta,
        section: wanted,
        error_code: "SECTION_NOT_FOUND" as const,
        error: `no section "${wanted}"`,
        did_you_mean: section ? [section] : [],
        available_sections: availableSections,
        next_actions: section ? [{ tool: "get_resource", args: { id: rec.id, section } }] : [],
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

  if (opts.detail === "sections") {
    return {
      ...baseMeta,
      sections: (rec._sections ?? []).map((item) => {
        const firstSentence = item.body
          .replace(/^#+.*$/gm, "")
          .replace(/\s+/g, " ")
          .trim()
          .split(/(?<=\.)\s/)[0];
        return {
          name: item.name,
          hint: (firstSentence ?? "").slice(0, 120),
        };
      }),
    };
  }

  if (opts.detail === "spec") {
    return {
      ...baseMeta,
      name: rec.name,
      kind: rec.kind,
      spec: rec.spec ?? null,
      external_ids: dropNulls((rec.external_ids ?? {}) as Record<string, unknown>),
      tracked_majors: rec.versions?.tracked_majors ?? [],
      relationships: (rec.relationships ?? []).map((e) => ({
        target_id: e.target_id,
        relation: e.relation,
        status: e.status,
        version_constraint: e.version_constraint ?? null,
      })),
      links: { documentation: rec.links.documentation ?? null },
    };
  }

  if (opts.detail === "delta") {
    const known = opts.knownSectionHashes ?? {};
    const sectionHashes: Record<string, string> = {};
    const changed: { name: string; body: string; sha256: string }[] = [];
    const unchanged: string[] = [];
    for (const item of rec._sections ?? []) {
      const sha256 = createHash("sha256").update(item.body, "utf8").digest("hex");
      sectionHashes[item.name] = sha256;
      if (known[item.name] === sha256) unchanged.push(item.name);
      else changed.push({ name: item.name, body: item.body, sha256 });
    }
    return {
      ...baseMeta,
      changed_sections: changed,
      unchanged_sections: unchanged,
      section_hashes: sectionHashes,
    };
  }

  if (opts.view) {
    return {
      ...baseMeta,
      view: opts.view,
      data: sliceResourceView(rec, opts.view),
      available_sections: availableSections,
    };
  }

  if (opts.detail === "decision") {
    const dossier = evaluateToolDecision(source.records, rec.id);
    return {
      ...baseMeta,
      dossier,
      available_sections: availableSections,
    };
  }

  if (opts.detail !== "full") {
    return {
      ...baseMeta,
      name: rec.name,
      kind: rec.kind,
      primary_category: rec.primary_category ?? null,
      subcategory: rec.subcategory ?? null,
      summary: rec.summary,
      ...(rec.external_ids?.context7_id ? { context7_id: rec.external_ids.context7_id } : {}),
      license: rec.license ?? null,
      pricing: rec.pricing ?? null,
      platforms: rec.profile?.platforms ?? [],
      languages: rec.profile?.languages ?? [],
      fit: leanFit(rec.fit ?? rec.profile),
      security: rec.security ? dropNulls(rec.security as Record<string, unknown>) : null,
      evidence_ids: (rec.evidence ?? []).map((item) => item.id),
      unknowns: rec.unknowns ?? rec.profile?.unknowns ?? [],
      available_sections: availableSections,
      coverage: coverageFor(source, rec.id),
      links: dropNulls(rec.links as Record<string, unknown>),
    };
  }

  return { ...baseMeta, resource: rec };
}

/**
 * Batch fetch: resolve and summarize several resources in one call.
 * Saves one round trip per candidate, which is the dominant agent cost.
 */
export function getResources(
  source: CatalogSource,
  ids: string[],
  opts: {
    detail?: "summary" | "sections" | "section" | "spec" | "delta" | "decision" | "full";
    section?: string;
    knownSectionHashes?: Record<string, string>;
    includeEvidence?: boolean;
    state?: string;
  } = {},
) {
  const requested = ids.slice(0, 10);
  const detail = opts.detail ?? "summary";
  const items = requested.map((id) =>
    getResource(source, id, {
      detail,
      section: opts.section,
      knownSectionHashes: opts.knownSectionHashes,
    }),
  );
  const resolvedIds = items.flatMap((item) => (item.found === true ? [item.id] : []));
  return withState(
    {
      count: items.length,
      missing_ids: items.filter((item) => item.found === false).map((item) => item.id),
      items,
      ...(opts.includeEvidence ? { evidence: evidenceRefs(source, resolvedIds) } : {}),
    },
    opts.state,
  );
}

const IDENTITY_DIMENSIONS = new Set(["name", "kind", "primary_category"]);

/**
 * Side-by-side factual comparison for 2-5 resources. Never declares a winner.
 *
 * Returned as a dimension-by-resource matrix instead of full records: the
 * dimension name appears once, and prose (`_body`, `_sections`, evidence
 * bodies) never ships. Comparison needs facts, not documentation.
 */
export function compareResourcesTool(
  source: CatalogSource,
  ids: string[],
  dimensions?: string[],
  opts: { format?: "json" | "human"; view?: PersonaView; repoFiles?: RepoContextFileInput[] } = {},
) {
  const resolved = ids.map((raw) => source.resolveId(raw).canonicalId);
  const fetched = resolved.map((id) => recordById(source, id));
  const known = resolved.filter((_, idx) => fetched[idx] !== undefined);
  const missing = ids.filter((_, idx) => fetched[idx] === undefined);
  const subset = fetched.filter((r): r is CatalogRecord => r !== undefined);
  const effectiveDimensions =
    dimensions ?? (opts.view ? personaCompareDimensions(opts.view) : undefined);
  const result = compareResources(subset, known.slice(0, 5), effectiveDimensions);
  if (dimensions && !(dimensions.length === 1 && dimensions[0] === "auto")) {
    const allowed = new Set<string>([
      ...COMPARE_DIMENSION_CATALOG.defaults,
      ...new Set(
        result.records.flatMap((r) =>
          Object.hasOwn(COMPARE_DIMENSION_CATALOG.kind_extras, r.kind)
            ? (COMPARE_DIMENSION_CATALOG.kind_extras[r.kind] ?? [])
            : [],
        ),
      ),
    ]);
    const unknown = dimensions.filter(
      (d) =>
        d !== "auto" &&
        !allowed.has(d) &&
        !result.records.some((record) => {
          const v = readPath(record, d);
          return v !== undefined && v !== null;
        }),
    );
    if (unknown.length > 0) {
      return {
        error_code: "UNKNOWN_DIMENSION" as const,
        unknown_dimensions: unknown,
        available_dimensions: [...allowed],
        ids: result.ids,
        identity: [],
        dimensions: [],
        matrix: {} as Record<string, unknown[]>,
        missing_ids: missing,
        note: "Unknown dimensions are not returned as empty columns; retry with available_dimensions.",
      };
    }
  }
  const matrix: Record<string, unknown[]> = {};
  for (const dimension of result.dimensions) {
    if (IDENTITY_DIMENSIONS.has(dimension)) continue;
    matrix[dimension] = result.records.map((record) => readPath(record, dimension) ?? null);
  }
  const thin = result.records
    .map((record) => ({ id: record.id, ...coverageFor(source, record.id) }))
    .filter((item) => !item.comparable);
  // Known-price summary only: tier prices verbatim, never estimated.
  const costLines = result.records.flatMap((record) =>
    (record.pricing?.tiers ?? []).map((tier) => ({
      id: record.id,
      tier: tier.name,
      price_usd_month: tier.price_usd_month ?? null,
    })),
  );
  const knownMonthlyMin = result.records.reduce((sum, record) => {
    const prices = (record.pricing?.tiers ?? [])
      .map((t) => t.price_usd_month)
      .filter((v): v is number => typeof v === "number");
    return prices.length > 0 ? sum + Math.min(...prices) : sum;
  }, 0);
  return {
    ids: result.ids,
    ...(opts.view ? { view: opts.view } : {}),
    identity: result.records.map((record) => ({
      id: record.id,
      name: record.name,
      kind: record.kind,
    })),
    dimensions: result.dimensions,
    matrix,
    missing_ids: missing,
    cost_summary: {
      lines: costLines,
      known_monthly_min_usd: costLines.length > 0 ? knownMonthlyMin : null,
      unknown_cost_ids: result.records
        .filter((r) => !(r.pricing?.tiers && r.pricing.tiers.length > 0))
        .map((r) => r.id),
      note: "Known tier prices only; unpriced and usage-based records stay unknown, never estimated.",
    },
    maintenance_risk: result.records.map((record) => ({
      id: record.id,
      risk: maintenanceRiskFor(record),
      verification_status: record.verification?.status ?? null,
      last_verified_at: record.verification?.last_verified_at ?? null,
    })),
    revisit_triggers: revisitTriggersFor(result.records),
    decision_signals: result.records.map((record) => ({
      id: record.id,
      ...extractDecisionSignals(record),
    })),
    ...(thin.length > 0 ? { thin_coverage: thin } : {}),
    ...(opts.repoFiles && opts.repoFiles.length > 0
      ? (() => {
          const repoContext = detectRepoContext(source.records, opts.repoFiles);
          return {
            repo_context: repoContext,
            repo_fit: evaluateRepoFit(source.records, result.ids, repoContext),
            consolidation_opportunities: findConsolidationOpportunities(
              source.records,
              result.ids,
              repoContext.existing_ids,
            ),
          };
        })()
      : {}),
    ...(opts.format === "human"
      ? { human_brief: formatHumanComparisonBrief(source.records, result.ids) }
      : {}),
    note: "No winner is declared; the caller decides. Values are aligned with `ids`.",
  };
}

/** Ecosystem-scoped tool map grouped by architecture layer with strict boundaries. */
export function getEcosystemTool(
  source: CatalogSource,
  ecosystem: string,
  opts: { includePolyglot?: boolean; limitPerLayer?: number } = {},
) {
  const view = getEcosystemView(source.records, ecosystem, opts);
  if (!view) {
    return {
      found: false as const,
      ecosystem,
      error_code: "RESOURCE_NOT_FOUND" as const,
      error: `unknown ecosystem: ${ecosystem}`,
      note: "Pass a canonical ecosystem such as rust, javascript-typescript, python, go, jvm, dotnet, swift, kotlin, dart-flutter, php, ruby, c-cpp, or polyglot.",
    };
  }
  return { found: true as const, ...view };
}

const COMPAT_RELATION_PRIORITY: Record<string, number> = {
  incompatible_with: 0,
  requires: 1,
  controlled_by_mcp: 2,
  automated_by_cli: 3,
  documented_by_skill: 4,
  alternative_to: 5,
  migrates_from: 6,
  supersedes: 7,
  replaces: 8,
  belongs_to_ecosystem: 9,
  integrates_with: 10,
  works_with: 11,
};

const DEFAULT_COMPAT_EDGE_LIMIT = 15;
const MAX_COMPAT_EDGE_LIMIT = 100;

/** Directed compatibility, multi-hop traversal, shortest path, and change-impact analysis. */
export function getCompatibilityTool(
  source: CatalogSource,
  id: string,
  opts: {
    targetId?: string;
    relation?: string[];
    depth?: number;
    limit?: number;
    pathTo?: string;
    impactEvent?: {
      event_kind: ChangeEventKind;
      from_version?: string;
      to_version?: string;
      advisory_id?: string;
      summary?: string;
    };
  } = {},
) {
  const { canonicalId, redirectedFrom } = source.resolveId(id);
  const rec = recordById(source, canonicalId);
  if (!rec)
    return {
      found: false as const,
      id,
      error_code: "RESOURCE_NOT_FOUND" as const,
      error: `not found: ${id}`,
      did_you_mean: suggestIds(source, id),
      next_actions: [{ tool: "search_resources", args: { query: id, limit: 5 } }],
    };

  if (opts.impactEvent) {
    const impact = analyzeChangeImpact(source.records, source.collections, source.playbooks, [], {
      resource_id: canonicalId,
      event_kind: opts.impactEvent.event_kind,
      from_version: opts.impactEvent.from_version ?? null,
      to_version: opts.impactEvent.to_version ?? null,
      advisory_id: opts.impactEvent.advisory_id ?? null,
      summary: opts.impactEvent.summary ?? `Impact check for ${canonicalId}`,
    });
    return {
      found: true as const,
      id: canonicalId,
      resolved_from: redirectedFrom,
      latest_stable: rec.versions?.latest_stable ?? null,
      impact,
    };
  }

  if (opts.pathTo) {
    const targetId = source.resolveId(opts.pathTo).canonicalId;
    const hops = findDependencyPath(
      source.records,
      canonicalId,
      targetId,
      Math.min(6, Math.max(1, opts.depth ?? 4)),
    );
    return {
      found: true as const,
      id: canonicalId,
      resolved_from: redirectedFrom,
      target_id: targetId,
      path_found: hops !== null,
      hops: hops ?? [],
    };
  }

  const maxDepth = Math.min(4, Math.max(1, opts.depth ?? 1));
  if (maxDepth > 1 && !opts.targetId) {
    const traversal = traverseCompatibilityGraph(source.records, canonicalId, {
      maxDepth,
      relations: opts.relation as never,
    });
    return {
      found: true as const,
      id: canonicalId,
      resolved_from: redirectedFrom,
      latest_stable: rec.versions?.latest_stable ?? null,
      traversal,
    };
  }

  const outgoing = recordEdges(rec).map((edge) => ({
    direction: "outgoing" as const,
    source_id: rec.id,
    ...edge,
  }));
  const incoming = source.records.flatMap((other) =>
    recordEdges(other)
      .filter((edge) => edge.target_id === rec.id)
      .map((edge) => ({ direction: "incoming" as const, source_id: other.id, ...edge })),
  );

  let edges = [...outgoing, ...incoming];
  if (opts.targetId) {
    const target = source.resolveId(opts.targetId).canonicalId;
    edges = edges.filter((edge) =>
      edge.direction === "outgoing" ? edge.target_id === target : edge.source_id === target,
    );
  }
  if (opts.relation?.length) {
    const allowed = new Set(opts.relation);
    edges = edges.filter((edge) => allowed.has(edge.relation));
  }

  edges.sort((a, b) => {
    const prioA = COMPAT_RELATION_PRIORITY[a.relation] ?? 99;
    const prioB = COMPAT_RELATION_PRIORITY[b.relation] ?? 99;
    if (prioA !== prioB) return prioA - prioB;
    if (a.direction !== b.direction) return a.direction === "outgoing" ? -1 : 1;
    if (a.status !== b.status)
      return a.status === "verified" ? -1 : b.status === "verified" ? 1 : 0;
    return (
      a.target_id.localeCompare(b.target_id) ||
      a.source_id.localeCompare(b.source_id) ||
      a.relation.localeCompare(b.relation)
    );
  });

  const groupedCounts: Record<string, number> = {};
  for (const edge of edges) {
    groupedCounts[edge.relation] = (groupedCounts[edge.relation] ?? 0) + 1;
  }

  const totalEdges = edges.length;
  const effectiveLimit = opts.targetId
    ? totalEdges
    : Math.max(
        1,
        Math.min(MAX_COMPAT_EDGE_LIMIT, Math.trunc(opts.limit ?? DEFAULT_COMPAT_EDGE_LIMIT)),
      );
  const boundedEdges = opts.targetId ? edges : edges.slice(0, effectiveLimit);
  const truncatedEdges = boundedEdges.length < totalEdges;

  const conflicts = conflictsFor(source.records, canonicalId);

  return {
    found: true as const,
    id: canonicalId,
    resolved_from: redirectedFrom,
    latest_stable: rec.versions?.latest_stable ?? null,
    total_edges: totalEdges,
    returned_edges: boundedEdges.length,
    ...(truncatedEdges ? { truncated_edges: true as const } : {}),
    grouped_counts: groupedCounts,
    edges: boundedEdges,
    ...(conflicts.length > 0 ? { conflicts } : {}),
  };
}

const POSITIVE_COMPATIBILITY_RELATIONS = new Set([
  "works_with",
  "integrates_with",
  "requires",
  "alternative_to",
]);

/**
 * Binary compatibility verdict for one pair of resources.
 *
 * Wraps `getCompatibilityTool` with a target filter instead of re-deriving
 * edges, so both tools read the same graph. `compatible` is `null` when the
 * catalog has no direct edge for the pair (unknown, not incompatible), when
 * the only edge relation carries no verdict (`replaces`, `supersedes`), or
 * when a supplied edge's version ranges do not apply to the checked versions.
 * Versions default to each record's `latest_stable`, matching the stack audit.
 */
export function checkCompatibilityTool(
  source: CatalogSource,
  aId: string,
  bId: string,
  opts: { aVersion?: string; bVersion?: string } = {},
) {
  const a = source.resolveId(aId);
  const b = source.resolveId(bId);
  const recA = recordById(source, a.canonicalId);
  const recB = recordById(source, b.canonicalId);
  const checkedVersions = {
    a: opts.aVersion ?? recA?.versions?.latest_stable ?? null,
    b: opts.bVersion ?? recB?.versions?.latest_stable ?? null,
  };
  if (!recA || !recB) {
    const missing = [...(!recA ? [aId] : []), ...(!recB ? [bId] : [])];
    return {
      found: false as const,
      error_code: "RESOURCE_NOT_FOUND" as const,
      a_id: a.canonicalId,
      b_id: b.canonicalId,
      compatible: null,
      relation: null,
      edges: [],
      checked_versions: checkedVersions,
      missing_ids: missing,
      reason: `unknown resource: ${missing.join(", ")}`,
      error: `not found: ${missing.join(", ")}`,
      did_you_mean: [...new Set(missing.flatMap((id) => suggestIds(source, id)))],
      next_actions: missing.map((id) => ({
        tool: "search_resources",
        args: { query: id, limit: 5 },
      })),
    };
  }

  const out = getCompatibilityTool(source, a.canonicalId, { targetId: b.canonicalId });
  const rawEdges = out.found && "edges" in out && out.edges ? out.edges : [];
  const edges = rawEdges.map((edge) => {
    const isOutgoing = edge.direction === "outgoing";
    const sourceRange = edge.source_version_range ?? edge.version_constraint ?? null;
    const targetRange = edge.target_version_range ?? null;
    const sourceStatus = sourceRange
      ? satisfiesVersionRange(isOutgoing ? checkedVersions.a : checkedVersions.b, sourceRange)
      : "satisfied";
    const targetStatus = targetRange
      ? satisfiesVersionRange(isOutgoing ? checkedVersions.b : checkedVersions.a, targetRange)
      : "satisfied";
    const status =
      sourceStatus === "violated" || targetStatus === "violated"
        ? "violated"
        : sourceStatus === "unknown" || targetStatus === "unknown"
          ? "unknown"
          : "satisfied";
    return {
      ...edge,
      version_check: {
        source_range: sourceRange,
        target_range: targetRange,
        source_status: sourceStatus,
        target_status: targetStatus,
        status,
      },
    };
  });
  const pairConflicts = conflictsFor(source.records, a.canonicalId).filter(
    (conflict) =>
      (conflict.a === a.canonicalId && conflict.b === b.canonicalId) ||
      (conflict.a === b.canonicalId && conflict.b === a.canonicalId),
  );
  const base = {
    found: true as const,
    a_id: a.canonicalId,
    b_id: b.canonicalId,
    ...(a.redirectedFrom ? { resolved_from_a: a.redirectedFrom } : {}),
    ...(b.redirectedFrom ? { resolved_from_b: b.redirectedFrom } : {}),
    checked_versions: checkedVersions,
    edges,
    ...(pairConflicts.length > 0 ? { conflicts: pairConflicts } : {}),
  };

  if (edges.length === 0) {
    return {
      ...base,
      compatible: null,
      relation: null,
      reason: `no direct edge between ${a.canonicalId} and ${b.canonicalId}`,
    };
  }

  const applicable = edges.filter((edge) => edge.version_check.status !== "violated");
  const incompatible = applicable.find((edge) => edge.relation === "incompatible_with");
  if (incompatible) {
    return {
      ...base,
      compatible: false,
      relation: incompatible.relation,
      reason: `${a.canonicalId} is marked incompatible_with ${b.canonicalId}`,
    };
  }
  const positive = applicable.find((edge) => POSITIVE_COMPATIBILITY_RELATIONS.has(edge.relation));
  if (positive) {
    return {
      ...base,
      compatible: true,
      relation: positive.relation,
      reason: `${a.canonicalId} ${positive.relation} ${b.canonicalId}`,
    };
  }
  if (applicable.length > 0) {
    const [edge] = applicable;
    return {
      ...base,
      compatible: null,
      relation: edge?.relation ?? null,
      reason: `direct edge relation "${edge?.relation}" is not a compatibility verdict`,
    };
  }

  const violatedPositive = edges.find(
    (edge) =>
      edge.version_check.status === "violated" &&
      POSITIVE_COMPATIBILITY_RELATIONS.has(edge.relation),
  );
  if (violatedPositive) {
    return {
      ...base,
      compatible: false,
      relation: violatedPositive.relation,
      reason: `checked versions violate the ${violatedPositive.relation} range for ${a.canonicalId} and ${b.canonicalId}`,
    };
  }
  const [firstEdge] = edges;
  return {
    ...base,
    compatible: null,
    relation: firstEdge?.relation ?? null,
    reason: "direct edge does not apply to the checked versions",
  };
}

/**
 * Diff a cached snapshot against the current catalog.
 *
 * The version hash answers "did anything change"; known revisions answer
 * "what changed" without refetching the whole catalog.
 */
export function changesSinceTool(
  source: CatalogSource,
  opts: { since: string; knownRevisions?: Record<string, number> },
) {
  const catalog = catalogMeta(source);
  if (opts.since === catalog.version) {
    return { changed: false as const, catalog };
  }
  if (!opts.knownRevisions) {
    return {
      changed: true as const,
      catalog,
      hint: "Pass known_revisions (id to record_revision from cached payloads) to get the changed IDs.",
    };
  }
  const revisionPairs = source.recordRevisions
    ? source.recordRevisions()
    : source.records.map((record) => ({
        id: record.id,
        record_revision: record.record_revision ?? 1,
      }));
  const current = new Map(revisionPairs.map((pair) => [pair.id, pair.record_revision]));
  const changed: string[] = [];
  for (const [id, revision] of Object.entries(opts.knownRevisions)) {
    const now = current.get(id);
    if (now === undefined) continue;
    if (now !== revision) changed.push(id);
  }
  const known = new Set(Object.keys(opts.knownRevisions));
  const added = [...current.keys()].filter((id) => !known.has(id)).sort();
  const removed = [...known].filter((id) => !current.has(id)).sort();
  const recordChanges = changed.length + added.length + removed.length;
  return {
    changed: true as const,
    catalog,
    changed_ids: changed.sort(),
    added_ids: added,
    removed_ids: removed,
    ...(recordChanges === 0
      ? {
          other_changes: true as const,
          note: "Records are unchanged; collections or playbooks moved.",
        }
      : {}),
  };
}

/** List curated collections or fetch one collection with hydrated Layer 1 members. */
export function getCollectionTool(source: CatalogSource, slug?: string) {
  if (!slug) {
    return {
      total: source.collections.length,
      collections: source.collections.map((col) => ({
        slug: col.slug,
        title: col.title,
        collection_type: col.collection_type,
        summary: col.summary,
        member_count: col.members.length,
      })),
    };
  }
  const col = source.collections.find((candidate) => candidate.slug === slug);
  if (!col)
    return {
      found: false as const,
      slug,
      error_code: "RESOURCE_NOT_FOUND" as const,
      error: `collection not found: ${slug}`,
      did_you_mean: suggestSlugs(
        source.collections.map((candidate) => candidate.slug),
        slug,
      ),
      next_actions: [{ tool: "get_collection", args: {} }],
    };
  const members = col.members.map((member) => {
    const rec = recordById(source, member.id);
    return {
      id: member.id,
      role: member.role,
      name: rec?.name ?? null,
      kind: rec?.kind ?? null,
      summary: rec?.summary ?? null,
      latest_stable: rec?.versions?.latest_stable ?? null,
      software_status: rec?.software_status?.state ?? rec?.lifecycle.status ?? "unknown",
    };
  });
  // The web build adds `resolved_members` to collections.json; the MCP payload
  // hydrates members itself, so drop the web-only field to keep transports equal.
  const { resolved_members: _ignored, ...manifest } = col as CollectionManifest & {
    resolved_members?: unknown;
  };
  return { found: true as const, collection: { ...manifest, members } };
}

/** Deterministic project preparation blueprint across architecture layers, skills, and MCP servers. */
export function prepareProjectBlueprintTool(source: CatalogSource, request: BlueprintRequest) {
  return prepareProjectBlueprint(source.records, source.collections, request);
}

/** Deterministically pick one candidate per architecture layer for stated constraints. */
export function selectStackTool(
  source: CatalogSource,
  request: BlueprintRequest,
  opts: { state?: string; detail?: "brief" | "full"; repoFiles?: RepoContextFileInput[] } = {},
) {
  const repoContext =
    opts.repoFiles && opts.repoFiles.length > 0
      ? detectRepoContext(source.records, opts.repoFiles)
      : null;
  const effectiveRequest: BlueprintRequest = repoContext
    ? {
        ...request,
        languages: [...new Set([...(request.languages ?? []), ...repoContext.languages])],
        existing_stack: [
          ...new Set([...(request.existing_stack ?? []), ...repoContext.existing_ids]),
        ],
        runtime_target: request.runtime_target ?? repoContext.runtime_targets[0],
      }
    : request;
  const out = selectStack(source.records, source.collections, effectiveRequest, {
    detail: opts.detail,
  });
  const proposals: DependencyProposal[] = out.selected.map((item) => ({
    name: item.name,
    id: item.id,
    version: item.recommended_version ?? item.latest_stable,
  }));
  const preflight = buildPreflightReceipt(
    evaluateDependencyProposals(source.records, proposals, { licensePolicy: "any" }),
    // Date-only: both transports must stay byte-identical for one catalog.
    {
      catalogVersion: catalogMeta(source).version,
      generatedAt: new Date().toISOString().slice(0, 10),
    },
  );
  const existingIdsForConsolidation = effectiveRequest.existing_stack ?? [];
  const consolidation =
    existingIdsForConsolidation.length > 0
      ? findConsolidationOpportunities(
          source.records,
          out.selected.map((s) => s.id),
          existingIdsForConsolidation,
        )
      : [];
  return withState(
    {
      ...out,
      preflight,
      ...(repoContext ? { repo_context: repoContext } : {}),
      ...(consolidation.length > 0 ? { consolidation_opportunities: consolidation } : {}),
    },
    opts.state,
  );
}

/**
 * Dependency firewall: verdicts for agent-proposed packages/versions against
 * the verified catalog. Unknown means not proven — never treated as safe.
 */
export function checkDependenciesTool(
  source: CatalogSource,
  proposals: DependencyProposal[],
  opts: { licensePolicy?: LicensePolicy; maxCvssBlock?: number } = {},
) {
  const sliced = proposals.slice(0, 20);
  const lookupKeys: string[] = [];
  for (const p of sliced) {
    if (p.id) lookupKeys.push(p.id);
    if (p.name) {
      const k = p.name.trim().toLowerCase();
      lookupKeys.push(k);
      if (k.startsWith("/")) lookupKeys.push(k.slice(1));
    }
  }
  const pool = subsetForKeys(source, lookupKeys);
  const checks = evaluateDependencyProposals(pool, sliced, opts);
  const receipt = buildPreflightReceipt(checks, {
    catalogVersion: catalogMeta(source).version,
    generatedAt: new Date().toISOString().slice(0, 10),
  });
  return { checks, receipt };
}

/** Deterministic catalog pin for one record, with manifest snippet and firewall verdict. */
export function pinForTool(source: CatalogSource, opts: PinForOptions = {}) {
  const canonicalId = opts.id ? source.resolveId(opts.id).canonicalId : opts.id;
  const canonicalCompat = opts.compatibleWith
    ? source.resolveId(opts.compatibleWith).canonicalId
    : opts.compatibleWith;
  const keys: string[] = [];
  if (canonicalId) keys.push(canonicalId);
  if (opts.name) {
    const k = opts.name.trim().toLowerCase();
    keys.push(k);
    if (k.startsWith("/")) keys.push(k.slice(1));
  }
  if (canonicalCompat) keys.push(canonicalCompat);
  const pool = keys.length > 0 ? subsetForKeys(source, keys) : source.records;
  return pinFor(pool, {
    ...opts,
    id: canonicalId,
    compatibleWith: canonicalCompat,
  });
}

/** Records in a pool that catalog facts block adopting (deprecated, EOL, CVSS >= 9). */
export function neverUseForTool(source: CatalogSource, opts: NeverUseForOptions = {}) {
  return neverUseFor(source.records, {
    ...opts,
    stackIds: opts.stackIds?.map((id) => source.resolveId(id).canonicalId),
  });
}

function resolveLockPinIds(source: CatalogSource, lockPins: LockPinsInput): LockPinsInput {
  const resolve = (id: string) => source.resolveId(id).canonicalId;
  if (Array.isArray(lockPins)) {
    return lockPins.map((item) =>
      typeof item === "string" ? resolve(item) : { ...item, id: resolve(item.id) },
    );
  }
  return Object.fromEntries(
    Object.entries(lockPins).map(([id, version]) => [resolve(id), version]),
  );
}

/** Budgeted Markdown context pack: never-use, pins, compatibility, pitfalls, unknowns. */
export function contextPackTool(
  source: CatalogSource,
  opts: {
    task: string;
    stackIds?: string[];
    lockPins?: LockPinsInput;
    budgetTokens?: number;
    licensePolicy?: LicensePolicy;
    taskTitle?: string;
    requirements?: string[];
    acceptanceCriteria?: string[];
    tokenBudget?: number;
    tokensUsed?: number;
  },
) {
  return contextPack({
    records: source.records,
    playbooks: source.playbooks,
    collections: source.collections,
    task: opts.task,
    stackIds: opts.stackIds?.map((id) => source.resolveId(id).canonicalId),
    lockPins: opts.lockPins ? resolveLockPinIds(source, opts.lockPins) : opts.lockPins,
    budgetTokens: opts.budgetTokens,
    licensePolicy: opts.licensePolicy,
    task_title: opts.taskTitle,
    requirements: opts.requirements,
    acceptance_criteria: opts.acceptanceCriteria,
    token_budget: opts.tokenBudget,
    tokens_used: opts.tokensUsed,
  });
}

/** Static vetting for one MCP server: publisher match, collisions, schema-drift pins. */
export function vetMcpTool(
  source: CatalogSource,
  opts: {
    id?: string;
    name?: string;
    configuredTools?: ToolLike[];
    pinnedTools?: LockToolPin[];
    peerServers?: ToolNameServer[];
  } = {},
) {
  const canonicalId = opts.id ? source.resolveId(opts.id).canonicalId : opts.id;
  const keys: string[] = [];
  if (canonicalId) keys.push(canonicalId);
  if (opts.name) keys.push(opts.name.trim().toLowerCase());
  const pool = keys.length > 0 ? subsetForKeys(source, keys) : source.records;
  const res = vetMcpServer(pool, {
    ...opts,
    id: canonicalId,
  });
  const matched = res.record_id ? pool.find((r) => r.id === res.record_id) : undefined;
  return matched ? { ...res, provenance: computeProvenanceScore(matched) } : res;
}

/**
 * Evidence checklist for an agent's completion claims; unknown never passes.
 * Accepts the loose wire shape and casts to the strict core input: the core
 * parser is defensive and reports malformed evidence instead of throwing.
 */
export function verifyCompletionTool(
  source: CatalogSource,
  input: {
    claims: string[];
    lock?: unknown;
    policy?: VerifyCompletionInput["policy"];
    audit?: unknown;
    checks?: { id: string; status: string; detail?: string; evidence?: unknown }[];
  },
) {
  let lock = input.lock;
  if (lock && typeof lock === "object" && Array.isArray((lock as { pins?: unknown }).pins)) {
    const pins = (lock as { pins: { id: string }[] }).pins;
    lock = {
      ...(lock as Record<string, unknown>),
      pins: pins.map((pin) => ({ ...pin, id: source.resolveId(pin.id).canonicalId })),
    };
  }
  return verifyCompletion({ ...input, lock } as VerifyCompletionInput);
}

/** Audit MCP client config contents against the catalog; secrets are masked. */
export function auditMcpConfigsTool(
  source: CatalogSource,
  entries: McpConfigEntry[],
  opts: { cwd?: string } = {},
) {
  return auditMcpConfigs(entries, {
    cwd: opts.cwd,
    vetServer: (name) => {
      const canonicalId = source.resolveId(name).canonicalId;
      const byId = recordById(source, canonicalId);
      const lowered = name.toLowerCase();
      const rec =
        byId ??
        source.records.find(
          (record) =>
            record.kind === "mcp_server" &&
            (record.name.toLowerCase() === lowered ||
              record.id.toLowerCase().endsWith(`:${lowered}`) ||
              (record.aliases ?? []).some((alias) => alias.toLowerCase() === lowered)),
        );
      return rec ? { known: true, record_id: rec.id } : { known: false };
    },
  });
}

/** Compact upgrade plan for an installed version, with tracked breaking changes. */
export function upgradePlanTool(
  source: CatalogSource,
  id: string,
  opts: { from: string; to?: string | null },
) {
  const { canonicalId, redirectedFrom } = source.resolveId(id);
  const plan = buildUpgradePlan(source.records, canonicalId, opts);
  if (!plan) {
    return {
      found: false as const,
      id,
      error_code: "RESOURCE_NOT_FOUND" as const,
      error: `not found: ${id}`,
      did_you_mean: suggestIds(source, id),
      next_actions: [{ tool: "search_resources", args: { query: id, limit: 5 } }],
    };
  }
  return { found: true as const, resolved_from: redirectedFrom, ...plan };
}

/** Majors crossed between two versions, with delta snapshots where recorded. */
export function getVersionDeltaTool(
  source: CatalogSource,
  id: string,
  opts: { from: string; to?: string | null },
) {
  const { canonicalId, redirectedFrom } = source.resolveId(id);
  const rec = recordById(source, canonicalId) ?? null;
  if (!rec) {
    return {
      found: false as const,
      id,
      error_code: "RESOURCE_NOT_FOUND" as const,
      error: `not found: ${id}`,
      did_you_mean: suggestIds(source, id),
      next_actions: [{ tool: "search_resources", args: { query: id, limit: 5 } }],
    };
  }
  return {
    found: true as const,
    resolved_from: redirectedFrom,
    ...getVersionDelta(rec, opts.from, opts.to),
  };
}

/**
 * List engineering problem playbooks, or fetch one at the requested depth.
 *
 * `summary` (default) is a decision card: symptoms, pitfall titles, checklist
 * size, and source links. `steps` adds the full pitfalls, patterns, and
 * checklist. `full` also returns the record body and hydrated related records.
 */
export function getPlaybookTool(
  source: CatalogSource,
  opts: { slug?: string; query?: string; detail?: "summary" | "steps" | "full" } = {},
) {
  if (opts.slug) {
    const pb = source.playbooks.find((candidate) => candidate.slug === opts.slug);
    if (!pb)
      return {
        found: false as const,
        slug: opts.slug,
        error_code: "RESOURCE_NOT_FOUND" as const,
        error: `playbook not found: ${opts.slug}`,
        did_you_mean: suggestSlugs(
          source.playbooks.map((candidate) => candidate.slug),
          opts.slug,
        ),
        next_actions: [{ tool: "get_playbook", args: {} }],
      };
    const detail = opts.detail ?? "summary";
    const relatedIds = pb.related_resource_ids.map((rid) => {
      const rec = recordById(source, rid);
      return {
        id: rid,
        name: rec?.name ?? null,
        kind: rec?.kind ?? null,
        latest_stable: rec?.versions?.latest_stable ?? null,
      };
    });
    const base = {
      found: true as const,
      slug: pb.slug,
      title: pb.title,
      domain: pb.domain,
      summary: pb.summary,
      symptoms: pb.symptoms,
      pitfall_count: pb.pitfalls.length,
      pitfall_titles: pb.pitfalls.map((pitfall) => pitfall.title),
      checklist_count: pb.verification_checklist.length,
      related_resource_ids: pb.related_resource_ids,
      sources: pb.sources,
      last_reviewed_at: pb.last_reviewed_at,
    };
    if (detail === "summary") return base;
    const steps = {
      ...base,
      pitfalls: pb.pitfalls,
      recommended_patterns: pb.recommended_patterns,
      verification_checklist: pb.verification_checklist,
      related_resources: relatedIds,
    };
    if (detail === "steps") return steps;
    return { ...steps, schema_version: pb.schema_version, body: pb.body };
  }

  let list = source.playbooks;
  if (opts.query?.trim()) {
    const tokens = opts.query.trim().toLowerCase().split(/\s+/).filter(Boolean);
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

/** Resolve a name, alias, domain, PURL, GitHub repo, or legacy ID without unsafe merging. */
export function resolveEntityTool(source: CatalogSource, query: string) {
  const res = resolveEntity(source.records, source.redirects, query);
  if (res.status === "resolved") {
    return {
      status: res.status,
      query: res.query,
      canonical_id: res.canonical_id,
      match_kind: res.match_kind,
      redirected_from: res.redirected_from,
      confidence: res.confidence,
      name: res.record.name,
      kind: res.record.kind,
      latest_stable: res.record.versions?.latest_stable ?? null,
      official_site: res.record.links.official_site ?? null,
      documentation: res.record.links.documentation ?? null,
      repository: res.record.links.repository ?? null,
    };
  }
  return res;
}

/**
 * Audit project manifest content or a dependency map for EOL versions,
 * licenses, conflicts, and playbooks.
 *
 * `only: "problems"` returns the actionable subset and drops the full resolved
 * dependency list and SBOM, which dominate the payload and rarely matter to an
 * agent that only needs to fix failures.
 */
export function auditProjectManifestTool(
  source: CatalogSource,
  inputs: ManifestInput[],
  opts: { only?: "all" | "problems"; now?: () => Date | string } = {},
) {
  const report = auditProjectManifests(source.records, source.playbooks, inputs, {
    now: opts.now,
  });
  if (opts.only !== "problems") return report;
  return {
    schema_version: report.schema_version,
    audited_at: report.audited_at,
    summary: report.summary,
    findings: {
      eol_or_outdated: report.eol_or_outdated,
      license_alerts: report.license_alerts,
      advisory_findings: report.advisory_findings,
      stack_conflicts: report.stack_conflicts,
      unresolved_packages: report.unresolved_packages,
      recommended_playbooks: report.recommended_playbooks,
    },
    omitted: ["resolved_dependencies", "cyclonedx_bom"],
  };
}

/** Deterministic stack TCO & pricing-cliff estimator across solo/seed/growth. */
export function estimateStackCostTool(
  source: CatalogSource,
  ids: string[],
  opts: { seats?: number } = {},
) {
  const resolved = ids.map((raw) => source.resolveId(raw).canonicalId);
  const stages = opts.seats
    ? [{ label: `Custom (${opts.seats} seats)`, seats: opts.seats }]
    : undefined;
  return estimateStackCost(subsetForIds(source, resolved), resolved, stages ? { stages } : {});
}

/** Cross-tool migration & exit planner using lock-in, importers, and graph edges. */
export function planMigrationTool(source: CatalogSource, fromId: string, toId: string) {
  const from = source.resolveId(fromId).canonicalId;
  const to = source.resolveId(toId).canonicalId;
  return planMigration(subsetForIds(source, [from, to]), from, to);
}

/** Emit an evidence-cited Markdown Architecture Decision Record comparing candidates. */
export function generateAdrTool(
  source: CatalogSource,
  opts: { chosenId: string; alternativeIds?: string[]; rationale: string; date?: string },
) {
  const chosen = source.resolveId(opts.chosenId).canonicalId;
  const rejectedIds = (opts.alternativeIds ?? []).map((id) => source.resolveId(id).canonicalId);
  return generateDecisionAdr(subsetForIds(source, [chosen, ...rejectedIds]), {
    chosenId: chosen,
    rejectedIds,
    rationale: opts.rationale,
    date: opts.date,
  });
}

/** List stage-aware company/stack recipes or resolve one recipe against live records. */
export function getStackRecipeTool(source: CatalogSource, slug?: string) {
  if (!slug) return { recipes: listStackRecipes() };
  const recipe = getStackRecipe(source.records, slug);
  if (!recipe) {
    return {
      found: false,
      slug,
      available_slugs: listStackRecipes().map((r) => r.slug),
    };
  }
  return { found: true, ...recipe };
}

/** Analyze stack health: EOL majors, CVEs, copyleft risks, MCP gaps, vendor concentration. */
export function analyzeStackHealthTool(source: CatalogSource, ids: string[]) {
  const resolved = ids.map((raw) => source.resolveId(raw).canonicalId);
  return analyzeStackHealth(subsetForIds(source, resolved), resolved);
}

/** One-call agent preflight: manifest audit + pins + conflicts + traps + Context7 handoff. */
export function preflightTool(source: CatalogSource, request: PreflightRequest) {
  const stackIds = request.stack_ids?.map((raw) => source.resolveId(raw).canonicalId);
  return preflightTask(source.records, source.collections, source.playbooks, {
    ...request,
    stack_ids: stackIds,
  });
}

/** Live/canary health & rug-pull hash summary across cataloged MCP servers. */
export function mcpHealthSummaryTool(source: CatalogSource) {
  const rawServers = source.recordsByKind
    ? source.recordsByKind("mcp_server")
    : source.records.filter((r) => r.kind === "mcp_server" || r.id.startsWith("mcp:"));
  const servers = rawServers.map((r) => {
    const spec = (r.spec ?? {}) as Record<string, unknown>;
    return {
      id: r.id,
      name: r.name,
      health_status: (spec["health_status"] as string | undefined) ?? "unknown",
      auth_required: (spec["auth_required"] as boolean | null | undefined) ?? null,
      verification_method: (spec["verification_method"] as string | undefined) ?? "static_only",
      last_health_check_at: (spec["last_health_check_at"] as string | undefined) ?? null,
      approved_definition_hash: (spec["approved_definition_hash"] as string | undefined) ?? null,
      remote_url:
        (spec["remote_url"] as string | undefined) ??
        r.links.official_site ??
        r.links.repository ??
        null,
    };
  });
  const counts = { healthy: 0, degraded: 0, broken: 0, auth_gated_untested: 0, unknown: 0 };
  for (const s of servers) {
    if (s.health_status in counts) counts[s.health_status as keyof typeof counts] += 1;
    else counts.unknown += 1;
  }
  return { total: servers.length, counts, servers };
}
