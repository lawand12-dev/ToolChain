---
schema_version: 2.0.0
id: tech:goose
record_revision: 1
kind: developer_tool
name: Goose
aliases:
- goose
summary: Apache-2.0 open-source general-purpose AI agent with desktop app and CLI, MCP extensions, 85+ model providers or in-process local models, and an ACP backend mode built on the Rust oi-kit runtime.
primary_category: agent-ecosystem
subcategory: agent-frameworks
tags:
- coding-agent
- cli-first
- terminal
- open-source
- rust
- mcp
- extensible
- desktop
- local-inference
maintainer:
  name: Agentic AI Foundation
  type: foundation
  url: https://aaif.io
external_ids:
  github_repo: aaif-goose/goose
links:
  official_site: https://goose-docs.ai
  documentation: https://goose-docs.ai/docs/getting-started/installation
  repository: https://github.com/aaif-goose/goose
  changelog: https://github.com/aaif-goose/goose/releases
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: Apache-2.0 open-source agent; hosted model-provider usage (Anthropic, OpenAI, Gemini, OpenRouter, Bedrock, etc.) is billed separately by the provider you configure, while local models can run in-process at no API cost.
  status: verified
  evidence_ids:
  - ev-001
  - ev-002
platforms:
- linux
- macos
- windows
languages:
- Rust
- TypeScript
software_status:
  state: active
  replaced_by: null
  note: Desktop and CLI agent on the Rust oi-kit runtime, developed under the Linux Foundation Agentic AI Foundation; v1.63.0 verified on 2026-12-11.
verification:
  status: verified
  last_verified_at: '2026-12-11'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 1.63.0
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
  - statement: You want a general-purpose agent (coding, research, writing, automation, data analysis) as either a native desktop app or a terminal CLI sharing one configuration.
    evidence_ids:
    - ev-002
  - statement: You connect tools and data through MCP extensions or pick from 85+ model providers, including running local models in-process without a separate inference server.
    evidence_ids:
    - ev-002
  - statement: You need scriptable or embedded agent runs — pin the CLI version in CI/CD with GOOSE_VERSION, or drive the goose binary over ACP from your own app.
    evidence_ids:
    - ev-002
    - ev-004
  avoid_when:
  - statement: You expect a batteries-included cloud agent with managed hosting — Goose is self-installed and you supply provider credentials or local models.
    evidence_ids:
    - ev-002
  - statement: Your workflow needs a stable framework API today — the underlying oi-kit runtime is still alpha per upstream.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Provider/MCP freedom and desktop+CLI parity traded against self-managed installs, provider keys, and fast 1.x release churn you must pin deliberately.
    evidence_ids:
    - ev-002
    - ev-004
relationships:
- target_id: resource:mcp-specification
  relation: integrates_with
  source_version_range: null
  target_version_range: null
  conditions: Goose connects tools and data through the Model Context Protocol as extensions, shared between the desktop app and CLI configurations.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:claude-code
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both are coding-capable agents, but Goose is open-source/model-agnostic with desktop and CLI surfaces and local-model support, while Claude Code is Anthropic's proprietary terminal product.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:aider
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both are open-source terminal coding agents; Aider focuses on Git-aware pair-programming edits and auto-commits, Goose on a general-purpose desktop/CLI agent with MCP extensions and ACP embedding.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:pi-coding-agent
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both are open-source extensible coding-agent harnesses; Pi is a minimal terminal harness you shape with TypeScript extensions, Goose is a batteries-included Rust desktop/CLI agent with MCP extensions and its own oi-kit framework.
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: local_code
  osv_ecosystem: cargo
  openssf_scorecard: null
  permissions_required:
  - workspace_filesystem
  - shell_execution
  - outbound_https_llm_providers
  trust_notes: Goose tools execute with your OS-user privileges and connect third-party MCP extensions; enable only vetted extensions, keep provider keys in env/credential stores (never committed config), and pin versions for automated runs.
evidence:
- id: ev-001
  claim: GitHub release v1.63.0 (2026-12-10) under Apache-2.0 licence (raw LICENSE, Apache License 2.0); release assets include pinned CLI binaries and desktop packages for macOS, Linux, and Windows.
  source_url: https://github.com/aaif-goose/goose/releases/tag/v1.63.0
  source_tier: tier1_official_primary
  version_scope: 1.63.0
  observed_at: '2026-12-11'
- id: ev-002
  claim: "Official README: general-purpose agent with desktop (macOS/Linux/Windows) and CLI, MCP extensions, 85+ providers, in-process local models, ACP mode (goose acp), and alpha oi-kit Rust runtime."
  source_url: https://raw.githubusercontent.com/aaif-goose/goose/main/README.md
  source_tier: tier1_official_primary
  version_scope: 1.x
  observed_at: '2026-12-11'
- id: ev-003
  claim: Upstream Cargo workspace declares version 1.63.0, license Apache-2.0, rust-version 1.95.0, and AAIF authorship (ai-oss-tools@block.xyz), matching the v1.63.0 release.
  source_url: https://github.com/aaif-goose/goose/blob/main/Cargo.toml
  source_tier: tier1_official_primary
  version_scope: 1.63.0
  observed_at: '2026-12-11'
