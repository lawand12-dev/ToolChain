/**
 * Canonical resource kinds. ONE kind per concept.
 * Directory names in data/entries/<dir>/ are MAPPED to a canonical kind.
 */
export const CANONICAL_KINDS = [
  'language',
  'framework',
  'library',
  'mcp_server',
  'agent_skill',
  'plugin',
  'developer_tool',
  'repository',
  'stack_recipe',
] as const;

export type Kind = (typeof CANONICAL_KINDS)[number];

/** Canonical directory name per kind (kebab-case, matches data/entries/<dir>/). */
export const KIND_DIRECTORIES: Record<Kind, string> = {
  language: 'languages',
  framework: 'frameworks',
  library: 'libraries',
  mcp_server: 'mcp-servers',
  agent_skill: 'skills',
  plugin: 'plugins',
  developer_tool: 'tools',
  repository: 'repositories',
  stack_recipe: 'stack-recipes',
};

/** Map any directory name OR legacy kind string to a canonical kind, or null. */
export function canonicalKind(input: string | undefined | null): Kind | null {
  if (!input) return null;
  const raw = input.trim();

  // already canonical
  if ((CANONICAL_KINDS as readonly string[]).includes(raw)) return raw as Kind;

  // directory names + legacy aliases
  const alias: Record<string, Kind> = {
    languages: 'language',
    frameworks: 'framework',
    libraries: 'library',
    tools: 'developer_tool',
    tool: 'developer_tool',
    'developer-tools': 'developer_tool',
    developer_tools: 'developer_tool',
    'mcp-servers': 'mcp_server',
    mcp_servers: 'mcp_server',
    skills: 'agent_skill',
    agent_skills: 'agent_skill',
    plugins: 'plugin',
    repositories: 'repository',
    'stack-recipes': 'stack_recipe',
    stack_recipes: 'stack_recipe',
  };

  return alias[raw] ?? null;
}
