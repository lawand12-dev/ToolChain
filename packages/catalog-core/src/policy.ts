/**
 * Repo / Org policy pack: project-local JSON (`.toolchain/policy.json`) or
 * YAML (`toolchain.policy.yaml`) rules enforced at agent decision time and
 * in CI PR gates.
 *
 * `parseRepoPolicy` and `parseRepoPolicyObject` never throw: invalid input
 * yields errors plus an empty policy, unknown keys are listed in errors while
 * known keys still apply, and wrong-typed fields are reported and ignored.
 */
import { isCopyleftSpdx, isPermissiveSpdx } from "@toolchain-run/catalog-schema/license";
import type {
  CatalogRecord,
  ComplianceCertification,
  PricingTrap,
} from "@toolchain-run/catalog-schema/types";

export type PolicyDecision = {
  layer: string;
  chosen_id: string;
  rejected_ids?: string[];
  rationale?: string;
  decided_at?: string;
  adr_path?: string;
};

export type MaxLockInLevel = "low" | "medium" | "high";

export type RepoPolicy = {
  license_policy?: "permissive-only" | "no-copyleft" | "any";
  max_cvss_block?: number;
  allowed_registries?: string[];
  forbidden_categories?: string[];
  install_scripts?: "block" | "warn" | "allow";
  min_package_age_days?: number;
  /**
   * Release cooldown in days: block proposals whose `published_at` is younger
   * than this many days. Default 0 disables the check.
   */
  release_cooldown_days?: number;
  /** Team ecosystem lock (e.g. "rust", "javascript-typescript", "python", "go"). */
  ecosystem?: string;
  /** Team runtime target lock (e.g. "cloudflare-workers", "vercel-edge", "node"). */
  runtime_target?: string;
  /** Require tools with agent_access metadata to expose an official MCP server. */
  require_official_mcp?: boolean;
  /** Block SaaS tools that train models on customer data by default. */
  block_ai_training_default?: boolean;
  /** Required compliance certifications for hosted/SaaS tools (e.g. soc2_type2, iso27001). */
  required_compliance?: ComplianceCertification[];
  /** Required data residency regions (e.g. ["EU"], ["US"]). */
  required_data_residency?: string[];
  /** Maximum tolerated vendor lock-in level. */
  max_lock_in?: MaxLockInLevel;
  /** Allowlist of approved MCP server IDs (any other `kind: mcp_server` is flagged). */
  approved_mcp_servers?: string[];
  /** Pricing traps that fail policy (e.g. ["sso_tax", "egress_fees"]). */
  banned_pricing_traps?: PricingTrap[];
  /** Explicitly approved resource IDs or package names. */
  allowlist?: string[];
  /** Explicitly banned resource IDs or package names (fail-closed). */
  blocklist?: string[];
  /** Locked architectural decisions preventing agent context-rot reversals. */
  decisions?: PolicyDecision[];
};

export type RepoPolicyParseResult = {
  policy: RepoPolicy;
  errors: string[];
};

const LICENSE_POLICIES = new Set(["permissive-only", "no-copyleft", "any"]);
const INSTALL_SCRIPT_POLICIES = new Set(["block", "warn", "allow"]);
const LOCK_IN_LEVELS = new Set(["low", "medium", "high"]);
const LOCK_IN_RANK: Record<MaxLockInLevel, number> = { low: 1, medium: 2, high: 3 };

const KNOWN_KEYS = new Set([
  "license_policy",
  "max_cvss_block",
  "allowed_registries",
  "forbidden_categories",
  "install_scripts",
  "min_package_age_days",
  "release_cooldown_days",
  "ecosystem",
  "runtime_target",
  "require_official_mcp",
  "block_ai_training_default",
  "required_compliance",
  "required_data_residency",
  "max_lock_in",
  "approved_mcp_servers",
  "banned_pricing_traps",
  "allowlist",
  "blocklist",
  "decisions",
]);

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

