import * as fs from "node:fs";
import * as path from "node:path";
import * as url from "node:url";
import type { ErrorObject, ValidateFunction } from "ajv";
import Ajv from "ajv";
import Ajv2020 from "ajv/dist/2020";
import schemaV1 from "../resource.schema.json";
import type {
  CatalogRecord,
  Evidence,
  LifecycleStatus,
  ResourceV2,
  SoftwareStatusState,
} from "./types.js";

// Lazy: compiling at module load uses `new Function` (eval), which the
// production CSP blocks. This module is reachable from the web bundle via
// the package barrel, so the compile must not run at import time.
let validateV1: ValidateFunction | null = null;
function getValidateV1(): ValidateFunction {
  validateV1 ??= new Ajv({ strict: false, allErrors: true }).compile(schemaV1);
  return validateV1;
}

const ajv2020 = new Ajv2020({ strict: false, allErrors: true });

export type ValidationResult = {
  valid: boolean;
  errors: { path: string; message: string }[];
};

function findSchemasRoot(): string | null {
  const candidates = [
    path.resolve(process.cwd(), "knowledge/schemas"),
    path.resolve(path.dirname(url.fileURLToPath(import.meta.url)), "../../../knowledge/schemas"),
    path.resolve(path.dirname(url.fileURLToPath(import.meta.url)), "../../../../knowledge/schemas"),
  ];
  for (const dir of candidates) {
    if (fs.existsSync(path.join(dir, "resource.base.schema.json"))) return dir;
  }
  return null;
}

const validatorCache = new Map<string, ValidateFunction>();

function loadValidator(relPath: string): ValidateFunction {
  const cached = validatorCache.get(relPath);
  if (cached) return cached;
  const root = findSchemasRoot();
  if (!root) {
    throw new Error(`Unable to locate knowledge/schemas directory for ${relPath}`);
  }
  const rootAbs = path.resolve(root);
  const absPath = path.resolve(path.join(rootAbs, relPath));
  if (absPath !== rootAbs && !absPath.startsWith(rootAbs + path.sep)) {
    throw new Error(`schema path escapes schemas root: ${relPath}`);
  }
  const raw = JSON.parse(fs.readFileSync(absPath, "utf8")) as Record<string, unknown>;
  const fn = ajv2020.compile(raw);
  validatorCache.set(relPath, fn);
  return fn;
}

function formatErrors(
  errs: ErrorObject[] | null | undefined,
  prefix = "",
): { path: string; message: string }[] {
  return (errs ?? []).map((e) => ({
    path: `${prefix}${e.instancePath}` || "(root)",
    message: e.message ?? "invalid",
  }));
}

export function validateResourceV2(obj: unknown): ValidationResult {
  const validateBase = loadValidator("resource.base.schema.json");
  const baseValid = validateBase(obj) as boolean;
  const errors = formatErrors(validateBase.errors);

  if (obj && typeof obj === "object") {
    const rec = obj as Record<string, unknown>;
    const kind = rec["kind"];
    const spec = rec["spec"];
    if (typeof kind === "string" && spec !== undefined && /^[a-z][a-z0-9_]*$/.test(kind)) {
      const root = findSchemasRoot();
      const kindRel = `kinds/${kind}.schema.json`;
      if (root && fs.existsSync(path.join(root, kindRel))) {
        try {
          const validateSpec = loadValidator(kindRel);
          const specValid = validateSpec(spec) as boolean;
          if (!specValid) {
            errors.push(...formatErrors(validateSpec.errors, "/spec"));
          }
        } catch (err) {
          errors.push({
            path: "/kind",
            message: err instanceof Error ? err.message : "invalid kind schema",
          });
        }
      }
    }
  }

  return { valid: baseValid && errors.length === 0, errors };
}

export function validateResource(obj: unknown): ValidationResult {
  if (obj && typeof obj === "object") {
    const ver = (obj as Record<string, unknown>)["schema_version"];
    if (ver === "2.0.0" || ver === "2.1.0" || ver === "2.2.0") {
      return validateResourceV2(obj);
    }
  }
  const validate = getValidateV1();
  const valid = validate(obj) as boolean;
  return { valid, errors: formatErrors(validate.errors) };
}

export function validateCollection(obj: unknown): ValidationResult {
  const fn = loadValidator("collection.schema.json");
  const valid = fn(obj) as boolean;
  return { valid, errors: formatErrors(fn.errors) };
}

export function validateTaxonomy(obj: unknown): ValidationResult {
  const fn = loadValidator("taxonomy.schema.json");
  const valid = fn(obj) as boolean;
  return { valid, errors: formatErrors(fn.errors) };
}

export function validateRedirects(obj: unknown): ValidationResult {
  const fn = loadValidator("redirects.schema.json");
  const valid = fn(obj) as boolean;
  return { valid, errors: formatErrors(fn.errors) };
}

export function validatePlaybook(obj: unknown): ValidationResult {
  const fn = loadValidator("playbook.schema.json");
  const valid = fn(obj) as boolean;
  return { valid, errors: formatErrors(fn.errors) };
}

