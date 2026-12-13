---
schema_version: "2.0.0"
id: "tech:bruno"
record_revision: 1
kind: "developer_tool"
name: "Bruno"
aliases: ["usebruno", "bru-cli", "@usebruno/cli"]
summary: "Open-source, offline-first API client storing HTTP, GraphQL, and gRPC collections as plain-text .bru files directly inside Git repositories."
primary_category: "developer-tools"
subcategory: "api-dev-clients"
tags: ["open-source", "api-client", "local-first", "typescript", "javascript", "cli-first", "testing"]
maintainer:
  name: "Bruno Software Inc."
  type: "company"
  url: "https://www.usebruno.com"
external_ids:
  context7_id: "/usebruno/bruno"
  npm_package: "@usebruno/cli"
  purl: "pkg:npm/%40usebruno/cli"
  github_repo: "usebruno/bruno"
links:
  official_site: "https://www.usebruno.com"
  documentation: "https://docs.usebruno.com/"
  repository: "https://github.com/usebruno/bruno"
  changelog: "https://github.com/usebruno/bruno/releases"
  security_advisories: "https://github.com/usebruno/bruno/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source desktop app and CLI; optional paid Golden/Enterprise editions add team GUI conveniences."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained local-first Postman alternative with headless @usebruno/cli runner; v4.4.0 verified on 2026-12-01."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "4.4.0"
  lts: null
  tracked_majors:
    - major: "4"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You want API collections versioned alongside backend code in Git with clean pull-request diffs and zero mandatory vendor cloud sync."
      evidence_ids: ["ev-002"]
    - statement: "You need an offline-first GUI client paired with a Node.js CLI (@usebruno/cli) to run API smoke and regression suites in CI."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a hosted SaaS API catalog, public interactive documentation portal, or cloud mock servers managed by non-Git stakeholders."
      evidence_ids: ["ev-002"]
    - statement: "Your team wants a zero-GUI pure terminal or editor-only HTTP file workflow (compare curl, httpie, or Neovim/VS Code REST plugins)."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Eliminates cloud account lock-in by saving human-readable .bru files on disk, while certain advanced GUI features (such as visual Git panels or Golden Edition extras) are commercial."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:hono"
    relation: "works_with"
    source_version_range: ">=2.0"
    target_version_range: null
    conditions: "Tests Hono HTTP/JSON endpoints locally and runs collection assertions against local dev servers in CI."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:fastapi"
    relation: "works_with"
    source_version_range: ">=2.0"
    target_version_range: null
    conditions: "Imports FastAPI OpenAPI specs into local .bru collections for interactive endpoint testing and regression assertions."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:github-actions"
    relation: "integrates_with"
    source_version_range: null
    target_version_range: null
    conditions: "Bruno CLI collections run as API test jobs in GitHub Actions pipelines."
    status: "verified"
    evidence_ids:
      - "ev-001"
  - target_id: tech:apidevtools-json-schema-ref-parser
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:aws-sdk-credential-providers
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:axios
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:chai
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:chalk
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:csv-parse
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:debug
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:fs-extra
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:js-yaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:lodash
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:qs
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:yargs
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["workspace_read_write", "outbound_network"]
  trust_notes: "Pre-request and post-response scripts execute JavaScript locally; run untrusted third-party collections in Safe Mode and store secrets via process.env or .env excluded from Git."
evidence:
  - id: "ev-001"
    claim: "Bruno v4.4.0 is published at github.com/usebruno/bruno under the MIT license."
    source_url: "https://github.com/usebruno/bruno/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.4.0"
    observed_at: "2026-12-01"
  - id: "ev-002"
    claim: "Official Bruno docs detail plain-text .bru collections, offline-first Git storage, scripting, secrets, and @usebruno/cli CI execution."
    source_url: "https://docs.usebruno.com/"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-01"
  - id: "ev-003"
    claim: "Official site for Bruno describes the product, its features, and intended use."
    source_url: "https://www.usebruno.com"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official repository for Bruno contains source code, README, and project documentation."
    source_url: "https://github.com/usebruno/bruno"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-11"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:apidevtools-json-schema-ref-parser for tech:bruno: npm registry dependencies of @usebruno/cli@4.4.0: @apidevtools/json-schema-ref-parser 14.2.1 (source: https://registry.npmjs.org/%40usebruno%2Fcli).'
    source_url: https://registry.npmjs.org/%40usebruno%2Fcli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:aws-sdk-credential-providers for tech:bruno: npm registry dependencies of @usebruno/cli@4.4.0: @aws-sdk/credential-providers 3.1019.0 (source: https://registry.npmjs.org/%40usebruno%2Fcli).'
    source_url: https://registry.npmjs.org/%40usebruno%2Fcli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:axios for tech:bruno: npm registry dependencies of @usebruno/cli@4.4.0: axios 1.21.0 (source: https://registry.npmjs.org/%40usebruno%2Fcli).'
    source_url: https://registry.npmjs.org/%40usebruno%2Fcli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:chai for tech:bruno: npm registry dependencies of @usebruno/cli@4.4.0: chai ^4.3.7 (source: https://registry.npmjs.org/%40usebruno%2Fcli).'
    source_url: https://registry.npmjs.org/%40usebruno%2Fcli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:chalk for tech:bruno: npm registry dependencies of @usebruno/cli@4.4.0: chalk ^3.0.0 (source: https://registry.npmjs.org/%40usebruno%2Fcli).'
    source_url: https://registry.npmjs.org/%40usebruno%2Fcli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:csv-parse for tech:bruno: npm registry dependencies of @usebruno/cli@4.4.0: csv-parse ^5.5.6 (source: https://registry.npmjs.org/%40usebruno%2Fcli).'
    source_url: https://registry.npmjs.org/%40usebruno%2Fcli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:debug for tech:bruno: npm registry dependencies of @usebruno/cli@4.4.0: debug ^4.4.3 (source: https://registry.npmjs.org/%40usebruno%2Fcli).'
    source_url: https://registry.npmjs.org/%40usebruno%2Fcli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:fs-extra for tech:bruno: npm registry dependencies of @usebruno/cli@4.4.0: fs-extra ^10.1.0 (source: https://registry.npmjs.org/%40usebruno%2Fcli).'
    source_url: https://registry.npmjs.org/%40usebruno%2Fcli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:js-yaml for tech:bruno: npm registry dependencies of @usebruno/cli@4.4.0: js-yaml 4.3.2 (source: https://registry.npmjs.org/%40usebruno%2Fcli).'
    source_url: https://registry.npmjs.org/%40usebruno%2Fcli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:lodash for tech:bruno: npm registry dependencies of @usebruno/cli@4.4.0: lodash 4.18.1 (source: https://registry.npmjs.org/%40usebruno%2Fcli).'
    source_url: https://registry.npmjs.org/%40usebruno%2Fcli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:qs for tech:bruno: npm registry dependencies of @usebruno/cli@4.4.0: qs 6.16.1 (source: https://registry.npmjs.org/%40usebruno%2Fcli).'
    source_url: https://registry.npmjs.org/%40usebruno%2Fcli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:yargs for tech:bruno: npm registry dependencies of @usebruno/cli@4.4.0: yargs ^17.6.2 (source: https://registry.npmjs.org/%40usebruno%2Fcli).'
    source_url: https://registry.npmjs.org/%40usebruno%2Fcli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact feature boundary between the open-source MIT build and commercial Golden/Pro/Enterprise tiers can shift across major releases and should be checked on usebruno.com."
