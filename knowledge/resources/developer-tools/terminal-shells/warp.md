---
schema_version: "2.0.0"
id: "tech:warp"
record_revision: 2
kind: "developer_tool"
name: "Warp Terminal"
aliases: ["Warp", "Warp terminal AI"]
summary: "Modern terminal from Warp (Denver Technologies) pairing a GPU-rendered shell with block-based output, searchable command history, and AI-assisted command generation."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["terminal", "cross-platform", "desktop", "extensible"]
maintainer:
  name: "Warp"
  type: "company"
  url: "https://www.warp.dev/"
external_ids:
  github_repo: "warpdotdev/warp"
links:
  official_site: "https://www.warp.dev/"
  documentation: "https://docs.warp.dev/"
  repository: "https://github.com/warpdotdev/warp"
license:
  spdx: "AGPL-3.0"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Freemium commercial service with paid plans for AI features; exact licence terms were not pinned as one SPDX record here."
  status: "unknown"
  tiers:
    - name: Start
      price_usd_month: 0
      summary: $0/month plus usage; pay-as-you-go usage, with $3.50 per agent hour. Up to 10 seats and $0 included usage.
    - name: Scale
      price_usd_month: 250
      summary: $250/month per team plus usage; includes $150 monthly usage shared across the team, then pay as you go; $3.00 per agent hour. Up to 50 seats.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing and usage terms, with custom seats, committed usage pools and volume discounts; custom additional usage and volume pricing for agent hours.
platforms: ["linux", "macos", "windows"]
languages: ["Rust"]
software_status:
  state: "active"
  note: "Commercial terminal product from Warp; the client codebase is published publicly under mixed licences alongside paid service plans."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.2026.06.03.09.49.stable_00"
  tracked_majors:
    - major: "0"
      status: "current"
      released_at: null
fit:
  use_when:
    - {statement: "You want a graphical terminal where command output is organised into blocks you can search, copy, and share.", evidence_ids: ["ev-002"]}
    - {statement: "You want AI-suggested commands and agent assistance inside the terminal you already use for development.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You require a fully offline, no-account, minimal terminal; a plain emulator such as Alacritty avoids service dependencies.", evidence_ids: ["ev-002"]}
    - {statement: "Your compliance policy forbids sending terminal context to a cloud AI service.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "A polished, AI-assisted terminal experience, traded against account/service considerations and a GPU GUI instead of a minimal native emulator.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:alacritty", relation: "alternative_to", conditions: "Both are GPU terminal emulators; Warp adds blocks and AI assistance as a service, Alacritty is a minimal local-only emulator.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:wezterm", relation: "alternative_to", conditions: "Both are modern cross-platform terminals; WezTerm is a local Lua-configured emulator/multiplexer, Warp is a GUI product with AI features.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:vscode", relation: "alternative_to", conditions: "Both are developer-facing terminal and editing environments; Warp focuses on terminal blocks while VS Code is a graphical editor with an integrated terminal.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process"]
  trust_notes: "Warp's AI features can send command context to Warp services; review your organisation's data policy, prefer offline/local options where offered, and treat prompt-injected terminal output as untrusted."
evidence:
  - {id: "ev-001", claim: "Warp's official site presents Warp Terminal as an agent-ready terminal with block-based output; the public client repository carries mixed licence terms.", source_url: "https://www.warp.dev/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Warp documentation documents Warp Terminal's official product/documentation surface.", source_url: "https://docs.warp.dev/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"Official warpdotdev/warp release v0.2026.06.03.09.49.stable_00 publishes Warp 0.2026.06.03.09.49.stable_00.","source_url":"https://github.com/warpdotdev/warp/releases/tag/v0.2026.06.03.09.49.stable_00","source_tier":"tier1_official_primary","version_scope":"0.2026.06.03.09.49.stable_00","observed_at":"2026-12-15"}
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:warp: pricing.tiers (source: https://www.warp.dev/pricing).'
    source_url: https://www.warp.dev/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check warp.dev before citing one."
  - "Licence is mixed (public client code under multiple terms plus commercial service terms); no single SPDX identifier is pinned here."
spec:
  interface: "gui"
  install_methods: ["installer", "homebrew"]
  primary_workflows: ["interactive_shell", "ai_assisted_commands", "block_output_review", "team_terminal_workflows"]
  config_files: ["~/.warp/"]
  ci_integration: false
  offline_capable: false
  lsp_or_ide_support: false
---

# Warp Terminal

## Overview
Warp Terminal is a modern graphical terminal from Denver Technologies (Warp) built around blocks: each command and its output form a unit you can select, search, copy, and reopen. It layers GPU rendering, themes, split panes, and AI-assisted command suggestion and agents on top of your shell (zsh, bash, PowerShell, fish). Warp sells the service with free and paid plans, and publishes client code in a public repository under mixed licence terms.

## When to use
- You want a graphical terminal where command output is organised into blocks you can search, copy, and share.
- You want AI-suggested commands and agent assistance inside the terminal you already use for development.

## When to avoid
- You require a fully offline, no-account, minimal terminal; a plain emulator such as Alacritty avoids service dependencies.
- Your compliance policy forbids sending terminal context to a cloud AI service.

## Installation and setup
Install Warp Terminal with the package manager for your platform:
```bash
# macOS example; otherwise download the installer for your OS from warp.dev:
brew install --cask warp
open -a Warp
```

## Configuration and usage
Appearance, keybindings, and AI settings are managed in the app (Settings); your shell configuration still comes from your usual dotfiles:
```bash
# Inside Warp, run your normal shell setup, e.g.:
echo $SHELL && warp --version 2>/dev/null || true
```

## Limitations and trade-offs
- AI features historically expect an account and network access; strict offline/air-gapped teams should verify current offline options.
- Sending terminal contents to cloud AI features raises data-handling questions that minimal local emulators do not.
- Heavy GUI terminal: keyboard-and-config purists may prefer Alacritty/WezTerm/foot-class tools.

## Security and trust
- Terminal output can contain prompt-injection text aimed at AI features; never let an agent auto-execute commands from untrusted output without review.
- Review Warp's data retention and plan terms before using AI features on production credentials or source code.

## Version notes
- Exact latest stable release was not pinned for this record; check warp.dev downloads/release notes for the current release.
- No single SPDX identifier is pinned here; client code terms are mixed and the hosted AI service is commercial.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Official Warp Terminal site | warp.dev | 2026-12-11 |
| `ev-002` | Official Warp documentation | docs.warp.dev | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check warp.dev before citing one. Licence is mixed (public client code under multiple terms plus commercial service terms); no single SPDX identifier is pinned here.
