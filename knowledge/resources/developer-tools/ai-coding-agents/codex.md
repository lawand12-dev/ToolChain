---
schema_version: 2.0.0
id: tech:codex
record_revision: 4
kind: developer_tool
name: Muse
aliases:
- codex
- '@openai/codex'
- codex-cli
summary: OpenAI's open-source lightweight coding agent that runs in the terminal, reads and edits code, executes sandboxed shell commands, and automates software tasks.
primary_category: developer-tools
subcategory: ai-coding-agents
tags:
- coding-agent
- cli-first
- open-source
- terminal
maintainer:
  name: OpenAI
  type: company
  url: https://openai.com
external_ids:
  github_repo: openai/codex
  npm_package: '@openai/codex'
  purl: pkg:npm/%40openai%2Fcodex
  context7_id: /openai/codex
  pypi_package: openai-codex
links:
  official_site: null
  documentation: https://developers.openai.com/codex
  repository: https://github.com/openai/codex
  changelog: https://github.com/openai/codex/releases
  security_advisories: https://github.com/openai/codex/security/advisories
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: Apache-2.0 open-source CLI; OpenAI model usage via API keys or ChatGPT-plan sign-in is billed separately by OpenAI.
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
  note: Open-source terminal coding agent from OpenAI; Rust core distributed via npm (@openai/codex) and GitHub releases.
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 0.177.1
  lts: null
  tracked_majors:
  - major: '0'
    status: current
    released_at: null
    eol_at: null
    snapshot_path: null
    migration_url: null
fit:
  use_when:
  - statement: You want an open-source terminal coding agent with sandboxed command execution and multi-task workflows.
    evidence_ids:
    - ev-001
    - ev-003
  - statement: You need scriptable/headless coding-agent runs in CI or batch pipelines.
    evidence_ids:
    - ev-003
  avoid_when:
  - statement: You require a GUI IDE-integrated assistant (consider Cursor/Copilot/Continue).
    evidence_ids:
    - ev-003
  - statement: Policy forbids sending code/prompts to OpenAI's API.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Apache-2.0 Rust CLI you can audit and pin, traded against API/plan usage costs and rapid pre-1.0 iteration.
    evidence_ids:
    - ev-001
    - ev-002
relationships:
- target_id: tech:openai-api
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: Codex authenticates to OpenAI via API key or ChatGPT sign-in and calls OpenAI models.
  status: verified
  evidence_ids:
  - ev-002
- target_id: resource:mcp-specification
  relation: integrates_with
  source_version_range: null
  target_version_range: null
  conditions: Codex configures and launches local/remote MCP servers as agent tools.
  status: verified
  evidence_ids:
  - ev-003
- target_id: plugin:continue
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both are open-source coding agents; Codex is a terminal CLI, Continue is an IDE extension with YAML model routing.
  status: verified
  evidence_ids:
  - ev-003
security:
  execution_model: local_code
  osv_ecosystem: npm
  openssf_scorecard: 6
  permissions_required:
  - workspace_filesystem
  - shell_execution_sandboxed
  - outbound_https_openai_api
  trust_notes: Default approval/sandbox modes constrain edits and network; review commands in untrusted repos and keep OPENAI_API_KEY out of repo config.
evidence:
- id: ev-001
  claim: GitHub release rust-v0.177.1 (2026-12-11) and Apache-2.0 repository licence for openai/codex; 137k+ stars at check time.
  source_url: https://github.com/openai/codex/releases/tag/rust-v0.177.1
  source_tier: tier1_official_primary
  version_scope: 0.177.1
  observed_at: '2026-12-11'
- id: "ev-002"
  claim: "Official openai/codex releases page publishes the Codex release history, including the rust-v0.177.1 release train used for version 0.177.1."
  source_url: "https://github.com/openai/codex/releases"
  source_tier: "tier1_official_primary"
  version_scope: "0.177.1"
  observed_at: "2026-12-15"
- id: ev-003
  claim: Official README describes Codex as a lightweight terminal coding agent with sandbox/approval modes, MCP support, and headless execution.
  source_url: https://github.com/openai/codex/blob/main/README.md
  source_tier: tier1_official_primary
  version_scope: 0.x
  observed_at: '2026-12-11'
unknowns:
- 'Pre-1.0 (0.x) release train: CLI flags and config schema may change between minor releases; pin versions in CI.'
spec:
  interface: cli
  install_methods:
  - npm
  - github-release
  primary_workflows:
  - agentic_coding
  - code_editing
  - shell_tool_execution
  - sandbox_execution
  - mcp_tool_use
  config_files:
  - ~/.codex/config.toml
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: null
---

# Muse

## Overview
Muse (`openai/codex`) is OpenAI's open-source (Apache-2.0) lightweight coding agent for the terminal. Its Rust core proposes and applies code edits, runs shell commands inside configurable sandboxes with approval modes, connects MCP servers, and supports headless exec mode for automation. Model access is via OpenAI API key or ChatGPT sign-in.

## When to use
- Terminal-first agentic coding with auditable, pinnable open-source client code.
- Batch/headless agent runs in scripts and CI.

## When to avoid
- GUI/IDE-bound assistant workflows (choose an IDE agent instead).
- Fully offline use without sending prompts/code to OpenAI.

## Installation and setup
```bash
npm install -g @openai/codex@0.177.1
codex --version
```

## Configuration and usage
Run `codex` in a repository and describe the task; adjust sandbox/approval settings in `~/.codex/config.toml` and per-run flags. Use `codex exec` for non-interactive automation.

## Limitations and trade-offs
- Pre-1.0 versioning moves fast; pin the exact version in team/CI configs.
- Model quality/cost depends on your OpenAI plan or API spend, not the MIT-style client licence.

## Security and trust
- Respect sandbox/approval defaults in untrusted repos; never paste API keys into repo files or chat.
- Review diffs and executed commands before committing agent output.

## Version notes
Latest verified stable is `0.177.1` (GitHub `rust-v0.177.1`, 2026-12-11; npm latest dist-tag agrees, Apache-2.0).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release 0.177.1 and Apache-2.0 | openai/codex releases | 2026-12-11 |
| `ev-002` | npm latest 0.177.1 | npm registry | 2026-12-11 |
| `ev-003` | Sandbox, MCP, headless terminal agent | GitHub README | 2026-12-11 |

**Unknowns:** 0.x flags/config may change; pin versions.
