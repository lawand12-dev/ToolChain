---
schema_version: "2.0.0"
id: "tech:artillery"
record_revision: 1
kind: "developer_tool"
name: "artillery"
aliases: []
summary: Artillery provides load testing, scalable Playwright E2E testing, and production monitoring in one toolkit to keep apps fast and reliable.
primary_category: "quality-security"
subcategory: "testing-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "artillery", github_repo: "artilleryio/artillery"}
links:
  official_site: null
  documentation: https://www.artillery.io
  repository: "https://github.com/artilleryio/artillery"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "MPL-2.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "MPL-2.0 licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 2.0.34 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "2.0.34", lts: null, tracked_majors: [{"major": "2", "status": "current", "released_at": "2023-11-27"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Cloud-scale load testing."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MPL-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:aws-sdk-client-s3
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:aws-sdk-credential-providers
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:azure-identity
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:azure-storage-blob
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:faker-js-faker
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:opentelemetry-api
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:playwright
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:upstash-redis
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:chalk
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:cheerio
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:chokidar
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:cookie-parser
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:cross-spawn
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:csv-parse
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:debug
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:dotenv
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:espree
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:esprima
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:eventemitter3
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:fast-deep-equal
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists artillery version 2.0.34 under license MPL-2.0 (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/artillery", "source_tier": "tier2_registry_advisory", "version_scope": "2.0.34", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 473,874 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/artillery", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "Tracked majors (2) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://registry.npmjs.org/artillery", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:artillery: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/artilleryio/artillery).'
    source_url: https://github.com/artilleryio/artillery
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:aws-sdk-client-s3 for tech:artillery: npm registry dependencies of artillery@2.0.34: @aws-sdk/client-s3 ^3.1101.0 (source: https://registry.npmjs.org/artillery).'
    source_url: https://registry.npmjs.org/artillery
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:aws-sdk-credential-providers for tech:artillery: npm registry dependencies of artillery@2.0.34: @aws-sdk/credential-providers ^3.1101.0 (source: https://registry.npmjs.org/artillery).'
    source_url: https://registry.npmjs.org/artillery
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:azure-identity for tech:artillery: npm registry dependencies of artillery@2.0.34: @azure/identity ^4.13.1 (source: https://registry.npmjs.org/artillery).'
    source_url: https://registry.npmjs.org/artillery
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:azure-storage-blob for tech:artillery: npm registry dependencies of artillery@2.0.34: @azure/storage-blob ^12.30.0 (source: https://registry.npmjs.org/artillery).'
    source_url: https://registry.npmjs.org/artillery
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:faker-js-faker for tech:artillery: npm registry dependencies of artillery@2.0.34: @faker-js/faker 10.5.0 (source: https://registry.npmjs.org/artillery).'
    source_url: https://registry.npmjs.org/artillery
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:opentelemetry-api for tech:artillery: npm registry dependencies of artillery@2.0.34: @opentelemetry/api ^1.9.0 (source: https://registry.npmjs.org/artillery).'
    source_url: https://registry.npmjs.org/artillery
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:playwright for tech:artillery: npm registry dependencies of artillery@2.0.34: @playwright/test 1.62.1 (source: https://registry.npmjs.org/artillery).'
    source_url: https://registry.npmjs.org/artillery
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:upstash-redis for tech:artillery: npm registry dependencies of artillery@2.0.34: @upstash/redis ^1.36.1 (source: https://registry.npmjs.org/artillery).'
    source_url: https://registry.npmjs.org/artillery
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:chalk for tech:artillery: npm registry dependencies of artillery@2.0.34: chalk ^4.1.2 (source: https://registry.npmjs.org/artillery).'
    source_url: https://registry.npmjs.org/artillery
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:cheerio for tech:artillery: npm registry dependencies of artillery@2.0.34: cheerio ^1.2.0 (source: https://registry.npmjs.org/artillery).'
    source_url: https://registry.npmjs.org/artillery
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:chokidar for tech:artillery: npm registry dependencies of artillery@2.0.34: chokidar ^3.6.0 (source: https://registry.npmjs.org/artillery).'
    source_url: https://registry.npmjs.org/artillery
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:cookie-parser for tech:artillery: npm registry dependencies of artillery@2.0.34: cookie-parser ^1.4.7 (source: https://registry.npmjs.org/artillery).'
    source_url: https://registry.npmjs.org/artillery
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:cross-spawn for tech:artillery: npm registry dependencies of artillery@2.0.34: cross-spawn ^7.0.6 (source: https://registry.npmjs.org/artillery).'
    source_url: https://registry.npmjs.org/artillery
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:csv-parse for tech:artillery: npm registry dependencies of artillery@2.0.34: csv-parse ^4.16.3 (source: https://registry.npmjs.org/artillery).'
    source_url: https://registry.npmjs.org/artillery
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:debug for tech:artillery: npm registry dependencies of artillery@2.0.34: debug ^4.4.3 (source: https://registry.npmjs.org/artillery).'
    source_url: https://registry.npmjs.org/artillery
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: relationship requires tech:dotenv for tech:artillery: npm registry dependencies of artillery@2.0.34: dotenv ^16.6.1 (source: https://registry.npmjs.org/artillery).'
    source_url: https://registry.npmjs.org/artillery
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: 'Staging draft evidence: relationship requires tech:espree for tech:artillery: npm registry dependencies of artillery@2.0.34: espree ^10.3.0 (source: https://registry.npmjs.org/artillery).'
    source_url: https://registry.npmjs.org/artillery
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-022
    claim: 'Staging draft evidence: relationship requires tech:esprima for tech:artillery: npm registry dependencies of artillery@2.0.34: esprima ^4.0.1 (source: https://registry.npmjs.org/artillery).'
    source_url: https://registry.npmjs.org/artillery
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-023
    claim: 'Staging draft evidence: relationship requires tech:eventemitter3 for tech:artillery: npm registry dependencies of artillery@2.0.34: eventemitter3 ^5.0.4 (source: https://registry.npmjs.org/artillery).'
    source_url: https://registry.npmjs.org/artillery
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-024
    claim: 'Staging draft evidence: relationship requires tech:fast-deep-equal for tech:artillery: npm registry dependencies of artillery@2.0.34: fast-deep-equal ^3.1.3 (source: https://registry.npmjs.org/artillery).'
    source_url: https://registry.npmjs.org/artillery
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-025
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/artilleryio/artillery). README for artilleryio/artillery describes “Cloud-scale load testing.” (heading: Features); install tokens seen: npm.'
    source_url: https://github.com/artilleryio/artillery
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-026
    claim: 'Staging draft evidence: summary enriched from official page (source: https://www.artillery.io). Official site: ''Keep your apps fast & reliable - load testing, scalable Playwright E2E testing, and production monitoring in one toolkit.'''
    source_url: https://www.artillery.io
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: artilleryio
  type: company
  url: https://github.com/artilleryio
spec:
  interface: cli
  install_methods:
    - npm
  primary_workflows:
    - load_testing
    - api_performance_testing
    - playwright_load_testing
  config_files: []
  ci_integration: null
  offline_capable: true
  lsp_or_ide_support: false
---

# artillery

## Overview
Cloud-scale load testing.

## When to use
- You are working on a npm project and need: Cloud-scale load testing.

## When to avoid
- Your license policy cannot accept MPL-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install artillery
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
- Latest stable recorded at creation: 2.0.34 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists artillery version 2.0.34 under license MPL-2.0 (accessed 2026-12-12). | registry.npmjs.org/artillery | 2026-12-12 |
| `ev-002` | Demand evidence: 473,874 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/artillery | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
