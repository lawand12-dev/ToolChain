import type { CatalogRecord, CollectionManifest } from "@toolchain/catalog-schema";

export type BlueprintRequest = {
  description: string;
  requirements?: string[];
  languages?: string[];
  deployment?: string;
  constraints?: string[];
  existing_stack?: string[];
  include_skills?: boolean;
  include_mcp?: boolean;
  max_candidates_per_layer?: number;
};

export type BlueprintCandidate = {
  id: string;
  name: string;
  kind: string;
  subcategory: string | null;
  summary: string;
  why_matched: string[];
  latest_stable: string | null;
  recommended_version: string | null;
  lts: string | null;
  license_spdx: string | null;
  pricing_model: string;
  software_status: string;
  verification_status: string;
  last_verified_at: string;
  docs_url: string | null;
  repository_url: string | null;
  install_command: string | null;
  tradeoffs: string[];
  avoid_when: string[];
  alternatives: string[];
  security_notes: string | null;
  permissions_required: string[];
  evidence_ids: string[];
  unknowns: string[];
};

export type BlueprintLayer = {
  layer: string;
  label: string;
  purpose: string;
  candidates: BlueprintCandidate[];
  unresolved_decision: string | null;
};

export type BlueprintSetupSuggestion = {
  resource_id: string;
  name: string;
  command: string;
  requires_user_review: true;
};

export type ProjectBlueprint = {
  schema_version: "1.0.0";
  generated_at: string;
  project_summary: string;
  detected_signals: string[];
  requirements: string[];
  constraints_applied: string[];
  existing_stack_resolved: string[];
  assumptions: string[];
  layers: BlueprintLayer[];
  matched_collections: {
    slug: string;
    title: string;
    summary: string;
    member_count: number;
  }[];
  agent_skills: BlueprintCandidate[];
  mcp_servers: BlueprintCandidate[];
  suggested_setup_commands: BlueprintSetupSuggestion[];
  security_and_permissions: {
    resource_id: string;
    name: string;
    execution_model: string;
    permissions_required: string[];
    trust_notes: string | null;
  }[];
  unresolved_decisions: string[];
  evidence_references: { resource_id: string; evidence_id: string; source_url: string }[];
  note: string;
};

type LayerDef = {
  layer: string;
  label: string;
  purpose: string;
  subcategories: string[];
  requiredTags?: string[];
  triggerKeywords: string[];
  alwaysForFullstack?: boolean;
};

const PERMISSIVE_LICENSES = new Set([
  "MIT",
  "Apache-2.0",
  "BSD-2-Clause",
  "BSD-3-Clause",
  "ISC",
  "PostgreSQL",
  "blessing",
  "0BSD",
  "MPL-2.0",
]);

