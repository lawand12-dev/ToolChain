/**
 * Persona-sliced progressive disclosure views (RFC 0004).
 *
 * Returns only the layers relevant to a specific caller persona so MCP and
 * REST responses stay focused and token-lean instead of dumping all 32
 * dimensions monolithically.
 */
import { classifyReversibility } from "./adopt.js";
import { classifyMcpPrivilegeRing } from "./decision-intel.js";
import { inferDeliveryModel } from "./perfect.js";
import type { CatalogRecord } from "./types.js";

export type PersonaView =
  | "compact"
  | "founder"
  | "principal_engineer"
  | "coding_agent"
  | "security_dd"
  | "full";

export const PERSONA_VIEWS: readonly PersonaView[] = [
  "compact",
  "founder",
  "principal_engineer",
  "coding_agent",
  "security_dd",
  "full",
];

export function isPersonaView(value: unknown): value is PersonaView {
  return typeof value === "string" && (PERSONA_VIEWS as readonly string[]).includes(value);
}

const COMPARE_DIMENSIONS_BY_VIEW: Record<PersonaView, readonly string[]> = {
  compact: [
    "versions.latest_stable",
    "license.spdx",
    "pricing.model",
    "lock_in.level",
    "verification.status",
  ],
  founder: [
    "pricing.model",
    "pricing.summary",
    "pricing.billing_metric",
    "pricing.pricing_traps",
    "pricing.cost_checkpoints",
    "pricing.scale_cost_warning",
    "license.spdx",
    "lock_in.level",
    "lock_in.self_hostable",
    "human_fit.team_sizes",
    "human_fit.talent_pool_liquidity",
    "human_fit.geo_availability",
    "human_fit.migration_effort",
    "ecosystem_health.governance_model",
    "ecosystem_health.maintainer_bus_factor",
  ],
  principal_engineer: [
    "versions.latest_stable",
    "versions.recommended_version",
    "versions.lts",
    "runtime_targets",
    "fit.runtime_constraints",
    "lock_in.level",
    "lock_in.export_formats",
    "lock_in.self_hostable",
    "lock_in.local_dev_parity",
    "operations.uptime_sla_percent",
    "ecosystem_health.maintainer_bus_factor",
    "ecosystem_health.release_cadence",
  ],
  coding_agent: [
    "versions.latest_stable",
    "versions.recommended_version",
    "manifest_file",
    "target_ecosystems",
    "runtime_targets",
    "external_ids.context7_id",
    "agent_access.mcp_official",
    "agent_access.mcp_server_id",
    "agent_access.api_style",
    "agent_access.sdk_languages",
    "ai_coding_fit.api_stability",
    "ai_coding_fit.type_feedback_loop",
    "ai_coding_fit.llm_hallucination_traps",
  ],
  security_dd: [
    "license.spdx",
    "security.execution_model",
    "security.openssf_scorecard",
    "security.permissions_required",
    "security.advisories",
    "security.mcp_blast_radius",
    "operations.compliance_certifications",
    "operations.soc2_scope",
    "operations.soc2_period_end",
    "operations.ai_training_opt_out",
    "operations.zero_data_retention",
    "operations.data_residency_regions",
    "operations.byok_supported",
  ],
  full: [
    "versions.latest_stable",
    "license.spdx",
    "pricing.model",
    "pricing.pricing_traps",
    "lock_in.level",
    "runtime_targets",
    "agent_access.mcp_official",
    "operations.compliance_certifications",
    "ecosystem_health.maintainer_bus_factor",
  ],
};

/** Curated comparison dimensions aligned with a caller persona view. */
export function personaCompareDimensions(view: PersonaView): string[] {
  return [...COMPARE_DIMENSIONS_BY_VIEW[view]];
}

function compactIdentity(rec: CatalogRecord) {
  return {
    id: rec.id,
    name: rec.name,
    kind: rec.kind,
    delivery_model: inferDeliveryModel(rec),
    primary_category: rec.primary_category ?? null,
    subcategory: rec.subcategory ?? null,
    summary: rec.summary,
    latest_stable: rec.versions?.latest_stable ?? null,
    software_status: rec.software_status?.state ?? rec.lifecycle.status,
    verification_status: rec.verification?.status ?? "unknown",
    last_verified_at: rec.verification?.last_verified_at ?? rec.lifecycle.checked_at,
  };
}

