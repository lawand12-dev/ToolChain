/**
 * Perfect-record tiers: decision readiness thin < core < strict < elite.
 *
 * Deterministic classification from catalog facts only, plus popularity
 * ranking (collections, playbooks, evals) so backfill waves perfect the
 * records agents actually use first. Moved from `scripts/report-perfect.ts`
 * so the maintainer report and the `catalog perfect` CLI share one source.
 */
import { auditEvidenceTrust } from "@toolchain-run/catalog-schema/source-trust";
import type { DeliveryModel } from "@toolchain-run/catalog-schema/types";
import type { CatalogRecord } from "./types.js";

export type PerfectTier = "thin" | "core" | "strict" | "elite";
export type EliteTrack = "oss" | "closed_source";

export const PERFECT_TIERS: readonly PerfectTier[] = ["thin", "core", "strict", "elite"];

export function isPerfectTier(value: unknown): value is PerfectTier {
  return typeof value === "string" && (PERFECT_TIERS as readonly string[]).includes(value);
}

const CLOSED_SOURCE_MODELS = new Set<DeliveryModel>([
  "closed_source_saas",
  "managed_api",
  "proprietary_binary",
]);

const SOURCE_AVAILABLE_RE = /^(bsl|busl|sspl|elastic-2\.0|fsl|cockroach|mariadb-bsl)/i;

/** Deterministically classify OSS vs Closed-Source/SaaS delivery track. */
export function inferDeliveryModel(record: CatalogRecord): DeliveryModel {
  if (record.delivery_model) return record.delivery_model;
  const spdx = (record.license?.spdx ?? "").trim().toLowerCase();
  const gov = record.ecosystem_health?.governance_model;
  const hasRepo = Boolean(record.links?.repository);
  const selfHostable = record.lock_in?.self_hostable;
  const execModel = record.security?.execution_model;
  const isCloudSaas =
    (record.runtime_targets ?? []).includes("cloud-saas") || record.kind === "cloud_service";
  const isProprietary =
    spdx === "proprietary" || spdx === "commercial" || spdx.startsWith("licenseref-proprietary");

  if (isProprietary || gov === "commercial_saas") {
    if (execModel === "remote_api" && record.kind === "ai_model") return "managed_api";
    if (
      isCloudSaas ||
      execModel === "remote_api" ||
      execModel === "network_service" ||
      (selfHostable === false && !hasRepo)
    ) {
      return "closed_source_saas";
    }
    return "proprietary_binary";
  }
  if (!hasRepo && selfHostable === false && isCloudSaas) return "closed_source_saas";
  if (SOURCE_AVAILABLE_RE.test(spdx)) return "source_available";
  return "open_source";
}

export function isClosedSourceDelivery(model: DeliveryModel): boolean {
  return CLOSED_SOURCE_MODELS.has(model);
}

export interface RecordClassification {
  id: string;
  tier: PerfectTier;
  delivery_model: DeliveryModel;
  track: EliteTrack;
  gaps: string[];
  is_core: boolean;
  is_strict: boolean;
  is_elite: boolean;
  is_elite_v20: boolean;
  is_elite_v21: boolean;
}

export interface PopularityCounts {
  collections: number;
  playbooks: number;
  evals: number;
}

export interface PerfectTarget {
  rank: number;
  id: string;
  tier: PerfectTier;
  priority_score: number;
  popularity: PopularityCounts;
  gaps: string[];
}

const PAID_MODELS = ["paid", "freemium", "usage_based", "enterprise"];
const TIER_ORDER: Record<PerfectTier, number> = { thin: 0, core: 1, strict: 2, elite: 3 };

function hasOwn(obj: object | undefined, key: string): boolean {
  return Boolean(obj && Object.hasOwn(obj, key));
}

function hasUnknownMatching(record: CatalogRecord, pattern: RegExp): boolean {
  const list = record.unknowns ?? record.profile?.unknowns ?? [];
  return list.some((entry) => pattern.test(entry));
}