export function validateBrandAssets(obj: unknown): ValidationResult {
  const fn = loadValidator("brand-assets.schema.json");
  const valid = fn(obj) as boolean;
  return { valid, errors: formatErrors(fn.errors) };
}

function mapSoftwareStateToLifecycle(state: SoftwareStatusState): LifecycleStatus {
  if (state === "deprecated") return "deprecated";
  if (state === "archived" || state === "discontinued") return "unavailable";
  return "active";
}

function mapTierToVerification(tier: string): Evidence["verification"] {
  if (tier === "tier1_official_primary") return "verified_from_official_source";
  if (tier === "tier2_registry_advisory") return "verified_from_registry";
  if (tier === "tier3_independent_audit") return "observed_by_automated_check";
  return "community_report";
}

/**
 * Normalize a canonical v2.0.0 frontmatter record into a unified CatalogRecord
 * compatible with search, comparison, SQLite, CLI, MCP, and Web UI surfaces.
 */
export function normalizeV2Record(
  rec: ResourceV2,
  meta: {
    body: string;
    sections: { name: string; file: string; body: string }[];
    path: string;
    slug: string;
  },
): CatalogRecord {
  const categories = [...new Set([rec.primary_category, rec.subcategory, ...rec.tags])];
  const evidence: Evidence[] = rec.evidence.map((e) => ({
    id: e.id,
    claim: e.claim,
    source_url: e.source_url,
    source_type:
      e.source_tier === "tier2_registry_advisory" ? "package_registry" : "official_documentation",
    scope: e.version_scope ? { versions: [e.version_scope] } : {},
    observed_at: e.observed_at,
    verification: mapTierToVerification(e.source_tier),
    confidence: e.source_tier === "tier1_official_primary" ? "high" : "medium",
    source_tier: e.source_tier,
    version_scope: e.version_scope ?? null,
    ...(e.authority_type ? { authority_type: e.authority_type } : {}),
  }));

  const lifecycleStatus: LifecycleStatus =
    rec.verification.status === "stale"
      ? "stale"
      : rec.verification.status === "disputed"
        ? "disputed"
        : mapSoftwareStateToLifecycle(rec.software_status.state);

  const specTransports = Array.isArray(rec.spec?.["transports"])
    ? (rec.spec?.["transports"] as string[])
    : [];

  return {
    schema_version: rec.schema_version,
    id: rec.id,
    record_revision: rec.record_revision,
    kind: rec.kind,
    name: rec.name,
    aliases: rec.aliases,
    summary: rec.summary,
    categories,
    primary_category: rec.primary_category,
    subcategory: rec.subcategory,
    tags: rec.tags,
    maintainer: rec.maintainer,
    external_ids: rec.external_ids,
    links: {
      ...rec.links,
      advisories: rec.links.security_advisories ?? rec.links.advisories ?? null,
    },
    evidence,
    license: rec.license,
    pricing: rec.pricing,
    lifecycle: {
      status: lifecycleStatus,
      checked_at: rec.verification.last_verified_at,
    },
    software_status: rec.software_status,
    verification: rec.verification,
    versions: rec.versions,
    fit: rec.fit,
    relationships: rec.relationships ?? [],
    security: rec.security,
    unknowns: rec.unknowns,
    lock_in: rec.lock_in,
    ...(rec.delivery_model ? { delivery_model: rec.delivery_model } : {}),
    ...(rec.target_ecosystems ? { target_ecosystems: rec.target_ecosystems } : {}),
    ...(rec.runtime_targets ? { runtime_targets: rec.runtime_targets } : {}),
    ...(rec.manifest_file ? { manifest_file: rec.manifest_file } : {}),
    ...(rec.agent_access ? { agent_access: rec.agent_access } : {}),
    ...(rec.human_fit ? { human_fit: rec.human_fit } : {}),
    ...(rec.ai_coding_fit ? { ai_coding_fit: rec.ai_coding_fit } : {}),
    ...(rec.ecosystem_health ? { ecosystem_health: rec.ecosystem_health } : {}),
    ...(rec.operations ? { operations: rec.operations } : {}),
    ...(rec.capabilities ? { capabilities: rec.capabilities } : {}),
    ...(rec.decision_events ? { decision_events: rec.decision_events } : {}),
    ...(rec.known_regrets ? { known_regrets: rec.known_regrets } : {}),
    spec: rec.spec,
    profile: {
      languages: rec.languages ?? [],
      platforms: rec.platforms ?? [],
      use_when: rec.fit.use_when,
      avoid_when: rec.fit.avoid_when,
      tradeoffs: rec.fit.tradeoffs ?? [],
      unknowns: rec.unknowns,
      compatibility: (rec.relationships ?? []).map((rel) => ({
        ...rel,
        version_constraint: rel.target_version_range ?? rel.source_version_range ?? null,
      })),
      transports: specTransports,
    },
    _body: meta.body,
    _sections: meta.sections,
    _form: "single-file",
    _kind_dir: rec.primary_category,
    _slug: meta.slug,
    _path: meta.path,
  };
}
