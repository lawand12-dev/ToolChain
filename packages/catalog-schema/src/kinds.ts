/**
 * Canonical resource kinds.
 * v2.0.0 defines 12 schema-differentiated kinds; legacy v1 names remain mapped via canonicalKind().
 */
export const CANONICAL_KINDS_V2 = [
  "language",
  "runtime_toolchain",
  "framework",
  "library",
  "database_engine",
  "mcp_server",
  "agent_skill",
  "plugin_extension",
  "ai_model",
  "developer_tool",
  "cloud_service",
  "engineering_resource",
] as const;

export type KindV2 = (typeof CANONICAL_KINDS_V2)[number];

export const CANONICAL_KINDS = [
  ...CANONICAL_KINDS_V2,
  "plugin",
  "repository",
  "stack_recipe",
] as const;

export type Kind = (typeof CANONICAL_KINDS)[number];

/** Canonical directory name per kind (legacy v1 support + templates). */
export const KIND_DIRECTORIES: Record<Kind, string> = {
  language: "languages",
  runtime_toolchain: "runtimes",
  framework: "frameworks",
  library: "libraries",
  database_engine: "databases",
  mcp_server: "mcp-servers",
  agent_skill: "skills",
  plugin_extension: "plugins",
  ai_model: "ai-models",
  developer_tool: "tools",
  cloud_service: "cloud-services",
  engineering_resource: "engineering-resources",
  plugin: "plugins",
  repository: "repositories",
  stack_recipe: "stack-recipes",
};

/** Map any directory name OR legacy kind string to a canonical kind, or null. */
export function canonicalKind(input: string | undefined | null): Kind | null {
  if (!input) return null;
  const raw = input.trim();

  if ((CANONICAL_KINDS as readonly string[]).includes(raw)) return raw as Kind;

  const alias: Record<string, Kind> = {
    languages: "language",
    runtimes: "runtime_toolchain",
    frameworks: "framework",
    libraries: "library",
    databases: "database_engine",
    tools: "developer_tool",
    tool: "developer_tool",
    "developer-tools": "developer_tool",
    developer_tools: "developer_tool",
    "mcp-servers": "mcp_server",
    mcp_servers: "mcp_server",
    skills: "agent_skill",
    agent_skills: "agent_skill",
    plugins: "plugin",
    "plugin-extensions": "plugin_extension",
    "ai-models": "ai_model",
    "cloud-services": "cloud_service",
    "engineering-resources": "engineering_resource",
    repositories: "repository",
    "stack-recipes": "stack_recipe",
    stack_recipes: "stack_recipe",
  };

  return (Object.hasOwn(alias, raw) ? alias[raw] : undefined) ?? null;
}

/** Map any legacy v1 or v2 kind to one of the 12 canonical v2.0.0 kinds. */
export function canonicalKindV2(input: string | undefined | null): KindV2 | null {
  const k = canonicalKind(input);
  if (!k) return null;
  if (k === "plugin") return "plugin_extension";
  if (k === "repository" || k === "stack_recipe") return "engineering_resource";
  return k;
}
