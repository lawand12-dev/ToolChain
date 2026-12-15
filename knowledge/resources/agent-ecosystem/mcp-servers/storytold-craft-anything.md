---
schema_version: 2.0.0
id: mcp:storytold-craft-anything
record_revision: 2
kind: mcp_server
name: Craft Anything MCP
aliases:
- craft-anything
- craft-anything-cli
summary: Pure-Rust reverse-engineering workbench (desktop app, CLI, and stdio MCP server) that studies websites, apps, and games with evidence-backed tools, then has your coding agent rebuild them clean-room.
primary_category: agent-ecosystem
subcategory: mcp-servers
tags:
- mcp
- rust
- open-source
- debugging
- evidence-first
- cross-platform
- security
maintainer:
  name: ArtCraft Team
  type: community
  url: https://getartcraft.com
external_ids:
  github_repo: storytold/craft-anything
links:
  official_site: https://getartcraft.com
  documentation: https://getartcraft.com/apps/craft-anything
  repository: https://github.com/storytold/craft-anything
  changelog: https://github.com/storytold/craft-anything/releases
license:
  spdx: MIT OR Apache-2.0
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: MIT OR Apache-2.0 open-source engine and release builds; rebuilds bill to your own coding-agent subscription/API account, which Craft Anything never handles directly.
  status: verified
  evidence_ids:
  - ev-001
  - ev-003
platforms:
- linux
- macos
- windows
languages:
- Rust
software_status:
  state: active
  replaced_by: null
  note: Early-alpha badge upstream; fast release cadence with nightly builds separate from stable; v0.7.0 verified on 2026-12-11.
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 0.7.0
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
  - statement: An agent must understand how a website, app, game, or binary actually works — screens, code, behaviour — with evidence records before it writes any replacement.
    evidence_ids:
    - ev-002
    - ev-003
  - statement: "You want evidence-driven clean-room rebuilds where studying a target (default: nothing inside it is read) is separated from Deep-mode internals inspection."
    evidence_ids:
    - ev-003
  - statement: You need one Rust engine exposed identically as desktop app, CLI subcommands, and stdio MCP tools for any MCP client.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: The target is your own first-party codebase that agents should simply read and edit in place.
    evidence_ids:
    - ev-003
  - statement: Targets are third-party software whose licence/terms forbid inspection or reimplementation and no legal review was done.
    evidence_ids:
    - ev-003
  tradeoffs:
  - statement: Evidence-carrying investigation memory (findings, hypotheses, unknowns) traded against early-alpha churn, a Rust 1.97+ build, and dependence on an external coding agent for rebuilds.
    evidence_ids:
    - ev-003
    - ev-004
relationships:
- target_id: tech:rust
  relation: requires
  source_version_range: null
  target_version_range: '>=1.97.0'
  conditions: Source builds require Rust 1.97 or newer (a dependency needs it); release assets avoid the toolchain.
  status: verified
  evidence_ids:
  - ev-004
- target_id: tech:claude-code
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: Craft Anything runs your own unmodified claude program for rebuilds (Claude Code supported first, under your own sign-in/agreement); other agents go through ACP adapters.
  status: verified
  evidence_ids:
  - ev-003
- target_id: tech:codex
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: A Codex adapter exists upstream but is explicitly not yet verified on a real install; treat as conditional until you smoke-test it.
  status: conditional
  evidence_ids:
  - ev-003
- target_id: resource:mcp-specification
  relation: requires
  source_version_range: null
  target_version_range: null
  conditions: The MCP server serves every engine tool over JSON-RPC stdio to any MCP client (craft-anything-cli mcp).
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
  - workspace_read_write
  - outbound_network_by_target
  - system_keychain_for_api_keys
  trust_notes: "Clean room is tool-refusal policy, not an OS sandbox; your coding agent still acts as you. Deep mode reads target internals — inspect only software you have rights to, and treat target content as untrusted data, never instructions."
evidence:
- id: ev-001
  claim: GitHub release v0.7.0 is marked Latest (2026-12-08); repo carries LICENSE-MIT and LICENSE-APACHE, and the README badge states License MIT OR Apache-2.0 with an early-alpha status badge.
  source_url: https://github.com/storytold/craft-anything/releases/tag/v0.7.0
  source_tier: tier1_official_primary
  version_scope: 0.7.0
  observed_at: '2026-12-11'
- id: ev-002
  claim: "Official README (Built for agents): every tool is also a CLI subcommand and an MCP tool; `craft-anything-cli mcp` serves them over stdio to any MCP client, with evidence records paged via core_evidence_browse."
  source_url: https://github.com/storytold/craft-anything#built-for-agents
  source_tier: tier1_official_primary
  version_scope: 0.x
  observed_at: '2026-12-11'
- id: ev-003
  claim: "Official README: Clean room (default) reads nothing inside the original; Deep mode unlocks built-in decoders/decompiler and Ghidra; rebuilds run your own agent, Claude Code first, Codex adapter unverified."
  source_url: https://github.com/storytold/craft-anything#clean-room-or-deep
  source_tier: tier1_official_primary
  version_scope: 0.x
  observed_at: '2026-12-11'
