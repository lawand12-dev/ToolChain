---
schema_version: "2.0.0"
id: "plugin:continue"
record_revision: 1
kind: "plugin_extension"
name: "Continue"
aliases: ["Continue Dev", "continue extension"]
summary: "Apache-2.0 open-source AI code assistant extension for VS Code and JetBrains IDEs providing chat, autocomplete, and edit workflows configurable via YAML config files."
primary_category: "agent-ecosystem"
subcategory: "agent-plugins"
tags: ["open-source", "agent-plugin", "vscode", "editor", "coding-agent", "mcp", "cli-first"]
maintainer:
  name: "Continue Dev, Inc."
  type: "company"
  url: "https://continue.dev"
external_ids:
  github_repo: "continuedev/continue"
  npm_package: "@continuedev/cli"
  context7_id: "/continuedev/continue"
links:
  official_site: "https://continue.dev"
  documentation: "https://docs.continue.dev"
  repository: "https://github.com/continuedev/continue"
  changelog: "https://github.com/continuedev/continue/releases"
  security_advisories: "https://github.com/continuedev/continue/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 IDE extensions are free and self-configurable; model provider API usage is billed separately by the chosen vendor."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["TypeScript", "YAML", "Markdown"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained for VS Code and JetBrains; latest stable VS Code build v2.0.0-vscode verified on 2026-12-11."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "2.0.0"
  lts: null
  tracked_majors:
    - major: "2"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You want a vendor-neutral coding assistant inside VS Code or JetBrains with chat, autocomplete, and agent mode driven by declarative YAML config."
      evidence_ids: ["ev-002"]
    - statement: "Your team wants model routing across hosted and local open-weight models without locking into one IDE vendor's assistant."
      evidence_ids: ["ev-001", "ev-002"]
  avoid_when:
    - statement: "You need a fully autonomous terminal agent that runs multi-hour tasks without an IDE attached."
      evidence_ids: ["ev-002"]
    - statement: "Your organization mandates a single first-party assistant bundled with the IDE subscription."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "YAML-based model and context configuration is portable across IDEs, but teams must maintain provider keys and model blocks themselves."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: ">=2.0"
    target_version_range: ">=5.0"
    conditions: "VS Code extension is built in TypeScript; indexes and edits TypeScript workspaces in the host IDE."
    status: "verified"
    evidence_ids: ["ev-001"]
  - target_id: "tech:ollama"
    relation: "works_with"
    source_version_range: ">=2.0"
    target_version_range: null
    conditions: "Local Ollama models can be declared as chat or autocomplete models in the Continue YAML configuration."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "plugin:cline"
    relation: "alternative_to"
    source_version_range: ">=2.0"
    target_version_range: ">=4.0"
    conditions: "Both are Apache-2.0 editor coding-agent extensions; Continue spans VS Code and JetBrains with YAML config, Cline is VS Code-only."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: tech:js-yaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_read", "filesystem_write", "shell_execution", "outbound_network"]
  trust_notes: "Agent-mode tools and terminal commands run with IDE permissions; pin extension versions in managed deployments and keep provider API keys out of committed config files."
evidence:
  - id: "ev-001"
    claim: "Continue latest stable VS Code release is v2.0.0-vscode on GitHub under Apache-2.0."
    source_url: "https://github.com/continuedev/continue/releases/tag/v2.0.0-vscode"
    source_tier: "tier1_official_primary"
    version_scope: "2.0.0-vscode"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Continue documentation covers YAML model configuration, chat/edit/agent modes, autocomplete models, context providers, and MCP-compatible tooling across VS Code and JetBrains."
    source_url: "https://docs.continue.dev"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official changelog or releases page for Continue lists versioned releases and changes."
    source_url: "https://github.com/continuedev/continue/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official site for Continue describes the product, its features, and intended use."
    source_url: "https://continue.dev"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-11"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:js-yaml for plugin:continue: npm registry dependencies of @continuedev/cli@1.5.47: js-yaml ^4.1.1 (source: https://registry.npmjs.org/%40continuedev%2Fcli).'
    source_url: https://registry.npmjs.org/%40continuedev%2Fcli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Per-IDE build numbers (vscode vs JetBrains plugin builds) advance on separate release trains; check the exact IDE build before pinning in managed deployments."
spec:
  host_product_id: "vscode"
  extension_format: "VS Code and JetBrains IDE extension configured by YAML (config.yaml) model/context blocks"
  install_method: "Install from the VS Code Marketplace or JetBrains Plugin Repository, or install the pinned build from the GitHub release"
  marketplace_url: null
  permissions_manifest: ["filesystem_read", "filesystem_write", "shell_execution", "mcp_servers"]
  config_keys: ["name", "version", "models", "context", "mcpServers"]
---

# Continue

## Overview
Continue is an Apache-2.0 AI code assistant that ships as extensions for VS Code and JetBrains IDEs. Instead of hard-coding a single model vendor, Continue is configured declaratively in YAML: teams declare chat, autocomplete, and embedding models (hosted APIs or local servers such as Ollama), context providers, rules, and MCP servers in `config.yaml` files that can be shared across a team. The extension provides chat with codebase context, inline autocomplete, and an agent mode that edits files and runs tools with user confirmation.

## When to use
- Mixed VS Code + JetBrains teams that want one configurable assistant instead of per-IDE vendor tools.
- Bring-your-own-model setups routing chat to a hosted model and autocomplete to a fast local model.
- Organizations that want assistant behavior versioned as YAML in the repository (shared local configs or hub blocks).

## When to avoid
- Fully unattended long-running agent tasks; Continue agent mode is interactive and IDE-bound.
- Teams unwilling to maintain model/provider YAML and API keys themselves.

## Installation and setup
Install Continue v2.0.0 from the VS Code Marketplace or JetBrains Plugin Repository. For a pinned managed rollout, download the matching build from the GitHub release (`v2.0.0-vscode` for VS Code) and install it into the IDE.

## Configuration and usage
Declare models in `~/.continue/config.yaml` (or a repo/team config). Reference secrets from the environment instead of committing keys:

```yaml
name: Team Assistant
version: 1.0.0
models:
  - name: Coding Chat
    provider: openai
    model: gpt-4.1
    apiKey: ${OPENAI_API_KEY}
    roles: [chat, edit]
  - name: Local Autocomplete
    provider: ollama
    model: qwen2.5-coder:1.5b
    roles: [autocomplete]
context:
  - provider: code
  - provider: docs
    docs: [{ name: "Internal Docs", startUrl: "https://example.com/docs" }]
```

Use Chat for questions with `@`-mentioned context, Edit mode for highlighted-code rewrites, and Agent mode when the assistant should apply multi-file changes and run terminal commands with your approval.

## Limitations and trade-offs
- Release trains differ per IDE (`-vscode` suffix builds); a version pin for VS Code does not describe the JetBrains plugin build.
- Autocomplete quality depends heavily on the local/hosted autocomplete model you route to.
- Agent mode still requires interactive IDE sessions; there is no official headless batch runner in the extension.

## Security and trust
- Keep API keys in environment variables or IDE secret storage; never commit `config.yaml` files containing literal keys.
- Review agent-mode terminal commands before approval, especially in untrusted repositories.
- Pin extension builds in managed IDE deployments so marketplace updates do not change tool behavior silently.

## Version notes
- `v2.0.0-vscode` is the latest verified stable VS Code release as of 2026-12-11 (GitHub `releases/latest`, Apache-2.0).
- Newer prerelease IDE builds appear in the release feed before becoming `releases/latest`; pin the stable tag for team rollouts.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v2.0.0-vscode` and `Apache-2.0` license | GitHub release + license | 2026-12-11 |
| `ev-002` | YAML config, models, context providers, VS Code/JetBrains support | docs.continue.dev | 2026-12-11 |
| `ev-003` | Releases and changelog | GitHub releases | 2026-12-11 |
| `ev-004` | Official site | Official site | 2026-12-11 |

**Unknowns:** VS Code and JetBrains builds advance on separate trains; verify the exact IDE build number before pinning.
