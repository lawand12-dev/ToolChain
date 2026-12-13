---
schema_version: "2.0.0"
id: "tech:spectral"
record_revision: 1
kind: "developer_tool"
name: "Spectral (OpenAPI linting)"
aliases: ["Spectral", "Stoplight Spectral"]
summary: "Open-source CLI linter for OpenAPI and AsyncAPI documents that validates against built-in and custom rulesets in local development and CI pipelines."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source", "cli-first", "linting", "open-standard", "testing"]
maintainer: {name: "Stoplight", type: "company", url: "https://stoplight.io"}
external_ids: {npm_package: "@stoplight/spectral-cli", purl: "pkg:npm/%40stoplight/spectral-cli", github_repo: "stoplightio/spectral"}
links: {official_site: "https://stoplight.io/open-source/spectral", documentation: "https://github.com/stoplightio/spectral/blob/main/README.md", repository: "https://github.com/stoplightio/spectral", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 licensed open-source project from Stoplight."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "6.17.1"
  tracked_majors: [{"major": "6", "status": "current", "released_at": "2021-08-19"}]
  lts: null
fit:
  use_when:
    - {statement: "You maintain OpenAPI or AsyncAPI documents and want lint rules enforced locally and in CI with Spectral rulesets.", evidence_ids: ["ev-002"]}
    - {statement: "Your API governance needs custom Spectral rules for naming, security, and style beyond built-in recommendations.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You have no API description documents to lint.", evidence_ids: ["ev-002"]}
    - {statement: "You need a hosted documentation portal rather than a document linter.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Spectral's ruleset model is flexible and CI-friendly, traded against tuning rules so signal outweighs noise.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "resource:openapi-specification", relation: "works_with", status: "verified", conditions: "Spectral lints OpenAPI documents conforming to the OpenAPI Specification.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:redocly", relation: "alternative_to", status: "conditional", conditions: "Redocly CLI lints and bundles OpenAPI documents with its own rulesets; Spectral focuses on configurable linting for OpenAPI and AsyncAPI.", evidence_ids: ["ev-002"]}
  - target_id: tech:chalk
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:fast-glob
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:lodash
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:tslib
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:yargs
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["filesystem_read"]
  trust_notes: "Spectral runs locally over your spec files: audit custom rulesets and plugins as code before running them, and pin @stoplight/spectral-cli in CI."
evidence:
  - {id: "ev-001", claim: "Spectral is distributed under the Apache License 2.0 in the stoplightio/spectral repository on GitHub.", source_url: "https://github.com/stoplightio/spectral", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Spectral documentation describes linting OpenAPI and AsyncAPI documents with built-in and custom rulesets from CLI and CI.", source_url: "https://github.com/stoplightio/spectral/blob/main/README.md", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"npm registry confirms @stoplight/spectral-cli latest stable version 6.17.1 (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/@stoplight%2fspectral-cli","source_tier":"tier2_registry_advisory","version_scope":"6.17.1","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Tracked majors (6) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://registry.npmjs.org/%40stoplight%2Fspectral-cli", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-005", "claim": "Tracked majors (6) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://registry.npmjs.org/%40stoplight%2Fspectral-cli", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:chalk for tech:spectral: npm registry dependencies of @stoplight/spectral-cli@6.17.1: chalk 4.1.2 (source: https://registry.npmjs.org/%40stoplight%2Fspectral-cli).'
    source_url: https://registry.npmjs.org/%40stoplight%2Fspectral-cli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:fast-glob for tech:spectral: npm registry dependencies of @stoplight/spectral-cli@6.17.1: fast-glob ~3.2.12 (source: https://registry.npmjs.org/%40stoplight%2Fspectral-cli).'
    source_url: https://registry.npmjs.org/%40stoplight%2Fspectral-cli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:lodash for tech:spectral: npm registry dependencies of @stoplight/spectral-cli@6.17.1: lodash ^4.18.1 (source: https://registry.npmjs.org/%40stoplight%2Fspectral-cli).'
    source_url: https://registry.npmjs.org/%40stoplight%2Fspectral-cli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:tslib for tech:spectral: npm registry dependencies of @stoplight/spectral-cli@6.17.1: tslib ^2.8.1 (source: https://registry.npmjs.org/%40stoplight%2Fspectral-cli).'
    source_url: https://registry.npmjs.org/%40stoplight%2Fspectral-cli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:yargs for tech:spectral: npm registry dependencies of @stoplight/spectral-cli@6.17.1: yargs ~17.7.2 (source: https://registry.npmjs.org/%40stoplight%2Fspectral-cli).'
    source_url: https://registry.npmjs.org/%40stoplight%2Fspectral-cli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check official Spectral releases."
  - "Spectral 6.x ruleset migration specifics were not pinned here."
spec:
  interface: "cli"
  install_methods: ["npm", "npx", "docker"]
  primary_workflows: ["openapi_linting", "asyncapi_linting", "ci_contract_checks"]
  config_files: [".spectral.yaml", "spectral.yaml"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: true
---

# Spectral (OpenAPI linting)

## Overview
Spectral is Stoplight's open-source API linter. It reads OpenAPI and AsyncAPI documents and evaluates them against rulesets: built-in recommended rules for the OpenAPI Specification plus custom rules for naming, operation, security, and style conventions.

It runs as a CLI in development and CI, and through editor integrations, so contract governance shifts left from review comments to automated checks.

## When to use
- Linting OpenAPI and AsyncAPI documents in CI on every spec change.
- Teams encoding API design conventions as custom Spectral rulesets.

## When to avoid
- Repositories with no API description documents.
- Hosted API documentation publishing, which needs a docs product instead.

## Installation and setup
```bash
npm install -g @stoplight/spectral-cli
```

## Configuration and usage
Lint a document with the recommended OpenAPI ruleset:

```bash
spectral lint openapi.yaml
# .spectral.yaml
# extends: ["spectral:oas"]
# rules:
#   operation-operationId-unique: true
```

## Limitations and trade-offs
- Rule tuning decides signal versus noise; default rulesets rarely match a whole organisation.
- Custom rules and functions are code that must be maintained and reviewed.
- Spectral validates documents, not running implementations.

## Security and trust
- Treat custom rulesets and Spectral plugins as executable code: review before running.
- Run Spectral on spec files locally; it needs file access, not production credentials.
- License claims are evidenced by ev-001 and product claims are evidenced by ev-002.

## Version notes
- Spectral versions semantically; ruleset format changes between majors, so pin the CLI and ruleset together.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Spectral is distributed under the Apache License 2.0 in the stoplightio/spectral repository on GitHub. | https://github.com/stoplightio/spectral | 2026-12-11 |
| `ev-002` | Official Spectral documentation describes linting OpenAPI and AsyncAPI documents with built-in and custom rulesets from CLI and CI. | https://github.com/stoplightio/spectral/blob/main/README.md | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check official Spectral releases. Spectral 6.x ruleset migration specifics were not pinned here.