const LAYER_DEFS: LayerDef[] = [
  {
    layer: "frontend_fullstack",
    label: "Frontend & Full-Stack Framework",
    purpose:
      "Web UI rendering, routing, and optional server-side rendering or full-stack endpoints.",
    subcategories: ["fullstack-frameworks", "frontend-frameworks"],
    triggerKeywords: [
      "saas",
      "web",
      "frontend",
      "dashboard",
      "admin",
      "react",
      "vue",
      "ssr",
      "next",
      "astro",
      "app",
      "ui",
      "portal",
      "ecommerce",
    ],
    alwaysForFullstack: true,
  },
  {
    layer: "routing_state_ui",
    label: "Routing, State & UI Styling",
    purpose: "Client routing, state synchronization, and design-system styling primitives.",
    subcategories: ["state-data-fetching", "ui-styling"],
    triggerKeywords: [
      "saas",
      "frontend",
      "dashboard",
      "admin",
      "router",
      "routing",
      "state",
      "tailwind",
      "css",
      "spa",
      "react",
      "ui",
    ],
  },
  {
    layer: "backend_api",
    label: "Backend Framework & API Layer",
    purpose: "HTTP/RPC server framework, request validation, and runtime execution.",
    subcategories: ["backend-frameworks", "api-protocols"],
    triggerKeywords: [
      "api",
      "backend",
      "service",
      "microservice",
      "rest",
      "rpc",
      "trpc",
      "fastapi",
      "hono",
      "edge",
      "python",
      "saas",
      "webhook",
    ],
  },
  {
    layer: "database_storage",
    label: "Primary Database & Storage",
    purpose: "Durable transactional, analytical, or embedded data storage.",
    subcategories: ["relational-databases", "nosql-databases"],
    triggerKeywords: [
      "saas",
      "database",
      "db",
      "sql",
      "postgres",
      "sqlite",
      "relational",
      "multi-tenant",
      "tenant",
      "transaction",
      "acid",
      "analytics",
      "olap",
      "warehouse",
      "clickhouse",
      "duckdb",
      "backend",
      "api",
      "data",
    ],
    alwaysForFullstack: true,
  },
  {
    layer: "orm_data_access",
    label: "ORM & Query Builder",
    purpose: "Type-safe schema definition, SQL querying, and migration workflow.",
    subcategories: ["orms-query-builders"],
    triggerKeywords: [
      "saas",
      "orm",
      "drizzle",
      "prisma",
      "migration",
      "postgres",
      "sqlite",
      "database",
      "multi-tenant",
      "typescript",
    ],
  },
  {
    layer: "caching_search_pipelines",
    label: "Caching, Search & Workflows",
    purpose: "Low-latency caching, full-text/vector search, or durable background jobs.",
    subcategories: ["caching-kv", "search-engines", "vector-databases", "messaging-pipelines"],
    triggerKeywords: [
      "cache",
      "caching",
      "redis",
      "valkey",
      "queue",
      "queues",
      "job",
      "jobs",
      "background",
      "workflow",
      "workflows",
      "temporal",
      "search",
      "full-text",
      "vector",
      "rag",
      "embedding",
      "rate-limit",
      "limiting",
    ],
  },
  {
    layer: "auth_identity",
    label: "Authentication & Identity",
    purpose: "User accounts, sessions, OAuth/SSO, and multi-tenant organization access.",
    subcategories: ["auth-identity"],
    triggerKeywords: [
      "auth",
      "authentication",
      "login",
      "oauth",
      "sso",
      "session",
      "multi-tenant",
      "tenant",
      "saas",
      "admin",
      "user",
      "rbac",
    ],
  },
  {
    layer: "payments_billing",
    label: "Payments & Subscription Billing",
    purpose: "Checkout sessions, recurring subscriptions, usage metering, and webhook handling.",
    subcategories: ["api-protocols"],
    requiredTags: ["payments"],
    triggerKeywords: [
      "payment",
      "payments",
      "billing",
      "subscription",
      "subscriptions",
      "stripe",
      "checkout",
      "saas",
      "ecommerce",
      "monetize",
      "invoice",
    ],
  },
  {
    layer: "ai_ml_stack",
    label: "AI Engineering & Retrieval",
    purpose:
      "LLM SDKs, agent orchestration, local inference, RAG retrieval, and eval observability.",
    subcategories: [
      "ai-sdks-frameworks",
      "agent-frameworks",
      "rag-retrieval",
      "inference-engines",
      "ai-evaluation-observability",
    ],
    triggerKeywords: [
      "ai",
      "llm",
      "agent",
      "rag",
      "chatbot",
      "inference",
      "ollama",
      "vllm",
      "langgraph",
      "pydantic",
      "eval",
      "scrape",
      "scraping",
      "model",
    ],
  },
  {
    layer: "testing_quality",
    label: "Testing, Linting & Supply-Chain Security",
    purpose: "Automated unit/E2E verification, code formatting/linting, and dependency CVE checks.",
    subcategories: [
      "testing-frameworks",
      "browser-e2e-testing",
      "linting-formatting",
      "supply-chain-security",
    ],
    triggerKeywords: [
      "test",
      "testing",
      "e2e",
      "ci",
      "quality",
      "lint",
      "security",
      "saas",
      "production",
      "web",
      "api",
      "app",
    ],
    alwaysForFullstack: true,
  },
  {
    layer: "infrastructure_ops",
    label: "Deployment, Containers & Observability",
    purpose: "Hosting, container orchestration, CI/CD, IaC, reverse proxy, and telemetry.",
    subcategories: [
      "cloud-hosting",
      "containers-orchestration",
      "ci-cd",
      "iac-provisioning",
      "networking-edge",
      "observability-telemetry",
    ],
    triggerKeywords: [
      "deploy",
      "deployment",
      "docker",
      "kubernetes",
      "k8s",
      "cloud",
      "edge",
      "cloudflare",
      "self-hosted",
      "infra",
      "devops",
      "ci",
      "cd",
      "terraform",
      "opentofu",
      "observability",
      "telemetry",
      "monitoring",
      "prometheus",
      "saas",
      "production",
    ],
  },
];

