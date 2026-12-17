/**
 * Shared MCP tool, prompt, completion, and resource registration.
 *
 * Both the stdio (`server.ts`) and Vercel HTTP (`http.ts`) transports call
 * `registerTools` with their own `CatalogSource`, so tool schemas, descriptions,
 * annotations, prompts, completions, and payload shaping stay identical.
 */
import { createHash } from "node:crypto";
import { completable } from "@modelcontextprotocol/sdk/server/completable.js";
import { type McpServer, ResourceTemplate } from "@modelcontextprotocol/sdk/server/mcp.js";
import {
  auditSkills,
  MCP_PROMPT_NAMES,
  MCP_TOOL_NAMES,
  MCP_URI_TEMPLATES,
  proposeUpgradePatch,
  vetSkillContent,
} from "@toolchain-run/catalog-core";
import { canonicalJson } from "@toolchain-run/catalog-schema/security";
import { z } from "zod";
import { catalogMeta, withCatalog } from "./catalog-meta";
import { AGENT_CONTRACT } from "./contract";
import { renderErrorPayload, renderPayload } from "./format";
import {
  enforceBudget,
  projectFields,
  resolveCursor,
  resolveOffset,
  UnknownProjectionFieldError,
  withTokenEstimate,
} from "./payload";
import type { CatalogSource } from "./source";
import {
  analyzeStackHealthTool,
  auditMcpConfigsTool,
  auditProjectManifestTool,
  changesSinceTool,
  checkCompatibilityTool,
  checkDependenciesTool,
  compareResourcesTool,
  contextPackTool,
  estimateStackCostTool,
  evidenceRefs,
  generateAdrTool,
  getCollectionTool,
  getCompatibilityTool,
  getDocsHandoffTool,
  getEcosystemTool,
  getPlaybookTool,
  getResource,
  getResources,
  getStackRecipeTool,
  getVersionDeltaTool,
  listTaxonomyTool,
  neverUseForTool,
  pinForTool,
  planMigrationTool,
  preflightTool,
  prepareProjectBlueprintTool,
  recordById,
  resolveEntityTool,
  searchFilterHash,
  searchResources,
  selectStackTool,
  upgradePlanTool,
  verifyCompletionTool,
  vetMcpTool,
  withState,
} from "./tools";

export { MCP_PROMPT_NAMES, MCP_TOOL_NAMES, MCP_URI_TEMPLATES };

/** Card fields only present when search runs with `detail: "full"`. */
const FULL_CARD_ONLY_FIELDS = new Set([
  "categories",
  "subcategory",
  "matched_fields",
  "license_status",
  "software_status",
  "verification_status",
  "freshness",
  "evidence_ids",
  "links",
]);

/** Tools kept in the slim `TOOLCHAIN_PROFILE=core` registration. */
export const CORE_TOOL_NAMES = [
  "preflight",
  "search_resources",
  "get_resource",
  "compare_resources",
  "audit_project_manifest",
  "select_stack",
  "pin_for",
  "never_use_for",
] as const;

/** Guard-focused profile for CI/firewall/security-sensitive coding sessions. */
export const FIREWALL_TOOL_NAMES = [
  "preflight",
  "check_dependencies",
  "pin_for",
  "audit_project_manifest",
  "never_use_for",
  "vet_mcp",
  "vet_skill",
  "audit_mcp_configs",
  "verify_completion",
] as const;

/** Architecture & founder/CTO decision profile (stack, TCO, migration, ADR, compat). */
export const ARCHITECT_TOOL_NAMES = [
  "preflight",
  "search_resources",
  "get_resource",
  "compare_resources",
  "select_stack",
  "prepare_project_blueprint",
  "get_compatibility",
  "get_ecosystem",
  "estimate_stack_cost",
  "plan_migration",
  "propose_upgrade_patch",
  "generate_adr",
  "get_stack_recipe",
] as const;

/**
 * Every tool the full profile registers: `MCP_TOOL_NAMES` from catalog-core
 * (deduped against `check_compatibility` for safety).
 */
export const ALL_TOOL_NAMES: readonly string[] = [
  ...new Set<string>([...MCP_TOOL_NAMES, "check_compatibility"]),
];

export type ToolchainProfile = "core" | "firewall" | "architect" | "full";

const PROFILE_SET = new Set<ToolchainProfile>(["core", "firewall", "architect", "full"]);

/** Parse a profile name (`core | firewall | architect | full`), or null if invalid. */
export function parseToolProfile(raw: string | null | undefined): ToolchainProfile | null {
  if (!raw) return null;
  const v = raw.trim().toLowerCase() as ToolchainProfile;
  return PROFILE_SET.has(v) ? v : null;
}

/**
 * Resolve the tool profile from the environment. `TOOLCHAIN_PROFILE` always wins.
 * Without env, the transport decides (both stdio and remote HTTP default to core).
 */
export function resolveToolProfile(
  env: Record<string, string | undefined> = process.env,
  transportDefault: ToolchainProfile = "core",
): ToolchainProfile {
  return parseToolProfile(env["TOOLCHAIN_PROFILE"]) ?? transportDefault;
}

/** Tool names registered for a profile. Resources and prompts are unaffected. */
export function toolNamesForProfile(profile: ToolchainProfile): readonly string[] {
  if (profile === "core") return CORE_TOOL_NAMES;
  if (profile === "firewall") return FIREWALL_TOOL_NAMES;
  if (profile === "architect") return ARCHITECT_TOOL_NAMES;
  return ALL_TOOL_NAMES;
}

const READ_ONLY_ANNOTATIONS = {
  readOnlyHint: true,
  destructiveHint: false,
  idempotentHint: true,
  openWorldHint: false,
} as const;

/**
 * Declared output shapes for the main tools (advertised as `outputSchema`).
 *
 * Every field is optional: `fields` projection can drop any key, error
 * payloads share the success channel, and budget truncation adds keys.
 * Loose objects keep unlisted payload keys valid; nested record bodies stay
 * `unknown` so a schema surprise can never fail a real payload. Top-level
 * scalars and arrays carry the contract agents parse.
 */
const OUTPUT_COMMON = {
  catalog: z.unknown().optional(),
  tokens_est: z.number().optional(),
  truncated: z.boolean().optional(),
  state: z.string().optional(),
  note: z.string().optional(),
};

const SEARCH_CARD_OUT = z.looseObject({
  id: z.string().optional(),
  name: z.string().optional(),
  kind: z.string().optional(),
  summary: z.string().optional(),
  latest_stable: z.string().nullable().optional(),
});

const SEARCH_META_OUT = z.looseObject({
  total: z.number().optional(),
  returned: z.number().optional(),
  has_more: z.boolean().optional(),
  next_cursor: z.string().nullable().optional(),
  hint: z.string().optional(),
});

const SEARCH_OUT = z.looseObject({
  ...OUTPUT_COMMON,
  items: z.array(SEARCH_CARD_OUT).optional(),
  meta: SEARCH_META_OUT.optional(),
  results: z
    .array(
      z.looseObject({
        query: z.string().optional(),
        items: z.array(z.unknown()).optional(),
        meta: z.unknown().optional(),
      }),
    )
    .optional(),
});