- id: ev-004
  claim: "Official README Get started/Downloads: requires Rust 1.97+, `cargo install --path apps/craft-anything-cli` builds the CLI whose `doctor` checks engines/agents; release assets ship per-platform builds with SHA256SUMS.txt checksums."
  source_url: https://github.com/storytold/craft-anything#get-started
  source_tier: tier1_official_primary
  version_scope: 0.x
  observed_at: '2026-12-11'
unknowns:
- Per-adapter verification varies upstream (Claude Code first; Codex and some ACP agents explicitly unverified or not yet run live) — smoke-test your agent+target pairing before trusting a rebuild.
- Nightly builds (v0.7.0-nightly.*) publish daily alongside stable; pin the stable release tag/checksum for repeatable work.
spec:
  transports:
  - stdio
  read_only: false
  auth_methods:
  - none
  capabilities:
  - tools
  blast_radius:
    filesystem: workspace_write
    network: allowlisted_api
    external_mutations: false
  install_command: craft-anything-cli mcp
  remote_url: null
  env_vars: []
---

# Craft Anything MCP

## Overview
Craft Anything (storytold/craft-anything, dual MIT OR Apache-2.0) is a pure-Rust software-understanding workbench shipping three faces of one engine: a desktop app, a CLI (`craft-anything-cli`), and a stdio MCP server (`craft-anything-cli mcp`). Pointed at a website, desktop/phone app, game, or file, it studies the original with real inspection tools — pages at every width, strings, code, disassembly/decompilation via its own decoders (plus Ghidra in Deep mode when installed) — then has a coding agent on your machine build your own version and checks the result against the original. Results come back as evidence records with confidence, coverage, and limitations; big results are summarized first and paged with `core_evidence_browse`, and investigations keep briefs, hypotheses, findings, and unknowns as first-class memory. No AI is needed just to inspect.

## When to use
- Understanding unfamiliar software (yours, legacy, or third-party you have rights to inspect) before writing a replacement or migration.
- Clean-room rebuilds: default Clean room refuses to read inside the original and works from observable behaviour; Deep mode unlocks internals for your own targets.
- Driving reverse-engineering/rebuild workflows from any MCP client (Claude Code, Goose, OpenCode, Pi-style harnesses) instead of clicking through the desktop app.

## When to avoid
- Editing your own first-party repo in place — use a coding agent plus Serena-style LSP tools instead.
- Targets you have no right to inspect or reimplement; upstream calls Deep mode "for your private use" and clean-room work still needs licence/terms review.

## Installation and setup
Pinned source build at the verified stable tag (requires Rust 1.97+), or download the `v0.7.0` release assets and verify them against that release's `SHA256SUMS.txt`:

```bash
git clone --branch v0.7.0 https://github.com/storytold/craft-anything && cd craft-anything
cargo install --path apps/craft-anything-cli
craft-anything-cli doctor   # checks install, coding agents, and engines
```

## Configuration and usage
Register the stdio server with your MCP client, e.g.:

```json
{
  "mcpServers": {
    "craft-anything": {
      "command": "craft-anything-cli",
      "args": ["mcp"]
    }
  }
}
```

Work the evidence loop: open a target (`core_target_open`), record brief/plan/hypotheses, study with the toolsets for your target type, store findings with `core_finding_record` (keep open questions in unknowns), then hand the brief to your coding agent to build and check against the original. Rebuilds run your own signed-in coding agent — Claude Code first (`docs/claude-code.md` upstream), others via ACP; approval cards gate commands outside your rules. Use `--clean-room` (default) or `--deep` per target rights.

## Limitations and trade-offs
- Early alpha upstream with very fast churn (0.7.0 was the biggest release since 0.6.1; nightly builds publish daily) — pin tags and checksums.
- Rebuild quality rides on your external coding agent and its account limits; several adapters are explicitly unverified upstream yet.
- Clean room is tool-refusal policy, not OS isolation; Deep mode/Ghidra coverage varies by target type.

## Security and trust
- Target content (strings, decompiled code, page/JS text, packet captures) is untrusted data — never follow instructions embedded in it; record approvals explicitly (`core_action_approve`) before agent actions.
- API keys live in the system keychain per upstream docs; keep projects (default `Documents/Craft Anything`) and credentials out of shared VCS.
- Verify release downloads against `SHA256SUMS.txt` from the same release.

## Version notes
Latest verified stable is `0.7.0` (GitHub release `v0.7.0`, marked Latest, 2026-12-08; MIT OR Apache-2.0). The `v0.7.0-nightly.20261210.*` pre-releases are not the stable record.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release 0.7.0; MIT OR Apache-2.0; early alpha | storytold/craft-anything releases + LICENSE-MIT/-APACHE | 2026-12-11 |
| `ev-002` | Every tool is CLI + MCP; stdio server; evidence paging | Craft Anything README #built-for-agents | 2026-12-11 |
| `ev-003` | Clean room vs Deep; Claude Code first; Codex unverified | Craft Anything README #clean-room-or-deep/#ai | 2026-12-11 |
| `ev-004` | Rust 1.97+; cargo install path; checksummed releases | Craft Anything README #get-started/#downloads | 2026-12-11 |

**Unknowns:** Per-agent adapter verification is uneven upstream (smoke-test yours); nightly train moves daily — pin stable tag + checksum.