function tokenize(text: string): Set<string> {
  const parts = text
    .toLowerCase()
    .split(/[^a-z0-9+#.-]+/)
    .filter((t) => t.length >= 2);
  const out = new Set<string>(parts);
  for (const p of parts) {
    for (const sub of p.split(/[-.]+/)) {
      if (sub.length >= 2) out.add(sub);
    }
  }
  return out;
}

function getInstallCommand(rec: CatalogRecord): string | null {
  const spec = rec.spec as Record<string, unknown> | undefined;
  if (!spec) return null;
  if (typeof spec["install_command"] === "string" && spec["install_command"].trim()) {
    return spec["install_command"].trim();
  }
  if (Array.isArray(spec["install_methods"]) && typeof spec["install_methods"][0] === "string") {
    return spec["install_methods"][0];
  }
  return null;
}

function toCandidate(rec: CatalogRecord, whyMatched: string[]): BlueprintCandidate {
  const alts = (rec.relationships ?? [])
    .filter((r) => r.relation === "alternative_to")
    .map((r) => r.target_id);
  const tradeoffs = (rec.fit?.tradeoffs ?? rec.profile?.tradeoffs ?? []).map((t) => t.statement);
  const avoidWhen = (rec.fit?.avoid_when ?? rec.profile?.avoid_when ?? []).map((a) => a.statement);

  return {
    id: rec.id,
    name: rec.name,
    kind: rec.kind,
    subcategory: rec.subcategory ?? null,
    summary: rec.summary,
    why_matched: whyMatched,
    latest_stable: rec.versions?.latest_stable ?? null,
    recommended_version: rec.versions?.recommended_version ?? null,
    lts: rec.versions?.lts ?? null,
    license_spdx: rec.license?.spdx ?? null,
    pricing_model: rec.pricing?.model ?? "unknown",
    software_status: rec.software_status?.state ?? rec.lifecycle.status,
    verification_status: rec.verification?.status ?? "unknown",
    last_verified_at: rec.verification?.last_verified_at ?? rec.lifecycle.checked_at,
    docs_url: rec.links.documentation ?? rec.links.official_site ?? null,
    repository_url: rec.links.repository ?? null,
    install_command: getInstallCommand(rec),
    tradeoffs,
    avoid_when: avoidWhen,
    alternatives: alts,
    security_notes: rec.security?.trust_notes ?? null,
    permissions_required: rec.security?.permissions_required ?? [],
    evidence_ids: (rec.evidence ?? []).map((e) => e.id),
    unknowns: rec.unknowns ?? rec.profile?.unknowns ?? [],
  };
}

function passesConstraints(rec: CatalogRecord, constraints: Set<string>): boolean {
  if (constraints.has("open-source-only") || constraints.has("open-source")) {
    const tags = new Set(rec.tags ?? []);
    if (!tags.has("open-source") && rec.pricing?.model !== "open_source_free") return false;
  }
  if (constraints.has("permissive-license")) {
    const spdx = rec.license?.spdx ?? "";
    if (!PERMISSIVE_LICENSES.has(spdx)) return false;
  }
  if (constraints.has("self-hosted") || constraints.has("no-managed-saas")) {
    const tags = new Set(rec.tags ?? []);
    if (tags.has("managed-saas") && !tags.has("self-hosted")) return false;
  }
  if (constraints.has("read-only-mcp") && rec.kind === "mcp_server") {
    const spec = rec.spec as Record<string, unknown> | undefined;
    if (spec?.["read_only"] === false) return false;
  }
  const status = rec.software_status?.state ?? rec.lifecycle.status;
  if (status === "deprecated" || status === "archived" || status === "discontinued") return false;
  return true;
}

function scoreCandidate(
  rec: CatalogRecord,
  tokens: Set<string>,
  langs: Set<string>,
  deployment: string | null,
  existingIds: Set<string>,
  constraints: Set<string>,
): { score: number; reasons: string[] } {
  let score = 0;
  const reasons: string[] = [];

  if (existingIds.has(rec.id)) {
    score += 50;
    reasons.push("Already specified in existing_stack");
  }

  const nameLower = rec.name.toLowerCase();
  const slug = rec.id.split(":")[1] ?? rec.id;
  if (tokens.has(nameLower) || tokens.has(slug)) {
    score += 30;
    reasons.push(`Directly named in request (${rec.name})`);
  }

  const recLangs = (rec.profile?.languages ?? []).map((l) => l.toLowerCase());
  const matchedLangs = recLangs.filter((l) => langs.has(l) || tokens.has(l));
  if (matchedLangs.length > 0) {
    score += 14;
    reasons.push(`Matches language: ${matchedLangs.join(", ")}`);
  }

  const recTags = rec.tags ?? [];
  const matchedTags = recTags.filter((t) => tokens.has(t));
  if (matchedTags.length > 0) {
    score += Math.min(20, matchedTags.length * 6);
    reasons.push(`Matches capabilities/tags: ${matchedTags.slice(0, 4).join(", ")}`);
  }

  if (deployment) {
    const depLower = deployment.toLowerCase();
    const platforms = new Set((rec.profile?.platforms ?? []).map((p) => p.toLowerCase()));
    if (platforms.has(depLower) || recTags.includes(depLower)) {
      score += 10;
      reasons.push(`Fits deployment target: ${deployment}`);
    }
    if (depLower === "edge" && recTags.includes("edge-compatible")) {
      score += 10;
      reasons.push("Verified edge-compatible");
    }
  }

  if (
    (constraints.has("acid-transactions") ||
      tokens.has("acid") ||
      tokens.has("multi-tenant") ||
      tokens.has("transaction")) &&
    recTags.includes("acid")
  ) {
    score += 15;
    reasons.push("Supports ACID transactions");
  }

  const compatWithExisting = (rec.relationships ?? []).filter(
    (e) =>
      existingIds.has(e.target_id) &&
      (e.relation === "works_with" ||
        e.relation === "integrates_with" ||
        e.relation === "requires"),
  );
  if (compatWithExisting.length > 0) {
    score += 12 * compatWithExisting.length;
    reasons.push(
      `Verified compatibility with ${compatWithExisting.map((e) => e.target_id).join(", ")}`,
    );
  }

  const summaryTokens = tokenize(`${rec.summary} ${rec.subcategory ?? ""}`);
  let overlap = 0;
  for (const t of tokens) {
    if (t.length >= 4 && summaryTokens.has(t)) overlap++;
  }
  if (overlap > 0) {
    score += Math.min(12, overlap * 3);
    if (reasons.length === 0) reasons.push("Matches project description keywords");
  }

  if (rec.verification?.status === "verified") {
    score += 3;
  }

  if (reasons.length === 0) {
    reasons.push(`Verified ${rec.subcategory ?? rec.kind} candidate`);
  }

  return { score, reasons };
}

/**
 * Deterministic, zero-LLM engineering project preparation blueprint generator.
 * Evaluates canonical catalog records and curated collections against project
 * requirements, surfacing candidates, version constraints, trade-offs, security
 * notes, compatible Agent Skills, MCP servers, and explicit unresolved decisions.
 */
export function prepareProjectBlueprint(
  records: CatalogRecord[],
  collections: CollectionManifest[],
  request: BlueprintRequest,
): ProjectBlueprint {
  const maxPerLayer = Math.min(Math.max(request.max_candidates_per_layer ?? 3, 1), 5);
  const fullText = [
    request.description,
    ...(request.requirements ?? []),
    ...(request.languages ?? []),
    request.deployment ?? "",
    ...(request.constraints ?? []),
  ].join(" ");
  const tokens = tokenize(fullText);

  const langs = new Set<string>((request.languages ?? []).map((l) => l.toLowerCase()));
  for (const common of ["typescript", "javascript", "python", "rust", "go", "sql"]) {
    if (tokens.has(common)) langs.add(common);
  }
  if (tokens.has("nextjs") || tokens.has("next") || tokens.has("react") || tokens.has("drizzle")) {
    langs.add("typescript");
  }

  const constraints = new Set<string>(
    (request.constraints ?? []).map((c) => c.toLowerCase().trim()),
  );
  if (tokens.has("open-source") || fullText.toLowerCase().includes("open source")) {
    constraints.add("open-source-only");
  }
  if (
    fullText.toLowerCase().includes("self-hosted") ||
    fullText.toLowerCase().includes("self hosted")
  ) {
    constraints.add("self-hosted");
  }

  // Resolve existing_stack entries by ID or name
  const existingIds = new Set<string>();
  for (const item of request.existing_stack ?? []) {
    const q = item.toLowerCase().trim();
    const match = records.find(
      (r) =>
        r.id.toLowerCase() === q ||
        r.name.toLowerCase() === q ||
        (r.aliases ?? []).some((a) => a.toLowerCase() === q),
    );
    if (match) existingIds.add(match.id);
  }

  const eligible = records.filter((r) => passesConstraints(r, constraints));
  const detectedSignals: string[] = [];

  const isFullstackRequest =
    tokens.has("saas") ||
    tokens.has("fullstack") ||
    fullText.toLowerCase().includes("full-stack") ||
    (tokens.has("web") && (tokens.has("app") || tokens.has("application")));

  const layers: BlueprintLayer[] = [];
  const allSelectedRecords = new Map<string, CatalogRecord>();

  for (const def of LAYER_DEFS) {
    const matchedKeywords = def.triggerKeywords.filter((k) => tokens.has(k));
    const hasExistingInLayer = [...existingIds].some((id) => {
      const r = records.find((x) => x.id === id);
      return r?.subcategory && def.subcategories.includes(r.subcategory);
    });
    if (
      matchedKeywords.length === 0 &&
      !(isFullstackRequest && def.alwaysForFullstack) &&
      !hasExistingInLayer
    ) {
      continue;
    }
    if (matchedKeywords.length > 0) {
      detectedSignals.push(`${def.layer}: ${matchedKeywords.slice(0, 4).join(", ")}`);
    }

    let pool = eligible.filter((r) => r.subcategory && def.subcategories.includes(r.subcategory));
    if (def.requiredTags?.length) {
      pool = pool.filter((r) => def.requiredTags!.every((t) => (r.tags ?? []).includes(t)));
    }
    if (pool.length === 0) continue;

    const scored = pool
      .map((rec) => ({
        rec,
        ...scoreCandidate(rec, tokens, langs, request.deployment ?? null, existingIds, constraints),
      }))
      .sort((a, b) => b.score - a.score || a.rec.name.localeCompare(b.rec.name))
      .slice(0, maxPerLayer);

    for (const s of scored) allSelectedRecords.set(s.rec.id, s.rec);

    const unresolved =
      scored.length > 1
        ? `Choose between ${scored.map((s) => s.rec.name).join(" vs ")} based on team familiarity, operational model, and license fit.`
        : null;

    layers.push({
      layer: def.layer,
      label: def.label,
      purpose: def.purpose,
      candidates: scored.map((s) => toCandidate(s.rec, s.reasons)),
      unresolved_decision: unresolved,
    });
  }

  // Fallback if description was very broad and matched no specialized layer
  if (layers.length === 0) {
    const topMatches = eligible
      .filter((r) => r.kind !== "agent_skill" && r.kind !== "mcp_server")
      .map((rec) => ({
        rec,
        ...scoreCandidate(rec, tokens, langs, request.deployment ?? null, existingIds, constraints),
      }))
      .sort((a, b) => b.score - a.score || a.rec.name.localeCompare(b.rec.name))
      .slice(0, maxPerLayer);
    for (const s of topMatches) allSelectedRecords.set(s.rec.id, s.rec);
    layers.push({
      layer: "general_candidates",
      label: "Matched Engineering Candidates",
      purpose: "Best-matching verified resources from the catalog for the provided description.",
      candidates: topMatches.map((s) => toCandidate(s.rec, s.reasons)),
      unresolved_decision:
        "Provide more specific language, data-model, or deployment constraints to narrow architectural layers.",
    });
  }

  // Agent Skills
  const includeSkills = request.include_skills !== false;
  const agentSkills: BlueprintCandidate[] = includeSkills
    ? eligible
        .filter((r) => r.kind === "agent_skill")
        .map((rec) => ({
          rec,
          ...scoreCandidate(
            rec,
            tokens,
            langs,
            request.deployment ?? null,
            existingIds,
            constraints,
          ),
        }))
        .sort((a, b) => b.score - a.score || a.rec.name.localeCompare(b.rec.name))
        .slice(0, 3)
        .map((s) => {
          allSelectedRecords.set(s.rec.id, s.rec);
          return toCandidate(s.rec, s.reasons);
        })
    : [];

  // MCP Servers
  const includeMcp = request.include_mcp !== false;
  const mcpServers: BlueprintCandidate[] = includeMcp
    ? eligible
        .filter((r) => r.kind === "mcp_server")
        .map((rec) => ({
          rec,
          ...scoreCandidate(
            rec,
            tokens,
            langs,
            request.deployment ?? null,
            existingIds,
            constraints,
          ),
        }))
        .sort((a, b) => b.score - a.score || a.rec.name.localeCompare(b.rec.name))
        .slice(0, 4)
        .map((s) => {
          allSelectedRecords.set(s.rec.id, s.rec);
          return toCandidate(s.rec, s.reasons);
        })
    : [];

  // Matched curated collections
  const selectedIds = new Set(allSelectedRecords.keys());
  const matchedCollections = collections
    .map((col) => {
      const overlapCount = col.members.filter((m) => selectedIds.has(m.id)).length;
      const colTokens = tokenize(`${col.title} ${col.summary}`);
      let textOverlap = 0;
      for (const t of tokens) {
        if (t.length >= 4 && colTokens.has(t)) textOverlap++;
      }
      return { col, rank: overlapCount * 3 + textOverlap };
    })
    .filter((x) => x.rank > 0)
    .sort((a, b) => b.rank - a.rank || a.col.slug.localeCompare(b.col.slug))
    .slice(0, 3)
    .map((x) => ({
      slug: x.col.slug,
      title: x.col.title,
      summary: x.col.summary,
      member_count: x.col.members.length,
    }));

  // Suggested setup commands (for review only, never auto-executed)
  const suggestedSetup: BlueprintSetupSuggestion[] = [];
  for (const layer of layers) {
    const primary = layer.candidates[0];
    if (primary?.install_command) {
      suggestedSetup.push({
        resource_id: primary.id,
        name: primary.name,
        command: primary.install_command,
        requires_user_review: true,
      });
    }
  }

  // Security & permission boundary ledger
  const securityLedger = [...allSelectedRecords.values()]
    .filter((r) => r.security?.trust_notes || (r.security?.permissions_required?.length ?? 0) > 0)
    .map((r) => ({
      resource_id: r.id,
      name: r.name,
      execution_model: r.security?.execution_model ?? "unknown",
      permissions_required: r.security?.permissions_required ?? [],
      trust_notes: r.security?.trust_notes ?? null,
    }));

  // Evidence references
  const evidenceRefs: { resource_id: string; evidence_id: string; source_url: string }[] = [];
  for (const rec of allSelectedRecords.values()) {
    for (const ev of (rec.evidence ?? []).slice(0, 2)) {
      evidenceRefs.push({
        resource_id: rec.id,
        evidence_id: ev.id,
        source_url: ev.source_url,
      });
    }
  }

  const assumptions: string[] = [];
  if (langs.size === 0) {
    assumptions.push(
      "No primary programming language was specified; candidates span multiple languages.",
    );
  }
  if (!request.deployment) {
    assumptions.push(
      "No deployment environment was specified; both self-hosted and cloud-compatible options are included.",
    );
  }
  if (constraints.size === 0) {
    assumptions.push(
      "No hard license or hosting exclusions were specified; check each candidate's SPDX license and pricing model.",
    );
  }

  const unresolvedDecisions = layers
    .map((l) => l.unresolved_decision)
    .filter((d): d is string => Boolean(d));
  if (mcpServers.some((m) => m.permissions_required.length > 0)) {
    unresolvedDecisions.push(
      "Review MCP server token scopes, filesystem/network blast radius, and read-only flags before enabling in coding agents.",
    );
  }

  return {
    schema_version: "1.0.0",
    generated_at: new Date().toISOString(),
    project_summary: request.description.trim(),
    detected_signals: detectedSignals,
    requirements: request.requirements ?? [],
    constraints_applied: [...constraints],
    existing_stack_resolved: [...existingIds],
    assumptions,
    layers,
    matched_collections: matchedCollections,
    agent_skills: agentSkills,
    mcp_servers: mcpServers,
    suggested_setup_commands: suggestedSetup,
    security_and_permissions: securityLedger,
    unresolved_decisions: unresolvedDecisions,
    evidence_references: evidenceRefs,
    note: "Deterministic blueprint compiled from verified ToolChain records. No universal winner is declared; review trade-offs, versions, and security boundaries before installing.",
  };
}

/** Render a portable, vendor-independent Markdown engineering blueprint. */
export function formatBlueprintMarkdown(bp: ProjectBlueprint): string {
  const lines: string[] = [
    "# Engineering Preparation Blueprint",
    "",
    `> Generated by ToolChain (toolchain.run) on ${bp.generated_at.slice(0, 10)}. ${bp.note}`,
    "",
    "## Project summary",
    bp.project_summary,
    "",
  ];

  if (bp.requirements.length > 0) {
    lines.push("## Requirements", ...bp.requirements.map((r) => `- ${r}`), "");
  }
  if (bp.constraints_applied.length > 0) {
    lines.push("## Applied constraints", ...bp.constraints_applied.map((c) => `- \`${c}\``), "");
  }
  if (bp.assumptions.length > 0) {
    lines.push("## Assumptions", ...bp.assumptions.map((a) => `- ${a}`), "");
  }

  lines.push("## Architecture layers and candidate technologies", "");
  for (const layer of bp.layers) {
    lines.push(`### ${layer.label}`, layer.purpose, "");
    for (const c of layer.candidates) {
      const ver = c.latest_stable ?? "unknown";
      const rec = c.recommended_version ? ` (recommended: ${c.recommended_version})` : "";
      lines.push(
        `- **${c.name}** (\`${c.id}\`) | Latest: \`${ver}\`${rec} | License: \`${c.license_spdx ?? "unknown"}\` | Pricing: \`${c.pricing_model}\``,
      );
      lines.push(`  - Why matched: ${c.why_matched.join("; ")}`);
      if (c.docs_url) lines.push(`  - Official docs: ${c.docs_url}`);
      if (c.tradeoffs[0]) lines.push(`  - Trade-off: ${c.tradeoffs[0]}`);
      if (c.alternatives.length > 0) lines.push(`  - Alternatives: ${c.alternatives.join(", ")}`);
    }
    if (layer.unresolved_decision) {
      lines.push("", `**Open decision:** ${layer.unresolved_decision}`);
    }
    lines.push("");
  }

  if (bp.mcp_servers.length > 0) {
    lines.push("## Recommended MCP servers for coding agents", "");
    for (const m of bp.mcp_servers) {
      lines.push(`- **${m.name}** (\`${m.id}\`): ${m.summary}`);
      if (m.security_notes) lines.push(`  - Security: ${m.security_notes}`);
    }
    lines.push("");
  }

  if (bp.agent_skills.length > 0) {
    lines.push("## Relevant Agent Skills", "");
    for (const s of bp.agent_skills) {
      lines.push(`- **${s.name}** (\`${s.id}\`): ${s.summary}`);
    }
    lines.push("");
  }

  if (bp.suggested_setup_commands.length > 0) {
    lines.push("## Suggested setup commands (review before executing)", "");
    for (const cmd of bp.suggested_setup_commands) {
      lines.push(`- **${cmd.name}** (\`${cmd.resource_id}\`): \`${cmd.command}\``);
    }
    lines.push("");
  }

  if (bp.unresolved_decisions.length > 0) {
    lines.push("## Unresolved decisions", ...bp.unresolved_decisions.map((d) => `- ${d}`), "");
  }

  if (bp.evidence_references.length > 0) {
    lines.push("## Primary-source evidence references", "");
    for (const e of bp.evidence_references.slice(0, 20)) {
      lines.push(`- \`${e.resource_id}\` (${e.evidence_id}): ${e.source_url}`);
    }
    lines.push("");
  }

  return lines.join("\n");
}