/** Validate a string-array policy field; returns trimmed entries or null on error. */
function stringArrayField(
  raw: Record<string, unknown>,
  key: string,
  errors: string[],
): string[] | null {
  const value = raw[key];
  if (value === undefined) return null;
  if (!Array.isArray(value) || value.some((entry) => typeof entry !== "string" || !entry.trim())) {
    errors.push(`${key}: must be an array of non-empty strings`);
    return null;
  }
  return value.map((entry) => (entry as string).trim());
}

/**
 * Range/type validation for a policy object built by hand (not via
 * `parseRepoPolicy`). Returns one error string per problem found.
 */
export function validatePolicy(policy: RepoPolicy): string[] {
  const errors: string[] = [];
  if (!isPlainObject(policy)) {
    return ["policy: must be an object"];
  }
  if (policy.license_policy !== undefined && !LICENSE_POLICIES.has(policy.license_policy)) {
    errors.push("license_policy: must be one of permissive-only | no-copyleft | any");
  }
  if (
    policy.max_cvss_block !== undefined &&
    (!isFiniteNumber(policy.max_cvss_block) ||
      policy.max_cvss_block < 0 ||
      policy.max_cvss_block > 10)
  ) {
    errors.push("max_cvss_block: must be a number between 0 and 10");
  }
  if (
    policy.install_scripts !== undefined &&
    !INSTALL_SCRIPT_POLICIES.has(policy.install_scripts)
  ) {
    errors.push("install_scripts: must be one of block | warn | allow");
  }
  if (
    policy.min_package_age_days !== undefined &&
    (!isFiniteNumber(policy.min_package_age_days) || policy.min_package_age_days < 0)
  ) {
    errors.push("min_package_age_days: must be a non-negative number");
  }
  if (
    policy.release_cooldown_days !== undefined &&
    (!isFiniteNumber(policy.release_cooldown_days) || policy.release_cooldown_days < 0)
  ) {
    errors.push("release_cooldown_days: must be a non-negative number");
  }
  for (const key of [
    "allowed_registries",
    "forbidden_categories",
    "required_compliance",
    "required_data_residency",
    "approved_mcp_servers",
    "banned_pricing_traps",
    "allowlist",
    "blocklist",
  ] as const) {
    const value = policy[key];
    if (value === undefined) continue;
    if (
      !Array.isArray(value) ||
      value.some((entry) => typeof entry !== "string" || !entry.trim())
    ) {
      errors.push(`${key}: must be an array of non-empty strings`);
    }
  }
  if (policy.max_lock_in !== undefined && !LOCK_IN_LEVELS.has(policy.max_lock_in)) {
    errors.push("max_lock_in: must be one of low | medium | high");
  }
  for (const key of ["ecosystem", "runtime_target"] as const) {
    const value = policy[key];
    if (value !== undefined && (typeof value !== "string" || !value.trim())) {
      errors.push(`${key}: must be a non-empty string`);
    }
  }
  for (const key of ["require_official_mcp", "block_ai_training_default"] as const) {
    const value = policy[key];
    if (value !== undefined && typeof value !== "boolean") {
      errors.push(`${key}: must be a boolean`);
    }
  }
  if (policy.decisions !== undefined) {
    if (!Array.isArray(policy.decisions)) {
      errors.push("decisions: must be an array of decision objects");
    } else {
      for (const [idx, d] of policy.decisions.entries()) {
        if (
          !isPlainObject(d) ||
          typeof d.layer !== "string" ||
          !d.layer.trim() ||
          typeof d.chosen_id !== "string" ||
          !d.chosen_id.trim()
        ) {
          errors.push(`decisions[${idx}]: must have non-empty string layer and chosen_id`);
        }
      }
    }
  }
  return errors;
}

/**
 * Parse an already-decoded policy object (from JSON or YAML). Never throws.
 */