function hasSdkOrLanguages(record: CatalogRecord): boolean {
  return Boolean(
    record.profile?.languages?.length ||
      record.agent_access?.sdk_languages?.length ||
      record.api?.sdk_languages?.length,
  );
}

function hasIdentityPrecision(record: CatalogRecord, closedSource: boolean): boolean {
  const base = Boolean(
    record.aliases?.length &&
      record.primary_category &&
      record.subcategory &&
      record.target_ecosystems?.length &&
      record.runtime_targets?.length,
  );
  if (!base) return false;
  if (closedSource) {
    const apiKnown = Boolean(
      record.agent_access?.api_style && record.agent_access.api_style !== "unknown",
    );
    const hasCoords = Boolean(
      record.manifest_file ||
        apiKnown ||
        (record.external_ids && Object.keys(record.external_ids).length > 0),
    );
    return hasSdkOrLanguages(record) && hasCoords;
  }
  return Boolean(
    record.profile?.languages?.length &&
      record.manifest_file &&
      record.external_ids &&
      Object.keys(record.external_ids).length > 0,
  );
}

function hasLifecyclePrecision(record: CatalogRecord): boolean {
  const versions = record.versions;
  if (!versions) return false;
  const unversioned = versions.scheme === "unversioned";
  const upgradePath =
    unversioned || (Boolean(versions.recommended_version) && Boolean(versions.minimum_supported));
  const ltsDeclared = unversioned || hasOwn(versions, "lts");
  return Boolean(
    upgradePath &&
      ltsDeclared &&
      record.software_status?.state &&
      hasOwn(record.software_status, "replaced_by"),
  );
}

function hasCostPrecision(record: CatalogRecord, closedSource: boolean): boolean {
  const pricing = record.pricing;
  if (!pricing || !record.license?.spdx) return false;
  const trapsDeclared = Array.isArray(pricing.pricing_traps);
  const billingMetricKnown = Boolean(
    pricing.billing_metric && pricing.billing_metric !== "unknown",
  );
  const historyDeclared = Array.isArray(record.license.license_history);
  const isProprietary = record.license.spdx.trim().toLowerCase() === "proprietary";
  const termsOk =
    !closedSource ||
    !isProprietary ||
    Boolean(
      record.links?.terms_of_service ||
        record.links?.license ||
        record.links?.pricing ||
        record.links?.official_site,
    );
  return (
    trapsDeclared &&
    billingMetricKnown &&
    historyDeclared &&
    termsOk &&
    hasOwn(pricing, "scale_cost_warning")
  );
}

function hasAgentOperability(record: CatalogRecord): boolean {
  const access = record.agent_access;
  if (!access) return false;
  const apiKnown = Boolean(access.api_style && access.api_style !== "unknown");
  const authDeclared = Array.isArray(access.auth_methods) && access.auth_methods.length > 0;
  const capabilities =
    Array.isArray(access.agent_capabilities) && access.agent_capabilities.length > 0;
  const officialMcpLinked = access.mcp_official !== true || Boolean(access.mcp_server_id);
  const trainingDeclared = Boolean(
    (record.operations?.ai_training_opt_out &&
      record.operations.ai_training_opt_out !== "unknown") ||
      (record.security?.ai_training_opt_out && record.security.ai_training_opt_out !== "unknown"),
  );
  return apiKnown && authDeclared && capabilities && officialMcpLinked && trainingDeclared;
}

function hasAiCodingFit(record: CatalogRecord): boolean {
  const fit = record.ai_coding_fit;
  if (!fit) return false;
  return Boolean(
    fit.api_stability &&
      fit.api_stability !== "unknown" &&
      fit.type_feedback_loop &&
      fit.type_feedback_loop !== "unknown" &&
      fit.docs_for_agents &&
      fit.docs_for_agents !== "unknown" &&
      Array.isArray(fit.llm_hallucination_traps),
  );
}

