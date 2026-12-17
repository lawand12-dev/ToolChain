/** Helper to load ToolChain's portable SKILL.md for Skills-over-MCP discovery. */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const FALLBACK_SKILL = `---
name: toolchain-catalog-research
description: Query the read-only ToolChain engineering catalog progressively with evidence and explicit unknowns.
---

# ToolChain Catalog Research Skill

Remote-first (\`https://toolchain.run/api/mcp\`; stdio: \`npx @toolchain-run/mcp-server\`). Core profile defaults to 8 tools (\`firewall\`=9, \`architect\`=12, \`full\`=32 via \`TOOLCHAIN_PROFILE=full\` or \`/api/mcp/<profile>\`). Read \`structuredContent\` when present.

1. Call \`list_taxonomy\` (Layer 0) or \`resolve_entity\` when an identifier or domain is ambiguous.
2. Call \`search_resources\` (Layer 1) with hard filters (\`category\`, \`subcategory\`, \`kind\`, \`tags\`, \`license_spdx\`); batch up to 5 questions via \`queries: [...]\`.
3. Call \`get_resource\` with \`detail="summary"\` (Layer 2) or \`detail="section"\` (Layer 3), passing \`installed_version\` for EOL/migration checks.
4. Use \`compare_resources\` (2-5 candidates), \`check_compatibility\` (yes/no/unknown verdict; \`null\` = no direct edge), \`get_compatibility\` (multi-hop graph, path, or change impact), \`audit_project_manifest\` (package.json/pyproject/Cargo/go.mod/requirements.txt/Pipfile(.lock)/Gemfile/pom.xml + lockfiles), \`get_playbook\`, and \`prepare_project_blueprint\`.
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
    for (const rel of ["skills/toolchain/SKILL.md", "skills/catalog-research/SKILL.md"]) {
      const candidate = join(root, rel);
      if (existsSync(candidate)) {
        return readFileSync(candidate, "utf8");
      }
    }
  }
  return FALLBACK_SKILL;
}