- id: ev-004
  claim: "Official install docs/script: download_cli.sh follows latest stable unless GOOSE_VERSION pins a version (e.g. v1.63.0) for CI/CD; CONFIGURE=false skips interactive setup; updates via goose update."
  source_url: https://goose-docs.ai/docs/getting-started/installation
  source_tier: tier1_official_primary
  version_scope: 1.x
  observed_at: '2026-12-11'
unknowns:
- The default download_cli.sh route tracks the latest stable channel; pin GOOSE_VERSION=v1.63.0 (or a release asset) for managed fleets and assert the installed version after upgrade.
- oi-kit (the Rust framework under goose) is alpha per upstream; framework consumers should pin crates and match the documentation version to their dependencies.
- The 85+ provider count and any free-credit provider offers change upstream without a stable contract; verify provider terms at configuration time.
spec:
  interface: cli
  install_methods:
  - native-installer
  - github-release
  - homebrew
  primary_workflows:
  - agentic_coding
  - code_editing
  - shell_tool_execution
  - mcp_tool_use
  - desktop_agent
  - local_model_inference
  - acp_embedding
  ci_integration: true
  offline_capable: null
  lsp_or_ide_support: null
---

# Goose

## Overview
Goose is the Agentic AI Foundation's (AAIF, Linux Foundation) open-source (Apache-2.0) general-purpose AI agent for coding, research, writing, automation, and data analysis. It ships as native desktop apps for macOS, Linux, and Windows and as a terminal CLI sharing the same configuration, connects tools and data through Model Context Protocol (MCP) extensions, and works with 85+ model providers (Anthropic, OpenAI, Gemini, OpenRouter, Amazon Bedrock, and more) or loads supported local models directly in-process without a separate inference server. Underneath sits oi-kit, a Rust agent runtime (state machine, operations, tools, providers, context management); your own app can also drive the prebuilt `goose` binary over the Agent Client Protocol (`goose acp`).

## When to use
- You want one agent across desktop and terminal for coding plus research/automation/data tasks, with shared provider and extension configuration.
- MCP extensions are your tool-integration route, or you need model freedom across many hosted providers and local models.
- You need to pin an agent binary in CI/CD (`GOOSE_VERSION`) or embed it behind your own app via ACP.

## When to avoid
- You expect a managed/cloud agent — Goose is self-installed and runs with your provider keys or local models.
- You need a stable embedding framework API today: oi-kit is alpha, so pin crates/docs versions if you build on it.

## Installation and setup
Pinned CLI install (the script otherwise tracks latest stable; `GOOSE_VERSION` pins the verified release and `CONFIGURE=false` skips interactive setup):

```bash
curl -fsSL https://github.com/aaif-goose/goose/releases/download/stable/download_cli.sh | GOOSE_VERSION=v1.63.0 CONFIGURE=false bash
goose configure   # choose provider/model, or load a local model in-process
goose session
```

Desktop apps for macOS/Linux/Windows and per-platform CLI release assets for `1.63.0` are published on the GitHub release; updates run with `goose update`.

## Configuration and usage
Run `goose configure` to select a provider and model (hosted login/API key, manual credentials, or a local model loaded directly inside Goose), then start `goose session` in your project or use the desktop app. Add MCP extensions for tools/data access; CLI and Desktop share provider, model, and extension configuration. For embedding, start `goose acp` as a subprocess and stream prompts, tool activity, and permission requests from your own application.

## Limitations and trade-offs
- Self-managed by design: installs, provider keys, extension vetting, and upgrades are yours; the default installer floats on latest stable unless pinned.
- Fast 1.x churn (v1.63.0 on 2026-12-10) — pin `GOOSE_VERSION` or a release asset for teams/CI and smoke-test upgrades.
- oi-kit is alpha: the framework API and docs move with the pinned dependency version.

## Security and trust
- Goose tools execute with your OS-user privileges; enable only reviewed MCP extensions and review extension permissions like dependencies.
- Keep provider keys in environment variables or OS credential stores, never in committed config; scope any keys you hand to automated runs.
- Prefer pinned release assets and checksum-aware package routes (`.deb`/`.rpm`/Homebrew) for managed fleets over floating download scripts.

## Version notes
Latest verified stable is `1.63.0` (GitHub release `v1.63.0`, 2026-12-10; upstream Cargo workspace `version = "1.63.0"` and `license = "Apache-2.0"` agree).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release 1.63.0, Apache-2.0, platform assets | aaif-goose/goose releases + LICENSE | 2026-12-11 |
| `ev-002` | Desktop/CLI agent, MCP, 85+ providers, local models, ACP, oi-kit alpha | Goose README | 2026-12-11 |
| `ev-003` | Workspace 1.63.0, Apache-2.0, Rust 1.95.0 | Upstream Cargo.toml | 2026-12-11 |
| `ev-004` | GOOSE_VERSION pinning, CONFIGURE=false, goose update | goose-docs.ai installation docs/script | 2026-12-11 |

**Unknowns:** Installer floats on latest stable unless `GOOSE_VERSION` is pinned; oi-kit is alpha (pin framework docs/crates); provider count/offers drift upstream.
