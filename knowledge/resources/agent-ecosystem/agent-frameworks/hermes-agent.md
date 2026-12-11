---
schema_version: 2.0.0
id: tech:hermes-agent
record_revision: 1
kind: developer_tool
name: Hermes Agent
aliases:
- hermes
- hermes-agent
summary: Open-source self-improving terminal agent by Nous Research with persistent cross-session memory, agent-created skills, subagents, and a multi-platform messaging gateway.
primary_category: agent-ecosystem
subcategory: agent-frameworks
tags:
- coding-agent
- cli-first
- terminal
- open-source
- mcp
- multi-agent
- self-hosted
- extensible
- python
maintainer:
  name: Nous Research
  type: company
  url: https://nousresearch.com
external_ids:
  github_repo: NousResearch/hermes-agent
links:
  official_site: https://hermesagent.com
  documentation: https://hermesagent.com/docs
  repository: https://github.com/NousResearch/hermes-agent
  changelog: https://github.com/NousResearch/hermes-agent/releases
license:
  spdx: MIT
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: MIT open-source agent; model-provider usage (Nous Portal, OpenRouter, OpenAI, or a self-hosted endpoint) is billed separately by the provider you configure.
  status: verified
  evidence_ids:
  - ev-001
  - ev-002
platforms:
- linux
- macos
- windows
languages:
- Python
software_status:
  state: active
  replaced_by: null
  note: Self-hostable autonomous agent with CLI, desktop, gateway, and Docker distribution; v1.0.2 verified on 2026-12-11.
verification:
  status: verified
  last_verified_at: '2026-12-11'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 1.0.2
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
  - statement: You want a long-running agent with persistent memory and reusable skills that improves across sessions, reachable from terminal or messaging apps.
    evidence_ids:
    - ev-002
  - statement: You need model freedom (Portal/OpenRouter/OpenAI/own endpoint) and self-hosting on a VPS, Docker, SSH, or serverless backends instead of a laptop-tethered copilot.
    evidence_ids:
    - ev-002
    - ev-003
  - statement: You configure MCP servers centrally and spawn isolated subagents for parallel workstreams.
    evidence_ids:
    - ev-004
  avoid_when:
  - statement: You only need a synchronous IDE copilot inside an editor session.
    evidence_ids:
    - ev-002
  - statement: Policy forbids autonomous agents persisting memory or writing their own skills without review gates.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Persistent memory, self-created skills, and anywhere-running backends, traded against a much larger trust surface (gateway tokens, unattended cron/subagents, self-modifying skills).
    evidence_ids:
    - ev-002
    - ev-004
relationships:
- target_id: tech:python
  relation: requires
  source_version_range: '>=1.0.0'
  target_version_range: null
  conditions: Hermes Agent is a Python project (pyproject requires-python >=3.11,<3.15) installed via the official installer or Docker.
  status: verified
  evidence_ids:
  - ev-001
- target_id: tech:claude-code
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both are terminal coding/task agents; Hermes is open-source, self-hostable, model-agnostic, and memory-persistent, while Claude Code is Anthropic-proprietary and session-scoped.
  status: verified
  evidence_ids:
  - ev-002
- target_id: mcp:oraios-serena
  relation: integrates_with
  source_version_range: null
  target_version_range: null
  conditions: Hermes connects external MCP servers as tools and steers them from one MCP management screen (v1.0.0 notes).
  status: verified
  evidence_ids:
  - ev-004
- target_id: resource:mcp-specification
  relation: integrates_with
  source_version_range: null
  target_version_range: null
  conditions: Hermes acts as an MCP client for external servers alongside its 60+ built-in tools.
  status: verified
  evidence_ids:
  - ev-004
security:
  execution_model: local_code
  osv_ecosystem: PyPI
  openssf_scorecard: null
  permissions_required:
  - workspace_filesystem
  - shell_execution
  - outbound_https_llm_providers
  - messaging_gateway_tokens
  trust_notes: Hermes runs terminal/file tools with your OS-user privileges, can run unattended via gateway/cron/subagents, and writes its own skills/memory; sandbox backends (Docker/SSH/serverless), least-privilege gateway tokens, and skill review are essential for untrusted work.
evidence:
- id: ev-001
  claim: GitHub release v1.0.2 is marked Latest (2026-12-11); raw LICENSE is MIT (Copyright 2025 Nous Research) and pyproject.toml declares license MIT with requires-python >=3.11,<3.15.
  source_url: https://github.com/NousResearch/hermes-agent/releases/tag/v1.0.2
  source_tier: tier1_official_primary
  version_scope: 1.0.2
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official docs describe a self-improving agent with a built-in learning loop, persistent memory, agent-created skills, 20+ messaging platforms, and model freedom via Nous Portal/OpenRouter/OpenAI/own endpoint.
  source_url: https://hermesagent.com/docs
  source_tier: tier1_official_primary
  version_scope: 1.x
  observed_at: '2026-12-11'
