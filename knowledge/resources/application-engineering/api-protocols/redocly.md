---
schema_version: "2.0.0"
id: "tech:redocly"
record_revision: 2
kind: "developer_tool"
name: "Redocly"
aliases: ["Redocly CLI"]
summary: "Open-source CLI for linting, bundling, and generating documentation from OpenAPI descriptions with configurable rulesets for API design governance."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source", "cli-first", "linting", "documentation", "open-standard", "api-first"]
maintainer: {name: "Redocly", type: "company", url: "https://redocly.com"}
external_ids: {npm_package: "@redocly/cli", purl: "pkg:npm/%40redocly/cli", github_repo: "redocly/redocly-cli"}
links: {official_site: "https://redocly.com", documentation: "https://redocly.com/docs/cli/", repository: "https://github.com/redocly/redocly-cli", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source CLI; hosted Redocly platform plans were not verified in this record."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.91.0"
  lts: null
  tracked_majors: [{"major": "2", "status": "current", "released_at": "2025-07-24"}]
fit:
  use_when:
    - {statement: "You want one CLI to lint OpenAPI descriptions, bundle multi-file specs, and drive API documentation builds.", evidence_ids: ["ev-002"]}
    - {statement: "Your team encodes OpenAPI governance rules in redocly.yaml for local and CI checks.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You have no OpenAPI descriptions to govern or bundle.", evidence_ids: ["ev-002"]}
    - {statement: "You need AsyncAPI linting rather than Redocly's OpenAPI-centred CLI.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Redocly combines linting, bundling, and docs tooling, traded against ruleset tuning and CLI version churn.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "resource:openapi-specification", relation: "works_with", status: "verified", conditions: "Redocly CLI lints and bundles OpenAPI documents conforming to the OpenAPI Specification.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:spectral", relation: "alternative_to", status: "conditional", conditions: "Spectral centres on configurable OpenAPI and AsyncAPI linting; Redocly adds bundling and documentation-generation workflows around linting.", evidence_ids: ["ev-002"]}
  - target_id: "tech:swagger"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Redocly CLI lints and bundles OpenAPI documents, the specification family that Swagger tooling also targets."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["filesystem_read", "filesystem_write"]
  trust_notes: "Redocly runs locally over spec files: review custom rules and plugins as code, pin @redocly/cli in CI, and keep generated docs under review."
evidence:
  - {id: "ev-001", claim: "Redocly CLI is distributed under the MIT License in the redocly/redocly-cli repository on GitHub.", source_url: "https://github.com/redocly/redocly-cli/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Redocly CLI documentation covers linting and bundling OpenAPI descriptions, rulesets in redocly.yaml, and CI usage.", source_url: "https://redocly.com/docs/cli/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official redocly/redocly-cli release @redocly/cli@2.91.0 confirms version 2.91.0 in this record.", source_url: "https://github.com/redocly/redocly-cli/releases/tag/@redocly/cli@2.91.0", source_tier: "tier1_official_primary", version_scope: "2.91.0", observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official redocly/redocly-cli releases page publishes the Redocly CLI release history used for tracked majors.", source_url: "https://github.com/redocly/redocly-cli/releases", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-005", claim: "Official Swagger site presents Swagger as tooling for designing, building, documenting, and consuming REST APIs.", source_url: "https://swagger.io/", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check official Redocly releases."
  - "Hosted Redocly platform pricing and feature boundaries were not verified here."
spec:
  interface: "cli"
  install_methods: ["npm", "npx"]
  primary_workflows: ["openapi_linting", "openapi_bundling", "api_docs_generation"]
  config_files: ["redocly.yaml"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Redocly

## Overview
Redocly CLI is an open-source command-line tool for working with OpenAPI descriptions. It lints documents against recommended or organisation-specific rulesets configured in redocly.yaml, bundles multi-file descriptions into single documents, and supports documentation generation workflows.

It is the local and CI counterpart to Redocly's hosted API documentation platform.

## When to use
- Linting and bundling OpenAPI descriptions in CI with shared governance rules.
- Teams driving reference documentation builds from versioned OpenAPI files.

## When to avoid
- AsyncAPI-first governance, where Spectral fits better.
- Repositories without OpenAPI descriptions or documentation pipelines.

## Installation and setup
```bash
npm install -g @redocly/cli
```

## Configuration and usage
Lint and bundle an OpenAPI document:

```bash
redocly lint openapi.yaml
redocly bundle openapi.yaml --output openapi.bundle.yaml
```

## Limitations and trade-offs
- Ruleset tuning decides signal versus noise across large API estates.
- Bundling and docs features move with CLI majors and need pinned versions.
- Hosted collaboration and publishing features sit outside the MIT CLI.

## Security and trust
- Treat redocly.yaml rules and any plugins as code and review them like source.
- Run the CLI locally or in CI over spec files; it needs no production credentials.
- License claims are evidenced by ev-001 and product claims are evidenced by ev-002.

## Version notes
- Redocly CLI versions semantically with ruleset and bundling changes between majors; pin the CLI in CI.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Redocly CLI is distributed under the MIT License in the redocly/redocly-cli repository on GitHub. | https://github.com/redocly/redocly-cli/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Redocly CLI documentation covers linting and bundling OpenAPI descriptions, rulesets in redocly.yaml, and CI usage. | https://redocly.com/docs/cli/ | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check official Redocly releases. Hosted Redocly platform pricing and feature boundaries were not verified here.
