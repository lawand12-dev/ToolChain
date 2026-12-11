---
schema_version: "2.0.0"
id: "tech:zed"
record_revision: 1
kind: "developer_tool"
name: "Zed"
aliases: ["zed-editor"]
summary: "GPU-accelerated open-source code editor written in Rust with native LSP, tree-sitter syntax, multiplayer editing, and MCP/agent integration."
primary_category: "developer-tools"
subcategory: "ides-editors"
tags: ["open-source", "rust", "editor", "local-first", "mcp-client"]
maintainer:
  name: "Zed Industries"
  type: "company"
  url: "https://zed.dev"
external_ids:
  github_repo: "zed-industries/zed"
  context7_id: "/zed-industries/zed"
links:
  official_site: "https://zed.dev"
  documentation: "https://zed.dev/docs/"
  repository: "https://github.com/zed-industries/zed"
  changelog: "https://github.com/zed-industries/zed/releases"
  security_advisories: "https://github.com/zed-industries/zed/security/advisories"
license:
  spdx: "GPL-3.0-only"
  status: "verified"
  evidence_ids: ["ev-002"]
pricing:
  model: "freemium"
  summary: "Open-source editor free to use locally; optional paid hosted AI model/collaboration plans."
  status: "verified"
  evidence_ids: ["ev-001", "ev-005"]
  tiers:
    - name: Personal
      price_usd_month: 0
      summary: $0 forever for the code editor with API keys or external agents.
    - name: Pro
      price_usd_month: 10
      summary: $10 per month with unlimited edit predictions and $5 of tokens included.
    - name: Business
      price_usd_month: 30
      summary: $30 per seat per month with org-level controls and AI model policies.
platforms: ["linux", "macos", "windows"]
languages: ["Rust"]
software_status:
  state: "active"
  replaced_by: null
  note: "Weekly release cadence with active Linux, macOS, and Windows builds."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "1.30.2"
  lts: null
  tracked_majors:
    - major: "1"
      status: "current"
      released_at: "2026-11-25"
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You want low-latency native Rust editing performance with built-in LSP, tree-sitter, Vim mode, and MCP agent support without Electron memory overhead."
      evidence_ids: ["ev-001"]
  avoid_when:
    - statement: "Your workflow depends on niche VS Code extensions not yet available in Zed's WebAssembly extension ecosystem."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "Significantly lower RAM usage and input latency than Electron editors, traded against a smaller extension marketplace than VS Code."
      evidence_ids: ["ev-001"]
relationships:
  - target_id: "tech:rust"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Built-in rust-analyzer LSP integration with minimal configuration."
    status: "verified"
    evidence_ids: ["ev-001"]
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Zed supports TypeScript editing through its integrated language server support."
    status: "verified"
    evidence_ids:
      - "ev-001"
  - target_id: "tech:python"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Zed supports Python editing through its integrated language server support."
    status: "verified"
    evidence_ids:
      - "ev-001"
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["workspace_filesystem", "lsp_subprocesses"]
  trust_notes: "Review project-level .zed/settings.json and MCP server commands before trusting untrusted repositories."
evidence:
  - id: "ev-001"
    claim: "GitHub release v1.30.2 published 2026-11-25."
    source_url: "https://github.com/zed-industries/zed/releases/tag/v1.30.2"
    source_tier: "tier1_official_primary"
    version_scope: "1.30.2"
    observed_at: "2026-12-01"
  - id: "ev-002"
    claim: "Upstream LICENSE-GPL confirms GPL-3.0 for the Zed editor application."
    source_url: "https://raw.githubusercontent.com/zed-industries/zed/main/LICENSE-GPL"
    source_tier: "tier1_official_primary"
    version_scope: "all"
    observed_at: "2026-12-01"
  - id: "ev-003"
    claim: "Official changelog or releases page for Zed lists versioned releases and changes."
    source_url: "https://github.com/zed-industries/zed/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official documentation for Zed describes setup, features, and usage workflows."
    source_url: "https://zed.dev/docs/"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
  - id: "ev-005"
    claim: "Official Zed pricing page lists Personal at $0 forever, Pro at $10 per month, and Business at $30 per seat per month."
    source_url: https://zed.dev/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: 2026-12-11
unknowns:
  - "Exact Windows feature parity across all debug adapter protocols should be verified per release."
spec:
  interface: "gui"
  install_methods: ["installer", "homebrew", "winget", "linux_script"]
  primary_workflows: ["code_editing", "lsp_navigation", "mcp_agent_workflows"]
  config_files: ["settings.json", ".zed/settings.json"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: true
---

# Zed

## Overview
Zed is a GPU-accelerated, open-source code editor written in Rust (GPUI) designed for high-frame-rate responsiveness, built-in tree-sitter parsing, native LSP support, and MCP-compatible coding agent integration.

## When to use
- Developers seeking native editor responsiveness, low memory footprint, and direct MCP/LSP workflows without Electron overhead.

## When to avoid
- Workflows tied tightly to proprietary VS Code or JetBrains plugins without Zed equivalents.

## Installation and setup
```bash
curl -f https://zed.dev/install.sh | sh
```

## Configuration and usage
Configure language servers, themes, and MCP servers in `~/.config/zed/settings.json`.

## Limitations and trade-offs
- Smaller extension ecosystem than VS Code; server-side collaboration components carry separate AGPL/Apache licenses.

## Security and trust
- Audit workspace `.zed/settings.json` and configured MCP commands before opening untrusted repositories.

## Version notes
- `v1.30.2` released 2026-11-25.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v1.30.2` | GitHub release | 2026-12-01 |
| `ev-002` | GPL-3.0 editor license | LICENSE-GPL | 2026-12-01 |
| `ev-003` | Releases and changelog | GitHub releases | 2026-12-11 |
| `ev-004` | Official documentation | Official docs | 2026-12-11 |
| `ev-005` | Zed Personal, Pro and Business plan prices | Zed pricing | 2026-12-11 |

**Unknowns:** Specific debugger extension parity across OS targets varies by language.
