---
schema_version: 2.0.0
id: tech:pi-coding-agent
record_revision: 1
kind: developer_tool
name: Pi coding agent
aliases:
- pi
- '@earendil-works/pi-coding-agent'
summary: Minimal, extensible open-source terminal coding-agent harness with four default tools, TypeScript extensions/skills/packages, and interactive, print, JSON, RPC, and SDK modes.
primary_category: agent-ecosystem
subcategory: agent-frameworks
tags:
- coding-agent
- cli-first
- terminal
- open-source
- typescript
- nodejs
- mcp
- extensible
maintainer:
  name: Earendil Works
  type: company
  url: https://earendil.com
external_ids:
  github_repo: earendil-works/pi
  npm_package: '@earendil-works/pi-coding-agent'
  purl: pkg:npm/%40earendil-works/pi-coding-agent
links:
  official_site: https://pi.dev
  documentation: https://github.com/earendil-works/pi/tree/main/packages/coding-agent
  repository: https://github.com/earendil-works/pi
  changelog: https://github.com/earendil-works/pi/releases
license:
  spdx: MIT
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: MIT open-source harness; model-provider subscriptions/API usage are configured separately by you (including Pi's own membership/inference options from release notes).
  status: verified
  evidence_ids:
  - ev-001
  - ev-004
platforms:
- linux
- macos
- windows
languages:
- TypeScript
software_status:
  state: active
  replaced_by: null
  note: Minimal harness philosophy — sub-agents, plan mode, and permission gates are deliberately left to extensions; v1.9.1 verified on 2026-12-11.
verification:
  status: verified
  last_verified_at: '2026-12-11'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 1.9.1
  lts: null
  tracked_majors:
  - major: '1'
    status: current
    released_at: null
    eol_at: null
    snapshot_path: null
    migration_url: null
fit:
  use_when:
  - statement: You want a minimal terminal coding agent with only read/bash/edit/write by default that you shape yourself with extensions, skills, prompt templates, and Pi packages.
    evidence_ids:
    - ev-002
    - ev-003
  - statement: You need scriptable agent runs via print/JSON mode, RPC embedding, or the TypeScript SDK rather than only an interactive TUI.
    evidence_ids:
    - ev-002
  - statement: You connect MCP servers or alternate model providers/subscriptions through a single pinned npm/standalone install.
    evidence_ids:
    - ev-001
    - ev-004
  avoid_when:
  - statement: You expect batteries-included sub-agents, plan mode, or permission prompts out of the box — Pi deliberately omits them.
    evidence_ids:
    - ev-002
  - statement: Your stack cannot provide Node.js 22.19 or newer for the npm route.
    evidence_ids:
    - ev-004
  tradeoffs:
  - statement: Small, hackable, provider-flexible core traded against DIY harness features and extension-maintenance burden.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:nodejs
  relation: requires
  source_version_range: '>=1.9.1'
  target_version_range: '>=22.19.0'
  conditions: Pi requires Node.js 22.19 or newer; the standalone installers can install it if missing, and no dependency lifecycle scripts are needed for a normal npm install.
  status: verified
  evidence_ids:
  - ev-004
- target_id: tech:claude-code
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both are terminal coding agents; Pi is an open-source minimal harness you extend yourself, while Claude Code is a batteries-included proprietary Anthropic product.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:aider
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both are open-source terminal coding agents; Aider focuses on Git-aware pair-programming commits and repo maps, Pi on a minimal extensible harness with SDK/RPC modes.
  status: verified
  evidence_ids:
  - ev-002
- target_id: resource:mcp-specification
  relation: integrates_with
  source_version_range: null
  target_version_range: null
  conditions: Pi connects MCP servers as agent tools; the v1.9.1 release notes fix stdio MCP-server shutdown hangs on exit/reload/disable.
  status: verified
  evidence_ids:
  - ev-001
security:
  execution_model: local_code
  osv_ecosystem: npm
  openssf_scorecard: null
  permissions_required:
  - workspace_filesystem
  - shell_execution
  - outbound_https_llm_providers
  trust_notes: Pi ships only read/bash/edit/write by default with no built-in permission prompts; gate bash/edit behind your own extensions, sandbox, or supervised runs for untrusted repositories, and keep provider keys in ~/.pi/agent/auth.json with owner-only permissions.
evidence:
- id: ev-001
  claim: GitHub release v1.9.1 is marked Latest (2026-12-10) under MIT licence (raw LICENSE, Copyright 2026 Earendil Inc.); notes cover MCP-server shutdown fixes and Radius memberships.
  source_url: https://github.com/earendil-works/pi/releases/tag/v1.9.1
  source_tier: tier1_official_primary
  version_scope: 1.9.1
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official coding-agent README calls Pi a minimal, extensible harness customized via extensions, skills, prompt templates, and themes; it skips sub-agents/plan mode and supports interactive, print, JSON, RPC, and TypeScript SDK modes.
  source_url: https://raw.githubusercontent.com/earendil-works/pi/main/packages/coding-agent/README.md
  source_tier: tier1_official_primary
  version_scope: 1.x
  observed_at: '2026-12-11'
- id: ev-003
  claim: Upstream package.json for @earendil-works/pi-coding-agent is version 1.9.1, exposes the pi binary, and describes read/bash/edit/write tools with session management.
  source_url: https://github.com/earendil-works/pi/blob/main/packages/coding-agent/package.json
  source_tier: tier1_official_primary
  version_scope: 1.9.1
  observed_at: '2026-12-11'
- id: ev-004
  claim: "Official README install section: the pi.dev installer pins all dependencies and updates with pi update; direct npm does not pin transitive dependencies; Node.js 22.19+ is required and /login connects providers."
  source_url: https://raw.githubusercontent.com/earendil-works/pi/main/packages/coding-agent/README.md
  source_tier: tier1_official_primary
  version_scope: 1.x
  observed_at: '2026-12-11'
unknowns:
- Direct npm installs do not pin transitive dependencies (official README caveat); prefer the pinning installer for managed fleets and record pi --version.
- Radius memberships/inference shipped in v1.9.1 are new and were not evaluated here; verify terms before routing traffic through them.
spec:
  interface: cli
  install_methods:
  - native-installer
  - npm
  - github-release
  primary_workflows:
  - agentic_coding
  - code_editing
  - shell_tool_execution
  - mcp_tool_use
  - extensions_and_skills
  - print_json_rpc_automation
  config_files:
  - ~/.pi/agent/auth.json
  - AGENTS.md
  ci_integration: true
  offline_capable: null
  lsp_or_ide_support: null
---

# Pi coding agent

## Overview
Pi is Earendil Works' open-source (MIT) coding agent and agent harness in the terminal. It is deliberately minimal: four default tools (`read`, `bash`, `edit`, `write`), a short system prompt, and no built-in sub-agents, plan mode, or permission gates. You shape it with TypeScript extensions, skills, prompt templates, themes, and shareable Pi packages (npm or git), talk to many model providers/subscriptions through one unified API, and drive it interactively in the TUI, in print/JSON mode for scripts, over RPC, or embedded via the TypeScript SDK. The monorepo also ships the reusable `pi-ai`, agent-loop, and TUI packages underneath the `pi` CLI.

## When to use
- You want a small, hackable terminal harness you adapt to your own workflows instead of adopting a vendor's fixed agent.
- Scripted/embedded runs (print, JSONL events, RPC, SDK) rather than only interactive chat.
- Multi-provider setups where extensions/skills carry your project conventions (`AGENTS.md`/`CLAUDE.md` are read).

## When to avoid
- Teams expecting turnkey sub-agents, plan mode, or permission prompts — Pi leaves those to extensions you add or write.
- Environments pinned below Node.js 22.19 on the npm route.

## Installation and setup
Pinned npm install (the standalone installer pins all dependencies; the npm route does not pin transitive dependencies):

```bash
npm install -g --ignore-scripts @earendil-works/pi-coding-agent@1.9.1
pi --version
```

Or the dependency-pinning installer: `curl -fsSL https://pi.dev/install.sh | sh` (Windows PowerShell: `powershell -c "irm https://pi.dev/install.ps1 | iex"`), updated afterwards with `pi update`.

## Configuration and usage
Run `pi` in a repository, connect a provider with `/login` (credentials land in `~/.pi/agent/auth.json`, overridable via `$PI_CODING_AGENT_DIR` — keep it `chmod 600`), then describe the task. Add extensions/skills/prompt templates as Pi packages for sub-agents, plan mode, MCP servers, or permission gates; use `--print`/`--mode json` or RPC/SDK embedding for automation.

## Limitations and trade-offs
- Minimalism is the point and the cost: harness features other agents ship are yours to build, vet, and maintain.
- Fast 1.x release cadence (v1.9.1 on 2026-12-10) plus unpinned transitive deps on the npm route — pin deliberately for teams/CI.

## Security and trust
- The four default tools act with your OS-user privileges and there are no built-in permission prompts; supervise untrusted repos or add gating extensions/sandboxing.
- Keep provider keys/subscription tokens out of committed config; `auth.json` holds secrets.
- Third-party Pi packages/extensions execute code — vet them like dependencies.

## Version notes
Latest verified stable is `1.9.1` (GitHub release `v1.9.1`, marked Latest, 2026-12-10; upstream `package.json` and npm agree, MIT licence).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release 1.9.1, MIT, MCP shutdown fixes | earendil-works/pi releases | 2026-12-11 |
| `ev-002` | Minimal extensible harness; modes; omitted features | Pi coding-agent README | 2026-12-11 |
| `ev-003` | Package 1.9.1, pi binary, four tools | Upstream package.json | 2026-12-11 |
| `ev-004` | Pinning installer vs npm; Node >=22.19; /login | Pi coding-agent README | 2026-12-11 |

**Unknowns:** npm route leaves transitive deps unpinned; Radius memberships (new in 1.9.1) not evaluated here.
