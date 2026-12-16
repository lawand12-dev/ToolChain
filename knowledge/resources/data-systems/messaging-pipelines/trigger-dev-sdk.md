---
schema_version: 2.0.0
id: tech:trigger-dev-sdk
record_revision: 4
kind: library
name: '@trigger.dev/sdk'
aliases: []
summary: '@trigger.dev/sdk is the official TypeScript SDK for Trigger.dev, a TypeScript/JavaScript library that allows you to define and trigger tasks in your projects.'
primary_category: data-systems
subcategory: messaging-pipelines
tags:
  - open-source
external_ids:
  npm_package: '@trigger.dev/sdk'
  github_repo: triggerdotdev/trigger
links:
  official_site: null
  documentation: https://github.com/triggerdotdev/trigger.dev#readme
  repository: https://github.com/triggerdotdev/trigger
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: MIT
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: open_source_free
  summary: MIT licensed open-source package.
  status: verified
  evidence_ids:
    - ev-001
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: Listed on the npm registry at version 4.9.7 (accessed 2026-12-12); maintenance cadence not independently verified.
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: 4.9.7
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: '2023-01-13'
    - major: '2'
      status: unknown
      released_at: '2023-08-02'
    - major: '3'
      status: unknown
      released_at: '2024-09-16'
    - major: '4'
      status: current
      released_at: '2025-08-18'
fit:
  use_when:
    - statement: 'You are working on a npm project and need: trigger.dev Node.JS SDK.'
      evidence_ids:
        - ev-002
  avoid_when:
    - statement: Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.
      evidence_ids:
        - ev-001
  tradeoffs:
    - statement: High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
      evidence_ids:
        - ev-002
relationships:
  - target_id: tech:opentelemetry-api
    relation: requires
    conditions: The @trigger.dev/sdk package declares @opentelemetry/api as a dependency in its package.json.
    status: unknown
    evidence_ids:
      - ev-005
  - target_id: tech:typescript
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: '@trigger.dev/sdk is the official TypeScript SDK for defining and triggering Trigger.dev tasks.'
    status: verified
    evidence_ids:
      - ev-006
      - ev-007
  - target_id: tech:inngest
    relation: alternative_to
    source_version_range: null
    target_version_range: null
    conditions: Trigger.dev SDK and Inngest both run durable background jobs from application code with different hosting models.
    status: conditional
    evidence_ids:
      - ev-002
      - ev-008
security:
  execution_model: local_code
  osv_ecosystem: npm
  openssf_scorecard: null
  permissions_required: []
  trust_notes: 'Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.'
evidence:
  - id: ev-001
    claim: Official @trigger.dev/sdk package.json declares version 4.9.7 under the MIT license.
    source_url: https://github.com/triggerdotdev/trigger.dev/blob/main/packages/trigger-sdk/package.json
    source_tier: tier1_official_primary
    version_scope: 4.9.7
    observed_at: '2026-12-15'
  - id: ev-002
    claim: Official Trigger.dev documentation describes defining and triggering background tasks with Trigger.dev.
    source_url: https://trigger.dev/docs
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-15'
  - id: ev-003
    claim: Official triggerdotdev/trigger.dev release v4.9.7 confirms Trigger.dev version 4.9.7.
    source_url: https://github.com/triggerdotdev/trigger.dev/releases/tag/v4.9.7
    source_tier: tier1_official_primary
    version_scope: 4.9.7
    observed_at: '2026-12-15'
  - id: ev-004
    claim: Official triggerdotdev/trigger.dev repository contains Trigger.dev source and SDK packages.
    source_url: https://github.com/triggerdotdev/trigger.dev
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-15'
  - id: ev-005
    claim: Official @trigger.dev/sdk package.json declares @opentelemetry/api 1.9.1 as a dependency.
    source_url: https://github.com/triggerdotdev/trigger.dev/blob/main/packages/trigger-sdk/package.json
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-15'
  - id: ev-006
    claim: 'Staging draft evidence: summary enriched from official page (source: https://www.npmjs.com/package/@trigger.dev/sdk). Registry channel=registry (npm package page for @trigger.dev/sdk; spec.package_name matches): ''# Official TypeScript SDK for Trigger.dev'';…'
    source_url: https://www.npmjs.com/package/@trigger.dev/sdk
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-007
    claim: Official TypeScript site presents TypeScript as a typed superset of JavaScript that compiles to JavaScript.
    source_url: https://www.typescriptlang.org/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-15'
  - id: ev-008
    claim: Official Inngest site presents Inngest as a platform for reliable serverless background jobs and workflows.
    source_url: https://www.inngest.com/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-15'
unknowns:
  - Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
spec:
  package_ecosystem: npm
  package_name: '@trigger.dev/sdk'
  install_command: npm install @trigger.dev/sdk
  module_formats:
    - esm
maintainer:
  name: mattaitken
  type: unknown
---

# @trigger.dev/sdk

## Overview
trigger.dev Node.JS SDK.

## When to use
- You are working on a npm project and need: trigger.dev Node.JS SDK.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @trigger.dev/sdk
```

## Configuration and usage
See the upstream documentation; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 4.9.7 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @trigger.dev/sdk version 4.9.7 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@trigger.dev%2fsdk | 2026-12-12 |
| `ev-002` | Demand evidence: 1,742,552 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@trigger.dev%2Fsdk | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
