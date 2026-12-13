---
schema_version: "2.0.0"
id: "tech:promptfoo"
record_revision: 1
kind: "developer_tool"
name: "Promptfoo"
aliases: ["promptfoo eval", "promptfoo redteam"]
summary: "MIT-licensed CLI and library for evaluating and red-teaming LLM applications with declarative YAML test suites, assertions, LLM-as-judge graders, and vulnerability scans."
primary_category: "ai-ml"
subcategory: "ai-evaluation-observability"
tags: ["open-source", "evaluation", "security", "cli-first", "typescript"]
maintainer:
  name: "Promptfoo, Inc."
  type: "company"
  url: "https://www.promptfoo.dev"
external_ids:
  github_repo: "promptfoo/promptfoo"
  context7_id: "/promptfoo/promptfoo"
  npm_package: "promptfoo"
links:
  official_site: "https://www.promptfoo.dev"
  documentation: "https://www.promptfoo.dev/docs/intro"
  repository: "https://github.com/promptfoo/promptfoo"
  changelog: "https://github.com/promptfoo/promptfoo/releases"
  security_advisories: "https://github.com/promptfoo/promptfoo/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "MIT-licensed CLI/library is free and local-first; model provider API usage for eval runs is billed separately, and optional hosted features are paid."
  status: "verified"
  evidence_ids: ["ev-001", "ev-005"]
  tiers:
    - name: Community
      price_usd_month: 0
      summary: Free forever open-source tool with all LLM evaluation features.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing with continuous monitoring, team sharing and SSO.
    - name: Enterprise On-Premise
      price_usd_month: null
      summary: Custom pricing with deployment on own infrastructure and complete data isolation.