const GET_RESOURCE_OUT = z.looseObject({
  ...OUTPUT_COMMON,
  found: z.boolean().optional(),
  id: z.string().optional(),
  record_revision: z.number().optional(),
  name: z.string().optional(),
  kind: z.string().optional(),
  summary: z.string().optional(),
  latest_stable: z.string().nullable().optional(),
  sections: z
    .array(z.looseObject({ name: z.string().optional(), hint: z.string().optional() }))
    .optional(),
  section: z.string().optional(),
  body: z.string().optional(),
  available_sections: z.array(z.string()).optional(),
  resource: z.unknown().optional(),
  spec: z.unknown().optional(),
  external_ids: z.unknown().optional(),
  context7_id: z.string().optional(),
  changed_sections: z.array(z.unknown()).optional(),
  unchanged_sections: z.array(z.string()).optional(),
  section_hashes: z.record(z.string(), z.string()).optional(),
  evidence: z.record(z.string(), z.unknown()).optional(),
  links: z.unknown().optional(),
  error_code: z.string().optional(),
  error: z.string().optional(),
  did_you_mean: z.array(z.string()).optional(),
  next_actions: z.array(z.unknown()).optional(),
});

const COMPARE_OUT = z.looseObject({
  ...OUTPUT_COMMON,
  ids: z.array(z.string()).optional(),
  identity: z
    .array(
      z.looseObject({
        id: z.string().optional(),
        name: z.string().optional(),
        kind: z.string().optional(),
      }),
    )
    .optional(),
  dimensions: z.array(z.string()).optional(),
  matrix: z.record(z.string(), z.array(z.unknown())).optional(),
  missing_ids: z.array(z.string()).optional(),
  thin_coverage: z.array(z.unknown()).optional(),
});

const CHECK_COMPATIBILITY_OUT = z.looseObject({
  ...OUTPUT_COMMON,
  found: z.boolean().optional(),
  a_id: z.string().optional(),
  b_id: z.string().optional(),
  compatible: z.boolean().nullable().optional(),
  relation: z.string().nullable().optional(),
  edges: z.array(z.unknown()).optional(),
  conflicts: z.array(z.unknown()).optional(),
  checked_versions: z
    .looseObject({
      a: z.string().nullable().optional(),
      b: z.string().nullable().optional(),
    })
    .optional(),
  missing_ids: z.array(z.string()).optional(),
  reason: z.string().optional(),
  error: z.string().optional(),
});

const AUDIT_OUT = z.looseObject({
  ...OUTPUT_COMMON,
  schema_version: z.string().optional(),
  audited_at: z.string().optional(),
  manifests_parsed: z.unknown().optional(),
  summary: z
    .looseObject({
      resolved_count: z.number().optional(),
      unresolved_count: z.number().optional(),
      eol_count: z.number().optional(),
    })
    .optional(),
  findings: z.unknown().optional(),
  resolved_dependencies: z.array(z.unknown()).optional(),
  unresolved_packages: z.array(z.unknown()).optional(),
  eol_or_outdated: z.array(z.unknown()).optional(),
  license_alerts: z.array(z.unknown()).optional(),
  advisory_findings: z.array(z.unknown()).optional(),
  stack_conflicts: z.array(z.unknown()).optional(),
  recommended_playbooks: z.array(z.unknown()).optional(),
  cyclonedx_bom: z.unknown().optional(),
  omitted: z.array(z.string()).optional(),
});

const RESOLVE_ENTITY_OUT = z.looseObject({
  ...OUTPUT_COMMON,
  status: z.enum(["resolved", "ambiguous", "not_found"]).optional(),
  query: z.string().optional(),
  canonical_id: z.string().optional(),
  match_kind: z.string().optional(),
  redirected_from: z.string().nullable().optional(),
  confidence: z.enum(["high", "medium"]).optional(),
  name: z.string().optional(),
  kind: z.string().optional(),
  latest_stable: z.string().nullable().optional(),
  official_site: z.string().nullable().optional(),
  documentation: z.string().nullable().optional(),
  repository: z.string().nullable().optional(),
  candidates: z.array(z.unknown()).optional(),
  suggestions: z.array(z.unknown()).optional(),
  reason: z.string().optional(),
});

/** Cache hints now live with the renderer that emits them (`format.ts`). */
export { MCP_CACHE_HINTS } from "./format";

/** Deterministic SHA-256 fingerprint of the read-only MCP tool catalog contract (rug-pull check). */
export function computeToolCatalogFingerprint(): string {
  const manifest = {
    tools: [...ALL_TOOL_NAMES],
    prompts: [...MCP_PROMPT_NAMES],
    uri_templates: [...MCP_URI_TEMPLATES],
    annotations: READ_ONLY_ANNOTATIONS,
  };
  return createHash("sha256").update(canonicalJson(manifest)).digest("hex");
}

function prefixComplete(values: string[], value: string, max = 25): string[] {
  const q = value.trim().toLowerCase();
  return values.filter((v) => v.toLowerCase().includes(q)).slice(0, max);
}

/** Structured recovery for an unknown projection field, or null. */
function projectionError(error: unknown) {
  if (!(error instanceof UnknownProjectionFieldError)) return null;
  return {
    ...renderErrorPayload({
      error_code: "UNKNOWN_FIELDS",
      error: error.message,
      unknown_fields: error.fields,
      available_fields: error.available,
    }),
  };
}

/** Apply the token budget, attach snapshot identity, then estimate. */
function finish(
  out: Record<string, unknown>,
  catalog: ReturnType<typeof catalogMeta>,
  maxTokens?: number,
) {
  const { payload } = enforceBudget(out, maxTokens);
  return renderPayload(withTokenEstimate(withCatalog(payload, catalog)));
}