export function parseRepoPolicyObject(raw: unknown): RepoPolicyParseResult {
  const errors: string[] = [];
  if (!isPlainObject(raw)) {
    return { policy: {}, errors: ["policy: must be a JSON object"] };
  }

  const policy: RepoPolicy = {};
  for (const key of Object.keys(raw)) {
    if (!KNOWN_KEYS.has(key)) errors.push(`unknown key: ${key}`);
  }

  if (raw["license_policy"] !== undefined) {
    const value = raw["license_policy"];
    if (typeof value === "string" && LICENSE_POLICIES.has(value)) {
      policy.license_policy = value as RepoPolicy["license_policy"];
    } else {
      errors.push("license_policy: must be one of permissive-only | no-copyleft | any");
    }
  }

  if (raw["max_cvss_block"] !== undefined) {
    const value = raw["max_cvss_block"];
    if (isFiniteNumber(value) && value >= 0 && value <= 10) {
      policy.max_cvss_block = value;
    } else {
      errors.push("max_cvss_block: must be a number between 0 and 10");
    }
  }

  const allowedRegistries = stringArrayField(raw, "allowed_registries", errors);
  if (allowedRegistries !== null) policy.allowed_registries = allowedRegistries;
  const forbiddenCategories = stringArrayField(raw, "forbidden_categories", errors);
  if (forbiddenCategories !== null) policy.forbidden_categories = forbiddenCategories;
  const requiredCompliance = stringArrayField(raw, "required_compliance", errors);
  if (requiredCompliance !== null) {
    policy.required_compliance = requiredCompliance as ComplianceCertification[];
  }
  const requiredResidency = stringArrayField(raw, "required_data_residency", errors);
  if (requiredResidency !== null) policy.required_data_residency = requiredResidency;
  const approvedMcps = stringArrayField(raw, "approved_mcp_servers", errors);
  if (approvedMcps !== null) policy.approved_mcp_servers = approvedMcps;
  const bannedTraps = stringArrayField(raw, "banned_pricing_traps", errors);
  if (bannedTraps !== null) policy.banned_pricing_traps = bannedTraps as PricingTrap[];

  if (raw["max_lock_in"] !== undefined) {
    const value = raw["max_lock_in"];
    if (typeof value === "string" && LOCK_IN_LEVELS.has(value)) {
      policy.max_lock_in = value as MaxLockInLevel;
    } else {
      errors.push("max_lock_in: must be one of low | medium | high");
    }
  }

  if (raw["install_scripts"] !== undefined) {
    const value = raw["install_scripts"];
    if (typeof value === "string" && INSTALL_SCRIPT_POLICIES.has(value)) {
      policy.install_scripts = value as RepoPolicy["install_scripts"];
    } else {
      errors.push("install_scripts: must be one of block | warn | allow");
    }
  }

  if (raw["min_package_age_days"] !== undefined) {
    const value = raw["min_package_age_days"];
    if (isFiniteNumber(value) && value >= 0) {
      policy.min_package_age_days = value;
    } else {
      errors.push("min_package_age_days: must be a non-negative number");
    }
  }

  if (raw["release_cooldown_days"] !== undefined) {
    const value = raw["release_cooldown_days"];
    if (isFiniteNumber(value) && value >= 0) {
      policy.release_cooldown_days = value;
    } else {
      errors.push("release_cooldown_days: must be a non-negative number");
    }
  }

  for (const key of ["ecosystem", "runtime_target"] as const) {
    if (raw[key] !== undefined) {
      const value = raw[key];
      if (typeof value === "string" && value.trim()) {
        policy[key] = value.trim();
      } else {
        errors.push(`${key}: must be a non-empty string`);
      }
    }
  }

  for (const key of ["require_official_mcp", "block_ai_training_default"] as const) {
    if (raw[key] !== undefined) {
      const value = raw[key];
      if (typeof value === "boolean") {
        policy[key] = value;
      } else {
        errors.push(`${key}: must be a boolean`);
      }
    }
  }

  const allowlist = stringArrayField(raw, "allowlist", errors);
  if (allowlist !== null) policy.allowlist = allowlist;
  const blocklist = stringArrayField(raw, "blocklist", errors);
  if (blocklist !== null) policy.blocklist = blocklist;

  if (raw["decisions"] !== undefined) {
    const value = raw["decisions"];
    if (!Array.isArray(value)) {
      errors.push("decisions: must be an array of decision objects");
    } else {
      const parsedDecisions: PolicyDecision[] = [];
      for (const [idx, item] of value.entries()) {
        if (
          !isPlainObject(item) ||
          typeof item["layer"] !== "string" ||
          !item["layer"].trim() ||
          typeof item["chosen_id"] !== "string" ||
          !item["chosen_id"].trim()
        ) {
          errors.push(`decisions[${idx}]: must have non-empty string layer and chosen_id`);
          continue;
        }
        const entry: PolicyDecision = {
          layer: item["layer"].trim(),
          chosen_id: item["chosen_id"].trim(),
        };
        if (Array.isArray(item["rejected_ids"])) {
          entry.rejected_ids = item["rejected_ids"]
            .filter((r): r is string => typeof r === "string" && Boolean(r.trim()))
            .map((r) => r.trim());
        }
        if (typeof item["rationale"] === "string" && item["rationale"].trim()) {
          entry.rationale = item["rationale"].trim();
        }
        if (typeof item["decided_at"] === "string" && item["decided_at"].trim()) {
          entry.decided_at = item["decided_at"].trim();
        }
        if (typeof item["adr_path"] === "string" && item["adr_path"].trim()) {
          entry.adr_path = item["adr_path"].trim();
        }
        parsedDecisions.push(entry);
      }
      policy.decisions = parsedDecisions;
    }
  }

  return { policy: { ...policy }, errors };
}

