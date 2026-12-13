---
schema_version: 2.0.0
id: tech:nx
record_revision: 2
kind: runtime_toolchain
name: Nx
aliases:
  - nrwl-nx
summary: Extensible monorepo build system and task orchestrator with affected-graph analysis, content-hashed caching, code generators, and polyglot plugin support.
primary_category: foundations
subcategory: monorepo-task-runners
tags:
  - open-source
  - monorepo
  - typescript
  - javascript
  - cli-first
  - ci-cd
maintainer:
  name: Nx (Nrwl)
  type: company
  url: https://nx.dev
external_ids:
  npm_package: nx
  purl: pkg:npm/nx
  github_repo: nrwl/nx
  context7_id: /nrwl/nx
links:
  official_site: https://nx.dev
  documentation: https://nx.dev/docs
  repository: https://github.com/nrwl/nx
  changelog: https://github.com/nrwl/nx/releases
  pricing: https://nx.dev/pricing
  security_advisories: https://github.com/nrwl/nx/security/advisories
license:
  spdx: MIT
  status: verified
  evidence_ids:
    - ev-002
pricing:
  model: freemium
  summary: Core Nx CLI is MIT-licensed open source; Nx Cloud remote caching and distributed CI task execution are paid/freemium services.
  status: verified
  evidence_ids:
    - ev-002
    - ev-005
  tiers:
    - name: Hobby
      price_usd_month: 0
      summary: Free with up to $30 of usage included and 25 concurrent workers on Nx Cloud CI.
    - name: CI Team
      price_usd_month: 99
      summary: CI Team plan starts at $99 per month with pay-as-you-go compute during beta.
platforms:
  - linux
  - macos
  - windows
languages:
  - TypeScript
  - JavaScript
  - Rust
software_status:
  state: active
  replaced_by: null
  note: Actively maintained with Rust-accelerated project graph computation and polyglot plugins.
verification:
  status: verified
  last_verified_at: '2026-12-12'
  review_interval_days: 120
versions:
  scheme: semver
  latest_stable: 24.1.0
  tracked_majors: [{"major": "24", "status": "current", "released_at": "2026-10-21"}]
  lts: null
fit:
  use_when:
    - statement: Your organization runs a large TypeScript or polyglot monorepo needing affected-only CI runs, workspace boundary lint rules, and structured code generators.
      evidence_ids:
        - ev-001
  avoid_when:
    - statement: You have a small npm/pnpm workspace where minimal JSON task pipelines via Turborepo or native package-manager scripts are sufficient.
      evidence_ids:
        - ev-001
  tradeoffs:
    - statement: Rich plugin graph inference and generators increase automation capability while adding configuration surface compared to lightweight task runners.
      evidence_ids:
        - ev-001
relationships:
  - target_id: tech:turborepo
    relation: alternative_to
    source_version_range: null
    target_version_range: null
    conditions: Compare Nx's full plugin/generator/boundary platform against Turborepo's minimal task-caching wrapper.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:pnpm
    relation: works_with
    source_version_range: '>=18'
    target_version_range: '>=9'
    conditions: Integrates directly with pnpm workspace protocols and lockfiles.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:typescript
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: Nx workspaces organize TypeScript applications and libraries in monorepos.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:ansi-styles
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:chalk
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:cli-spinners
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:cliui
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:dotenv
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:dotenv-expand
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:ejs
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:escape-string-regexp
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:figures
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:ignore
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:log-symbols
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:minimatch
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:minimist
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:ora
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:picocolors
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:semver
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:smol-toml
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
  - target_id: tech:string-width
    relation: requires
    status: unknown
    evidence_ids: ["ev-025"]
  - target_id: tech:strip-ansi
    relation: requires
    status: unknown
    evidence_ids: ["ev-026"]
  - target_id: tech:supports-color
    relation: requires
    status: unknown
    evidence_ids: ["ev-027"]
security:
  execution_model: local_code
  osv_ecosystem: npm
  openssf_scorecard: 8
  permissions_required:
    - local_workspace_read_write
    - optional_remote_cache_network
  trust_notes: Disable remote cache telemetry or configure self-hosted cache endpoints when working in air-gapped or strict compliance environments.
