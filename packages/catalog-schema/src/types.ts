import type { Kind, KindV2 } from "./kinds.js";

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

export type SourceTier =
  | "tier1_official_primary"
  | "tier2_registry_advisory"
  | "tier3_independent_audit"
  | "tier4_community_unverified";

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
  source_tier?: SourceTier;
  version_scope?: string | null;
};

export type EvidenceV2 = {
  id: string;
  claim: string;
  source_url: string;
  source_tier: SourceTier;
  version_scope?: string | null;
  observed_at: string;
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
  security_advisories?: string | null;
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
  | "open_source_free"
  | "free"
  | "free_tier"
  | "freemium"
  | "paid"
  | "usage_based"
  | "enterprise"
  | "unknown";

export type Pricing = {
  summary: string | null;
  model: PricingModel;
  source_url?: string | null;
  checked_at?: string | null;
  evidence_ids?: string[];
  tiers?: Array<{ name: string; price_usd_month?: number | null; summary: string }>;
  status: FactState;
};

export type PricingInfo = Pricing;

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

export type SoftwareStatusState =
  | "active"
  | "maintenance"
  | "experimental"
  | "deprecated"
  | "archived"
  | "discontinued";

export type SoftwareStatus = {
  state: SoftwareStatusState;
  replaced_by?: string | null;
  note?: string | null;
};

export type VerificationStatus =
  | "verified"
  | "partially_verified"
  | "unverified"
  | "stale"
  | "disputed";

export type VerificationInfo = {
  status: VerificationStatus;
  last_verified_at: string;
  review_interval_days: number;
};

export type TrackedMajor = {
  major: string;
  status: "current" | "supported" | "maintenance" | "eol" | "unknown";
  released_at?: string | null;
  eol_at?: string | null;
  docs_url?: string | null;
  snapshot_path?: string | null;
  migration_url?: string | null;
};

export type VersionInfo = {
  scheme: "semver" | "calver" | "major_minor" | "rolling" | "date_based" | "unversioned";
  latest_stable: string | null;
  recommended_version?: string | null;
  minimum_supported?: string | null;
  lts?: string | null;
  tracked_majors?: TrackedMajor[];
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
  | "supersedes"
  | "incompatible_with";

export type CompatibilityStatus = "verified" | "conditional" | "unknown" | "stale" | "disputed";

export type Compatibility = {
  target_id: string;
  relation: Relation;
  version_constraint?: string | null;
  source_version_range?: string | null;
  target_version_range?: string | null;
  conditions?: string | null;
  status: CompatibilityStatus;
  evidence_ids: string[];
};

export type AdvisorySeverity = "critical" | "high" | "medium" | "low";

export type AdvisoryRef = {
  id: string;
  severity?: AdvisorySeverity | null;
  cvss_vector?: string | null;
  cvss_score?: number | null;
  fixed_in?: string | null;
  url?: string | null;
};

export type LockIn = {
  level: "low" | "medium" | "high" | "unknown";
  database_portable?: boolean | null;
  auth_portable?: boolean | null;
  storage_portable?: boolean | null;
  notes?: string | null;
};

export type SecurityInfo = {
  execution_model?:
    | "local_code"
    | "remote_api"
    | "network_service"
    | "prompt_instructions"
    | "static_reference"
    | "mixed";
  osv_ecosystem?: string | null;
  openssf_scorecard?: number | null;
  permissions_required?: string[];
  trust_notes?: string | null;
  /** Build-time OSV findings for the recorded version; absent/empty ≠ clean. */
  advisories?: AdvisoryRef[];
  advisories_checked_at?: string | null;
};

export type ExternalIds = {
  purl?: string;
  mcp_registry_name?: string;
  github_repo?: string;
  wikidata_qid?: string;
  npm_package?: string;
  pypi_package?: string;
  crates_crate?: string;
  context7_id?: string;
};

export type MaintainerInfo = {
  name: string;
  type: "foundation" | "company" | "community" | "individual" | "unknown";
  url?: string | null;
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
  tradeoffs?: FitStatement[];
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

/** Canonical v2.0.0 YAML frontmatter shape. */
export type ResourceV2 = {
  schema_version: "2.0.0";
  id: string;
  record_revision: number;
  kind: KindV2;
  name: string;
  aliases?: string[];
  summary: string;
  primary_category: string;
  subcategory: string;
  tags: string[];
  maintainer?: MaintainerInfo;
  external_ids?: ExternalIds;
  links: Links;
  license: License;
  pricing?: Pricing;
  platforms?: string[];
  languages?: string[];
  software_status: SoftwareStatus;
  verification: VerificationInfo;
  versions: VersionInfo;
  fit: {
    use_when: FitStatement[];
    avoid_when: FitStatement[];
    tradeoffs?: FitStatement[];
  };
  relationships?: Compatibility[];
  security?: SecurityInfo;
  lock_in?: LockIn;
  evidence: EvidenceV2[];
  unknowns: string[];
  spec?: Record<string, unknown>;
};

export type Resource = {
  schema_version: "1.0.0" | "2.0.0";
  id: string;
  record_revision?: number;
  kind: Kind;
  name: string;
  aliases?: string[];
  summary: string;
  categories: string[];
  primary_category?: string;
  subcategory?: string;
  tags?: string[];
  maintainer?: MaintainerInfo;
  external_ids?: ExternalIds;
  links: Links;
  evidence: Evidence[];
  license?: License;
  pricing?: Pricing;
  lifecycle: Lifecycle;
  software_status?: SoftwareStatus;
  verification?: VerificationInfo;
  versions?: VersionInfo;
  fit?: {
    use_when: FitStatement[];
    avoid_when: FitStatement[];
    tradeoffs?: FitStatement[];
  };
  relationships?: Compatibility[];
  security?: SecurityInfo;
  lock_in?: LockIn;
  unknowns?: string[];
  spec?: Record<string, unknown>;
  profile: Profile;
  api?: Api;
};

export type VersionSnapshot = {
  resource_id: string;
  applies_to_major: string;
  status: string;
  superseded_by_major?: string | null;
  migration_url?: string | null;
  last_verified_at: string;
  body: string;
  path: string;
};

/** Markdown body + per-section output attached by the build step. */
export type CatalogRecord = Resource & {
  _body?: string;
  _sections?: { name: string; file: string; body: string }[];
  _sections_count?: number;
  _icon_url?: string | null;
  _icon_mode?: "light" | "dark" | "opaque" | null;
  _form?: "single-file" | "folder";
  _kind_dir?: string;
  _slug?: string;
  _path?: string;
  _version_snapshots?: VersionSnapshot[];
};

export type TaxonomySubcategory = {
  slug: string;
  label: string;
  description: string;
  examples: string[];
};

export type TaxonomyCategory = {
  slug: string;
  label: string;
  description: string;
  include: string;
  exclude: string;
  subcategories: TaxonomySubcategory[];
};

export type TaxonomyRegistry = {
  schema_version: string;
  taxonomy_version: string;
  categories: TaxonomyCategory[];
};

export type CollectionMember = {
  id: string;
  role: string;
};

export type CollectionManifest = {
  schema_version: string;
  slug: string;
  title: string;
  collection_type: "use_case" | "reference_stack";
  summary: string;
  problem_statement?: string;
  architecture_notes?: string;
  tradeoffs?: string[];
  setup_order?: string[];
  maintained_by: string;
  last_reviewed_at: string;
  members: CollectionMember[];
};

export type RedirectEntry = {
  type: "path_move" | "id_alias" | "merge";
  from_id?: string;
  from_path?: string;
  to_id: string;
  to_path: string;
  moved_at: string;
  reason: string;
};

export type RedirectsRegistry = {
  schema_version: string;
  redirects: RedirectEntry[];
};

export type PlaybookPitfall = {
  title: string;
  detail: string;
};

export type PlaybookSource = {
  label: string;
  url: string;
};

export type PlaybookManifest = {
  schema_version: string;
  slug: string;
  title: string;
  domain: string;
  summary: string;
  symptoms: string[];
  pitfalls: PlaybookPitfall[];
  recommended_patterns: string[];
  related_resource_ids: string[];
  verification_checklist: string[];
  sources: PlaybookSource[];
  last_reviewed_at: string;
};

export type PlaybookRecord = PlaybookManifest & {
  body: string;
  path: string;
};

export type BrandAssetResolution = {
  width: number;
  height: number;
  aspect_ratio?: number;
};

export type BrandAssetEntry = {
  url: string;
  mode: "light" | "dark" | "opaque";
  asset_type?: "icon" | "logo" | "favicon" | "org_logo" | "repo_avatar" | "screenshot";
  source_domain?: string;
  source_url?: string;
  source_provider?: string;
  source_organization?: string | null;
  source_classification?:
    | "official_primary"
    | "official_domain_extracted"
    | "community_supplied"
    | "unverified";
  verification_status?: "verified" | "extracted_pending_review" | "unverified" | "disputed";
  resolution?: BrandAssetResolution;
  retrieved_at?: string;
  verified_at?: string | null;
  attribution?: string | null;
  license_notes?: string | null;
  context_dev_request_id?: string | null;
  observed_brand_title?: string | null;
  anomalies?: string[];
};

export type BrandAssetsRegistry = {
  schema_version: "1.0.0" | "1.1.0";
  source: string;
  verified_at: string;
  icons: Record<string, BrandAssetEntry>;
};
