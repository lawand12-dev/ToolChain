---
schema_version: "2.0.0"
id: plugin:roo-code
record_revision: 2
kind: plugin_extension
name: Roo Code
aliases: []
summary: "Open-source AI coding agent extension for VS Code that adds chat, edit, and autonomous multi-step coding modes driven by configurable modes and tools."
primary_category: agent-ecosystem
subcategory: agent-plugins
tags: [open-source, vscode, editor, coding-agent, agent-plugin, extensible]
maintainer:
  name: Roo Code contributors
  type: community
  url: https://roocode.com
external_ids:
  github_repo: RooCodeInc/Roo-Code
links:
  official_site: https://roocode.com
  documentation: https://docs.roocode.com
  repository: https://github.com/RooCodeInc/Roo-Code
  changelog: https://github.com/RooCodeInc/Roo-Code/releases
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 licensed and self-hostable on your own infrastructure; official page states you can read, self-host, modify and redistribute it (page now presents Roomote)."
  status: verified
platforms: [linux, macos, windows]
languages: ["TypeScript"]
software_status:
  state: active
  replaced_by: null
  note: "VS Code AI coding agent extension; exact latest extension version and license identifier were not pinned here."
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "3.54.0"
  lts: null
  tracked_majors:
    - major: '3'
      status: current
      released_at: "2025-03-19"
fit:
  use_when:
  - statement: Your team works in VS Code and wants an AI agent extension with switchable modes for chat, edits, and autonomous tasks.
    evidence_ids: ["ev-002"]
  - statement: You want bring-your-own-model coding-agent behaviour inside the editor, configurable per mode and project.
    evidence_ids: ["ev-002"]
  avoid_when:
  - statement: Your IDE is not VS Code or a VS Code-compatible fork supported by the extension.
    evidence_ids: ["ev-002"]
  - statement: You need an unattended server-side agent rather than an interactive human-supervised editor extension.
    evidence_ids: ["ev-002"]
  tradeoffs:
  - statement: Modes and tool permissions keep autonomous edits reviewable, at the cost of editor-bound execution and per-user model configuration.
    evidence_ids: ["ev-002"]
relationships:
- target_id: tech:vscode
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: Roo Code is a VS Code extension; it runs inside the VS Code host and uses its editor, terminal, and workspace APIs.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: plugin:continue
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both are open-source editor coding-agent extensions; Roo Code is VS Code-hosted with modes, Continue spans VS Code and JetBrains with YAML config.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: "tech:nodejs"
  relation: "requires"
  source_version_range: null
  target_version_range: null
  conditions: "Roo Code package.json declares a Node 20.19.2 engine requirement."
  status: "verified"
  evidence_ids: ["ev-005"]
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: [filesystem_read, filesystem_write, shell_execution, outbound_network]
  trust_notes: "Agent tools edit files and run commands with IDE permissions; keep auto-approve off for untrusted repositories, scope model API keys, and review Roo rules diffs like code."
evidence:
- id: ev-001
  claim: Official Roo Code site presents Roo Code as an AI coding agent for VS Code with multiple modes and tool use.
  source_url: https://roocode.com
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Roo Code documentation describes modes, tools, rules, and configuring model providers for the VS Code extension.
  source_url: https://docs.roocode.com
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official RooCodeInc/Roo-Code release v3.54.0 confirms latest stable version 3.54.0."
  source_url: "https://github.com/RooCodeInc/Roo-Code/releases/tag/v3.54.0"
  source_tier: "tier1_official_primary"
  version_scope: "3.54.0"
  observed_at: "2026-12-15"
- id: ev-004
  claim: "Official pricing page states: Apache-2.0 licensed and self-hostable on your own infrastructure; official page states you can read, self-host, modify and redistribute it (page now presents Roomote). (accessed 2026-12-12)."
  source_url: https://roocode.com/pricing
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
- id: "ev-005"
  claim: "Official RooCodeInc/Roo-Code package.json declares engines node 20.19.2."
  source_url: "https://raw.githubusercontent.com/RooCodeInc/Roo-Code/main/package.json"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
unknowns:
- License SPDX identifier was not pinned here, so license.spdx is null rather than guessed.
spec:
  host_product_id: tech:vscode
  extension_format: VS Code extension with configurable modes, tools, and project rules
  install_method: Install from the VS Code Marketplace or Open VSX, or build from the GitHub repository
  marketplace_url: null
  permissions_manifest: [filesystem_read, filesystem_write, shell_execution, browser_tools, mcp_servers]
  config_keys: [apiConfiguration, mode, customModes, rooRules]
---

# Roo Code

## Overview
Roo Code is an open-source AI coding agent that runs as a VS Code extension. It provides chat, edit, and autonomous task modes in which the agent can read and write files, run commands, use a browser, and call MCP tools, with per-mode permissions and project rules shaping what it may do without asking.

This record pins the RooCodeInc/Roo-Code extension hosted by VS Code (`host_product_id: tech:vscode`). Terminal-only agents and multi-IDE assistants are separate choices.

## When to use
- Your team works in VS Code and wants an AI agent extension with switchable modes for chat, edits, and autonomous tasks.
- You want bring-your-own-model coding-agent behaviour inside the editor, configurable per mode and project.

## When to avoid
- Your IDE is not VS Code or a VS Code-compatible fork supported by the extension.
- You need an unattended server-side agent rather than an interactive human-supervised editor extension.

## Installation and setup
Install Roo Code from the VS Code Marketplace (or Open VSX for compatible forks), then configure a model provider per the official docs:

```bash
# install Roo Code from the VS Code Marketplace, then configure your model provider in its settings
```

## Configuration and usage
Pick a mode, connect a model provider with an environment-held key, and keep auto-approval scoped to trusted tasks:

```text
# configure provider, mode permissions, and .roo/rules per official Roo Code docs
```

## Limitations and trade-offs
- Editor-bound execution: the agent works where the IDE runs and is not a headless fleet runner.
- Capabilities expand with every enabled tool; MCP servers, browser tools, and command auto-approval each widen the blast radius.

## Security and trust
- Agent tools edit files and run commands with IDE permissions; keep auto-approve off for untrusted repositories, scope model API keys, and review Roo rules diffs like code.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official extension listing or repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Roo Code site presents Roo Code as an AI coding agent for VS | Official primary source | 2026-12-11 |
| `ev-002` | Official Roo Code documentation describes modes, tools, rules, and co | Official primary source | 2026-12-11 |

**Unknowns:** Exact latest stable version was not pinned during this verification; check the official extension listing or repository releases.