function hasHumanFit(record: CatalogRecord): boolean {
  const fit = record.human_fit;
  if (!fit) return false;
  return Boolean(
    fit.team_sizes?.length &&
      fit.target_roles?.length &&
      fit.learning_curve &&
      fit.learning_curve !== "unknown" &&
      fit.admin_overhead &&
      fit.admin_overhead !== "unknown" &&
      fit.migration_effort &&
      fit.migration_effort !== "unknown",
  );
}

function hasSecurityAssurance(record: CatalogRecord, closedSource: boolean): boolean {
  if (!closedSource) return record.security?.openssf_scorecard != null;
  const hasTrustLink = Boolean(
    record.links?.trust_center ||
      record.operations?.trust_center_url ||
      record.links?.security_advisories ||
      record.links?.advisories,
  );
  const certsCount =
    (record.security?.compliance_certifications?.length ?? 0) +
    (record.operations?.compliance_certifications?.length ?? 0);
  const hasPosture =
    certsCount > 0 ||
    record.operations?.pen_test_public != null ||
    hasUnknownMatching(record, /soc\s*2|iso\s*27001|compliance|trust|security|audit/i);
  return hasTrustLink && hasPosture;
}

function hasSecurityAndLockIn(record: CatalogRecord, closedSource: boolean): boolean {
  const security = record.security;
  const lockIn = record.lock_in;
  const health = record.ecosystem_health;
  if (!security || !lockIn || !health) return false;
  const permissionsDeclared =
    Array.isArray(security.permissions_required) && security.permissions_required.length > 0;
  const complianceDeclared =
    Array.isArray(security.compliance_certifications) ||
    Array.isArray(record.operations?.compliance_certifications);
  const lockDeclared = lockIn.level !== "unknown" && typeof lockIn.self_hostable === "boolean";
  const healthDeclared = Boolean(
    health.maintainer_bus_factor &&
      health.maintainer_bus_factor !== "unknown" &&
      health.governance_model &&
      health.governance_model !== "unknown",
  );
  return Boolean(
    security.execution_model &&
      hasSecurityAssurance(record, closedSource) &&
      Array.isArray(security.advisories) &&
      permissionsDeclared &&
      complianceDeclared &&
      lockDeclared &&
      healthDeclared,
  );
}

function hasNineSections(record: CatalogRecord): boolean {
  return (record._sections?.length ?? record._sections_count ?? 0) >= 9;
}

function appendV21Gaps(record: CatalogRecord, closedSource: boolean, gaps: string[]): void {
  if (record.schema_version !== "2.1.0" && record.schema_version !== "2.2.0") {
    gaps.push("schema_not_v21");
  }
  if (!hasIdentityPrecision(record, closedSource)) gaps.push("missing_identity_precision");
  if (!hasLifecyclePrecision(record)) gaps.push("missing_lifecycle_precision");
  if (!hasCostPrecision(record, closedSource)) gaps.push("missing_cost_precision");
  if (!hasAgentOperability(record)) gaps.push("missing_agent_access");
  if (!hasAiCodingFit(record)) gaps.push("missing_ai_coding_fit");
  if (!hasHumanFit(record)) gaps.push("missing_human_fit");
  if (!hasSecurityAndLockIn(record, closedSource)) gaps.push("missing_security_lockin");
  if (!hasNineSections(record)) gaps.push("missing_markdown_sections");
  if (!Array.isArray(record.unknowns)) gaps.push("missing_unknowns");
}

function hasClosedSourcePrimaryLinks(record: CatalogRecord): boolean {
  const hasCoreLinks = Boolean(
    record.links?.official_site && record.links?.documentation && record.links?.pricing,
  );
  const hasTrustOrStatus = Boolean(
    record.links?.status_page ||
      record.links?.trust_center ||
      record.operations?.status_page_url ||
      record.operations?.trust_center_url ||
      hasUnknownMatching(record, /status|trust\s*center|sla/i),
  );
  return hasCoreLinks && hasTrustOrStatus;
}

