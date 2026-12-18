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
import { MCP_PROMPT_NAMES, MCP_TOOL_NAMES, MCP_URI_TEMPLATES } from "@toolchain-run/catalog-core";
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
  compareResourcesTool,
  evidenceRefs,
  getCompatibilityTool,
  getResource,
  listTaxonomyTool,
  neverUseForTool,
  pinForTool,
  recordById,
  searchFilterHash,
  searchResources,
  selectStackTool,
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

/** The 8 core engineering-stack tools registered by ToolChain. */
export const CORE_TOOL_NAMES = [...MCP_TOOL_NAMES] as const;

export const ALL_TOOL_NAMES: readonly string[] = [...MCP_TOOL_NAMES];

export type ToolchainProfile = "core" | "full";

const PROFILE_SET = new Set<ToolchainProfile>(["core", "full"]);

/** Parse a profile name (`core | full`), or null if invalid. */
export function parseToolProfile(raw: string | null | undefined): ToolchainProfile | null {
  if (!raw) return null;
  const v = raw.trim().toLowerCase() as ToolchainProfile;
  return PROFILE_SET.has(v) ? v : null;
}

/**
 * Resolve the tool profile from the environment. `TOOLCHAIN_PROFILE` always wins.
 */
export function resolveToolProfile(
  env: Record<string, string | undefined> = process.env,
  transportDefault: ToolchainProfile = "core",
): ToolchainProfile {
  return parseToolProfile(env["TOOLCHAIN_PROFILE"]) ?? transportDefault;
}

/** Tool names registered for a profile. Resources and prompts are unaffected. */
export function toolNamesForProfile(_profile: ToolchainProfile): readonly string[] {
  return CORE_TOOL_NAMES;
}

const READ_ONLY_ANNOTATIONS = {
  readOnlyHint: true,
  destructiveHint: false,
  idempotentHint: true,
  openWorldHint: false,
} as const;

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

const PERSONA_VIEW_ENUM = z.enum([
  "compact",
  "founder",
  "principal_engineer",
  "coding_agent",
  "security_dd",
  "full",
]);

const GET_RESOURCE_OUT = z.looseObject({
  ...OUTPUT_COMMON,
  found: z.boolean().optional(),
  id: z.string().optional(),
  view: PERSONA_VIEW_ENUM.optional(),
  data: z.unknown().optional(),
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
  view: PERSONA_VIEW_ENUM.optional(),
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

/** Cache hints live with the renderer that emits them (`format.ts`). */
export { MCP_CACHE_HINTS } from "./format";

/** Deterministic SHA-256 fingerprint of the read-only MCP tool catalog contract. */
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
  const enabledTools = new Set(toolNamesForProfile(opts.profile ?? resolveToolProfile(opts.env)));
  const registerTool = ((name: string, config: unknown, handler: unknown) => {
    if (!enabledTools.has(name)) return;
    (server.registerTool as (...args: unknown[]) => unknown)(name, config, handler);
  }) as McpServer["registerTool"];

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
        "One resource by id. detail: summary (default), sections, section, spec, delta, decision, full; optional persona view slice.",
      inputSchema: {
        id: z.string().max(200),
        detail: z
          .enum(["summary", "sections", "section", "spec", "delta", "decision", "full"])
          .optional(),
        view: PERSONA_VIEW_ENUM.optional(),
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
        view: args.view,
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
    "compare_resources",
    {
      description:
        "Dimension matrix for 2-5 resources (supports persona view slices). Never crowns a winner.",
      inputSchema: {
        ids: z.array(z.string().max(200)).min(2).max(5),
        dimensions: z.array(z.string()).optional(),
        view: PERSONA_VIEW_ENUM.optional(),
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
            view: args.view,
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
    "pin_for",
    {
      description: "Exact verified stable version + manifest snippet for one record.",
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
      description: "Deprecated, EOL, or AI coding trap records to avoid.",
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

  // 5 URI Resource Templates with argument completions
  server.registerResource(
    "taxonomy",
    "toolchain://taxonomy",
    {
      description: "Engineering taxonomy with live counts.",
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
    "skill-catalog-research",
    "toolchain://skill/catalog-research",
    {
      description:
        "Portable Agent Skill (agentskills.io SKILL.md) delivered over MCP teaching progressive ToolChain querying and evidence citation.",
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