- id: ev-003
  claim: Official installation docs give Linux/macOS/WSL2 and native-Windows installer one-liners, desktop packages, and Docker/Nix/Termux routes; setup starts with hermes setup.
  source_url: https://hermesagent.com/docs/getting-started/installation
  source_tier: tier1_official_primary
  version_scope: 1.x
  observed_at: '2026-12-11'
- id: ev-004
  claim: Official tools documentation covers 60+ built-in tools/toolsets and MCP server configuration; v1.0.0 notes add one screen to steer every MCP server and subagent crash recovery.
  source_url: https://hermesagent.com/docs/user-guide/features/tools
  source_tier: tier1_official_primary
  version_scope: 1.x
  observed_at: '2026-12-11'
unknowns:
- The CLI installer tracks the stable channel; no numeric-pinned CLI installer route was verified, so managed fleets should pin by Docker digest or release asset and assert hermes --version.
- Self-created skills and persistent memory semantics change between releases; audit stored skills/memory per profile before trusting unattended runs.
spec:
  interface: cli
  install_methods:
  - native-installer
  - docker
  - github-release
  primary_workflows:
  - agentic_coding
  - autonomous_task_execution
  - persistent_memory
  - skill_creation
  - messaging_gateway
  - mcp_tool_use
  - subagent_delegation
  config_files:
  - ~/.hermes/config.yaml
  ci_integration: true
  offline_capable: null
  lsp_or_ide_support: null
---

# Hermes Agent

## Overview
Hermes Agent is Nous Research's open-source (MIT), self-improving AI agent. It runs in the terminal (and via desktop/gateway surfaces), keeps persistent cross-session memory, creates and improves its own reusable skills from experience, spawns isolated subagents, and connects to 20+ messaging platforms (Telegram, Discord, Slack, WhatsApp, Signal, and more) from one gateway. It is model-agnostic — Nous Portal, OpenRouter, OpenAI, or your own endpoint — and its terminal tools can run locally or on Docker, SSH, Daytona, Modal, Vercel Sandbox, or plugin backends, so it can live on a VPS or serverless infrastructure rather than only on your laptop.

## When to use
- Long-running autonomous work where memory and self-created skills should compound across sessions.
- Self-hosted, model-agnostic setups reachable from your phone/chat apps while it works on a remote machine.
- Teams that want central MCP-server steering, subagent delegation, and scheduled (cron) automations.

## When to avoid
- Simple synchronous IDE copilot tasks inside an editor session.
- Environments that forbid agents persisting memory, writing their own skills, or running unattended without review gates.

## Installation and setup
Linux, macOS, or WSL2 (verify the reported version after install; the Docker route is `nousresearch/hermes-agent:stable` per the v1.0.2 release notes):

```bash
curl -fsSL https://hermesagent.com/install.sh | bash
hermes --version   # expect 1.0.2 for the verified stable at capture time
hermes setup --portal
```

Windows (native PowerShell): `iex (irm https://hermesagent.com/install.ps1)`. The installer tracks the stable channel rather than a numeric pin — for managed fleets pin the Docker digest or a specific release asset (see Unknowns).

## Configuration and usage
Run `hermes setup` to choose a provider/model, memory, and gateway channels; configure tools, MCP servers, skills, and terminal backends in the Hermes config/profile. Treat agent-created skills and stored memory as code under review: inspect them like any other automation source before enabling unattended gateway/cron runs.

## Limitations and trade-offs
- Largest trust surface of the terminal agents here: persistent memory, self-modifying skills, messaging-gateway tokens, cron, and subagents all act with your credentials.
- Rapid 1.x churn (v1.0.0 landed 2026-12-08 with thousands of commits since v0.23.0); pin and smoke-test upgrades.
- Memory/skill quality is opaque by default — budget for periodic audits of what the agent remembers and created.

## Security and trust
- Prefer sandbox terminal backends (Docker/SSH/serverless) for untrusted repositories; never expose the messaging gateway with broad tokens.
- Review agent-created skills and memory exports like executable config; keep provider/gateway secrets in env or OS credential stores, never in committed profiles.

## Version notes
Latest verified stable is `1.0.2` (GitHub release `v1.0.2`, marked Latest, 2026-12-11; MIT licence). A daily canary train (`canary.20261210T065530Z-v1.0.0`) publishes separately and is not the stable record.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release 1.0.2; MIT licence; Python >=3.11,<3.15 | NousResearch/hermes-agent releases + LICENSE/pyproject | 2026-12-11 |
| `ev-002` | Learning loop, memory, skills, gateway, model freedom | hermesagent.com/docs | 2026-12-11 |
| `ev-003` | Install routes per platform | hermesagent.com/docs/getting-started/installation | 2026-12-11 |
| `ev-004` | 60+ tools, MCP steering, subagents | Hermes tools docs + v1.0.0 notes | 2026-12-11 |

**Unknowns:** No numeric-pinned CLI installer route verified (stable channel floats); pin by Docker digest/release asset. Audit self-created skills/memory semantics per release before unattended use.