export function classifyRecord(record: CatalogRecord): RecordClassification {
  const deliveryModel = inferDeliveryModel(record);
  const closedSource = isClosedSourceDelivery(deliveryModel);
  const track: EliteTrack = closedSource ? "closed_source" : "oss";
  const gaps: string[] = [];
  if (!record.spec) gaps.push("missing_spec");
  if (!record.maintainer) gaps.push("missing_maintainer");
  if (!record.license?.spdx) gaps.push("missing_license_spdx");
  const unversioned = (record.versions?.scheme ?? "") === "unversioned";
  const pinned = unversioned || Boolean(record.versions?.latest_stable);
  if (!pinned) gaps.push("version_unpinned");
  const pricingModel = record.pricing?.model ?? "";
  if (!pricingModel || pricingModel === "unknown") {
    gaps.push("pricing_unknown");
  } else if (PAID_MODELS.includes(pricingModel) && !(record.pricing?.tiers ?? []).length) {
    gaps.push("pricing_missing_tiers");
  }
  const relCount = (record.relationships ?? []).length;
  if (relCount === 0) gaps.push("no_relationships");

  const coreGaps = gaps.length;
  const isCore = coreGaps === 0;

  if (!(record.fit?.use_when ?? []).length) gaps.push("missing_fit_use_when");
  if (!(record.fit?.avoid_when ?? []).length) gaps.push("missing_fit_avoid_when");
  if (!(record.fit?.tradeoffs ?? []).length) gaps.push("missing_fit_tradeoffs");
  if (!record.links?.documentation) gaps.push("missing_docs_link");
  if (closedSource) {
    if (!hasClosedSourcePrimaryLinks(record)) gaps.push("missing_saas_primary_links");
  } else if (!record.links?.repository) {
    gaps.push("missing_repo_link");
  }
  const evidence = record.evidence ?? [];
  if (evidence.length < 3) gaps.push("evidence_lt_3");

  const isStrict = isCore && gaps.length === coreGaps;

  const hasVersionTracking = unversioned
    ? Boolean(record.links?.changelog || record.links?.documentation)
    : Boolean((record.versions?.tracked_majors ?? []).length);
  if (!hasVersionTracking) gaps.push("missing_tracked_majors");
  if (relCount < 3) gaps.push("relationships_lt_3");
  if (
    evidence.length > 0 &&
    !evidence.every((item) => item.source_tier === "tier1_official_primary")
  ) {
    gaps.push("evidence_not_all_tier1");
  }
  const trustErrors = auditEvidenceTrust(record).filter((issue) => issue.severity === "error");
  if (trustErrors.length > 0) {
    gaps.push("evidence_trust_errors");
  }

  const isEliteV20 = isStrict && gaps.length === coreGaps;
  appendV21Gaps(record, closedSource, gaps);
  const isElite = isEliteV20 && gaps.length === coreGaps;
  const tier: PerfectTier = isElite ? "elite" : isStrict ? "strict" : isCore ? "core" : "thin";
  return {
    id: record.id,
    tier,
    delivery_model: deliveryModel,
    track,
    gaps,
    is_core: isCore,
    is_strict: isStrict,
    is_elite: isElite,
    is_elite_v20: isEliteV20,
    is_elite_v21: isElite,
  };
}

export function buildPopularity(
  collections: { members: { id: string }[] }[],
  playbooks: { related_resource_ids?: string[] }[],
  evalEntries: { expected_ids?: string[] }[],
): Map<string, PopularityCounts> {
  const popularity = new Map<string, PopularityCounts>();
  const bump = (id: string, key: keyof PopularityCounts) => {
    const current = popularity.get(id) ?? { collections: 0, playbooks: 0, evals: 0 };
    current[key] += 1;
    popularity.set(id, current);
  };
  for (const collection of collections) {
    for (const id of new Set(collection.members.map((member) => member.id))) {
      bump(id, "collections");
    }
  }
  for (const playbook of playbooks) {
    for (const id of new Set(playbook.related_resource_ids ?? [])) bump(id, "playbooks");
  }
  for (const entry of evalEntries) {
    for (const id of new Set(entry.expected_ids ?? [])) bump(id, "evals");
  }
  return popularity;
}

