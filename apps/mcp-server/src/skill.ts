/** Helper to load ToolChain's portable SKILL.md for Skills-over-MCP discovery. */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const FALLBACK_SKILL = `---
name: toolchain-catalog-research
description: Query the read-only ToolChain engineering catalog progressively with evidence and explicit unknowns.
---

# ToolChain Catalog Research Skill

Use ToolChain MCP tools progressively:
1. Call \`list_taxonomy\` (Layer 0) or \`resolve_entity\` when an identifier or domain is ambiguous.
2. Call \`search_resources\` (Layer 1) with hard filters (\`category\`, \`subcategory\`, \`kind\`, \`tags\`, \`license_spdx\`).
3. Call \`get_resource\` with \`detail="summary"\` (Layer 2) or \`detail="section"\` (Layer 3), passing \`installed_version\` for EOL/migration checks.
4. Use \`compare_resources\` (2-5 candidates), \`get_compatibility\` (multi-hop graph, path, or change impact), \`audit_project_manifest\` (repo manifests), \`get_playbook\`, and \`prepare_project_blueprint\`.
5. Never invent facts, omit explicit \`unknowns\`, or auto-execute install commands without user approval.
`;

export function loadSkillMarkdown(): string {
  const roots = [process.cwd()];
  try {
    const here = dirname(fileURLToPath(import.meta.url));
    roots.push(resolve(here, ".."), resolve(here, "../.."), resolve(here, "../../.."));
  } catch {
    // ignore non-file URL
  }
  roots.push("/var/task");
  for (const root of [...new Set(roots)]) {
    const candidate = join(root, "skills/catalog-research/SKILL.md");
    if (existsSync(candidate)) {
      return readFileSync(candidate, "utf8");
    }
  }
  return FALLBACK_SKILL;
}