spec:
  interface: "gui"
  install_methods: ["homebrew", "npm", "apt", "flatpak", "winget", "scoop", "binary_release"]
  primary_workflows: ["api_request_testing", "git_backed_collections", "ci_api_assertions", "environment_management"]
  config_files: ["bruno.json", "*.bru", "environments/*.bru"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Bruno

## Overview
Bruno is an MIT-licensed, offline-first API development client designed as a Git-native alternative to cloud-synced tools like Postman and Insomnia. Every API request, environment definition, and assertion suite is stored on your local filesystem as plain-text `.bru` files, allowing engineering teams to branch, diff, code-review, and run API collections directly inside their application repository using both the desktop GUI and `@usebruno/cli`.

## When to use
- Developing and debugging REST, GraphQL, or gRPC APIs locally without creating a cloud account or uploading internal endpoints to a third-party SaaS.
- Co-locating API request collections in Git (`api-collections/`) so schema changes and request updates ship in the same pull request.
- Executing automated API contract and smoke tests in GitHub Actions or local scripts with `bru run`.

## When to avoid
- Organizations that want cloud-hosted interactive documentation portals, managed mock servers, or browser-only collaboration for non-Git users.
- Minimalist terminal-only workflows where `curl` or a few `httpx`/`vitest` integration tests already suffice.

## Installation and setup
Install the desktop application and the headless CLI runner:

```bash
# macOS (Homebrew)
brew install --cask bruno

# Headless CLI for local automation and CI
npm install -D @usebruno/cli
```

## Configuration and usage
A Bruno collection is a normal folder containing `bruno.json`, environment files (`environments/local.bru`), and one `.bru` file per request, such as `health.bru`:

```text
meta {
  name: Health Check
  type: http
  seq: 1
}

get {
  url: {{baseUrl}}/health
  body: none
  auth: bearer
}

auth:bearer {
  token: {{process.env.API_TOKEN}}
}

assert {
  res.status: eq 200
  res.body.ok: eq true
}
```

Execute an entire collection headlessly in CI and export JUnit XML reports:

```bash
npx bru run --env local --reporter-junit junit-api.xml
```

Keep real credentials in a gitignored `.env` file at the collection root and reference them via `{{process.env.API_TOKEN}}` or Bruno `vars:secret` entries.

## Limitations and trade-offs
- The `.bru` markup format is specific to Bruno (though Postman, Insomnia, and OpenAPI importers are included for migration).
- While the core desktop app and CLI are MIT-licensed and fully functional offline, certain enterprise conveniences (such as built-in GUI Git workflows or SSO administration) require paid tiers.
- Because the desktop app is Electron-based, it has a larger memory footprint than terminal HTTP clients.

## Security and trust
- Request pre-scripts and post-response test blocks run JavaScript locally; enable Bruno's Safe Mode (sandboxed script execution) rather than Developer Mode whenever opening collections from external or untrusted repositories.
- Mark tokens under `vars:secret` or pull them from `process.env` via a gitignored `.env` file so secrets never enter `.bru` commits.

## Version notes
- `v4.4.0` is the latest verified stable release as of 2026-12-01.
- Keep desktop Bruno and `@usebruno/cli` on matching major versions (`4.x`) so `.bru` syntax extensions and scripting APIs behave identically locally and in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v4.4.0` and `MIT` license | GitHub releases | 2026-12-01 |
| `ev-002` | Plain-text `.bru` format, offline design, `@usebruno/cli` | docs.usebruno.com | 2026-12-01 |
| `ev-003` | Official site | Official site | 2026-12-11 |
| `ev-004` | Official repository | GitHub repository | 2026-12-11 |

**Unknowns:** Commercial vs MIT-core feature boundaries for newer `4.x` GUI additions should be verified against Bruno's current pricing and release notes.
