/**
 * Repo policy pack: a project-local JSON policy (`.toolchain/policy.json`)
 * that tightens firewall/audit decisions beyond catalog defaults.
 *
 * JSON only in v1 — catalog-core has no YAML dependency, so adding one for
 * this file alone is not worth it. YAML support is deferred; the CLI loader
 * reads the file as text and this parser accepts JSON only.
 *
 * `parseRepoPolicy` never throws: invalid JSON yields errors plus an empty
 * policy, unknown keys are listed in errors while known keys still apply,
 * and a field with the wrong type reports an error and is ignored.
 */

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
};

export type RepoPolicyParseResult = {
  policy: RepoPolicy;
  errors: string[];
};

const LICENSE_POLICIES = new Set(["permissive-only", "no-copyleft", "any"]);
const INSTALL_SCRIPT_POLICIES = new Set(["block", "warn", "allow"]);

const KNOWN_KEYS = new Set([
  "license_policy",
  "max_cvss_block",
  "allowed_registries",
  "forbidden_categories",
  "install_scripts",
  "min_package_age_days",
  "release_cooldown_days",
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
  for (const key of ["allowed_registries", "forbidden_categories"] as const) {
    const value = policy[key];
    if (value === undefined) continue;
    if (
      !Array.isArray(value) ||
      value.some((entry) => typeof entry !== "string" || !entry.trim())
    ) {
      errors.push(`${key}: must be an array of non-empty strings`);
    }
  }
  return errors;
}

/**
 * Parse `.toolchain/policy.json` text. Never throws. Unknown keys are
 * reported but known keys still apply; a field with the wrong type or an
 * out-of-range value is reported and ignored.
 */
export function parseRepoPolicy(text: string): RepoPolicyParseResult {
  const errors: string[] = [];
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch (e) {
    return {
      policy: {},
      errors: [`invalid JSON: ${e instanceof Error ? e.message : String(e)}`],
    };
  }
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

  return { policy: { ...policy }, errors };
}