/**
 * Rank backfill targets: `priority_score` desc primary (so rank stays
 * monotonic in the displayed score), then collections/playbooks/evals desc,
 * tier asc (thin first), id asc. `limit` is clamped to >= 0.
 */
export function rankTargets(
  classifications: RecordClassification[],
  popularity: Map<string, PopularityCounts>,
  limit = 500,
): PerfectTarget[] {
  const scored = classifications.map((classification) => {
    const counts = popularity.get(classification.id) ?? { collections: 0, playbooks: 0, evals: 0 };
    return {
      ...classification,
      popularity: counts,
      priority_score: counts.collections * 3 + counts.playbooks * 2 + counts.evals,
    };
  });
  scored.sort(
    (a, b) =>
      b.priority_score - a.priority_score ||
      b.popularity.collections - a.popularity.collections ||
      b.popularity.playbooks - a.popularity.playbooks ||
      b.popularity.evals - a.popularity.evals ||
      TIER_ORDER[a.tier] - TIER_ORDER[b.tier] ||
      (a.id < b.id ? -1 : a.id > b.id ? 1 : 0),
  );
  return scored.slice(0, Math.max(0, limit)).map((entry, index) => ({
    rank: index + 1,
    id: entry.id,
    tier: entry.tier,
    priority_score: entry.priority_score,
    popularity: entry.popularity,
    gaps: entry.gaps,
  }));
}

/** Tier histogram over classifications; every tier key present, zero when absent. */
export function countPerfectTiers(
  classifications: RecordClassification[],
): Record<PerfectTier, number> {
  const counts: Record<PerfectTier, number> = { thin: 0, core: 0, strict: 0, elite: 0 };
  for (const classification of classifications) counts[classification.tier] += 1;
  return counts;
}

/**
 * Gap histogram in report key order: count desc, then gap name asc, so JSON
 * key order is identical regardless of record order.
 */
export function countPerfectGaps(classifications: RecordClassification[]): Record<string, number> {
  const counts = new Map<string, number>();
  for (const classification of classifications) {
    for (const gap of classification.gaps) counts.set(gap, (counts.get(gap) ?? 0) + 1);
  }
  const sorted = [...counts.entries()].sort(
    (a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0),
  );
  return Object.fromEntries(sorted);
}

function isRealCalendarDate(value: string): boolean {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return false;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day
  );
}

function requireCalendarDate(value: string): string {
  if (!isRealCalendarDate(value)) {
    throw new Error(`Invalid --as-of date: ${value} (expected a real YYYY-MM-DD calendar date)`);
  }
  return value;
}

export function parseCliArgs(
  argv: string[],
  defaultDate: string,
): { jsonPath: string | null; asOf: string } {
  let jsonPath: string | null = null;
  let asOf = defaultDate;
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i] ?? "";
    if (arg === "--json") {
      const value = argv[i + 1];
      if (!value || value.startsWith("--")) throw new Error("--json requires a path value");
      jsonPath = value;
      i += 1;
    } else if (arg.startsWith("--json=")) {
      const value = arg.slice("--json=".length);
      if (!value) throw new Error("--json requires a path value");
      jsonPath = value;
    } else if (arg === "--as-of") {
      const value = argv[i + 1];
      if (!value || value.startsWith("--")) throw new Error("--as-of requires a date value");
      asOf = requireCalendarDate(value);
      i += 1;
    } else if (arg.startsWith("--as-of=")) {
      const value = arg.slice("--as-of=".length);
      if (!value) throw new Error("--as-of requires a date value");
      asOf = requireCalendarDate(value);
    } else if (!arg.startsWith("-") && /^\d{4}-\d{2}-\d{2}$/.test(arg)) {
      asOf = requireCalendarDate(arg);
    } else {
      throw new Error(`unknown argument: ${arg}`);
    }
  }
  return { jsonPath, asOf };
}
