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
import { MCP_PROMPT_NAMES, MCP_TOOL_NAMES, MCP_URI_TEMPLATES } from "@toolchain/catalog-core";
import { canonicalJson } from "@toolchain/catalog-schema/security";
import { z } from "zod";
import { AGENT_CONTRACT } from "./contract";
import { renderErrorPayload, renderPayload } from "./format";
import { enforceBudget, projectFields, resolveOffset, withTokenEstimate } from "./payload";
import type { CatalogSource } from "./source";
import {
  auditProjectManifestTool,
  compareResourcesTool,
  evidenceRefs,
  getCollectionTool,
  getCompatibilityTool,
  getPlaybookTool,
  getResource,
  getResources,
  listTaxonomyTool,
  prepareProjectBlueprintTool,
  resolveEntityTool,
  searchResources,
  selectStackTool,
  upgradePlanTool,
  withState,
} from "./tools";

export { MCP_PROMPT_NAMES, MCP_TOOL_NAMES, MCP_URI_TEMPLATES };

const READ_ONLY_ANNOTATIONS = {
  readOnlyHint: true,
  idempotentHint: true,
  destructiveHint: false,
  openWorldHint: false,
} as const;

export const MCP_CACHE_HINTS = {
  ttlMs: 300_000,
  cacheScope: "public" as const,
};

