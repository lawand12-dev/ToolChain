---
schema_version: "2.0.0"
id: "tech:prism"
record_revision: 3
kind: "developer_tool"
name: "Prism (Stoplight)"
aliases: ["stoplight prism", "prism mock server"]
summary: "Open-source mock server and proxy that generates mock responses and validates traffic directly from OpenAPI documents."
primary_category: "developer-tools"
subcategory: "api-dev-clients"
tags: ["open-source", "api-client", "testing", "cli-first", "local-first", "open-standard"]
maintainer:
  name: "Stoplight"
  type: "company"
  url: "https://stoplight.io"
external_ids:
  github_repo: "stoplightio/prism"
links:
  official_site: null
  documentation: "https://github.com/stoplightio/prism/blob/main/README.md"
  repository: "https://github.com/stoplightio/prism"
  changelog: "https://github.com/stoplightio/prism/releases"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source mock server and proxy from Stoplight."
  status: "verified"
platforms: ["linux", "macos", "windows"]
languages: ["TypeScript"]
software_status:
  state: "active"
  note: "Turns an OpenAPI document into a validating mock server or a contract-checking proxy for upstream APIs."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "5.16.0"
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2016-03-18'
    - major: '2'
      status: eol
      released_at: '2018-03-22'
      snapshot_path: "knowledge/versions/tech-prism/2.md"
      migration_url: "https://github.com/stoplightio/prism/releases"
    - major: '3'
      status: eol
      released_at: '2019-07-16'
      snapshot_path: "knowledge/versions/tech-prism/3.md"
      migration_url: "https://github.com/stoplightio/prism/releases"
    - major: '4'
      status: unknown
      released_at: '2020-08-25'
    - major: '5'
      status: current
      released_at: '2023-05-17'
fit:
  use_when:
    - {statement: "You have an OpenAPI document and need a mock server that stays in sync with the contract automatically.", evidence_ids: ["ev-002"]}
    - {statement: "You want to proxy real traffic and flag contract violations against the OpenAPI definition.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You have no OpenAPI document and prefer hand-written mock handlers or a GUI mock designer.", evidence_ids: ["ev-002"]}
    - {statement: "You need stateful CRUD semantics that a schema-driven example generator does not provide.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Contract-derived mocks that cannot drift from the OpenAPI spec, traded against example-only responses and spec-quality dependence.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "resource:openapi-specification", relation: "works_with", conditions: "Prism reads OpenAPI documents conforming to the OpenAPI Specification to generate mocks and validate traffic.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:msw", relation: "alternative_to", conditions: "Both mock APIs locally; Prism generates responses from an OpenAPI document, MSW uses hand-written handlers in app code.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:bruno", relation: "alternative_to", conditions: "Both are developer-side API tools; Prism serves mocks from a spec, Bruno sends live requests from collections.", status: "verified", evidence_ids: ["ev-002"]}
security:
  execution_model: "network_service"
  permissions_required: ["network_listen", "filesystem_read"]
  trust_notes: "Prism serves responses derived from your spec; bind locally and avoid proxying production traffic with sensitive data through a developer laptop."
evidence:
  - {id: "ev-001", claim: "The official stoplightio/prism repository publishes Prism under the MIT licence.", source_url: "https://github.com/stoplightio/prism", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official Prism README documents mock and proxy modes driven by OpenAPI documents, validation, and examples.", source_url: "https://github.com/stoplightio/prism/blob/main/README.md", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official stoplightio/prism release v5.16.0 confirms latest stable version 5.16.0.", source_url: "https://github.com/stoplightio/prism/releases/tag/v5.16.0", source_tier: "tier1_official_primary", version_scope: "5.16.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official stoplightio/prism releases page publishes the release history used for tracked majors."
    source_url: "https://github.com/stoplightio/prism/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official GitHub API for stoplightio/prism releases lists release tags and publication dates used for lifecycle classification of tracked majors."
    source_url: "https://github.com/stoplightio/prism/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one."
spec:
  interface: "cli"
  install_methods: ["npm", "docker", "binary_release"]
  primary_workflows: ["openapi_mocking", "contract_validation", "proxy_contract_checking"]
  config_files: ["openapi.yaml", "openapi.json"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Prism (Stoplight)

## Overview
Prism is Stoplight's open-source mock server and proxy generated from OpenAPI documents. Given a spec, it serves example-based mock responses, can mutate them to test error handling, and in proxy mode forwards real traffic while validating requests and responses against the contract.

## When to use
- You have an OpenAPI document and need a mock server that stays in sync with the contract automatically.
- You want to proxy real traffic and flag contract violations against the OpenAPI definition.

## When to avoid
- You have no OpenAPI document and prefer hand-written mock handlers or a GUI mock designer.
- You need stateful CRUD semantics that a schema-driven example generator does not provide.

## Installation and setup
Install Prism CLI from npm:
```bash
npm install -g @stoplight/prism-cli
prism --version || true
```

## Configuration and usage
Mock any OpenAPI document directly. The spec is the configuration:
```bash
prism mock ./openapi.yaml --port 4010
# or validate live traffic: prism proxy ./openapi.yaml https://api.example.com
```

## Limitations and trade-offs
- Response quality is bounded by examples and schema completeness in your OpenAPI document.
- Stateful behaviour across calls is limited; it is a contract mock, not a fake database.
- Large specs produce large example surfaces that need review before exposing a mock broadly.

## Security and trust
- Run Prism mocks on localhost for development; do not expose spec-derived servers as public production APIs.
- Proxy mode sees real payloads; never proxy sensitive production traffic through a shared developer machine.

## Version notes
- Exact latest stable release was not pinned for this record; releases are published on GitHub (MIT).
- OpenAPI 3.x feature coverage evolves between Prism releases; pin the CLI in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Prism repository and MIT licence | github.com | 2026-12-11 |
| `ev-002` | Official Prism README | github.com | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one.
