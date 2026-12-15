---
schema_version: "2.0.0"
id: "tech:rust-analyzer"
record_revision: 2
kind: "developer_tool"
name: "rust-analyzer"
aliases: []
summary: "rust-analyzer is a Language Server Protocol implementation for Rust that provides code navigation, inline diagnostics, and refactorings inside editors."
primary_category: "quality-security"
subcategory: "static-analysis-typing"
tags: ["open-source", "rust", "lsp", "editor", "local-first", "typed"]
maintainer: {name: "rust-analyzer contributors", type: "community", url: "https://github.com/rust-lang/rust-analyzer"}
external_ids:
  github_repo: "rust-lang/rust-analyzer"
links:
  official_site: null
  documentation: "https://rust-analyzer.github.io/book/"
  repository: "https://github.com/rust-lang/rust-analyzer"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/rust-lang/rust-analyzer/security/advisories"
license: {spdx: "MIT OR Apache-2.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "Dual MIT/Apache-2.0 open-source language server distributed via editor extensions, rustup, and release binaries.", status: "verified", evidence_ids: ["ev-001", "ev-002"]}
platforms: ["linux", "macos", "windows"]
languages: ["Rust"]
software_status:
  state: "active"
  replaced_by: null
  note: "LSP server for Rust: goto-definition, diagnostics from rustc/clippy integrations, assists/refactorings, and inlay hints configured in editor settings."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2026-12-07"
  lts: null
  tracked_majors: [{"major": "2026", "status": "current", "released_at": null}]
fit:
  use_when:
    - statement: "Rust developers in LSP-capable editors (VS Code and others) who need navigation, completion, diagnostics, and refactor assists on Cargo workspaces."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Headless CI lint/type gates as the sole check (use cargo/clippy/tests), and non-Cargo or non-Rust projects that an LSP server cannot index."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Rich, fast semantic editor intelligence, at the cost of editor/toolchain version coupling and index warm-up on large workspaces."
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: "tech:rust", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "rust-analyzer indexes Cargo workspaces built by the Rust toolchain and surfaces rustc/clippy diagnostics through the editor.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:clippy", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "rust-analyzer can run Clippy checks and render them as editor diagnostics alongside rustc warnings.", status: "conditional", evidence_ids: ["ev-002"]}
  - target_id: "tech:vscode"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "rust-analyzer provides Rust IDE features to Visual Studio Code through its language server."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["workspace_read"]
  trust_notes: "rust-analyzer runs locally as an editor-spawned language server and invokes cargo/rustc on the workspace; only open trusted workspaces and pin toolchain/editor extension versions."
evidence:
  - {id: "ev-001", claim: "rust-analyzer is dual-licensed under MIT and Apache-2.0 (LICENSE-MIT and LICENSE-APACHE in the official repository).", source_url: "https://github.com/rust-lang/rust-analyzer", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official rust-analyzer documentation (The Book) describes its LSP features, installation, and editor configuration.", source_url: "https://rust-analyzer.github.io/book/", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 2026-12-07 confirmed via GitHub releases/latest redirects to tag 2026-12-07 in official rust-lang/rust-analyzer repo. (accessed 2026-12-12).", "source_url": "https://github.com/rust-lang/rust-analyzer/releases/tag/2026-12-07", "source_tier": "tier1_official_primary", "version_scope": "2026-12-07", "observed_at": "2026-12-12"}
unknowns:
  - "Exact latest stable rust-analyzer version was not pinned in this entry; check releases matching the pinned Rust toolchain."
  - "Feature/assist availability varies by release and by cargo workspace shape; verify diagnostics behaviour for the pinned pair."
spec:
  interface: "daemon"
  install_methods: ["editor_extension", "rustup_component", "binary_release"]
  primary_workflows: ["code_navigation", "editor_diagnostics", "refactoring_assists"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: true
---

# rust-analyzer

## Overview
rust-analyzer is a Language Server Protocol (LSP) server for Rust. It indexes a Cargo workspace, answers editor requests for definitions/references/hover/completion, runs rustc (and optionally Clippy) diagnostics, and provides assists (refactorings, generated code actions) and inlay hints. Distribution is through editor extensions, `rustup component add rust-analyzer`, and standalone release binaries; configuration lives in editor `rust-analyzer.*` settings.

## When to use
- Rust developers in LSP-capable editors (VS Code and others) who need navigation, completion, diagnostics, and refactor assists on Cargo workspaces.
- Daily Rust development in VS Code or other LSP editors on Cargo workspaces, macros-heavy code included.

## When to avoid
- Headless CI lint/type gates as the sole check (use cargo/clippy/tests), and non-Cargo or non-Rust projects that an LSP server cannot index.
- Replacing CI verification: editor diagnostics are advisory until `cargo check`, clippy, and tests run in the pipeline.

## Installation and setup
Install via your editor's rust-analyzer extension, or standalone:

```bash
rustup component add rust-analyzer
rust-analyzer --version
```

Pin editor extension and rustup component to matching release lines when investigating 'works in editor, fails in CI' mismatches.

## Configuration and usage
Configure through editor settings (VS Code settings.json pattern):

```json
{
  "rust-analyzer.check.command": "clippy",
  "rust-analyzer.inlayHints.typeHints.enable": true
}
// keys per pinned rust-analyzer version; see The Book configuration docs
```

Keep workspace-level `.vscode/settings.json` minimal and shared; per-developer machines settings stay out of the repo.

## Limitations and trade-offs
- Rich, fast semantic editor intelligence, at the cost of editor/toolchain version coupling and index warm-up on large workspaces.
- Large workspaces and proc-macro-heavy crates stress indexing/memory; generated-code assists and some refactorings are best-effort on incomplete code.

## Security and trust
- rust-analyzer runs locally as an editor-spawned language server and invokes cargo/rustc on the workspace; only open trusted workspaces and pin toolchain/editor extension versions.
- rust-analyzer executes cargo/rustc subprocesses against the opened workspace; open only trusted repositories in the editor and pin extensions like any dev tool.

## Version notes
- rust-analyzer releases weekly against Rust nightly/stable evolution; pin the pair (toolchain + server) and re-check assists/diagnostics after upgrades.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | rust-analyzer is dual-licensed under MIT and Apache-2.0 (LICENSE-MIT and LICENSE-APACHE in the official repository). | https://github.com/rust-lang/rust-analyzer | 2026-12-11 |
| `ev-002` | Official rust-analyzer documentation (The Book) describes its LSP features, installation, and editor configuration. | https://rust-analyzer.github.io/book/ | 2026-12-11 |

**Unknowns:** Exact latest stable rust-analyzer version was not pinned in this entry; check releases matching the pinned Rust toolchain. Feature/assist availability varies by release and by cargo workspace shape; verify diagnostics behaviour for the pinned pair.