evidence:
  - id: ev-001
    claim: Official Nx docs confirm affected-graph computation, task caching, boundary enforcement, and 24.1.0 release on npm/GitHub.
    source_url: https://nx.dev/docs
    source_tier: tier1_official_primary
    version_scope: 24.x
    observed_at: '2026-12-02'
  - id: ev-002
    claim: Core Nx repository is MIT licensed; Nx Cloud pricing is documented separately on nx.dev/pricing.
    source_url: https://github.com/nrwl/nx/blob/master/LICENSE
    source_tier: tier1_official_primary
    version_scope: all
    observed_at: '2026-12-02'
  - id: ev-003
    claim: Official changelog or releases page for Nx lists versioned releases and changes.
    source_url: https://github.com/nrwl/nx/releases
    source_tier: tier1_official_primary
    version_scope: 24.x
    observed_at: '2026-12-11'
  - id: ev-004
    claim: Official site for Nx describes the product, its features, and intended use.
    source_url: https://nx.dev
    source_tier: tier1_official_primary
    version_scope: 24.x
    observed_at: '2026-12-11'
  - id: ev-005
    claim: Official Nx pricing page lists Hobby free with included usage and CI Team starting at $99 per month for Nx Cloud CI.
    source_url: https://nx.dev/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-11'
  - id: ev-006
    claim: "Tracked majors (24) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://registry.npmjs.org/nx
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-007
    claim: "Tracked majors (24) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://registry.npmjs.org/nx
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:ansi-styles for tech:nx: npm registry dependencies of nx@24.1.1: ansi-styles 4.3.0 (source: https://registry.npmjs.org/nx).'
    source_url: https://registry.npmjs.org/nx
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:chalk for tech:nx: npm registry dependencies of nx@24.1.1: chalk 4.1.2 (source: https://registry.npmjs.org/nx).'
    source_url: https://registry.npmjs.org/nx
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:cli-spinners for tech:nx: npm registry dependencies of nx@24.1.1: cli-spinners 2.6.1 (source: https://registry.npmjs.org/nx).'
    source_url: https://registry.npmjs.org/nx
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:cliui for tech:nx: npm registry dependencies of nx@24.1.1: cliui 8.0.1 (source: https://registry.npmjs.org/nx).'
    source_url: https://registry.npmjs.org/nx
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:dotenv for tech:nx: npm registry dependencies of nx@24.1.1: dotenv 16.4.7 (source: https://registry.npmjs.org/nx).'
    source_url: https://registry.npmjs.org/nx
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:dotenv-expand for tech:nx: npm registry dependencies of nx@24.1.1: dotenv-expand 12.0.3 (source: https://registry.npmjs.org/nx).'
    source_url: https://registry.npmjs.org/nx
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:ejs for tech:nx: npm registry dependencies of nx@24.1.1: ejs 5.0.1 (source: https://registry.npmjs.org/nx).'
    source_url: https://registry.npmjs.org/nx
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:escape-string-regexp for tech:nx: npm registry dependencies of nx@24.1.1: escape-string-regexp 1.0.5 (source: https://registry.npmjs.org/nx).'
    source_url: https://registry.npmjs.org/nx
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:figures for tech:nx: npm registry dependencies of nx@24.1.1: figures 3.2.0 (source: https://registry.npmjs.org/nx).'
    source_url: https://registry.npmjs.org/nx
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:ignore for tech:nx: npm registry dependencies of nx@24.1.1: ignore 7.0.12 (source: https://registry.npmjs.org/nx).'
    source_url: https://registry.npmjs.org/nx
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:log-symbols for tech:nx: npm registry dependencies of nx@24.1.1: log-symbols 4.1.0 (source: https://registry.npmjs.org/nx).'
    source_url: https://registry.npmjs.org/nx
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:minimatch for tech:nx: npm registry dependencies of nx@24.1.1: minimatch 11.0.8 (source: https://registry.npmjs.org/nx).'
    source_url: https://registry.npmjs.org/nx
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: relationship requires tech:minimist for tech:nx: npm registry dependencies of nx@24.1.1: minimist 1.2.8 (source: https://registry.npmjs.org/nx).'
    source_url: https://registry.npmjs.org/nx
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: 'Staging draft evidence: relationship requires tech:ora for tech:nx: npm registry dependencies of nx@24.1.1: ora 5.4.1 (source: https://registry.npmjs.org/nx).'
    source_url: https://registry.npmjs.org/nx
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-022
    claim: 'Staging draft evidence: relationship requires tech:picocolors for tech:nx: npm registry dependencies of nx@24.1.1: picocolors 1.1.1 (source: https://registry.npmjs.org/nx).'
    source_url: https://registry.npmjs.org/nx
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-023
    claim: 'Staging draft evidence: relationship requires tech:semver for tech:nx: npm registry dependencies of nx@24.1.1: semver 7.8.6 (source: https://registry.npmjs.org/nx).'
    source_url: https://registry.npmjs.org/nx
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-024
    claim: 'Staging draft evidence: relationship requires tech:smol-toml for tech:nx: npm registry dependencies of nx@24.1.1: smol-toml 1.9.0 (source: https://registry.npmjs.org/nx).'
    source_url: https://registry.npmjs.org/nx
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-025
    claim: 'Staging draft evidence: relationship requires tech:string-width for tech:nx: npm registry dependencies of nx@24.1.1: string-width 4.2.3 (source: https://registry.npmjs.org/nx).'
    source_url: https://registry.npmjs.org/nx
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-026
    claim: 'Staging draft evidence: relationship requires tech:strip-ansi for tech:nx: npm registry dependencies of nx@24.1.1: strip-ansi 6.0.1 (source: https://registry.npmjs.org/nx).'
    source_url: https://registry.npmjs.org/nx
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-027
    claim: 'Staging draft evidence: relationship requires tech:supports-color for tech:nx: npm registry dependencies of nx@24.1.1: supports-color 7.2.0 (source: https://registry.npmjs.org/nx).'
    source_url: https://registry.npmjs.org/nx
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - Exact self-hosted Nx Cloud enterprise licensing terms vary by contract and must be verified with the vendor.
spec:
  role: task_runner
  target_languages:
    - TypeScript
    - JavaScript
    - Rust
    - Go
    - Python
  install_methods:
    - npm
    - pnpm
    - yarn
    - bun
  lockfile_formats:
    - package-lock.json
    - pnpm-lock.yaml
    - yarn.lock
---

# Nx

## overview
Nx is an MIT-licensed monorepo build system and task orchestrator featuring a Rust-accelerated project graph, content-hashed local caching, affected-only CI execution, module boundary enforcement, and extensible generators.

## when-to-use
Use Nx for multi-team or polyglot monorepos that need dependency graph visualization, automated dependency migrations, module boundary lint rules, and affected-only CI pipelines.

## when-to-avoid
Avoid Nx if you prefer zero-plugin minimalism over a small JavaScript workspace where `pnpm -r` or Turborepo covers your caching needs with less abstraction.

## installation-and-setup
Initialize in an existing repository via `npx nx@latest init` or scaffold a workspace with `npx create-nx-workspace@latest`.

## configuration-and-usage
Define cacheable targets and input hashes in `nx.json` and `project.json` (or `package.json` scripts). Run `npx nx affected -t lint,test,build` in CI to execute only impacted projects.

## limitations-and-trade-offs
Nx plugins accelerate setup for supported frameworks but can introduce upgrade coupling; inferred tasks should be audited with `nx show project <name>` to keep behavior transparent.

## security-and-trust
Core Nx runs locally without cloud connectivity. When enabling Nx Cloud remote caching, treat cache artifacts as trusted build outputs and scope write tokens strictly to protected CI branches.

## version-notes
Nx `24.1.0` continues the inferred-plugin architecture (`nx.json` plugins) with native Rust graph hashing and workspace task orchestration.

## sources-and-unknowns
Primary sources: `https://nx.dev/docs`, `https://github.com/nrwl/nx`, and `https://nx.dev/pricing`. Unknowns: custom self-hosted Nx Cloud licensing tiers.

| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-003` | Releases and changelog | GitHub releases | 2026-12-11 |
| `ev-004` | Official site | Official site | 2026-12-11 |
