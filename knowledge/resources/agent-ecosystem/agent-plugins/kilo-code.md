---
schema_version: "2.0.0"
id: "plugin:kilo-code"
record_revision: 1
kind: "plugin_extension"
name: "Kilo Code"
aliases: ["Kilo Code VS Code Extension", "Kilo"]
summary: "MIT-licensed agentic coding extension for VS Code (forked from Roo Code, itself a Cline fork) that edits files, runs commands, and loads skills, workflows, and MCP servers inside the editor."
primary_category: "agent-ecosystem"
subcategory: "agent-plugins"
tags: ["open-source", "agent-plugin", "mcp", "cli-first", "editor", "typescript"]
maintainer:
  name: "Kilo Org"
  type: "company"
  url: "https://kilo.ai"
external_ids:
  github_repo: "Kilo-Org/kilocode"
  npm_package: "@kilocode/cli"
  context7_id: "/kilo-org/kilocode"
links:
  official_site: "https://kilo.ai"
  documentation: "https://kilo.ai/docs/code-with-ai/platforms/vscode"
  repository: "https://github.com/Kilo-Org/kilocode"
  changelog: "https://github.com/Kilo-Org/kilocode/releases"
  security_advisories: "https://github.com/Kilo-Org/kilocode/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed extension is free to install; model provider API usage and optional Kilo gateway credits are billed separately."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["TypeScript", "Markdown"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained successor to Roo Code; v7.8.40 verified on 2026-12-11 via GitHub releases."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "7.8.40"
  lts: null
  tracked_majors:
    - major: "7"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You want a plan-and-act coding agent inside VS Code with per-tool permission rules, custom agents, and SKILL.md loading."
      evidence_ids: ["ev-002"]
    - statement: "Your team is migrating off the shutting-down Roo Code and wants git checkpoints, workflows, and MCP servers carried over in one extension."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a headless terminal or CI-native agent with no editor GUI attached."
      evidence_ids: ["ev-002"]
    - statement: "You standardize on JetBrains IDEs or Neovim, where the VS Code extension host is unavailable."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Granular per-tool permissions make autonomous runs reviewable, at the cost of more upfront rules configuration than fully unattended agents."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "plugin:cline"
    relation: "alternative_to"
    source_version_range: ">=7.0"
    target_version_range: null
    conditions: "Both are plan/act VS Code coding agents; Kilo descends from the Cline lineage via Roo Code and adds custom agents, workflows, and skills."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "plugin:continue"
    relation: "alternative_to"
    source_version_range: ">=7.0"
    target_version_range: null
    conditions: "Both package coding agents for editors; Continue targets IDE-agnostic chat and autocomplete, Kilo targets autonomous VS Code task execution."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:vscode"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Runs as a VS Code extension (kilocode.kilo-code); Open VSX-compatible editors such as Windsurf and VSCodium use the matching marketplace build."
    status: "verified"
    evidence_ids: ["ev-003"]
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: ">=7.0"
    target_version_range: ">=5.0"
    conditions: "Built as a TypeScript VS Code extension and indexes TypeScript workspace context."
    status: "verified"
    evidence_ids: ["ev-001"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_read", "filesystem_write", "shell_execution", "outbound_network"]
  trust_notes: "Kilo executes approved edits and shell commands with your OS permissions; keep per-tool permission rules strict on untrusted repositories and scope provider keys to the extension."
evidence:
  - id: "ev-001"
    claim: "Kilo Code v7.8.40 is published on GitHub by Kilo-Org under the MIT license."
    source_url: "https://github.com/Kilo-Org/kilocode/releases/tag/v7.8.40"
    source_tier: "tier1_official_primary"
    version_scope: "7.8.40"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Kilo VS Code documentation covers JSONC kilo.jsonc config, granular per-tool permissions, custom agents in .kilo/agents, workflows, and SKILL.md skills."
    source_url: "https://kilo.ai/docs/code-with-ai/platforms/vscode"
    source_tier: "tier1_official_primary"
    version_scope: "7.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official Kilo documentation describes the VS Code extension as sharing the Kilo agent runtime and integrating agents and automation into the editor."
    source_url: "https://kilo.ai/docs"
    source_tier: "tier1_official_primary"
    version_scope: "7.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "GitHub releases page for Kilo-Org/kilocode lists the versioned release stream including v7.8.40."
    source_url: "https://github.com/Kilo-Org/kilocode/releases"
    source_tier: "tier1_official_primary"
    version_scope: "7.x"
    observed_at: "2026-12-11"
unknowns:
  - "Whether the VS Code Marketplace kilocode.kilo-code listing version exactly matches the monorepo v7.8.40 tag should be confirmed on the Marketplace page when scripting pinned team rollouts."
spec:
  host_product_id: "vscode"
  extension_format: "VS Code / Open VSX extension (TypeScript) with kilo.jsonc config, .kilo/agents, workflows, skills, and MCP server support"
  install_method: "Install kilocode.kilo-code from the VS Code Marketplace Extensions view or with code --install-extension"
  marketplace_url: "https://marketplace.visualstudio.com/items?itemName=kilocode.kilo-code"
  permissions_manifest: ["filesystem_read", "filesystem_write", "shell_execution", "mcp_servers", "skills"]
  config_keys: ["kilo.jsonc", ".kilo/agents/*.md", "mcpServers"]
---

# Kilo Code

## Overview
Kilo Code is the MIT-licensed agentic coding extension for VS Code published by Kilo-Org. It descends from Roo Code (which forked Cline) and positions itself as the migration target now that Roo Code is shutting down, carrying over git checkpoints as snapshots plus a rebuilt SolidJS sidebar. Agents run in configurable modes or as custom agent definitions under `.kilo/agents/*.md`, with repeatable workflows saved as Markdown files, loadable SKILL.md skills, MCP server access, per-tool permission rules with glob patterns, and portable settings in `kilo.jsonc` instead of scattered VS Code settings.

## When to use
- VS Code teams migrating from Roo Code that want checkpoints, modes/custom agents, and MCP tools in one extension.
- Workflows needing granular permission rules per tool (for example read-anywhere, edit-only-in-src, deny shell on untrusted repos).
- Projects that want repository-local agent definitions (`.kilo/agents/*.md`), workflows, and skills versioned with the codebase.

## When to avoid
- Headless CI or server jobs where no editor GUI exists; use a terminal agent instead.
- JetBrains- or Neovim-only teams, since the extension requires a VS Code-compatible host (VS Code, Windsurf, VSCodium, or similar Open VSX editors).

## Installation and setup
Install the pinned extension build from the VS Code Marketplace (item `kilocode.kilo-code`, monorepo release `v7.8.40`):

```bash
code --install-extension kilocode.kilo-code@7.8.40
```

Then add a model provider API key in the Kilo settings panel; keys stay in VS Code secret storage, not in the repository.

## Configuration and usage
Project settings live in `kilo.jsonc`; custom agents are Markdown files:

```jsonc
// kilo.jsonc
{
  "permissions": {
    "edit": { "src/**": "allow", "**": "ask" },
    "bash": "ask"
  }
}
```

```markdown
<!-- .kilo/agents/reviewer.md -->
# Reviewer agent
- Review diffs for security issues and broken invariants.
- Never edit files; report findings only.
```

## Limitations and trade-offs
- Capability is tied to the VS Code extension host; the shared agent runtime also powers other Kilo surfaces, but editor-only features do not transfer to pure terminal use.
- Permission rules with glob patterns take upfront tuning; overly broad allow rules silently widen the blast radius of autonomous runs.
- The Marketplace listing version can lag the monorepo release tag, so pinned rollouts should verify the listed build.

## Security and trust
- Keep bash and browser tools on ask-by-default permissions outside trusted repositories.
- Review proposed diffs before applying; the extension runs with your OS user permissions.
- Treat `.kilo/agents/*.md` and workflow files from cloned repos as untrusted instructions and review them like CI workflows.

## Version notes
- `v7.8.40` is the latest verified stable release as of 2026-12-11 (GitHub `releases/latest`, MIT).
- Kilo is the documented migration successor to Roo Code (Marketplace ID `RooVeterinaryInc.roo-cline`); snapshots migrate automatically.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v7.8.40` and `MIT` license | GitHub release | 2026-12-11 |
| `ev-002` | kilo.jsonc, permissions, agents, workflows, skills | kilo.ai/docs VS Code page | 2026-12-11 |
| `ev-003` | Shared Kilo agent runtime in VS Code | kilo.ai/docs | 2026-12-11 |
| `ev-004` | Releases and changelog | GitHub releases | 2026-12-11 |

**Unknowns:** Whether the Marketplace `kilocode.kilo-code` listing version exactly matches monorepo tag `v7.8.40` should be confirmed on the Marketplace page when scripting pinned installs.
