---
schema_version: 2.0.0
id: tech:opencode
record_revision: 2
kind: developer_tool
name: OpenCode
aliases:
- opencode
- sst/opencode
summary: MIT-licensed open-source terminal coding agent that edits code, runs tools and commands, and connects MCP servers in interactive sessions.
primary_category: developer-tools
subcategory: ai-coding-agents
tags:
- open-source
- coding-agent
- cli-first
- terminal
- mcp
- extensible
maintainer:
  name: OpenCode (Anomaly)
  type: company
  url: https://opencode.ai
external_ids:
  github_repo: anomalyco/opencode
links:
  official_site: https://opencode.ai
  documentation: https://opencode.ai/docs
  repository: https://github.com/anomalyco/opencode
  changelog: https://github.com/anomalyco/opencode/releases
  pricing: null
  security_advisories: null
license:
  spdx: MIT
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: MIT-licensed open-source agent is free to install; underlying model-provider APIs are billed separately by your chosen providers.
  status: verified
  evidence_ids: ["ev-001"]
platforms:
- linux
- macos
- windows
languages: []
software_status:
  state: active
  replaced_by: null
  note: Open-source coding agent (formerly sst/opencode, now anomalyco/opencode); v1/v2 packaging changed across releases.
verification:
  status: partially_verified
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "2.5.1"
  lts: null
  tracked_majors:
    - major: '1'
      status: unknown
      released_at: "2025-12-23"
    - major: '2'
      status: current
      released_at: "2026-10-27"
fit:
  use_when:
  - statement: You want an open-source terminal coding agent that edits files, runs commands, and uses MCP servers or plugins.
    evidence_ids: ["ev-002"]
  - statement: You need headless/scriptable agent runs configured by opencode.json(c) and AGENTS.md.
    evidence_ids: ["ev-002"]
  avoid_when:
  - statement: You need a fully supported proprietary vendor stack (consider Claude Code) rather than a community open-source agent.
    evidence_ids: ["ev-002"]
  - statement: Policy forbids sending codebase context to external model providers.
    evidence_ids: ["ev-002"]
  tradeoffs:
  - statement: BYO-model flexibility trades against configuring and paying for each provider yourself.
    evidence_ids: ["ev-002"]
relationships:
- target_id: tech:claude-code
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: OpenCode is an open-source multi-provider terminal agent; Claude Code is Anthropic's proprietary first-party terminal agent.
  status: verified
  evidence_ids: ["ev-002"]
- target_id: tech:codex
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both are terminal coding agents; OpenCode is open-source/BYO-model while Codex is OpenAI's product.
  status: verified
  evidence_ids: ["ev-002"]
- target_id: tech:aider
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both are open-source coding agents; OpenCode emphasizes TUI, plugins, and MCP configuration.
  status: verified
  evidence_ids: ["ev-002"]
security:
  execution_model: local_code
  osv_ecosystem: npm
  openssf_scorecard: null
  permissions_required: ["workspace_filesystem", "shell_execution", "outbound_https_model_providers", "mcp_server_credentials"]
  trust_notes: The agent runs tools/shell with your OS privileges; review proposed edits/commands in untrusted repos and pin plugin/MCP versions.
evidence:
- id: ev-001
  claim: anomalyco/opencode (formerly sst/opencode) is the MIT-licensed open source coding agent repository.
  source_url: https://github.com/anomalyco/opencode
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official OpenCode docs cover installation, configuration, plugins, and MCP servers for the terminal agent.
  source_url: https://opencode.ai/docs
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-003
  claim: "GitHub latest release confirms anomalyco/opencode latest stable version 2.5.1 (accessed 2026-12-12)."
  source_url: https://github.com/anomalyco/opencode/releases/tag/v2.5.1
  source_tier: tier2_registry_advisory
  version_scope: "2.5.1"
  observed_at: '2026-12-12'
unknowns:
- Exact latest stable OpenCode version was not pinned during this verification; v1 to v2 packaging/install paths changed between releases, so pin deliberately.
- Which exact npm/brew package is current for a given release line should be re-checked at install time.
spec:
  interface: tui
  install_methods: ["curl-installer", "npm", "homebrew"]
  primary_workflows: ["agentic_coding", "code_editing", "shell_tool_execution", "mcp_tool_use"]
  config_files: ["opencode.json", "opencode.jsonc", "AGENTS.md"]
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: null
---

# OpenCode

## Overview
OpenCode is the open-source coding agent (repository transferred from sst/opencode to anomalyco/opencode). It runs as a terminal/TUI agent that reads and edits a codebase, executes shell commands and tools, connects MCP servers, loads plugins, and supports headless runs configured by opencode.json(c) and AGENTS.md. Like the neighbouring Claude Code record, its kind is developer_tool.

## When to use
- Open-source, BYO-model terminal coding agent work.
- Teams that want plugins and MCP servers configured explicitly in opencode.json(c).

## When to avoid
- Proprietary first-party support requirements (consider Claude Code or Codex).
- Environments where code must never leave the machine for model APIs.

## Installation and setup
Install with the official installer (or npm/Homebrew per current docs), then run inside a repository:

```bash
curl -fsSL https://opencode.ai/v2/install | bash
# or: npm i -g @opencode/cli@latest
opencode --version
```

## Configuration and usage
Configure providers, MCP servers, and plugins in opencode.json(c); put standing repo instructions in AGENTS.md. Approve tool/shell actions as proposed, especially in untrusted repositories.

```text
{ "mcp": {}, "plugins": [] }  // in opencode.jsonc — see https://opencode.ai/docs
```

## Limitations and trade-offs
- BYO-model means you choose, configure, and pay for providers; quality varies by model.
- v1/v2 packaging has shifted; pin an exact package/version for fleets instead of tracking latest blindly.

## Security and trust
- Shell/edit tools run with your OS-user privileges; review commands in untrusted repos.
- Pin plugins and MCP servers, and keep provider/MCP credentials in environment variables, not committed config.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check GitHub releases for anomalyco/opencode at install time.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MIT-licensed anomalyco/opencode coding agent repository | GitHub anomalyco/opencode | 2026-12-11 |
| `ev-002` | Official docs for install, config, plugins, and MCP servers | opencode.ai/docs | 2026-12-11 |

**Unknowns:** Exact latest stable version and current v1/v2 package names were not pinned here.