/**
 * Parse `.toolchain/policy.json` text. Never throws. Unknown keys are
 * reported but known keys still apply; a field with the wrong type or an
 * out-of-range value is reported and ignored.
 */
export function parseRepoPolicy(text: string): RepoPolicyParseResult {
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch (e) {
    return {
      policy: {},
      errors: [`invalid JSON: ${e instanceof Error ? e.message : String(e)}`],
    };
  }
  return parseRepoPolicyObject(raw);
}

export type PolicyViolation = {
  resource_id: string;
  rule: string;
  severity: "error" | "warning";
  detail: string;
};

export type PolicyComplianceReport = {
  passed: boolean;
  checked_ids: string[];
  missing_ids: string[];
  violations: PolicyViolation[];
  warnings: PolicyViolation[];
};

function checkRecordAgainstPolicy(
  rec: CatalogRecord,
  policy: RepoPolicy,
  violations: PolicyViolation[],
  warnings: PolicyViolation[],
): void {
  const pushErr = (rule: string, detail: string) =>
    violations.push({ resource_id: rec.id, rule, severity: "error", detail });
  const pushWarn = (rule: string, detail: string) =>
    warnings.push({ resource_id: rec.id, rule, severity: "warning", detail });

  if (policy.blocklist?.some((b) => b === rec.id || b.toLowerCase() === rec.name.toLowerCase())) {
    pushErr("blocklist", `${rec.name} (${rec.id}) is explicitly blocked by org policy.`);
  }
  if (
    policy.forbidden_categories?.some(
      (c) => c === rec.primary_category || c === rec.subcategory || rec.categories.includes(c),
    )
  ) {
    pushErr("forbidden_categories", `${rec.id} belongs to a forbidden category.`);
  }

  const spdx = rec.license?.spdx ?? null;
  if (policy.license_policy === "permissive-only" && spdx && !isPermissiveSpdx(spdx)) {
    pushErr("license_policy", `${rec.id} license "${spdx}" violates permissive-only policy.`);
  } else if (policy.license_policy === "no-copyleft" && spdx && isCopyleftSpdx(spdx)) {
    pushErr("license_policy", `${rec.id} license "${spdx}" violates no-copyleft policy.`);
  }

  if (policy.max_cvss_block !== undefined) {
    const scores = (rec.security?.advisories ?? [])
      .map((a) => a.cvss_score)
      .filter((s): s is number => typeof s === "number");
    if (scores.length > 0 && Math.max(...scores) >= policy.max_cvss_block) {
      pushErr(
        "max_cvss_block",
        `${rec.id} has advisory CVSS ${Math.max(...scores)} >= policy limit ${policy.max_cvss_block}.`,
      );
    }
  }

  const aiTrain = rec.operations?.ai_training_opt_out ?? rec.security?.ai_training_opt_out;
  if (policy.block_ai_training_default && aiTrain === "trains_by_default") {
    pushErr("block_ai_training_default", `${rec.id} trains models on customer data by default.`);
  }

  if (policy.require_official_mcp && rec.agent_access && rec.agent_access.mcp_official !== true) {
    pushErr("require_official_mcp", `${rec.id} does not expose a verified official MCP server.`);
  }

  if (policy.approved_mcp_servers?.length && rec.kind === "mcp_server") {
    if (!policy.approved_mcp_servers.includes(rec.id)) {
      pushErr("approved_mcp_servers", `MCP server ${rec.id} is not in approved_mcp_servers.`);
    }
  }

  if (policy.required_compliance?.length) {
    const certs = new Set([
      ...(rec.operations?.compliance_certifications ?? []),
      ...(rec.security?.compliance_certifications ?? []),
    ]);
    for (const req of policy.required_compliance) {
      if (!certs.has(req)) {
        if (certs.size === 0) {
          pushWarn(
            "required_compliance",
            `${rec.id} compliance (${req}) is unverified in catalog.`,
          );
        } else {
          pushErr("required_compliance", `${rec.id} is missing required certification "${req}".`);
        }
      }
    }
  }

  if (policy.required_data_residency?.length) {
    const regions = new Set(
      [
        ...(rec.operations?.data_residency_regions ?? []),
        ...(rec.security?.data_residency_regions ?? []),
      ].map((r) => r.toUpperCase()),
    );
    for (const req of policy.required_data_residency) {
      if (!regions.has(req.toUpperCase())) {
        if (regions.size === 0) {
          pushWarn(
            "required_data_residency",
            `${rec.id} data residency for "${req}" is unverified in catalog.`,
          );
        } else {
          pushErr(
            "required_data_residency",
            `${rec.id} does not list required data residency "${req}".`,
          );
        }
      }
    }
  }

  if (policy.max_lock_in && rec.lock_in?.level && rec.lock_in.level !== "unknown") {
    if (LOCK_IN_RANK[rec.lock_in.level] > LOCK_IN_RANK[policy.max_lock_in]) {
      pushErr(
        "max_lock_in",
        `${rec.id} lock-in "${rec.lock_in.level}" exceeds org max "${policy.max_lock_in}".`,
      );
    }
  }

  if (policy.banned_pricing_traps?.length) {
    const traps = rec.pricing?.pricing_traps ?? [];
    for (const banned of policy.banned_pricing_traps) {
      if (traps.includes(banned)) {
        pushErr("banned_pricing_traps", `${rec.id} carries banned pricing trap "${banned}".`);
      }
    }
  }

  for (const dec of policy.decisions ?? []) {
    if (dec.rejected_ids?.includes(rec.id)) {
      pushErr(
        "locked_decision",
        `${rec.id} was rejected for layer "${dec.layer}" in favor of ${dec.chosen_id}${dec.adr_path ? ` (${dec.adr_path})` : ""}.`,
      );
    }
  }
}

/** Evaluate a stack of resource IDs against an executable org policy (`toolchain.policy.yaml`). */
export function evaluatePolicyCompliance(
  records: CatalogRecord[],
  stackIds: string[],
  policy: RepoPolicy,
): PolicyComplianceReport {
  const byId = new Map(records.map((r) => [r.id, r]));
  const violations: PolicyViolation[] = [];
  const warnings: PolicyViolation[] = [];
  const checkedIds: string[] = [];
  const missingIds: string[] = [];

  for (const id of [...new Set(stackIds)]) {
    const rec = byId.get(id);
    if (!rec) {
      missingIds.push(id);
      continue;
    }
    checkedIds.push(rec.id);
    checkRecordAgainstPolicy(rec, policy, violations, warnings);
  }

  return {
    passed: violations.length === 0,
    checked_ids: checkedIds,
    missing_ids: missingIds,
    violations,
    warnings,
  };
}
