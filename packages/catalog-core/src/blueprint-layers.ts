import type { CatalogRecord } from "@toolchain-run/catalog-schema";
import type { BlueprintCandidate } from "./blueprint.js";

export type LayerDef = {
  layer: string;
  label: string;
  purpose: string;
  subcategories: string[];
  requiredTags?: string[];
  triggerKeywords: string[];
  alwaysForFullstack?: boolean;
};

export const PERMISSIVE_LICENSES = new Set([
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

export const LAYER_DEFS: LayerDef[] = [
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
    layer: "mobile_desktop",
    label: "Mobile & Desktop Application Framework",
    purpose: "Cross-platform native iOS, Android, macOS, Windows, and Linux application shells.",
    subcategories: ["mobile-frameworks", "desktop-frameworks"],
    triggerKeywords: [
      "mobile",
      "ios",
      "android",
      "expo",
      "flutter",
      "desktop",
      "tauri",
      "electron",
      "macos",
      "windows",
      "cross-platform",
    ],
  },
  {
    layer: "database_storage",
    label: "Primary Database & Storage",
    purpose: "Durable transactional, analytical, graph, or embedded data storage.",
    subcategories: ["relational-databases", "nosql-databases", "graph-databases"],
    triggerKeywords: [
      "saas",
      "database",
      "db",
      "sql",
      "postgres",
      "sqlite",
      "relational",
      "graph",
      "neo4j",
      "memgraph",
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
    label: "AI Engineering, Models & Retrieval",
    purpose:
      "Frontier model APIs, open-weight models, fine-tuning, agent orchestration, local inference, RAG, and evals.",
    subcategories: [
      "model-providers",
      "open-weight-models",
      "fine-tuning-training",
      "ai-sdks-frameworks",
      "agent-frameworks",
      "ai-coding-agents",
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
      "openai",
      "anthropic",
      "claude",
      "gemini",
      "deepseek",
      "qwen",
      "fine-tune",
      "lora",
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
    label: "Testing, Linting & Application Security",
    purpose:
      "Automated unit/E2E verification, static analysis, SAST, secret scanning, and CVE checks.",
    subcategories: [
      "testing-frameworks",
      "browser-e2e-testing",
      "linting-formatting",
      "static-analysis-typing",
      "appsec-scanning",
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
      "sast",
      "trivy",
      "semgrep",
      "gitleaks",
      "mypy",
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
    label: "Deployment, Secrets, Containers & Observability",
    purpose: "Hosting, object storage, secrets management, containers, CI/CD, IaC, and telemetry.",
    subcategories: [
      "cloud-hosting",
      "secrets-config",
      "feature-flags",
      "incident-management",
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
      "r2",
      "storage",
      "secrets",
      "infisical",
      "vault",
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
      "sentry",
      "posthog",
      "prometheus",
      "saas",
      "production",
    ],
  },
];

export function tokenize(text: string): Set<string> {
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

export function toCandidate(rec: CatalogRecord, whyMatched: string[]): BlueprintCandidate {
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
    minimum_supported: rec.versions?.minimum_supported ?? null,
    tracked_majors: (rec.versions?.tracked_majors ?? []).map((m) => ({
      major: m.major,
      status: m.status,
      migration_url: m.migration_url ?? null,
    })),
    lts: rec.versions?.lts ?? null,
    license_spdx: rec.license?.spdx ?? null,
    pricing_model: rec.pricing?.model ?? "unknown",
    software_status: rec.software_status?.state ?? rec.lifecycle.status,
    verification_status: rec.verification?.status ?? "unknown",
    last_verified_at: rec.verification?.last_verified_at ?? rec.lifecycle.checked_at,
    docs_url: rec.links.documentation ?? rec.links.official_site ?? null,
    repository_url: rec.links.repository ?? null,
    install_command: getInstallCommand(rec),
    platforms: rec.profile?.platforms ?? [],
    languages: rec.profile?.languages ?? [],
    env_vars: (() => {
      const spec = rec.spec as Record<string, unknown> | undefined;
      const raw = spec?.["env_vars"];
      if (!Array.isArray(raw)) return [];
      return raw.flatMap((item) => {
        if (!item || typeof item !== "object") return [];
        const entry = item as Record<string, unknown>;
        return typeof entry["name"] === "string"
          ? [
              {
                name: entry["name"],
                required: entry["required"] === true,
                secret: entry["secret"] === true,
              },
            ]
          : [];
      });
    })(),
    tradeoffs,
    avoid_when: avoidWhen,
    alternatives: alts,
    security_notes: rec.security?.trust_notes ?? null,
    permissions_required: rec.security?.permissions_required ?? [],
    evidence_ids: (rec.evidence ?? []).map((e) => e.id),
    unknowns: rec.unknowns ?? rec.profile?.unknowns ?? [],
  };
}

export function passesConstraints(rec: CatalogRecord, constraints: Set<string>): boolean {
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

export function scoreCandidate(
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

  // Spec-fact bonuses for agent tooling/model candidates (B2/B12): scored on
  // verified spec fields, never on popularity.
  const spec = (rec.spec ?? {}) as Record<string, unknown>;
  if (rec.kind === "mcp_server") {
    if (spec["read_only"] === true) {
      score += 12;
      reasons.push("Read-only MCP server (verified spec)");
    }
    const blast = spec["blast_radius"] as Record<string, unknown> | undefined;
    if (blast?.["external_mutations"] === false) {
      score += 8;
      reasons.push("No external mutations (verified blast radius)");
    }
    const transports = Array.isArray(spec["transports"]) ? (spec["transports"] as string[]) : [];
    if (transports.includes("stdio")) {
      score += 4;
      reasons.push("Local stdio transport");
    }
  } else if (rec.kind === "agent_skill") {
    if (spec["has_executable_scripts"] === false) {
      score += 8;
      reasons.push("Prompt-only skill, no bundled scripts (verified spec)");
    } else if (spec["has_executable_scripts"] === true) {
      score -= 6;
      reasons.push("Skill bundles executable scripts — review before install");
    }
  } else if (rec.kind === "ai_model") {
    const ctx = spec["context_window_tokens"];
    if (typeof ctx === "number" && ctx >= 128000) {
      score += 10;
      reasons.push(`Large context window (${ctx} tokens, verified spec)`);
    }
    if (spec["tool_calling"] === true) {
      score += 8;
      reasons.push("Supports tool calling (verified spec)");
    }
    if (spec["weights_availability"] === "open_weights") {
      score += 4;
      reasons.push("Open weights (verified spec)");
    }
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