platforms: ["linux", "macos", "windows"]
languages: ["TypeScript", "YAML", "JavaScript", "Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained with frequent minor releases; 0.127.0 verified on 2026-12-11 via GitHub releases."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "0.127.0"
  lts: null
  tracked_majors:
    - major: "0"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You need repeatable, CI-runnable LLM evaluations defined as YAML tests with deterministic assertions and optional LLM-as-judge grading."
      evidence_ids: ["ev-002"]
    - statement: "You want to red-team an exposed LLM app (prompt injection, data leakage, jailbreak probes) before launch and track regressions per release."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You only need production trace inspection; promptfoo evaluates offline test cases rather than live traffic (pair with a tracing tool)."
      evidence_ids: ["ev-002"]
    - statement: "Your team cannot run grader/provider API calls from CI due to data-residency constraints on test payloads."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Local-first YAML evals keep test data in your repo, but 0.x release cadence means config/assertion APIs can shift between minors — pin the version."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:langfuse"
    relation: "works_with"
    source_version_range: ">=0.127.0"
    target_version_range: ">=3.0"
    conditions: "Promptfoo covers pre-deploy evals/red-teaming while Langfuse traces production runs; eval datasets can be sourced from traced production examples."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:github-actions"
    relation: "works_with"
    source_version_range: ">=0.127.0"
    target_version_range: null
    conditions: "Runs as a CLI gate in GitHub Actions pull-request checks, failing on assertion regressions."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:arize-phoenix"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both evaluate LLM applications, with Promptfoo emphasizing scripted evals and Phoenix emphasizing tracing and observability."
    status: "verified"
    evidence_ids: ["ev-004"]
  - target_id: tech:anthropic-ai-sdk
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:apidevtools-json-schema-ref-parser
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:hono-node-server
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:libsql-client
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:opentelemetry-api
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:acorn
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:vercel-ai-sdk
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:ajv
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:ajv-formats
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:chalk
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:chokidar
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:commander
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:compression
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:cors
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:cross-spawn
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:csv-parse
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:dedent
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:drizzle-orm
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:express
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
  - target_id: tech:fast-deep-equal
    relation: requires
    status: unknown
    evidence_ids: ["ev-025"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["outbound_https", "llm_provider_api_keys", "filesystem_read_write"]
  trust_notes: "Eval configs can execute provider scripts and send vars to model APIs; keep secrets in CI env vars, pin promptfoo in lockfiles, and treat red-team targets as hostile-input generators."
evidence:
  - id: "ev-001"
    claim: "Promptfoo 0.127.0 is published on GitHub under MIT."
    source_url: "https://github.com/promptfoo/promptfoo/releases/tag/0.127.0"
    source_tier: "tier1_official_primary"
    version_scope: "0.127.0"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Promptfoo documentation covers YAML eval configs, assertions, LLM-as-judge grading, red-teaming scans, and CI integration."
    source_url: "https://www.promptfoo.dev/docs/intro"
    source_tier: "tier1_official_primary"
    version_scope: "0.127.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official changelog or releases page for Promptfoo lists versioned releases and changes."
    source_url: "https://github.com/promptfoo/promptfoo/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.127.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official site for Promptfoo describes the product, its features, and intended use."
    source_url: "https://www.promptfoo.dev"
    source_tier: "tier1_official_primary"
    version_scope: "0.127.x"
    observed_at: "2026-12-11"
  - id: "ev-005"
    claim: "Official Promptfoo pricing page lists Community free forever, Enterprise at custom pricing, and Enterprise On-Premise at custom pricing."
    source_url: https://www.promptfoo.dev/pricing/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: 2026-12-11
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:anthropic-ai-sdk for tech:promptfoo: npm registry dependencies of promptfoo@0.128.0: @anthropic-ai/sdk 1.15.0 (source: https://registry.npmjs.org/promptfoo).'
    source_url: https://registry.npmjs.org/promptfoo
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:apidevtools-json-schema-ref-parser for tech:promptfoo: npm registry dependencies of promptfoo@0.128.0: @apidevtools/json-schema-ref-parser ^16.1.0 (source: https://registry.npmjs.org/promptfoo).'
    source_url: https://registry.npmjs.org/promptfoo
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:hono-node-server for tech:promptfoo: npm registry dependencies of promptfoo@0.128.0: @hono/node-server 2.1.11 (source: https://registry.npmjs.org/promptfoo).'
    source_url: https://registry.npmjs.org/promptfoo
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:libsql-client for tech:promptfoo: npm registry dependencies of promptfoo@0.128.0: @libsql/client ^0.18.0 (source: https://registry.npmjs.org/promptfoo).'
    source_url: https://registry.npmjs.org/promptfoo
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:opentelemetry-api for tech:promptfoo: npm registry dependencies of promptfoo@0.128.0: @opentelemetry/api ^1.10.0 (source: https://registry.npmjs.org/promptfoo).'
    source_url: https://registry.npmjs.org/promptfoo
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:acorn for tech:promptfoo: npm registry dependencies of promptfoo@0.128.0: acorn ^8.19.0 (source: https://registry.npmjs.org/promptfoo).'
    source_url: https://registry.npmjs.org/promptfoo
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:vercel-ai-sdk for tech:promptfoo: npm registry dependencies of promptfoo@0.128.0: ai ^6.0.286 (source: https://registry.npmjs.org/promptfoo).'
    source_url: https://registry.npmjs.org/promptfoo
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:ajv for tech:promptfoo: npm registry dependencies of promptfoo@0.128.0: ajv ^8.18.0 (source: https://registry.npmjs.org/promptfoo).'
    source_url: https://registry.npmjs.org/promptfoo
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:ajv-formats for tech:promptfoo: npm registry dependencies of promptfoo@0.128.0: ajv-formats ^3.0.1 (source: https://registry.npmjs.org/promptfoo).'
    source_url: https://registry.npmjs.org/promptfoo
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:chalk for tech:promptfoo: npm registry dependencies of promptfoo@0.128.0: chalk ^6.0.0 (source: https://registry.npmjs.org/promptfoo).'
    source_url: https://registry.npmjs.org/promptfoo
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:chokidar for tech:promptfoo: npm registry dependencies of promptfoo@0.128.0: chokidar 6.0.0 (source: https://registry.npmjs.org/promptfoo).'
    source_url: https://registry.npmjs.org/promptfoo
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:commander for tech:promptfoo: npm registry dependencies of promptfoo@0.128.0: commander ^15.0.0 (source: https://registry.npmjs.org/promptfoo).'
    source_url: https://registry.npmjs.org/promptfoo
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:compression for tech:promptfoo: npm registry dependencies of promptfoo@0.128.0: compression ^1.8.2 (source: https://registry.npmjs.org/promptfoo).'
    source_url: https://registry.npmjs.org/promptfoo
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:cors for tech:promptfoo: npm registry dependencies of promptfoo@0.128.0: cors ^2.8.6 (source: https://registry.npmjs.org/promptfoo).'
    source_url: https://registry.npmjs.org/promptfoo
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: relationship requires tech:cross-spawn for tech:promptfoo: npm registry dependencies of promptfoo@0.128.0: cross-spawn ^8.0.0 (source: https://registry.npmjs.org/promptfoo).'
    source_url: https://registry.npmjs.org/promptfoo
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: 'Staging draft evidence: relationship requires tech:csv-parse for tech:promptfoo: npm registry dependencies of promptfoo@0.128.0: csv-parse ^7.0.3 (source: https://registry.npmjs.org/promptfoo).'
    source_url: https://registry.npmjs.org/promptfoo
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-022
    claim: 'Staging draft evidence: relationship requires tech:dedent for tech:promptfoo: npm registry dependencies of promptfoo@0.128.0: dedent ^1.7.2 (source: https://registry.npmjs.org/promptfoo).'
    source_url: https://registry.npmjs.org/promptfoo
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-023
    claim: 'Staging draft evidence: relationship requires tech:drizzle-orm for tech:promptfoo: npm registry dependencies of promptfoo@0.128.0: drizzle-orm ^0.45.3 (source: https://registry.npmjs.org/promptfoo).'
    source_url: https://registry.npmjs.org/promptfoo
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-024
    claim: 'Staging draft evidence: relationship requires tech:express for tech:promptfoo: npm registry dependencies of promptfoo@0.128.0: express ^5.3.0 (source: https://registry.npmjs.org/promptfoo).'
    source_url: https://registry.npmjs.org/promptfoo
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-025
    claim: 'Staging draft evidence: relationship requires tech:fast-deep-equal for tech:promptfoo: npm registry dependencies of promptfoo@0.128.0: fast-deep-equal ^3.1.3 (source: https://registry.npmjs.org/promptfoo).'
    source_url: https://registry.npmjs.org/promptfoo
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Assertion types, red-team plugins, and provider config fields evolve quickly in 0.x; verify exact keys against the pinned 0.127.0 docs before wiring CI gates."
spec:
  interface: "cli"
  install_methods: ["npm", "npx", "homebrew", "docker"]
  primary_workflows: ["llm_evaluation", "red_teaming", "regression_testing", "model_comparison"]
  config_files: ["promptfooconfig.yaml"]
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: false
---

# Promptfoo

## Overview
Promptfoo is an MIT-licensed CLI (and TypeScript/Python library) for testing LLM applications. Tests are declared in YAML: prompts, providers (model APIs, local servers, or your own HTTP endpoint / Python/JS script), and test cases with assertions — deterministic checks like `contains`, `regex`, and JSON-schema validation, plus LLM-as-judge graders for semantic criteria. The same tool runs adversarial red-team scans (prompt injection, PII leakage, jailbreaks) and works as a pull-request quality gate, comparing prompts/models on cost, latency, and pass rate.

## When to use
- Gating prompt/model changes in CI with scored test suites and regression thresholds.
- Pre-launch red-teaming of a chat/RAG app: generate attack cases, score defenses, iterate.
- Side-by-side provider/model selection on your own dataset (quality vs cost/latency).

## When to avoid
- Live production tracing and debugging; use an observability platform for in-flight runs.
- Suites whose test payloads may never leave your VPC unless you self-host providers/graders accordingly.

## Installation and setup
Install the pinned CLI globally (or run via `npx promptfoo@0.127.0`):

```bash
npm install -g promptfoo@0.127.0
export OPENAI_API_KEY="sk-..."   # provider/grader keys via environment only
```

## Configuration and usage
Define prompts, providers, and assertions in `promptfooconfig.yaml`:

```yaml
prompts:
  - "Summarize the ticket in one sentence: {{ticket}}"
providers:
  - id: openai:gpt-4.1-mini
tests:
  - description: "Handles a password-reset ticket"
    vars:
      ticket: "Customer cannot reset SSO password, locked out before board meeting"
    assert:
      - type: contains
        value: "password"
      - type: llm-rubric
        value: "Mentions the password reset problem and a next step"
```

Run the suite and inspect failures in the local viewer:

```bash
promptfoo eval
promptfoo view
```

For red-teaming, `promptfoo redteam run` generates adversarial probes against your target config and reports vulnerabilities by category.

## Limitations and trade-offs
- 0.x API churn: assertion/plugin names change between minors, so pin `promptfoo@0.127.0` in CI and lockfiles.
- LLM-as-judge graders add API cost and grader variance; anchor critical gates with deterministic assertions.
- Evals sample behavior; passing suites do not prove production safety — pair with tracing and monitoring.

## Security and trust
- Keep provider API keys in CI secrets/environment, never in `promptfooconfig.yaml`.
- Custom provider scripts execute locally; review them like build scripts, especially in CI.
- Red-team runs intentionally produce hostile prompts — run them only against systems you own/are authorized to test.

## Version notes
- `0.127.0` is the latest verified stable release as of 2026-12-11 (GitHub `releases/latest`, MIT).
- Pre-1.0 versioning: treat minor bumps as potentially breaking for configs; re-run suites after upgrading.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `0.127.0` and `MIT` license | GitHub release + license | 2026-12-11 |
| `ev-002` | YAML evals, assertions, graders, red-teaming, CI | promptfoo.dev/docs | 2026-12-11 |
| `ev-003` | Releases and changelog | GitHub releases | 2026-12-11 |
| `ev-004` | Official site | Official site | 2026-12-11 |
| `ev-005` | Promptfoo Community, Enterprise and On-Premise pricing | Promptfoo pricing | 2026-12-11 |

**Unknowns:** Exact assertion/plugin keys for 0.127.0 should be checked against that version's docs before wiring gates.
