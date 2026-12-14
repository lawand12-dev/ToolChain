---
schema_version: "2.0.0"
id: "tech:herdr"
record_revision: 1
kind: "developer_tool"
name: "Herdr"
aliases: []
summary: "App and TUI runtime for coding agents: keeps real terminals running in a background server (herdr-core) across machines you reach over SSH, marks each pane working/blocked/idle, and lets agents spawn and message helper agents."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source", "terminal", "cli-first", "y-combinator"]
maintainer:
  name: "herdrdev"
  type: "community"
  url: "https://herdr.dev"
external_ids:
  github_repo: "herdrdev/herdr"
links:
  official_site: "https://herdr.dev"
  documentation: "https://herdr.dev/docs"
  repository: "https://github.com/herdrdev/herdr"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-004"]
pricing:
  model: "open_source_free"
  summary: "Open source under Apache 2.0: the app, herdr-core, and Herdr TUI are free to read, change, and build on."
  status: "verified"
  evidence_ids: ["ev-002"]
platforms: ["linux", "macos", "windows"]
languages: []
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-12"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: 0.9.5
  lts: null
  tracked_majors: []
fit:
  use_when:
    - statement: "You run several coding agents (Claude Code, Codex, Cursor, OpenCode) across local/SSH machines and need persistent terminals, blocked-state visibility, and agent-to-agent helper handoffs."
      evidence_ids: ["ev-001", "ev-002"]
  avoid_when:
    - statement: "You want a hosted/cloud IDE rather than a local terminal runtime, or a single-agent workflow with no multi-machine needs."
      evidence_ids: ["ev-001", "ev-002"]
  tradeoffs:
    - statement: "Persistent multi-machine agent terminals you shape via plain config files, traded against operating herdr-core yourself and SSH reachability for remote machines."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: tech:greptile
    relation: works_with
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:caution
    relation: works_with
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:cubic
    relation: works_with
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:ellipsis
    relation: works_with
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:gitcafe
    relation: works_with
    status: unknown
    evidence_ids: ["ev-009"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: []
  trust_notes: null
evidence:
  - id: "ev-001"
    claim: "Official site: app for running coding agents on macOS/Windows/Linux and phone, over SSH, with agents kept running in herdr-core; Apache 2.0 open source."
    source_url: "https://herdr.dev"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official guide/docs describe detach/reattach, multi-machine sidebar over SSH, plain-file config in ~/.config/herdr-app, and the `hc` helper-agent CLI."
    source_url: "https://herdr.dev/guide"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official Y Combinator directory page lists Herdr in the Fall 2026 batch."
    source_url: "https://www.ycombinator.com/companies/herdr"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-004"
    claim: "Apache License 2.0 text fetched from the herdrdev/herdr repository LICENSE file (repo also badges Apache-2.0)."
    source_url: "https://raw.githubusercontent.com/herdrdev/herdr/master/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:greptile for tech:herdr: co-members of collection yc-developer-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-developer-startups).'
    source_url: https://toolchain.run/collections#yc-developer-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:caution for tech:herdr: co-members of collection yc-developer-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-developer-startups).'
    source_url: https://toolchain.run/collections#yc-developer-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:cubic for tech:herdr: co-members of collection yc-developer-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-developer-startups).'
    source_url: https://toolchain.run/collections#yc-developer-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship works_with tech:ellipsis for tech:herdr: co-members of collection yc-developer-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-developer-startups).'
    source_url: https://toolchain.run/collections#yc-developer-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship works_with tech:gitcafe for tech:herdr: co-members of collection yc-developer-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-developer-startups).'
    source_url: https://toolchain.run/collections#yc-developer-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: registry draft applied to tech:herdr: versions.latest_stable (source: https://github.com/herdrdev/herdr/releases/tag/v0.9.5).'
    source_url: https://github.com/herdrdev/herdr/releases/tag/v0.9.5
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable release version was not pinned here (releases roll; see GitHub releases)."
spec:
  interface: "tui"
  install_methods: ["curl install script", "Homebrew", "mise", "GitHub release binaries"]
  primary_workflows:
    - "run agents in persistent panes across local/SSH machines"
    - "detach without stopping agent terminals"
    - "agent-to-agent helper spawn/steer/report via hc CLI"
  config_files: ["~/.config/herdr-app/settings.json", "~/.config/herdr-app/keys.json", "~/.config/herdr-app/layouts/", "~/.config/herdr-app/mods/"]
  ci_integration: null
  offline_capable: true
  lsp_or_ide_support: null
---

# Herdr

## Overview
App and TUI runtime for coding agents: keeps real terminals running in a background server (herdr-core) across machines you reach over SSH, marks each pane working/blocked/idle, and lets agents spawn and message helper agents.

## When to use
- You run several coding agents (Claude Code, Codex, Cursor, OpenCode) across local/SSH machines and need persistent terminals, blocked-state visibility, and agent-to-agent helper handoffs.

## When to avoid
- You want a hosted/cloud IDE rather than a local terminal runtime, or a single-agent workflow with no multi-machine needs.

## Installation and setup
```bash
curl -fsSL https://herdr.dev/install.sh | sh
# or: brew install herdr  |  mise use -g herdr
```

## Configuration and usage
Start with `herdr`; `ctrl+b q` detaches and `herdr` reattaches. Layout, sidebar, keys, and themes are plain files in `~/.config/herdr-app` (settings.json, keys.json, layouts/, mods/, themes/) explained by an AGENTS.md your agent can edit. Helper agents: `hc run --bg codex "..."`, `hc send t3 "..."`.

## Limitations and trade-offs
- Session processes do not survive a machine restart; Herdr restores layout and can resume supported agent sessions.
- Remote machines must be reachable over SSH (Tailscale also works).
- Persistent multi-machine agent terminals you shape via plain config files, traded against operating herdr-core yourself and SSH reachability for remote machines.

## Security and trust
- Your phone/computers talk straight to your machines over SSH with no account and terminals do not pass through Herdr.
- Agents can spawn/steer other agents via the CLI/socket API; treat helper-agent prompts as trusted local automation.

## Version notes
- Releases roll via GitHub; this entry is `unversioned` with no pinned stable version.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---:|:---|:---|:---:|
| `ev-001` | Official site: app for running coding agents on macOS/Windows/Linux and phone, over SSH... | herdr.dev | 2026-12-12 |
| `ev-002` | Official guide/docs describe detach/reattach, multi-machine sidebar over SSH, plain-fil... | herdr.dev | 2026-12-12 |
| `ev-003` | Official Y Combinator directory page lists Herdr in the Fall 2026 batch. | www.ycombinator.com | 2026-12-12 |
| `ev-004` | Apache License 2.0 text fetched from the herdrdev/herdr repository LICENSE file (repo a... | raw.githubusercontent.com | 2026-12-12 |

**Unknowns:** Exact latest stable release version was not pinned here (releases roll; see GitHub releases).
