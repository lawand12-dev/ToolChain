import type { Kind } from "./kinds";

export type Verification =
  | "verified_from_official_source"
  | "verified_from_registry"
  | "verified_from_official_repository"
  | "observed_by_automated_check"
  | "editorial_inference"
  | "community_report"
  | "unknown"
  | "stale"
  | "disputed";

export type Confidence = "low" | "medium" | "high";

export type SourceType =
  | "official_documentation"
  | "official_repository"
  | "package_registry"
  | "mcp_registry"
  | "security_advisory"
  | "pricing_page"
  | "community_source";

export type EvidenceScope = {
  versions?: string[];
  platforms?: string[];
  notes?: string;
};

export type Evidence = {
  id: string;
  claim: string;
  source_url: string;
  source_type: SourceType;
  scope: EvidenceScope;
  observed_at: string;
  verification: Verification;
  confidence: Confidence;
};

export type Links = {
  official_site?: string | null;
  documentation?: string | null;
  repository?: string | null;
  package?: string | null;
  registry?: string | null;
  setup?: string | null;
  pricing?: string | null;
  license?: string | null;
  advisories?: string | null;
  changelog?: string | null;
};

export type FactState = "verified" | "unknown" | "stale" | "disputed";

export type License = {
  spdx: string | null;
  status: FactState;
  evidence_ids: string[];
};

export type PricingModel =
  | "open_source"
  | "free"
  | "free_tier"
  | "paid"
  | "usage_based"
  | "unknown";

export type Pricing = {
  summary: string | null;
  model: PricingModel;
  source_url: string | null;
  checked_at: string | null;
  evidence_ids: string[];
  status: FactState;
};

export type LifecycleStatus =
  | "active"
  | "stale"
  | "deprecated"
  | "unavailable"
  | "disputed"
  | "deleted";

export type Lifecycle = {
  status: LifecycleStatus;
  checked_at: string;
};

export type FitStatement = {
  statement: string;
  evidence_ids: string[];
};

export type Relation =
  | "requires"
  | "works_with"
  | "alternative_to"
  | "integrates_with"
  | "replaces"
  | "incompatible_with";

export type CompatibilityStatus = "verified" | "conditional" | "unknown" | "stale" | "disputed";

export type Compatibility = {
  target_id: string;
  relation: Relation;
  version_constraint?: string | null;
  conditions?: string;
  status: CompatibilityStatus;
  evidence_ids: string[];
};

export type PackageInfo = {
  ecosystem?: string;
  name?: string;
  version?: string;
};

export type Profile = {
  languages?: string[];
  runtime?: string[];
  platforms?: string[];
  capabilities?: FitStatement[];
  use_when?: FitStatement[];
  avoid_when?: FitStatement[];
  unknowns?: string[];
  compatibility?: Compatibility[];
  transports?: string[];
  package?: PackageInfo;
  permissions?: FitStatement[];
  setup_links?: string[];
  mcp?: {
    server_name?: string;
    server_version?: string;
    command?: string;
    args?: string[];
    env?: string[];
    auth?: string;
    read_only?: boolean;
  };
  database?: {
    sql?: boolean;
    acid?: boolean;
    data_residency?: string[];
    migration_support?: string;
    connection_pooling?: string;
  };
  agent_skill?: {
    agent_compatibility?: string[];
    when_to_invoke?: string;
    commands?: string[];
  };
};

export type RateLimits = {
  free_tier?: { requests_per_second?: number | null; concurrent_connections?: number | null };
  paid_tier?: string | null;
};

export type Api = {
  rest_endpoint?: string | null;
  rest_methods?: string[];
  realtime_endpoint?: string | null;
  graphql_endpoint?: string | null;
  sdk_endpoint?: string | null;
  authentication?: string[];
  sdk_languages?: string[];
  cli_commands?: string[];
  rate_limits?: RateLimits;
  regions?: string[];
  compliance?: string[];
  sla?: { uptime?: string | null; support_response?: string | null };
  lock_in?: {
    database_portable?: boolean | null;
    auth_portable?: boolean | null;
    storage_portable?: boolean | null;
  };
};

export type Resource = {
  schema_version: "1.0.0";
  id: string;
  kind: Kind;
  name: string;
  aliases?: string[];
  summary: string;
  categories: string[];
  primary_category?: string;
  links: Links;
  evidence: Evidence[];
  license?: License;
  pricing?: Pricing;
  lifecycle: Lifecycle;
  profile: Profile;
  api?: Api;
};

/** Markdown body + per-section output attached by the build step. */
export type CatalogRecord = Resource & {
  _body?: string;
  _sections?: { name: string; file: string; body: string }[];
  _form?: "single-file" | "folder";
  _kind_dir?: string;
  _slug?: string;
};