function fitStatements(rec: CatalogRecord, maxItems = 8) {
  const src = rec.fit ?? rec.profile;
  return {
    use_when: (src?.use_when ?? []).slice(0, maxItems).map((f) => f.statement),
    avoid_when: (src?.avoid_when ?? []).slice(0, maxItems).map((f) => f.statement),
    tradeoffs: (src?.tradeoffs ?? []).slice(0, maxItems).map((f) => f.statement),
  };
}

/** Return a token-lean, persona-targeted slice of a catalog record. */
export function sliceResourceView(rec: CatalogRecord, view: PersonaView): Record<string, unknown> {
  const base = compactIdentity(rec);
  const reversibility = classifyReversibility(rec);
  const unknowns = rec.unknowns ?? rec.profile?.unknowns ?? [];

  if (view === "full") {
    return {
      ...base,
      reversibility,
      resource: rec,
    };
  }

  if (view === "compact") {
    return {
      ...base,
      license_spdx: rec.license?.spdx ?? null,
      pricing_model: rec.pricing?.model ?? "unknown",
      pricing_traps: rec.pricing?.pricing_traps ?? [],
      reversibility_door: reversibility.door,
      fit: fitStatements(rec, 2),
      official_mcp: rec.agent_access?.mcp_official ?? null,
      links: {
        official_site: rec.links.official_site ?? null,
        documentation: rec.links.documentation ?? null,
        pricing: rec.links.pricing ?? null,
      },
      unknowns_count: unknowns.length,
    };
  }

  if (view === "founder") {
    return {
      ...base,
      economics: {
        pricing_model: rec.pricing?.model ?? "unknown",
        summary: rec.pricing?.summary ?? null,
        billing_metric: rec.pricing?.billing_metric ?? "unknown",
        tiers: rec.pricing?.tiers ?? [],
        cost_checkpoints: rec.pricing?.cost_checkpoints ?? null,
        pricing_traps: rec.pricing?.pricing_traps ?? [],
        scale_cost_warning: rec.pricing?.scale_cost_warning ?? null,
        sso_enterprise_gated: rec.operations?.sso_enterprise_gated ?? null,
      },
      license: {
        spdx: rec.license?.spdx ?? null,
        status: rec.license?.status ?? "unknown",
        license_history: rec.license?.license_history ?? [],
      },
      reversibility,
      lock_in: rec.lock_in ?? null,
      stage_fit: {
        team_sizes: rec.human_fit?.team_sizes ?? [],
        target_roles: rec.human_fit?.target_roles ?? [],
        learning_curve: rec.human_fit?.learning_curve ?? "unknown",
        admin_overhead: rec.human_fit?.admin_overhead ?? "unknown",
        migration_effort: rec.human_fit?.migration_effort ?? "unknown",
        talent_pool_liquidity: rec.human_fit?.talent_pool_liquidity ?? "unknown",
        geo_availability: rec.human_fit?.geo_availability ?? "unknown",
        restricted_regions: rec.human_fit?.restricted_regions ?? [],
      },
      vendor_health: rec.ecosystem_health ?? null,
      decision_events: rec.decision_events ?? [],
      capabilities: (rec.capabilities ?? []).map((c) => ({
        slug: c.slug,
        name: c.name,
        can_replace: c.can_replace ?? [],
        docs_url: c.docs_url,
      })),
      fit: fitStatements(rec, 4),
      unknowns,
      links: {
        official_site: rec.links.official_site ?? null,
        pricing: rec.links.pricing ?? null,
        terms_of_service: rec.links.terms_of_service ?? null,
        trust_center: rec.links.trust_center ?? rec.operations?.trust_center_url ?? null,
      },
    };
  }

  if (view === "principal_engineer") {
    return {
      ...base,
      versions: rec.versions ?? null,
      target_ecosystems: rec.target_ecosystems ?? [],
      runtime_targets: rec.runtime_targets ?? [],
      fit: {
        ...fitStatements(rec, 8),
        runtime_constraints: rec.fit?.runtime_constraints ?? [],
      },
      capabilities: rec.capabilities ?? [],
      reversibility,
      lock_in: rec.lock_in ?? null,
      operations: rec.operations ?? null,
      ecosystem_health: rec.ecosystem_health ?? null,
      decision_events: rec.decision_events ?? [],
      known_regrets: (rec.known_regrets ?? []).map((r) => ({
        ...r,
        quarantine_tier: "tier3_tier4_field_note",
      })),
      relationships: (rec.relationships ?? []).map((e) => ({
        target_id: e.target_id,
        relation: e.relation,
        status: e.status,
        conditions: e.conditions ?? null,
      })),
      unknowns,
      links: rec.links,
    };
  }

  if (view === "coding_agent") {
    return {
      ...base,
      versions: {
        scheme: rec.versions?.scheme ?? null,
        latest_stable: rec.versions?.latest_stable ?? null,
        recommended_version: rec.versions?.recommended_version ?? null,
        minimum_supported: rec.versions?.minimum_supported ?? null,
        lts: rec.versions?.lts ?? null,
      },
      manifest_file: rec.manifest_file ?? null,
      target_ecosystems: rec.target_ecosystems ?? [],
      runtime_targets: rec.runtime_targets ?? [],
      external_ids: rec.external_ids ?? null,
      agent_access: rec.agent_access ?? null,
      ai_coding_fit: rec.ai_coding_fit ?? null,
      runtime_constraints: rec.fit?.runtime_constraints ?? [],
      relationships: (rec.relationships ?? []).map((e) => ({
        target_id: e.target_id,
        relation: e.relation,
        version_constraint: e.target_version_range ?? e.source_version_range ?? null,
        conditions: e.conditions ?? null,
      })),
      unknowns,
      links: {
        documentation: rec.links.documentation ?? null,
        repository: rec.links.repository ?? null,
        changelog: rec.links.changelog ?? null,
      },
    };
  }

  // security_dd
  return {
    ...base,
    license: rec.license ?? null,
    security: rec.security ?? null,
    mcp_privilege_ring: rec.kind === "mcp_server" ? classifyMcpPrivilegeRing(rec) : null,
    operations: {
      uptime_sla_percent: rec.operations?.uptime_sla_percent ?? null,
      status_page_url: rec.operations?.status_page_url ?? rec.links.status_page ?? null,
      trust_center_url: rec.operations?.trust_center_url ?? rec.links.trust_center ?? null,
      pen_test_public: rec.operations?.pen_test_public ?? null,
      sso_enterprise_gated: rec.operations?.sso_enterprise_gated ?? null,
      breach_notification_sla: rec.operations?.breach_notification_sla ?? null,
      compliance_certifications:
        rec.operations?.compliance_certifications ?? rec.security?.compliance_certifications ?? [],
      soc2_scope: rec.operations?.soc2_scope ?? null,
      soc2_period_end: rec.operations?.soc2_period_end ?? null,
      iso27001_soa_url: rec.operations?.iso27001_soa_url ?? null,
      subprocessors_url: rec.operations?.subprocessors_url ?? null,
      dpa_url: rec.operations?.dpa_url ?? null,
      zero_data_retention: rec.operations?.zero_data_retention ?? null,
      ai_training_opt_out:
        rec.operations?.ai_training_opt_out ?? rec.security?.ai_training_opt_out ?? "unknown",
      data_residency_regions:
        rec.operations?.data_residency_regions ?? rec.security?.data_residency_regions ?? [],
      byok_supported: rec.operations?.byok_supported ?? rec.security?.byok_supported ?? null,
    },
    lock_in: rec.lock_in ?? null,
    evidence: (rec.evidence ?? []).map((e) => ({
      id: e.id,
      claim: e.claim,
      source_url: e.source_url,
      source_tier: e.source_tier ?? null,
      authority_type: e.authority_type ?? null,
      observed_at: e.observed_at,
    })),
    unknowns,
    links: {
      trust_center: rec.links.trust_center ?? rec.operations?.trust_center_url ?? null,
      status_page: rec.links.status_page ?? rec.operations?.status_page_url ?? null,
      security_advisories: rec.links.security_advisories ?? rec.links.advisories ?? null,
      terms_of_service: rec.links.terms_of_service ?? null,
    },
  };
}
