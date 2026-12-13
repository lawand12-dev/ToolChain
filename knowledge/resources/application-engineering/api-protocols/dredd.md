---
schema_version: "2.0.0"
id: "tech:dredd"
record_revision: 1
kind: "developer_tool"
name: "Dredd"
aliases: ["Apiary Dredd"]
summary: "HTTP API contract-testing CLI that validates a running implementation against an OpenAPI description, including OpenAPI 2 and API Blueprint on the original line."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source", "cli-first", "testing", "open-standard", "api-first"]
maintainer: {name: "Stackly (fork); originally Apiary", type: "community", url: "https://github.com/stacklych/dredd"}
external_ids: {npm_package: "dredd", purl: "pkg:npm/dredd", github_repo: "stacklych/dredd"}
links: {official_site: "https://dredd.org", documentation: "https://stacklych.github.io/dredd/", repository: "https://github.com/stacklych/dredd", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project; the maintained fork keeps the original MIT notice."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["JavaScript"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "Original Apiary repository was archived on 2024-11-08; a Stackly fork continues development independently. Verify the fork and version before new adoption."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "14.1.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2026-06-22"
fit:
  use_when:
    - {statement: "You have an OpenAPI description and a running API and want contract tests that check responses against the documented contract.", evidence_ids: ["ev-002"]}
    - {statement: "Your CI pipeline needs executable API contract checks reported by Dredd against a deployed or locally started service.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You only have API Blueprint or OpenAPI 2 documents and assumed the maintained fork still supports them; it supports OpenAPI 3 only.", evidence_ids: ["ev-002"]}
    - {statement: "You need property-based test generation with stateful workflow chaining rather than fixed contract examples.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Dredd checks real responses against fixed contract examples, traded against the archived upstream and fork-maintenance risk.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "resource:openapi-specification", relation: "works_with", status: "verified", conditions: "Dredd validates an HTTP implementation against OpenAPI descriptions conforming to the OpenAPI Specification.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:spectral", relation: "works_with", status: "conditional", conditions: "Spectral lints OpenAPI documents statically; Dredd contract-tests a running implementation against the same documents.", evidence_ids: ["ev-002"]}
  - target_id: tech:chai
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:cross-spawn
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:glob
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:inquirer
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:js-yaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:make-dir
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:markdown-it
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:ramda
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:uuid
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:which
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:winston
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["filesystem_read", "network_access_to_api_under_test"]
  trust_notes: "Dredd runs locally and calls your test API: point it at staging, use throwaway credentials and data, and pin the maintained fork package in CI."
evidence:
  - {id: "ev-001", claim: "Dredd originated under the MIT License in apiaryio/dredd, and the Stackly fork keeps the original MIT notice while continuing independently.", source_url: "https://stacklych.github.io/dredd/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Fork documentation states the original Apiary repository was archived on 2024-11-08 and that the fork supports OpenAPI 3.0, 3.1, and 3.2 only, with API Blueprint and OpenAPI 2 no longer supported.", source_url: "https://stacklych.github.io/dredd/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"npm registry confirms dredd latest stable version 14.1.0 (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/dredd","source_tier":"tier2_registry_advisory","version_scope":"14.1.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:chai for tech:dredd: npm registry dependencies of dredd@14.1.0: chai 4.2.0 (source: https://registry.npmjs.org/dredd).'
    source_url: https://registry.npmjs.org/dredd
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:cross-spawn for tech:dredd: npm registry dependencies of dredd@14.1.0: cross-spawn 7.0.3 (source: https://registry.npmjs.org/dredd).'
    source_url: https://registry.npmjs.org/dredd
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:glob for tech:dredd: npm registry dependencies of dredd@14.1.0: glob 7.1.6 (source: https://registry.npmjs.org/dredd).'
    source_url: https://registry.npmjs.org/dredd
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:inquirer for tech:dredd: npm registry dependencies of dredd@14.1.0: inquirer 7.1.0 (source: https://registry.npmjs.org/dredd).'
    source_url: https://registry.npmjs.org/dredd
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:js-yaml for tech:dredd: npm registry dependencies of dredd@14.1.0: js-yaml 3.14.0 (source: https://registry.npmjs.org/dredd).'
    source_url: https://registry.npmjs.org/dredd
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:make-dir for tech:dredd: npm registry dependencies of dredd@14.1.0: make-dir 3.1.0 (source: https://registry.npmjs.org/dredd).'
    source_url: https://registry.npmjs.org/dredd
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:markdown-it for tech:dredd: npm registry dependencies of dredd@14.1.0: markdown-it 10.0.0 (source: https://registry.npmjs.org/dredd).'
    source_url: https://registry.npmjs.org/dredd
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:ramda for tech:dredd: npm registry dependencies of dredd@14.1.0: ramda 0.27.0 (source: https://registry.npmjs.org/dredd).'
    source_url: https://registry.npmjs.org/dredd
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:uuid for tech:dredd: npm registry dependencies of dredd@14.1.0: uuid 7.0.3 (source: https://registry.npmjs.org/dredd).'
    source_url: https://registry.npmjs.org/dredd
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:which for tech:dredd: npm registry dependencies of dredd@14.1.0: which 2.0.2 (source: https://registry.npmjs.org/dredd).'
    source_url: https://registry.npmjs.org/dredd
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:winston for tech:dredd: npm registry dependencies of dredd@14.1.0: winston 2.4.0 (source: https://registry.npmjs.org/dredd).'
    source_url: https://registry.npmjs.org/dredd
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: registry draft applied to tech:dredd: versions.tracked_majors (source: https://github.com/stacklych/dredd/releases).'
    source_url: https://github.com/stacklych/dredd/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable dredd and fork package versions were not verified in this revision; check the maintained fork releases."
  - "Whether the Stackly fork remains the long-term maintained line was not verified beyond its published documentation."
spec:
  interface: "cli"
  install_methods: ["npm"]
  primary_workflows: ["contract_testing", "ci_contract_checks"]
  config_files: ["dredd.yml"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: null
---

# Dredd

## Overview
Dredd is an HTTP API testing tool that validates a running implementation against its API description.
The original Apiary project covered OpenAPI and API Blueprint descriptions.
The upstream repository was archived on 2024-11-08.
A Stackly-maintained fork continues development independently.
That fork supports OpenAPI 3.0, 3.1, and 3.2 only.
API Blueprint and OpenAPI 2 are no longer supported by the fork.

## When to use
- Contract-testing a running API against its OpenAPI 3 description in CI.
- Teams wanting example-driven request and response validation.
- Regression checks after API implementation changes.
- See the fit evidence IDs in the frontmatter for the documented basis.

## When to avoid
- API Blueprint or OpenAPI 2 descriptions without conversion to OpenAPI 3.
- Property-based fuzzing of schemas, which needs a generator tool.
- Static document linting only, with no running implementation to test.
- New adoption without first confirming the maintained fork's status.

## Installation and setup
Install Dredd from npm and confirm you are on the maintained line:

```bash
npm install -g dredd
dredd --version
```

## Configuration and usage
Validate a running service against an OpenAPI description:

```bash
dredd openapi.yaml http://localhost:3000
```

A `dredd.yml` file can hold the description path, server, and options.
Point Dredd at a test instance, never production traffic.

## Limitations and trade-offs
- Upstream is archived; maintenance depends on the independent fork.
- The fork dropped API Blueprint and OpenAPI 2 support.
- Fixed contract examples miss unexplored input combinations.
- Validation is only as complete as the examples in the description.

## Security and trust
- Run Dredd against staging with throwaway credentials and test data.
- Dredd configuration and hooks are executable code: review before CI use.
- Pin the exact fork package version in CI.
- License claims are evidenced by ev-001; product claims by ev-002.

## Version notes
- Original Apiary Dredd is archived and read-only since 2024-11-08.
- The Stackly fork versions independently; pin its releases explicitly.
- Exact latest-stable versions are not pinned where unverified; see Unknowns.
- Convert Blueprint or OpenAPI 2 documents before using the fork.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Dredd is MIT-licensed; the Stackly fork keeps the original MIT notice. | https://stacklych.github.io/dredd/ | 2026-12-11 |
| `ev-002` | Upstream archived 2024-11-08; fork supports OpenAPI 3 only. | https://stacklych.github.io/dredd/ | 2026-12-11 |

**Unknowns:** Exact latest stable dredd and fork package versions were not verified in this revision; check the maintained fork releases. Whether the Stackly fork remains the long-term maintained line was not verified beyond its published documentation.
