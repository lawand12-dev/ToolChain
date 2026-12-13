---
schema_version: "2.0.0"
id: "plugin:cline"
record_revision: 1
kind: "plugin_extension"
name: "Cline"
aliases: ["Cline VS Code Extension", "claude-dev"]
summary: "Apache-2.0 autonomous coding agent extension for VS Code that plans and executes multi-step file edits, terminal commands, and browser actions with human approval checkpoints."
primary_category: "agent-ecosystem"
subcategory: "agent-plugins"
tags: ["open-source", "agent-plugin", "vscode", "coding-agent", "mcp", "cli-first"]
maintainer:
  name: "Cline Bot, Inc."
  type: "company"
  url: "https://cline.bot"
external_ids:
  github_repo: "cline/cline"
  npm_package: "claude-dev"
  context7_id: "/cline/cline"
links:
  official_site: "https://cline.bot"
  documentation: "https://docs.cline.bot"
  repository: "https://github.com/cline/cline"
  changelog: "https://github.com/cline/cline/releases"
  security_advisories: "https://github.com/cline/cline/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 editor extension is free to install; underlying LLM provider API usage is billed separately by the chosen model vendor."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["TypeScript", "Markdown"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained VS Code agent extension; v4.1.28 verified on 2026-12-11 via GitHub releases."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "4.1.28"
  lts: null
  tracked_majors:
    - major: "4"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You want a plan-then-act coding agent inside VS Code that proposes edits and shell commands for step-by-step human approval."
      evidence_ids: ["ev-002"]
    - statement: "Your team standardizes on VS Code and wants MCP server tools, custom rules files, and reusable workflows inside one Apache-2.0 extension."
      evidence_ids: ["ev-001", "ev-002"]
  avoid_when:
    - statement: "You need a headless terminal or CI-native agent without any editor GUI attached."
      evidence_ids: ["ev-002"]
    - statement: "You cannot grant an editor extension permission to edit files or run terminal commands on developer machines."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Approval checkpoints make autonomous edits reviewable, at the cost of slower execution than fully unattended terminal agents."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: ">=4.0"
    target_version_range: ">=5.0"
    conditions: "Built as a TypeScript VS Code extension; consumes TypeScript project context in the workspace."
    status: "verified"
    evidence_ids: ["ev-001"]
  - target_id: "plugin:claude-code-plugins"
    relation: "alternative_to"
    source_version_range: ">=4.0"
    target_version_range: null
    conditions: "Both package coding-agent capabilities as editor/CLI extensions, but Cline targets VS Code while Claude Code plugins target the Claude Code CLI."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:vscode"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Runs as a VS Code extension host, so Cline features appear inside the VS Code sidebar and command palette."
    status: "verified"
    evidence_ids: ["ev-004"]
  - target_id: tech:anthropic-ai-sdk
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:aws-sdk-client-bedrock-runtime
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:google-cloud-vertexai
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:mistralai-mistralai
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:modelcontextprotocol-sdk
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:opentelemetry-api
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:opentelemetry
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:axios
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:cheerio
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:chokidar
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:clone-deep
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:execa
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:fast-deep-equal
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:globby
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:ignore
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:p-timeout
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:posthog-node
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:simple-git
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:strip-ansi
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:turndown
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_read", "filesystem_write", "shell_execution", "outbound_network"]
  trust_notes: "Cline executes approved edits and terminal commands with the developer's OS permissions; keep auto-approve disabled for shell and browser actions on untrusted repositories."
evidence:
  - id: "ev-001"
    claim: "Cline v4.1.28 is published on GitHub under Apache-2.0."
    source_url: "https://github.com/cline/cline/releases/tag/v4.1.28"
    source_tier: "tier1_official_primary"
    version_scope: "4.1.28"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Cline documentation covers Plan and Act modes, approval checkpoints, rules files, MCP servers, and VS Code integration."
    source_url: "https://docs.cline.bot"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official changelog or releases page for Cline lists versioned releases and changes."
    source_url: "https://github.com/cline/cline/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official site for Cline describes the product, its features, and intended use."
    source_url: "https://cline.bot"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-11"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:anthropic-ai-sdk for plugin:cline: npm registry dependencies of claude-dev@3.10.10: @anthropic-ai/sdk ^0.37.0 (source: https://registry.npmjs.org/claude-dev).'
    source_url: https://registry.npmjs.org/claude-dev
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:aws-sdk-client-bedrock-runtime for plugin:cline: npm registry dependencies of claude-dev@3.10.10: @aws-sdk/client-bedrock-runtime ^3.758.0 (source: https://registry.npmjs.org/claude-dev).'
    source_url: https://registry.npmjs.org/claude-dev
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:google-cloud-vertexai for plugin:cline: npm registry dependencies of claude-dev@3.10.10: @google-cloud/vertexai ^1.9.3 (source: https://registry.npmjs.org/claude-dev).'
    source_url: https://registry.npmjs.org/claude-dev
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:mistralai-mistralai for plugin:cline: npm registry dependencies of claude-dev@3.10.10: @mistralai/mistralai ^1.5.0 (source: https://registry.npmjs.org/claude-dev).'
    source_url: https://registry.npmjs.org/claude-dev
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:modelcontextprotocol-sdk for plugin:cline: npm registry dependencies of claude-dev@3.10.10: @modelcontextprotocol/sdk ^1.7.0 (source: https://registry.npmjs.org/claude-dev).'
    source_url: https://registry.npmjs.org/claude-dev
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:opentelemetry-api for plugin:cline: npm registry dependencies of claude-dev@3.10.10: @opentelemetry/api ^1.4.1 (source: https://registry.npmjs.org/claude-dev).'
    source_url: https://registry.npmjs.org/claude-dev
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:opentelemetry for plugin:cline: npm registry dependencies of claude-dev@3.10.10: @opentelemetry/sdk-node ^0.39.1 (source: https://registry.npmjs.org/claude-dev).'
    source_url: https://registry.npmjs.org/claude-dev
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:axios for plugin:cline: npm registry dependencies of claude-dev@3.10.10: axios ^1.8.2 (source: https://registry.npmjs.org/claude-dev).'
    source_url: https://registry.npmjs.org/claude-dev
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:cheerio for plugin:cline: npm registry dependencies of claude-dev@3.10.10: cheerio ^1.0.0 (source: https://registry.npmjs.org/claude-dev).'
    source_url: https://registry.npmjs.org/claude-dev
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:chokidar for plugin:cline: npm registry dependencies of claude-dev@3.10.10: chokidar ^4.0.1 (source: https://registry.npmjs.org/claude-dev).'
    source_url: https://registry.npmjs.org/claude-dev
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:clone-deep for plugin:cline: npm registry dependencies of claude-dev@3.10.10: clone-deep ^4.0.1 (source: https://registry.npmjs.org/claude-dev).'
    source_url: https://registry.npmjs.org/claude-dev
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:execa for plugin:cline: npm registry dependencies of claude-dev@3.10.10: execa ^9.5.2 (source: https://registry.npmjs.org/claude-dev).'
    source_url: https://registry.npmjs.org/claude-dev
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:fast-deep-equal for plugin:cline: npm registry dependencies of claude-dev@3.10.10: fast-deep-equal ^3.1.3 (source: https://registry.npmjs.org/claude-dev).'
    source_url: https://registry.npmjs.org/claude-dev
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:globby for plugin:cline: npm registry dependencies of claude-dev@3.10.10: globby ^14.0.2 (source: https://registry.npmjs.org/claude-dev).'
    source_url: https://registry.npmjs.org/claude-dev
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:ignore for plugin:cline: npm registry dependencies of claude-dev@3.10.10: ignore ^7.0.3 (source: https://registry.npmjs.org/claude-dev).'
    source_url: https://registry.npmjs.org/claude-dev
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: relationship requires tech:p-timeout for plugin:cline: npm registry dependencies of claude-dev@3.10.10: p-timeout ^6.1.4 (source: https://registry.npmjs.org/claude-dev).'
    source_url: https://registry.npmjs.org/claude-dev
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: 'Staging draft evidence: relationship requires tech:posthog-node for plugin:cline: npm registry dependencies of claude-dev@3.10.10: posthog-node ^4.8.1 (source: https://registry.npmjs.org/claude-dev).'
    source_url: https://registry.npmjs.org/claude-dev
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-022
    claim: 'Staging draft evidence: relationship requires tech:simple-git for plugin:cline: npm registry dependencies of claude-dev@3.10.10: simple-git ^3.27.0 (source: https://registry.npmjs.org/claude-dev).'
    source_url: https://registry.npmjs.org/claude-dev
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-023
    claim: 'Staging draft evidence: relationship requires tech:strip-ansi for plugin:cline: npm registry dependencies of claude-dev@3.10.10: strip-ansi ^7.1.0 (source: https://registry.npmjs.org/claude-dev).'
    source_url: https://registry.npmjs.org/claude-dev
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-024
    claim: 'Staging draft evidence: relationship requires tech:turndown for plugin:cline: npm registry dependencies of claude-dev@3.10.10: turndown ^7.2.0 (source: https://registry.npmjs.org/claude-dev).'
    source_url: https://registry.npmjs.org/claude-dev
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact VS Code Marketplace listing identifier and per-version .vsix asset names should be taken from the v4.1.28 GitHub release page when scripting pinned installs."
spec:
  host_product_id: "vscode"
  extension_format: "VS Code extension (TypeScript) with rules files and MCP server configuration"
  install_method: "Install from the VS Code Marketplace Extensions view, or install the pinned .vsix asset from the GitHub release"
  marketplace_url: null
  permissions_manifest: ["filesystem_read", "filesystem_write", "shell_execution", "browser_automation", "mcp_servers"]
  config_keys: ["apiProvider", "modelId", "planModeApiConfiguration", "actModeApiConfiguration", "mcpServers"]
---

# Cline

## Overview
Cline is an Apache-2.0 autonomous coding agent that runs as a VS Code extension. It works in two modes: Plan mode researches a task and proposes an approach, and Act mode executes approved steps — editing files, running terminal commands, and driving a browser — while pausing for human approval at configurable checkpoints. Teams extend it with repository rules files and MCP servers that expose additional tools inside the same extension panel.

## When to use
- Developers who live in VS Code and want an agent that shows its plan and diffs before applying changes.
- Teams that need bring-your-own-model flexibility across providers behind one editor extension.
- Workflows that combine chat-driven edits with MCP tools (databases, browsers, issue trackers) in a single panel.

## When to avoid
- Headless CI or server environments where no editor GUI is available; use a terminal agent instead.
- Repositories where granting shell-execution permission to an editor extension is not acceptable.

## Installation and setup
Install Cline v4.1.28 from the VS Code Marketplace Extensions view, or download the pinned `.vsix` asset from the GitHub release and install it from the command line:

```bash
code --install-extension ./cline-4.1.28.vsix
```

Then configure a model provider API key in the Cline settings panel (keys stay in VS Code secret storage, not in the repository).

## Configuration and usage
Drive the agent from the sidebar in Plan mode first, then switch to Act mode to execute:

```text
Plan:    "Scan the auth module and propose a migration to passkey login. Do not edit files."
Act:     "Execute the approved passkey migration plan step by step."
```

Repository rules live in `.muserules` (or the `.muse/rules/` directory) and are loaded as standing instructions:

```markdown
# .muserules
- Run `npm run typecheck && npm test` after every refactor.
- Never edit files under `src/generated/`.
- Prefer existing utilities in `src/lib/` over new dependencies.
```

## Limitations and trade-offs
- Approval checkpoints improve safety but make long unattended runs slower than terminal agents with full auto-approve.
- Capability is tied to the VS Code extension host; JetBrains and Neovim users need a different agent.
- Browser automation runs a controlled Chromium instance and can be flaky on sites requiring interactive SSO.

## Security and trust
- Keep auto-approve off for terminal commands and browser actions outside trusted repositories.
- Review every proposed diff before approving in Act mode; the extension runs with your OS user permissions.
- Scope provider API keys to the Cline extension and rotate them like other developer credentials.

## Version notes
- `v4.1.28` is the latest verified stable release as of 2026-12-11 (GitHub `releases/latest`, Apache-2.0).
- Extension releases are decoupled from VS Code itself; pin the `.vsix` version when rolling Cline out to a team.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v4.1.28` and `Apache-2.0` license | GitHub release + license | 2026-12-11 |
| `ev-002` | Plan/Act modes, approvals, rules, MCP support | docs.cline.bot | 2026-12-11 |
| `ev-003` | Releases and changelog | GitHub releases | 2026-12-11 |
| `ev-004` | Official site | Official site | 2026-12-11 |

**Unknowns:** Exact Marketplace listing identifier should be copied from the release page when scripting pinned installs.