export function registerTools(
  server: McpServer,
  source: CatalogSource,
  opts: {
    profile?: ToolchainProfile;
    env?: Record<string, string | undefined>;
  } = {},
): void {
  const catalog = catalogMeta(source);
  const decorate = (out: Record<string, unknown>) => withCatalog(out, catalog);
  const resourceIds = source.recordIds ? source.recordIds() : source.records.map((r) => r.id);
  const collectionSlugs = source.collections.map((c) => c.slug);
  const playbookSlugs = source.playbooks.map((p) => p.slug);
  const enabledTools = new Set(toolNamesForProfile(opts.profile ?? resolveToolProfile(opts.env)));
  const registerTool = ((name: string, config: unknown, handler: unknown) => {
    if (!enabledTools.has(name)) return;
    (server.registerTool as (...args: unknown[]) => unknown)(name, config, handler);
  }) as McpServer["registerTool"];

  // Prompts direct agents through tools; each registration below is guarded
  // by the full-profile tools its workflow names (see enabledTools checks).

  registerTool(
    "list_taxonomy",
    {
      description: "Categories, subcategories, counts, and kinds. detail='full' adds labels.",
      inputSchema: {
        category: z.string().optional(),
        detail: z.enum(["compact", "full"]).optional(),
        max_tokens: z.number().int().min(500).max(20000).optional(),
      },
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async (args) => {
      const out = listTaxonomyTool(source, args.category, args.detail);
      return {
        ...finish(out, catalog, args.max_tokens),
      };
    },
  );

  registerTool(
    "search_resources",
    {
      description: "Ranked discovery cards with hard filters. Page with cursor; trim with fields.",
      inputSchema: {
        query: z.string().optional(),
        queries: z.array(z.string().min(1)).min(1).max(5).optional(),
        category: z.string().optional(),
        subcategory: z.string().optional(),
        kind: z.array(z.string()).optional(),
        categories: z.array(z.string()).optional(),
        tags: z.array(z.string()).optional(),
        license_spdx: z.string().optional(),
        compatible_with: z.string().optional(),
        not_compatible_with: z.string().optional(),
        exclude_kinds: z.array(z.string()).optional(),
        exclude_tags: z.array(z.string()).optional(),
        exclude_license_spdx: z.array(z.string()).optional(),
        exclude_pricing_models: z.array(z.string()).optional(),
        exclude_ids: z.array(z.string()).optional(),
        version_status_in: z
          .array(z.enum(["current", "supported", "maintenance", "eol", "unknown"]))
          .optional(),
        spec_equals: z.record(z.string(), z.unknown()).optional(),
        exclude_advisory_severity: z
          .array(z.enum(["critical", "high", "medium", "low"]))
          .optional(),
        facets: z.boolean().optional(),
        language: z.string().optional(),
        platform: z.string().optional(),
        ecosystem: z.string().optional(),
        runtime_target: z.string().optional(),
        has_official_mcp: z.boolean().optional(),
        supports_write: z.boolean().optional(),
        pricing_model: z.string().optional(),
        open_source: z.boolean().optional(),
        self_hostable: z.boolean().optional(),
        lifecycle: z.array(z.string()).optional(),
        detail: z.enum(["card", "full"]).optional(),
        limit: z.number().int().min(1).max(20).optional(),
        cursor: z.string().optional(),
        offset: z.number().int().min(0).optional(),
        fields: z.array(z.string()).optional(),
        state: z.string().optional(),
        max_tokens: z.number().int().min(500).max(20000).optional(),
      },
      outputSchema: SEARCH_OUT,
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async (args) => {
      const searchArgs = {
        category: args.category,
        subcategory: args.subcategory,
        kind: args.kind,
        categories: args.categories,
        tags: args.tags,
        licenseSpdx: args.license_spdx,
        compatibleWith: args.compatible_with,
        notCompatibleWith: args.not_compatible_with,
        excludeKinds: args.exclude_kinds,
        excludeTags: args.exclude_tags,
        excludeLicenseSpdx: args.exclude_license_spdx,
        excludePricingModels: args.exclude_pricing_models,
        excludeIds: args.exclude_ids,
        versionStatusIn: args.version_status_in,
        specEquals: args.spec_equals,
        excludeAdvisorySeverity: args.exclude_advisory_severity,
        facets: args.facets,
        language: args.language,
        platform: args.platform,
        ecosystem: args.ecosystem,
        runtimeTarget: args.runtime_target,
        hasOfficialMcp: args.has_official_mcp,
        supportsWrite: args.supports_write,
        pricingModel: args.pricing_model,
        openSource: args.open_source,
        selfHostable: args.self_hostable,
        lifecycle: args.lifecycle,
        // A projection naming a full-card-only field forces full cards, so
        // projectFields never rejects a legitimate request on slim cards.
        detail:
          args.detail ??
          (args.fields?.some((f) => FULL_CARD_ONLY_FIELDS.has(f.split(".")[0] ?? ""))
            ? "full"
            : undefined),
        limit: args.limit,
        offset: resolveOffset(args.offset, args.cursor),
      };
      if (!args.queries?.length && args.cursor) {
        const resolved = resolveCursor(args.offset, args.cursor, {
          filterHash: searchFilterHash({ ...searchArgs, query: args.query }),
          catalogVersion: catalog.version,
        });
        if (resolved.stale) {
          return {
            ...renderErrorPayload({
              error_code: "CURSOR_STALE",
              error: resolved.reason ?? "stale cursor",
              hint: "Restart pagination without cursor.",
              next_actions: [
                { tool: "search_resources", args: { query: args.query, limit: args.limit ?? 5 } },
              ],
            }),
          };
        }
        searchArgs.offset = resolved.offset;
      }
      let projected: Record<string, unknown>;
      try {
        if (args.queries?.length) {
          const results = args.queries.map((query) => ({
            query,
            ...projectFields({ ...searchResources(source, { ...searchArgs, query }) }, args.fields),
          }));
          projected = withState({ results }, args.state);
        } else {
          const out = searchResources(source, { ...searchArgs, query: args.query });
          projected = projectFields(withState({ ...out }, args.state), args.fields);
        }
      } catch (error) {
        const failure = projectionError(error);
        if (failure) return failure;
        throw error;
      }
      return { ...finish(projected, catalog, args.max_tokens) };
    },
  );

  registerTool(
    "get_resource",
    {
      description:
        "One resource by id. detail: summary (default), sections, section, spec, delta, decision, full.",
      inputSchema: {
        id: z.string().max(200),
        detail: z
          .enum(["summary", "sections", "section", "spec", "delta", "decision", "full"])
          .optional(),
        section: z.string().optional(),
        known_section_hashes: z.record(z.string(), z.string()).optional(),
        software_version: z.string().optional(),
        installed_version: z.string().optional(),
        fields: z.array(z.string()).optional(),
        include_evidence: z.boolean().optional(),
        state: z.string().optional(),
        max_tokens: z.number().int().min(500).max(20000).optional(),
      },
      outputSchema: GET_RESOURCE_OUT,
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async (args) => {
      const out = getResource(source, args.id, {
        detail: args.section ? "section" : (args.detail ?? "summary"),
        section: args.section,
        knownSectionHashes: args.known_section_hashes,
        softwareVersion: args.software_version,
        installedVersion: args.installed_version,
      });
      if (out.found === false) return { ...renderErrorPayload(out) };
      const payload = withState(
        {
          ...out,
          ...(args.include_evidence ? { evidence: evidenceRefs(source, [out.id]) } : {}),
        },
        args.state,
      );
      let projected: ReturnType<typeof decorate>;
      try {
        projected = projectFields(decorate(payload), args.fields);
      } catch (error) {
        const failure = projectionError(error);
        if (failure) return failure;
        throw error;
      }
      return { ...finish(projected, catalog, args.max_tokens) };
    },
  );

  registerTool(
    "get_resources",
    {
      description: "Up to 10 resource summaries in one call; unknown IDs land in missing_ids.",
      inputSchema: {
        ids: z.array(z.string().max(200)).min(1).max(10),
        detail: z
          .enum(["summary", "sections", "section", "spec", "delta", "decision", "full"])
          .optional(),
        known_section_hashes: z.record(z.string(), z.string()).optional(),
        section: z.string().optional(),
        fields: z.array(z.string()).optional(),
        include_evidence: z.boolean().optional(),
        state: z.string().optional(),
        offset: z.number().int().min(0).optional(),
        limit: z.number().int().min(1).max(10).optional(),
        max_tokens: z.number().int().min(500).max(20000).optional(),
      },
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async (args) => {
      // Page over the requested ids before the token budget, so a dropped
      // tail is recoverable by re-calling with the returned next_offset.
      const offset = args.offset ?? 0;
      const pageIds = args.limit
        ? args.ids.slice(offset, offset + args.limit)
        : args.ids.slice(offset);
      const out = {
        ...getResources(source, pageIds, {
          detail: args.section ? "section" : (args.detail ?? "summary"),
          section: args.section,
          knownSectionHashes: args.known_section_hashes,
          includeEvidence: args.include_evidence,
          state: args.state,
        }),
        total_count: args.ids.length,
        offset,
        ...(offset + pageIds.length < args.ids.length
          ? { next_offset: offset + pageIds.length }
          : {}),
      };
      let projected: Record<string, unknown>;
      try {
        projected = projectFields(out, args.fields);
      } catch (error) {
        const failure = projectionError(error);
        if (failure) return failure;
        throw error;
      }
      return { ...finish(projected, catalog, args.max_tokens) };
    },
  );

  registerTool(
    "compare_resources",
    {
      description: "Dimension matrix for 2-5 resources. Never crowns a winner.",
      inputSchema: {
        ids: z.array(z.string().max(200)).min(2).max(5),
        dimensions: z.array(z.string()).optional(),
        format: z.enum(["json", "human"]).optional(),
        repo_files: z
          .array(z.object({ filename: z.string().max(200), content: z.string().max(200_000) }))
          .max(10)
          .optional(),
        state: z.string().optional(),
        max_tokens: z.number().int().min(500).max(20000).optional(),
      },
      outputSchema: COMPARE_OUT,
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async (args) => {
      const out = withState(
        {
          ...compareResourcesTool(source, args.ids, args.dimensions, {
            format: args.format,
            repoFiles: args.repo_files,
          }),
        },
        args.state,
      );
      return { ...finish(out as unknown as Record<string, unknown>, catalog, args.max_tokens) };
    },
  );

  registerTool(
    "get_compatibility",
    {
      description: "Versioned edges, multi-hop, shortest path, or change impact.",
      inputSchema: {
        id: z.string().max(200),
        target_id: z.string().max(200).optional(),
        relation: z.array(z.string()).optional(),
        depth: z.number().int().min(1).max(4).optional(),
        limit: z.number().int().min(1).max(100).optional(),
        path_to: z.string().optional(),
        impact_event: z
          .object({
            event_kind: z.enum([
              "version_upgrade",
              "security_advisory",
              "deprecation",
              "ownership_change",
              "license_change",
              "mcp_permission_change",
            ]),
            from_version: z.string().optional(),
            to_version: z.string().optional(),
            advisory_id: z.string().optional(),
            summary: z.string().optional(),
          })
          .optional(),
        max_tokens: z.number().int().min(500).max(20000).optional(),
      },
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async (args) => {
      const out = getCompatibilityTool(source, args.id, {
        targetId: args.target_id,
        relation: args.relation,
        depth: args.depth,
        limit: args.limit,
        pathTo: args.path_to,
        impactEvent: args.impact_event,
      });
      return {
        ...(out.found === false ? renderErrorPayload(out) : finish(out, catalog, args.max_tokens)),
      };
    },
  );

  registerTool(
    "check_compatibility",
    {
      description: "Pair verdict: compatible yes/no/unknown (null = no edge).",
      inputSchema: {
        a_id: z.string().max(200),
        b_id: z.string().max(200),
        a_version: z.string().optional(),
        b_version: z.string().optional(),
        max_tokens: z.number().int().min(500).max(20000).optional(),
      },
      outputSchema: CHECK_COMPATIBILITY_OUT,
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async (args) => {
      const out = checkCompatibilityTool(source, args.a_id, args.b_id, {
        aVersion: args.a_version,
        bVersion: args.b_version,
      });
      return {
        ...(out.found === false ? renderErrorPayload(out) : finish(out, catalog, args.max_tokens)),
      };
    },
  );

  registerTool(
    "select_stack",
    {
      description: "One-per-layer stack under stated constraints.",
      inputSchema: {
        description: z.string(),
        languages: z.array(z.string()).optional(),
        ecosystem: z.string().optional(),
        runtime_target: z.string().optional(),
        deployment: z.string().optional(),
        requirements: z.array(z.string()).optional(),
        constraints: z.array(z.string()).optional(),
        existing_stack: z.array(z.string()).optional(),
        repo_files: z
          .array(z.object({ filename: z.string().max(200), content: z.string().max(200_000) }))
          .max(10)
          .optional(),
        detail: z.enum(["brief", "full"]).optional(),
        state: z.string().optional(),
        max_tokens: z.number().int().min(500).max(20000).optional(),
      },
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async (args) => {
      const out = selectStackTool(
        source,
        {
          description: args.description,
          languages: args.languages,
          ecosystem: args.ecosystem,
          runtime_target: args.runtime_target,
          deployment: args.deployment,
          requirements: args.requirements,
          constraints: args.constraints,
          existing_stack: args.existing_stack,
        },
        { state: args.state, detail: args.detail, repoFiles: args.repo_files },
      );
      return { ...finish(out as unknown as Record<string, unknown>, catalog, args.max_tokens) };
    },
  );

  registerTool(
    "upgrade_plan",
    {
      description: "Ordered upgrade steps, breaking changes, and edges to re-check.",
      inputSchema: {
        id: z.string().max(200),
        from: z.string(),
        to: z.string().optional(),
        max_tokens: z.number().int().min(500).max(20000).optional(),
      },
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async (args) => {
      const out = upgradePlanTool(source, args.id, { from: args.from, to: args.to });
      return {
        ...(out.found === false ? renderErrorPayload(out) : finish(out, catalog, args.max_tokens)),
      };
    },
  );

  registerTool(
    "get_version_delta",
    {
      description: "Majors crossed between two versions, with migration links and delta excerpts.",
      inputSchema: {
        id: z.string().max(200),
        from: z.string(),
        to: z.string().optional(),
        max_tokens: z.number().int().min(500).max(20000).optional(),
      },
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async (args) => {
      const out = getVersionDeltaTool(source, args.id, { from: args.from, to: args.to });
      return {
        ...(out.found === false ? renderErrorPayload(out) : finish(out, catalog, args.max_tokens)),
      };
    },
  );

  registerTool(
    "get_docs_handoff",
    {
      description: "Context7 handoff: context7_id, version_for_context7, docs URL, next_call.",
      inputSchema: {
        ids: z.array(z.string().max(200)).min(1).max(10),
        installed_versions: z.record(z.string(), z.string()).optional(),
        max_tokens: z.number().int().min(500).max(20000).optional(),
      },
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async (args) => {
      const out = getDocsHandoffTool(source, args.ids, {
        installed_versions: args.installed_versions,
      });
      return { ...finish(out as unknown as Record<string, unknown>, catalog, args.max_tokens) };
    },
  );

  registerTool(
    "check_dependencies",
    {
      description:
        "Firewall verdicts for proposed dependencies: pass/block/unknown, pins, vetting.",
      inputSchema: {
        proposals: z
          .array(
            z.object({
              name: z.string(),
              id: z.string().optional(),
              version: z.string().optional(),
              kind: z.string().optional(),
            }),
          )
          .min(1)
          .max(20),
        license_policy: z.enum(["permissive-only", "no-copyleft", "any"]).optional(),
        max_cvss_block: z.number().min(0).max(10).optional(),
        max_tokens: z.number().int().min(500).max(20000).optional(),
      },
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async (args) => {
      const out = checkDependenciesTool(source, args.proposals, {
        licensePolicy: args.license_policy,
        maxCvssBlock: args.max_cvss_block,
      });
      return { ...finish(out as unknown as Record<string, unknown>, catalog, args.max_tokens) };
    },
  );

  registerTool(
    "pin_for",
    {
      description: "Catalog pin + manifest snippet for one record, firewall-gated.",
      inputSchema: {
        id: z.string().optional(),
        name: z.string().optional(),
        license_policy: z.enum(["permissive-only", "no-copyleft", "any"]).optional(),
        compatible_with: z.string().optional(),
        max_cvss_block: z.number().min(0).max(10).optional(),
        desired_version: z.string().optional(),
        range_style: z.enum(["exact", "catalog"]).optional(),
        max_tokens: z.number().int().min(500).max(20000).optional(),
      },
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async (args) => {
      const out = pinForTool(source, {
        id: args.id,
        name: args.name,
        licensePolicy: args.license_policy,
        compatibleWith: args.compatible_with,
        maxCvssBlock: args.max_cvss_block,
        desiredVersion: args.desired_version,
        rangeStyle: args.range_style,
      });
      return { ...finish(out as unknown as Record<string, unknown>, catalog, args.max_tokens) };
    },
  );

  registerTool(
    "never_use_for",
    {
      description: "Deprecated/EOL/critical-CVSS records to avoid in a pool.",
      inputSchema: {
        stack_ids: z.array(z.string()).optional(),
        category: z.string().optional(),
        subcategory: z.string().optional(),
        query: z.string().optional(),
        limit: z.number().int().min(1).max(50).optional(),
        max_tokens: z.number().int().min(500).max(20000).optional(),
      },
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async (args) => {
      const out = neverUseForTool(source, {
        stackIds: args.stack_ids,
        category: args.category,
        subcategory: args.subcategory,
        query: args.query,
        limit: args.limit,
      });
      return { ...finish(out as unknown as Record<string, unknown>, catalog, args.max_tokens) };
    },
  );

  registerTool(
    "context_pack",
    {
      description: "Budgeted Markdown brief: never-use, pins, compat, pitfalls.",
      inputSchema: {
        task: z.string().min(1),
        stack_ids: z.array(z.string()).optional(),
        lock_pins: z
          .union([
            z.record(z.string(), z.string()),
            z.array(
              z.union([
                z.string(),
                z.looseObject({
                  id: z.string().max(200),
                  version: z.string().optional(),
                  pinned_version: z.string().optional(),
                  pin: z.string().optional(),
                }),
              ]),
            ),
          ])
          .optional(),
        budget_tokens: z.number().int().min(0).max(20000).optional(),
        license_policy: z.enum(["permissive-only", "no-copyleft", "any"]).optional(),
        task_title: z.string().optional(),
        requirements: z.array(z.string()).optional(),
        acceptance_criteria: z.array(z.string()).optional(),
        token_budget: z.number().int().min(0).optional(),
        tokens_used: z.number().int().min(0).optional(),
        max_tokens: z.number().int().min(500).max(20000).optional(),
      },
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async (args) => {
      const out = contextPackTool(source, {
        task: args.task,
        stackIds: args.stack_ids,
        lockPins: args.lock_pins,
        budgetTokens: args.budget_tokens,
        licensePolicy: args.license_policy,
        taskTitle: args.task_title,
        requirements: args.requirements,
        acceptanceCriteria: args.acceptance_criteria,
        tokenBudget: args.token_budget,
        tokensUsed: args.tokens_used,
      });
      return { ...finish(out as unknown as Record<string, unknown>, catalog, args.max_tokens) };
    },
  );

  registerTool(
    "vet_mcp",
    {
      description:
        "Static vetting for one MCP server: publisher match, tool-name collisions, schema-drift pins. Unknown is never safe.",
      inputSchema: {
        id: z.string().optional(),
        name: z.string().optional(),
        configured_tools: z
          .array(
            z.looseObject({
              name: z.string().max(200),
              description: z.string().max(5000).optional(),
              inputSchema: z.unknown().optional(),
              annotations: z.unknown().optional(),
            }),
          )
          .max(100)
          .optional(),
        pinned_tools: z
          .array(z.looseObject({ name: z.string().max(200), fingerprint: z.string().max(500) }))
          .max(100)
          .optional(),
        peer_servers: z
          .array(
            z.looseObject({
              id: z.string().max(200),
              tools: z.array(z.string().max(200)).max(100),
            }),
          )
          .max(20)
          .optional(),
        max_tokens: z.number().int().min(500).max(20000).optional(),
      },
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async (args) => {
      const out = vetMcpTool(source, {
        id: args.id,
        name: args.name,
        configuredTools: args.configured_tools,
        pinnedTools: args.pinned_tools,
        peerServers: args.peer_servers,
      });
      return { ...finish(out as unknown as Record<string, unknown>, catalog, args.max_tokens) };
    },
  );

  registerTool(
    "vet_skill",
    {
      description:
        "Static zero-execution security scan of SKILL.md or agent rule files for hidden Unicode, prompt injection, RCE, exfiltration, and secrets.",
      inputSchema: {
        path: z.string().max(300).optional(),
        content: z.string().max(500_000).optional(),
        files: z
          .array(
            z.object({
              path: z.string().min(1).max(300),
              content: z.string().max(500_000),
            }),
          )
          .max(20)
          .optional(),
        max_tokens: z.number().int().min(500).max(20000).optional(),
      },
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async (args) => {
      if (args.files && args.files.length > 0) {
        return { ...finish(auditSkills(args.files), catalog, args.max_tokens) };
      }
      if (!args.content) {
        return renderErrorPayload({
          error_code: "MISSING_SKILL_CONTENT",
          error:
            "Pass 'content' (or 'files[]') — ToolChain MCP is stateless and cannot read local disk.",
          catalog,
        });
      }
      return {
        ...finish(
          vetSkillContent({ path: args.path ?? "SKILL.md", content: args.content }),
          catalog,
          args.max_tokens,
        ),
      };
    },
  );

  registerTool(
    "verify_completion",
    {
      description:
        "Check an agent's done-claims against lock/policy/audit/checks evidence. Missing evidence is unknown, never pass.",
      inputSchema: {
        claims: z.array(z.string()).min(1).max(20),
        lock: z.unknown().optional(),
        policy: z
          .looseObject({
            license_policy: z.string().optional(),
            allowed_registries: z.array(z.string()).optional(),
            blocked_packages: z.array(z.string()).optional(),
          })
          .optional(),
        audit: z.unknown().optional(),
        checks: z
          .array(
            z.looseObject({
              id: z.string(),
              status: z.enum(["pass", "fail", "skip", "unknown"]),
              detail: z.string().optional(),
              evidence: z.unknown().optional(),
            }),
          )
          .optional(),
        max_tokens: z.number().int().min(500).max(20000).optional(),
      },
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async (args) => {
      const out = verifyCompletionTool(source, {
        claims: args.claims,
        lock: args.lock,
        policy: args.policy,
        audit: args.audit,
        checks: args.checks,
      });
      return { ...finish(out as unknown as Record<string, unknown>, catalog, args.max_tokens) };
    },
  );

  registerTool(
    "propose_upgrade_patch",
    {
      description:
        "Generate unified diff upgrading EOL/CVE packages or hardening .mcp.json secrets/npx pins.",
      inputSchema: {
        filename: z.string().max(200),
        content: z.string().max(500_000),
        targets: z.array(z.string().max(200)).max(50).optional(),
        overrides: z.record(z.string(), z.string()).optional(),
        max_tokens: z.number().int().min(500).max(20000).optional(),
      },
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async (args) => {
      const out = proposeUpgradePatch(source.records, {
        filename: args.filename,
        content: args.content,
        targets: args.targets,
        overrides: args.overrides,
      });
      return { ...finish(out as unknown as Record<string, unknown>, catalog, args.max_tokens) };
    },
  );

  registerTool(
    "audit_mcp_configs",
    {
      description:
        "Audit MCP client config contents for plaintext secrets, shell commands, unpinned servers. Secrets masked, names only.",
      inputSchema: {
        configs: z
          .array(z.looseObject({ path: z.string().max(500), content: z.string().max(1_000_000) }))
          .min(1)
          .max(20),
        cwd: z.string().optional(),
        max_tokens: z.number().int().min(500).max(20000).optional(),
      },
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async (args) => {
      const out = auditMcpConfigsTool(source, args.configs, { cwd: args.cwd });
      return { ...finish(out as unknown as Record<string, unknown>, catalog, args.max_tokens) };
    },
  );

  registerTool(
    "get_collection",
    {
      description: "Curated collections, or one collection with hydrated members.",
      inputSchema: {
        slug: z.string().optional(),
        max_tokens: z.number().int().min(500).max(20000).optional(),
      },
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async (args) => {
      const out = getCollectionTool(source, args.slug);
      return {
        ...("found" in out && out.found === false
          ? renderErrorPayload(out)
          : finish(out, catalog, args.max_tokens)),
      };
    },
  );

  registerTool(
    "prepare_project_blueprint",
    {
      description: "Layered stack blueprint with trade-offs and unknowns.",
      inputSchema: {
        description: z.string().min(5),
        requirements: z.array(z.string()).optional(),
        languages: z.array(z.string()).optional(),
        deployment: z.string().optional(),
        constraints: z.array(z.string()).optional(),
        existing_stack: z.array(z.string()).optional(),
        include_skills: z.boolean().optional(),
        include_mcp: z.boolean().optional(),
        max_candidates_per_layer: z.number().int().min(1).max(5).optional(),
        max_tokens: z.number().int().min(500).max(20000).optional(),
      },
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async (args) => {
      const out = prepareProjectBlueprintTool(source, args);
      return {
        ...finish(out, catalog, args.max_tokens),
      };
    },
  );

  registerTool(
    "get_playbook",
    {
      description: "Playbook index, or one playbook with pitfalls and checklists.",
      inputSchema: {
        slug: z.string().optional(),
        query: z.string().optional(),
        detail: z.enum(["summary", "steps", "full"]).optional(),
        offset: z.number().int().min(0).optional(),
        limit: z.number().int().min(1).max(100).optional(),
        max_tokens: z.number().int().min(500).max(20000).optional(),
      },
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async (args) => {
      const out = getPlaybookTool(source, {
        slug: args.slug,
        query: args.query,
        detail: args.detail,
      });
      if ("found" in out && out.found === false) return { ...renderErrorPayload(out) };
      if ("playbooks" in out) {
        // Index page: slice before the token budget so the dropped tail is
        // recoverable via next_offset instead of silently lost.
        const offset = args.offset ?? 0;
        const allPlaybooks = out.playbooks ?? [];
        const total = out.total ?? allPlaybooks.length;
        const page = args.limit
          ? allPlaybooks.slice(offset, offset + args.limit)
          : allPlaybooks.slice(offset);
        const paged = {
          ...out,
          playbooks: page,
          count: page.length,
          total_count: total,
          offset,
          ...(offset + page.length < total ? { next_offset: offset + page.length } : {}),
        };
        return { ...finish(paged, catalog, args.max_tokens) };
      }
      return { ...finish(out as unknown as Record<string, unknown>, catalog, args.max_tokens) };
    },
  );

  registerTool(
    "resolve_entity",
    {
      description: "Resolve a name, alias, domain, PURL, repo, or legacy ID to a canonical ID.",
      inputSchema: {
        query: z.string().min(1),
        max_tokens: z.number().int().min(500).max(20000).optional(),
      },
      outputSchema: RESOLVE_ENTITY_OUT,
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async (args) => {
      const out = resolveEntityTool(source, args.query);
      return {
        ...finish(out, catalog, args.max_tokens),
      };
    },
  );

  registerTool(
    "changes_since",
    {
      description: "Diff a cached catalog snapshot: unchanged, or changed and added IDs.",
      inputSchema: {
        since: z.string().min(1),
        known_revisions: z.record(z.string(), z.number().int()).optional(),
        max_tokens: z.number().int().min(500).max(20000).optional(),
      },
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async (args) => {
      const out = changesSinceTool(source, {
        since: args.since,
        knownRevisions: args.known_revisions,
      });
      return finish(out, catalog, args.max_tokens);
    },
  );

  registerTool(
    "audit_project_manifest",
    {
      description: "Audit manifests for EOL, licenses, conflicts.",
      inputSchema: {
        filename: z.string().max(200).optional(),
        content: z.string().max(1_000_000).optional(),
        dependencies: z.record(z.string(), z.string()).optional(),
        ecosystem: z
          .enum(["npm", "pypi", "cargo", "golang", "ruby", "maven", "unknown"])
          .optional(),
        manifests: z
          .array(
            z.object({
              filename: z.string().max(200).optional(),
              content: z.string().max(1_000_000).optional(),
              dependencies: z.record(z.string(), z.string()).optional(),
              ecosystem: z
                .enum(["npm", "pypi", "cargo", "golang", "ruby", "maven", "unknown"])
                .optional(),
            }),
          )
          .max(4)
          .optional(),
        only: z.enum(["all", "problems"]).optional(),
        max_tokens: z.number().int().min(500).max(20000).optional(),
      },
      outputSchema: AUDIT_OUT,
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async (args) => {
      const inputs = args.manifests?.length
        ? args.manifests.map((m) => ({
            filename: m.filename,
            content: m.content,
            dependencies: m.dependencies,
            ecosystem: m.ecosystem,
          }))
        : [
            {
              filename: args.filename,
              content: args.content,
              dependencies: args.dependencies,
              ecosystem: args.ecosystem,
            },
          ];
      const hasPayload = inputs.some(
        (m) =>
          (typeof m.content === "string" && m.content.trim().length > 0) ||
          (m.dependencies && Object.keys(m.dependencies).length > 0),
      );
      if (!hasPayload) {
        return renderErrorPayload({
          error_code: "MISSING_MANIFEST_CONTENT",
          error:
            "No manifest content or dependencies provided. ToolChain MCP is stateless and cannot read local files from disk.",
          hint: "Pass file text in 'content' or a map in 'dependencies', or run CLI: `toolchain audit . --json`.",
          catalog,
        });
      }
      const out = auditProjectManifestTool(source, inputs, { only: args.only });
      return {
        ...finish(out, catalog, args.max_tokens),
      };
    },
  );

  registerTool(
    "get_ecosystem",
    {
      description: "Ecosystem-scoped tool map grouped by subcategory (rust, python, go, js/ts).",
      inputSchema: {
        ecosystem: z.string().max(80),
        include_polyglot: z.boolean().optional(),
        limit_per_layer: z.number().int().min(1).max(20).optional(),
        max_tokens: z.number().int().min(500).max(20000).optional(),
      },
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async (args) => {
      const out = getEcosystemTool(source, args.ecosystem, {
        includePolyglot: args.include_polyglot,
        limitPerLayer: args.limit_per_layer,
      });
      return {
        ...(out.found === false ? renderErrorPayload(out) : finish(out, catalog, args.max_tokens)),
      };
    },
  );

  registerTool(
    "estimate_stack_cost",
    {
      description: "Forecast monthly stack TCO and pricing cliffs across solo/seed/growth.",
      inputSchema: {
        ids: z.array(z.string().max(120)).min(1).max(20),
        seats: z.number().int().min(1).max(10000).optional(),
        max_tokens: z.number().int().min(500).max(20000).optional(),
      },
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async (args) => {
      const out = estimateStackCostTool(source, args.ids, { seats: args.seats });
      return { ...finish(out as unknown as Record<string, unknown>, catalog, args.max_tokens) };
    },
  );

  registerTool(
    "plan_migration",
    {
      description: "Cross-tool exit and migration plan (lock-in, importers, dual-run traps).",
      inputSchema: {
        from_id: z.string().max(120),
        to_id: z.string().max(120),
        max_tokens: z.number().int().min(500).max(20000).optional(),
      },
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async (args) => {
      const out = planMigrationTool(source, args.from_id, args.to_id);
      return { ...finish(out as unknown as Record<string, unknown>, catalog, args.max_tokens) };
    },
  );

  registerTool(
    "generate_adr",
    {
      description: "Emit an evidence-cited Markdown ADR comparing chosen tool vs alternatives.",
      inputSchema: {
        chosen_id: z.string().max(120),
        alternative_ids: z.array(z.string().max(120)).max(8).optional(),
        rationale: z.string().min(3).max(500),
        date: z.string().max(20).optional(),
        max_tokens: z.number().int().min(500).max(20000).optional(),
      },
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async (args) => {
      const out = generateAdrTool(source, {
        chosenId: args.chosen_id,
        alternativeIds: args.alternative_ids,
        rationale: args.rationale,
        date: args.date,
      });
      return { ...finish(out as unknown as Record<string, unknown>, catalog, args.max_tokens) };
    },
  );

  registerTool(
    "get_stack_recipe",
    {
      description: "List or resolve stage-aware full-stack recipes (MVP, Seed, SOC2, Rust).",
      inputSchema: {
        slug: z.string().max(120).optional(),
        max_tokens: z.number().int().min(500).max(20000).optional(),
      },
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async (args) => {
      const out = getStackRecipeTool(source, args.slug);
      return {
        ...(out && "found" in out && out.found === false
          ? renderErrorPayload(out as unknown as Record<string, unknown>)
          : finish(out as unknown as Record<string, unknown>, catalog, args.max_tokens)),
      };
    },
  );

  registerTool(
    "analyze_stack_health",
    {
      description: "Audit a tool list for EOL majors, CVEs, copyleft, MCP gaps, and lock-in.",
      inputSchema: {
        ids: z.array(z.string().max(120)).min(1).max(40),
        max_tokens: z.number().int().min(500).max(20000).optional(),
      },
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async (args) => {
      const out = analyzeStackHealthTool(source, args.ids);
      return { ...finish(out as unknown as Record<string, unknown>, catalog, args.max_tokens) };
    },
  );

  registerTool(
    "preflight",
    {
      description:
        "One-call task preflight: audit manifest, pin stack, flag traps/conflicts, hand off Context7 IDs.",
      inputSchema: {
        task: z.string().min(3).max(500),
        ecosystem: z.string().max(80).optional(),
        runtime_target: z.string().max(80).optional(),
        license_policy: z.enum(["permissive-only", "no-copyleft", "any"]).optional(),
        stack_ids: z.array(z.string().max(120)).max(20).optional(),
        manifest_filename: z.string().max(120).optional(),
        manifest_content: z.string().max(200_000).optional(),
        max_candidates: z.number().int().min(1).max(12).optional(),
        max_tokens: z.number().int().min(500).max(20000).optional(),
      },
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async (args) => {
      const manifests = args.manifest_content
        ? [{ filename: args.manifest_filename, content: args.manifest_content }]
        : undefined;
      const out = preflightTool(source, {
        task: args.task,
        ecosystem: args.ecosystem,
        runtime_target: args.runtime_target,
        license_policy: args.license_policy,
        stack_ids: args.stack_ids,
        manifests,
        max_candidates: args.max_candidates,
      });
      return { ...finish(out as unknown as Record<string, unknown>, catalog, args.max_tokens) };
    },
  );

  // 7 URI Resource Templates (including Skills-over-MCP) with argument completions
  server.registerResource(
    "taxonomy",
    "toolchain://taxonomy",
    {
      description: "Complete 12-category / 112-subcategory engineering taxonomy with live counts.",
      mimeType: "application/json",
    },
    async (uri) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "application/json",
          text: JSON.stringify(decorate(listTaxonomyTool(source)), null, 2),
        },
      ],
    }),
  );

  server.registerResource(
    "resource-summary",
    new ResourceTemplate("toolchain://resource/{id}", {
      list: undefined,
      complete: { id: (value) => prefixComplete(resourceIds, value) },
    }),
    {
      description: "Layer 2 decision summary for a canonical resource ID.",
      mimeType: "application/json",
    },
    async (uri, { id }) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "application/json",
          text: JSON.stringify(
            decorate(getResource(source, String(id), { detail: "summary" })),
            null,
            2,
          ),
        },
      ],
    }),
  );

  server.registerResource(
    "resource-section",
    new ResourceTemplate("toolchain://resource/{id}/section/{section}", {
      list: undefined,
      complete: {
        id: (value) => prefixComplete(resourceIds, value),
        section: (value, ctx) => {
          const rid = ctx?.arguments?.["id"];
          const rec = rid ? recordById(source, rid) : undefined;
          const names = (rec?._sections ?? []).map((s) => s.name);
          return prefixComplete(
            names.length > 0
              ? names
              : [
                  "overview",
                  "when-to-use",
                  "when-to-avoid",
                  "installation-and-setup",
                  "configuration-and-usage",
                  "limitations-and-trade-offs",
                  "security-and-trust",
                  "version-notes",
                  "sources-and-unknowns",
                ],
            value,
          );
        },
      },
    }),
    {
      description: "Layer 3 targeted H2 section of a canonical resource.",
      mimeType: "application/json",
    },
    async (uri, { id, section }) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "application/json",
          text: JSON.stringify(
            decorate(
              getResource(source, String(id), { detail: "section", section: String(section) }),
            ),
            null,
            2,
          ),
        },
      ],
    }),
  );

  server.registerResource(
    "collection",
    new ResourceTemplate("toolchain://collection/{slug}", {
      list: undefined,
      complete: { slug: (value) => prefixComplete(collectionSlugs, value) },
    }),
    {
      description: "Hydrated curated use-case or reference-stack collection.",
      mimeType: "application/json",
    },
    async (uri, { slug }) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "application/json",
          text: JSON.stringify(decorate(getCollectionTool(source, String(slug))), null, 2),
        },
      ],
    }),
  );

  server.registerResource(
    "playbook",
    new ResourceTemplate("toolchain://playbook/{slug}", {
      list: undefined,
      complete: { slug: (value) => prefixComplete(playbookSlugs, value) },
    }),
    {
      description:
        "Canonical engineering problem playbook with pitfalls, code patterns, and checklist.",
      mimeType: "application/json",
    },
    async (uri, { slug }) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "application/json",
          text: JSON.stringify(
            decorate(getPlaybookTool(source, { slug: String(slug), detail: "full" })),
            null,
            2,
          ),
        },
      ],
    }),
  );

  server.registerResource(
    "skill-catalog-research",
    "toolchain://skill/catalog-research",
    {
      description:
        "Portable Agent Skill (agentskills.io SKILL.md) delivered over MCP teaching progressive 4-layer ToolChain querying, evidence citation, and safety boundaries.",
      mimeType: "text/markdown",
    },
    async (uri) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "text/markdown",
          text: source.skillMarkdown,
        },
      ],
    }),
  );

  server.registerResource(
    "agent-contract",
    "toolchain://contract",
    {
      description:
        "One-read routing table, token budgets, failure recovery codes, and safety rules for agent clients.",
      mimeType: "text/markdown",
    },
    async (uri) => ({
      contents: [{ uri: uri.href, mimeType: "text/markdown", text: AGENT_CONTRACT }],
    }),
  );

  // 3 Reusable MCP Prompts with argument autocompletion
  if (enabledTools.has("get_playbook"))
    server.registerPrompt(
      "audit-stack",
      {
        description:
          "Guide an agent through auditing a project manifest for EOL majors, license risks, compatibility conflicts, and relevant playbooks.",
        argsSchema: {
          manifest_filename: z.string().optional(),
          focus: z.string().optional(),
        },
      },
      async ({ manifest_filename, focus }) => ({
        messages: [
          {
            role: "user",
            content: {
              type: "text",
              text: [
                `Audit this repository's ${manifest_filename ?? "package.json / pyproject.toml / Cargo.toml / go.mod"} using ToolChain MCP:`,
                "1. Call `audit_project_manifest` with the manifest file content or dependency map.",
                "2. For any EOL or maintenance dependency, call `get_resource` with `installed_version` to fetch migration guidance.",
                "3. For every matched playbook slug, call `get_playbook` to surface production pitfalls and verification checklists.",
                focus ? `4. Pay special attention to: ${focus}` : "",
                "Report exact versions, primary-source URLs, explicit unknowns, and never auto-run install commands without confirmation.",
              ]
                .filter(Boolean)
                .join("\n"),
            },
          },
        ],
      }),
    );

  if (enabledTools.has("prepare_project_blueprint") && enabledTools.has("get_playbook"))
    server.registerPrompt(
      "prepare-project",
      {
        description:
          "Generate a deterministic stack blueprint, compare finalists, and attach relevant problem playbooks before scaffolding code.",
        argsSchema: {
          description: z.string(),
          languages: z.string().optional(),
          constraints: z.string().optional(),
        },
      },
      async ({ description, languages, constraints }) => ({
        messages: [
          {
            role: "user",
            content: {
              type: "text",
              text: [
                `Prepare an evidence-backed architecture blueprint for: "${description}"`,
                languages ? `Languages: ${languages}` : "",
                constraints ? `Constraints: ${constraints}` : "",
                "Workflow:",
                "1. Call `prepare_project_blueprint` with the project description, languages, and constraints.",
                "2. Call `compare_resources` on the top 2-3 candidates for any contested layer (never crown a universal winner).",
                "3. Call `get_playbook` for matching architectural risks (auth, RLS, pooling, billing, RAG, migrations).",
                "4. Summarize decisions, version pins, security boundaries, and unresolved questions with primary-source URLs.",
              ]
                .filter(Boolean)
                .join("\n"),
            },
          },
        ],
      }),
    );

  if (enabledTools.has("get_compatibility"))
    server.registerPrompt(
      "compare-candidates",
      {
        description:
          "Run a structured, evidence-first side-by-side comparison without crowning an arbitrary winner.",
        argsSchema: {
          first_id: completable(z.string(), (val) => prefixComplete(resourceIds, val)),
          second_id: completable(z.string(), (val) => prefixComplete(resourceIds, val)),
        },
      },
      async ({ first_id, second_id }) => ({
        messages: [
          {
            role: "user",
            content: {
              type: "text",
              text: [
                `Compare \`${first_id}\` and \`${second_id}\` using ToolChain MCP:`,
                `1. Call \`compare_resources\` with ids: ["${first_id}", "${second_id}"].`,
                `2. Call \`get_compatibility\` on both IDs to check shared integrations or conflicts.`,
                "3. Present factual trade-offs, version posture, license/pricing models, and explicit unknowns. Do not declare a universal winner.",
              ].join("\n"),
            },
          },
        ],
      }),
    );
}