/** Deterministic SHA-256 fingerprint of the read-only MCP tool catalog contract (rug-pull check). */
export function computeToolCatalogFingerprint(): string {
  const manifest = {
    tools: [...MCP_TOOL_NAMES],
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

/** Apply the token budget, then the payload estimate. */
function finish(out: Record<string, unknown>, maxTokens?: number) {
  const { payload } = enforceBudget(out, maxTokens);
  return renderPayload(withTokenEstimate(payload));
}

export function registerTools(server: McpServer, source: CatalogSource): void {
  const resourceIds = source.records.map((r) => r.id);
  const collectionSlugs = source.collections.map((c) => c.slug);
  const playbookSlugs = source.playbooks.map((p) => p.slug);

  server.registerTool(
    "list_taxonomy",
    {
      title: "List taxonomy",
      description:
        "Layer 0 discovery: list the 9 engineering categories, 60 subcategories, resource counts, and 12 canonical resource kinds.",
      inputSchema: {
        category: z.string().optional(),
      },
      annotations: READ_ONLY_ANNOTATIONS,
      _meta: MCP_CACHE_HINTS,
    },
    async (args) => {
      const out = listTaxonomyTool(source, args.category);
      return {
        ...renderPayload(withTokenEstimate(out)),
      };
    },
  );

  server.registerTool(
    "search_resources",
    {
      title: "Search resources",
      description:
        "Layer 1 search: hard pre-filters + deterministic ranking, returning compact discovery cards (default 5, max 20). Page with `cursor` from meta.next_cursor; trim cards with `fields`. Empty results include a hint.",
      inputSchema: {
        query: z.string().optional(),
        category: z.string().optional(),
        subcategory: z.string().optional(),
        kind: z.array(z.string()).optional(),
        categories: z.array(z.string()).optional(),
        tags: z.array(z.string()).optional(),
        license_spdx: z.string().optional(),
        compatible_with: z.string().optional(),
        limit: z.number().int().min(1).max(20).optional(),
        cursor: z.string().optional().describe("Opaque next_cursor from a prior search"),
        offset: z.number().int().min(0).optional(),
        fields: z.array(z.string()).optional().describe("Top-level card fields to keep"),
        state: z.string().optional().describe("Opaque caller token, echoed back unchanged"),
        max_tokens: z.number().int().min(500).max(20000).optional(),
      },
      annotations: READ_ONLY_ANNOTATIONS,
      _meta: MCP_CACHE_HINTS,
    },
    async (args) => {
      const out = searchResources(source, {
        query: args.query,
        category: args.category,
        subcategory: args.subcategory,
        kind: args.kind,
        categories: args.categories,
        tags: args.tags,
        licenseSpdx: args.license_spdx,
        compatibleWith: args.compatible_with,
        limit: args.limit,
        offset: resolveOffset(args.offset, args.cursor),
      });
      return {
        ...finish(projectFields(withState({ ...out }, args.state), args.fields), args.max_tokens),
      };
    },
  );

  server.registerTool(
    "get_resource",
    {
      title: "Get resource",
      description:
        "Layer 2/3/4 progressive fetch: detail='summary' (default decision card), detail='sections' (names + one-line hints, cheapest way to pick a section), detail='section' with a name, or detail='full'. Pass software_version or installed_version (e.g. '6.28.0' or '14') for tracked major-version deltas and EOL/upgrade advisories. Resolves redirects automatically.",
      inputSchema: {
        id: z.string(),
        detail: z.enum(["summary", "sections", "section", "full"]).optional(),
        section: z.string().optional(),
        software_version: z.string().optional(),
        installed_version: z.string().optional(),
        fields: z.array(z.string()).optional().describe("Top-level fields to keep"),
        include_evidence: z.boolean().optional().describe("Attach deduped evidence refs"),
        state: z.string().optional().describe("Opaque caller token, echoed back unchanged"),
        max_tokens: z.number().int().min(500).max(20000).optional(),
      },
      annotations: READ_ONLY_ANNOTATIONS,
      _meta: MCP_CACHE_HINTS,
    },
    async (args) => {
      const out = getResource(source, args.id, {
        detail: args.section ? "section" : (args.detail ?? "summary"),
        section: args.section,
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
      return {
        ...renderPayload(withTokenEstimate(projectFields(payload, args.fields))),
      };
    },
  );

  server.registerTool(
    "get_resources",
    {
      title: "Get several resources",
      description:
        "Batch Layer 2 fetch: resolve and summarize up to 10 resource IDs in one call instead of N calls. Unknown IDs are listed in missing_ids; each item is the same payload as get_resource.",
      inputSchema: {
        ids: z.array(z.string()).min(1).max(10),
        detail: z.enum(["summary", "sections", "section", "full"]).optional(),
        section: z.string().optional(),
        fields: z.array(z.string()).optional(),
        include_evidence: z.boolean().optional(),
        state: z.string().optional(),
        max_tokens: z.number().int().min(500).max(20000).optional(),
      },
      annotations: READ_ONLY_ANNOTATIONS,
      _meta: MCP_CACHE_HINTS,
    },
    async (args) => {
      const out = getResources(source, args.ids, {
        detail: args.section ? "section" : (args.detail ?? "summary"),
        section: args.section,
        includeEvidence: args.include_evidence,
        state: args.state,
      });
      return {
        ...finish(projectFields(out, args.fields as string[] | undefined), args.max_tokens),
      };
    },
  );

  server.registerTool(
    "compare_resources",
    {
      title: "Compare resources",
      description:
        "Compare 2-5 resources side by side on factual dimensions with explicit unknowns. Never crowns a winner.",
      inputSchema: {
        ids: z.array(z.string()).min(2).max(5),
        dimensions: z.array(z.string()).optional(),
        state: z.string().optional(),
        max_tokens: z.number().int().min(500).max(20000).optional(),
      },
      annotations: READ_ONLY_ANNOTATIONS,
      _meta: MCP_CACHE_HINTS,
    },
    async (args) => {
      const out = withState(
        { ...compareResourcesTool(source, args.ids, args.dimensions) },
        args.state,
      );
      return { ...finish(out, args.max_tokens) };
    },
  );

  server.registerTool(
    "get_compatibility",
    {
      title: "Get compatibility & impact",
      description:
        "Traverse outgoing and incoming versioned compatibility edges for a resource ID. Supports multi-hop traversal (`depth` 1-4), shortest path (`path_to`), or downstream change-impact analysis (`impact_event`).",
      inputSchema: {
        id: z.string(),
        target_id: z.string().optional(),
        relation: z.array(z.string()).optional(),
        depth: z.number().int().min(1).max(4).optional(),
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
      },
      annotations: READ_ONLY_ANNOTATIONS,
      _meta: MCP_CACHE_HINTS,
    },
    async (args) => {
      const out = getCompatibilityTool(source, args.id, {
        targetId: args.target_id,
        relation: args.relation,
        depth: args.depth,
        pathTo: args.path_to,
        impactEvent: args.impact_event,
      });
      return {
        ...(out.found === false ? renderErrorPayload(out) : renderPayload(withTokenEstimate(out))),
      };
    },
  );

  server.registerTool(
    "select_stack",
    {
      title: "Select a stack under constraints",
      description:
        "Deterministic stack choice: one candidate per architecture layer for the stated description, languages, deployment, and hard constraints, plus rejected candidates with the reason they lost and explicit unknowns. Not a universal winner.",
      inputSchema: {
        description: z.string(),
        languages: z.array(z.string()).optional(),
        deployment: z.string().optional(),
        requirements: z.array(z.string()).optional(),
        constraints: z.array(z.string()).optional(),
        existing_stack: z.array(z.string()).optional(),
        state: z.string().optional().describe("Opaque caller token, echoed back unchanged"),
        max_tokens: z.number().int().min(500).max(20000).optional(),
      },
      annotations: READ_ONLY_ANNOTATIONS,
      _meta: MCP_CACHE_HINTS,
    },
    async (args) => {
      const out = selectStackTool(
        source,
        {
          description: args.description,
          languages: args.languages,
          deployment: args.deployment,
          requirements: args.requirements,
          constraints: args.constraints,
          existing_stack: args.existing_stack,
        },
        { state: args.state },
      );
      return { ...finish(out, args.max_tokens) };
    },
  );

  server.registerTool(
    "upgrade_plan",
    {
      title: "Plan an upgrade",
      description:
        "Compact upgrade plan for one installed version: status, ordered steps, tracked breaking-change notes, version-range edges to re-check, docs links, and unknowns. Pass `from` (required) and optional `to`.",
      inputSchema: {
        id: z.string(),
        from: z.string().describe("Currently installed version, e.g. '6.28.0'"),
        to: z.string().optional().describe("Target version; defaults to recommended/latest"),
      },
      annotations: READ_ONLY_ANNOTATIONS,
      _meta: MCP_CACHE_HINTS,
    },
    async (args) => {
      const out = upgradePlanTool(source, args.id, { from: args.from, to: args.to });
      return {
        ...(out.found === false ? renderErrorPayload(out) : renderPayload(withTokenEstimate(out))),
      };
    },
  );

  server.registerTool(
    "get_collection",
    {
      title: "Get curated collection",
      description:
        "List available curated use-case and reference-stack collections, or inspect one collection by slug.",
      inputSchema: {
        slug: z.string().optional(),
      },
      annotations: READ_ONLY_ANNOTATIONS,
      _meta: MCP_CACHE_HINTS,
    },
    async (args) => {
      const out = getCollectionTool(source, args.slug);
      return {
        ...("found" in out && out.found === false
          ? renderErrorPayload(out)
          : renderPayload(withTokenEstimate(out))),
      };
    },
  );

  server.registerTool(
    "prepare_project_blueprint",
    {
      title: "Prepare project blueprint",
      description:
        "Deterministic, zero-LLM engineering preparation blueprint: evaluates project description, requirements, languages, deployment target, and constraints against verified catalog records, returning candidate stacks, trade-offs, version constraints, security notes, compatible Agent Skills, MCP servers, and unresolved decisions.",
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
      },
      annotations: READ_ONLY_ANNOTATIONS,
      _meta: MCP_CACHE_HINTS,
    },
    async (args) => {
      const out = prepareProjectBlueprintTool(source, args);
      return {
        ...renderPayload(withTokenEstimate(out)),
      };
    },
  );

  server.registerTool(
    "get_playbook",
    {
      title: "Get engineering problem playbook",
      description:
        "List canonical engineering problem playbooks (pitfalls, patterns, SQL/code templates, and verification checklists) or fetch one by slug or keyword query before selecting libraries.",
      inputSchema: {
        slug: z.string().optional(),
        query: z.string().optional(),
      },
      annotations: READ_ONLY_ANNOTATIONS,
      _meta: MCP_CACHE_HINTS,
    },
    async (args) => {
      const out = getPlaybookTool(source, { slug: args.slug, query: args.query });
      return {
        ...("found" in out && out.found === false
          ? renderErrorPayload(out)
          : renderPayload(withTokenEstimate(out))),
      };
    },
  );

  server.registerTool(
    "resolve_entity",
    {
      title: "Resolve canonical entity",
      description:
        "Resolve a tool name, alias, domain (e.g. 'tanstack.com'), PURL, GitHub repo, or legacy ID to its canonical ToolChain resource without unsafe merging on ambiguity.",
      inputSchema: {
        query: z.string().min(1),
      },
      annotations: READ_ONLY_ANNOTATIONS,
      _meta: MCP_CACHE_HINTS,
    },
    async (args) => {
      const out = resolveEntityTool(source, args.query);
      return {
        ...renderPayload(withTokenEstimate(out)),
      };
    },
  );

  server.registerTool(
    "audit_project_manifest",
    {
      title: "Audit project manifest",
      description:
        "Deterministic audit of package.json, pyproject.toml, Cargo.toml, go.mod content, or a dependencies map: resolves packages against verified records, then flags EOL/maintenance majors, SemVer mismatches, copyleft licenses, conflicts, and matching playbooks. Use only='problems' to drop the SBOM and resolved list.",
      inputSchema: {
        filename: z.string().optional(),
        content: z.string().optional(),
        dependencies: z.record(z.string(), z.string()).optional(),
        ecosystem: z.enum(["npm", "pypi", "cargo", "golang", "unknown"]).optional(),
        only: z
          .enum(["all", "problems"])
          .optional()
          .describe("problems omits the SBOM and resolved dependency list"),
      },
      annotations: READ_ONLY_ANNOTATIONS,
      _meta: MCP_CACHE_HINTS,
    },
    async (args) => {
      const out = auditProjectManifestTool(
        source,
        [
          {
            filename: args.filename,
            content: args.content,
            dependencies: args.dependencies,
            ecosystem: args.ecosystem,
          },
        ],
        { only: args.only },
      );
      return {
        ...renderPayload(withTokenEstimate(out)),
      };
    },
  );

  // 7 URI Resource Templates (including Skills-over-MCP) with argument completions
  server.registerResource(
    "taxonomy",
    "toolchain://taxonomy",
    {
      title: "Engineering Knowledge Taxonomy",
      description: "Complete 9-category / 60-subcategory engineering taxonomy with live counts.",
      mimeType: "application/json",
    },
    async (uri) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "application/json",
          text: JSON.stringify(listTaxonomyTool(source), null, 2),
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
      title: "Canonical Resource Summary",
      description: "Layer 2 decision summary for a canonical resource ID.",
      mimeType: "application/json",
    },
    async (uri, { id }) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "application/json",
          text: JSON.stringify(getResource(source, String(id), { detail: "summary" }), null, 2),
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
          const rec = rid ? source.records.find((r) => r.id === rid) : undefined;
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
      title: "Canonical Resource Section",
      description: "Layer 3 targeted H2 section of a canonical resource.",
      mimeType: "application/json",
    },
    async (uri, { id, section }) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "application/json",
          text: JSON.stringify(
            getResource(source, String(id), { detail: "section", section: String(section) }),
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
      title: "Curated Collection",
      description: "Hydrated curated use-case or reference-stack collection.",
      mimeType: "application/json",
    },
    async (uri, { slug }) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "application/json",
          text: JSON.stringify(getCollectionTool(source, String(slug)), null, 2),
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
      title: "Engineering Problem Playbook",
      description:
        "Canonical engineering problem playbook with pitfalls, code patterns, and checklist.",
      mimeType: "application/json",
    },
    async (uri, { slug }) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "application/json",
          text: JSON.stringify(getPlaybookTool(source, { slug: String(slug) }), null, 2),
        },
      ],
    }),
  );

  server.registerResource(
    "skill-catalog-research",
    "toolchain://skill/catalog-research",
    {
      title: "ToolChain Catalog Research Agent Skill (SKILL.md)",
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
      title: "ToolChain Agent Contract",
      description:
        "One-read routing table, token budgets, failure recovery codes, and safety rules for agent clients.",
      mimeType: "text/markdown",
    },
    async (uri) => ({
      contents: [{ uri: uri.href, mimeType: "text/markdown", text: AGENT_CONTRACT }],
    }),
  );

  // 3 Reusable MCP Prompts with argument autocompletion
  server.registerPrompt(
    "audit-stack",
    {
      title: "Audit repository dependencies & stack risks",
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

  server.registerPrompt(
    "prepare-project",
    {
      title: "Prepare an evidence-backed project blueprint",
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

  server.registerPrompt(
    "compare-candidates",
    {
      title: "Compare two canonical catalog candidates",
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
