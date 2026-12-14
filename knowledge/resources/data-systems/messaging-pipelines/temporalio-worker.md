---
schema_version: "2.0.0"
id: "tech:temporalio-worker"
record_revision: 2
kind: "library"
name: "@temporalio/worker"
aliases: []
summary: The Temporal TypeScript SDK is a framework for authoring workflows and activities using TypeScript or JavaScript, with @temporalio/worker providing worker-level features including running Workflows, Activities and Nexus Operations.
primary_category: "data-systems"
subcategory: "messaging-pipelines"
tags: ["open-source"]
external_ids: {npm_package: "@temporalio/worker", github_repo: "temporalio/sdk-typescript"}
links:
  official_site: null
  documentation: https://github.com/temporalio/sdk-typescript/tree/main/packages/worker
  repository: https://github.com/temporalio/sdk-typescript
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "MIT", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "MIT licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 1.28.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.28.0", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2021-03-02"}, {major: "1", status: "current", released_at: "2022-07-26"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Temporal.io SDK Worker sub-package."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:grpc-grpc-js
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:swc
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:temporalio-client
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:rxjs
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:supports-color
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:webpack
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @temporalio/worker version 1.28.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@temporalio%2fworker", "source_tier": "tier2_registry_advisory", "version_scope": "1.28.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 6,733,109 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@temporalio%2Fworker", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms @temporalio/worker module formats cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40temporalio%2Fworker","source_tier":"tier2_registry_advisory","version_scope":"1.28.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:temporalio-worker: maintainer.name, maintainer.type, links.documentation (source: https://registry.npmjs.org/%40temporalio%2Fworker).'
    source_url: https://registry.npmjs.org/%40temporalio%2Fworker
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:temporalio-worker: links.repository (source: https://github.com/temporalio/sdk-typescript).'
    source_url: https://github.com/temporalio/sdk-typescript
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:grpc-grpc-js for tech:temporalio-worker: npm registry dependencies of @temporalio/worker@1.28.0: ^1.13.6 (source: https://registry.npmjs.org/%40temporalio%2Fworker).'
    source_url: https://registry.npmjs.org/%40temporalio%2Fworker
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:swc for tech:temporalio-worker: npm registry dependencies of @temporalio/worker@1.28.0: ^1.3.102 (source: https://registry.npmjs.org/%40temporalio%2Fworker).'
    source_url: https://registry.npmjs.org/%40temporalio%2Fworker
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:temporalio-client for tech:temporalio-worker: npm registry dependencies of @temporalio/worker@1.28.0: 1.28.0 (source: https://registry.npmjs.org/%40temporalio%2Fworker).'
    source_url: https://registry.npmjs.org/%40temporalio%2Fworker
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:rxjs for tech:temporalio-worker: npm registry dependencies of @temporalio/worker@1.28.0: ^7.8.1 (source: https://registry.npmjs.org/%40temporalio%2Fworker).'
    source_url: https://registry.npmjs.org/%40temporalio%2Fworker
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:supports-color for tech:temporalio-worker: npm registry dependencies of @temporalio/worker@1.28.0: ^8.1.1 (source: https://registry.npmjs.org/%40temporalio%2Fworker).'
    source_url: https://registry.npmjs.org/%40temporalio%2Fworker
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:webpack for tech:temporalio-worker: npm registry dependencies of @temporalio/worker@1.28.0: ^5.108.4 (source: https://registry.npmjs.org/%40temporalio%2Fworker).'
    source_url: https://registry.npmjs.org/%40temporalio%2Fworker
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/temporalio/sdk-typescript). README: ''Temporal TypeScript SDK is the framework for authoring workflows and activities using either the TypeScript or JavaScript programmin…'
    source_url: https://github.com/temporalio/sdk-typescript
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@temporalio/worker"
  install_command: "npm install @temporalio/worker"
  module_formats: ["cjs"]
maintainer:
  name: mjameswh
  type: unknown
---

# @temporalio/worker

## Overview
Temporal.io SDK Worker sub-package.

## When to use
- You are working on a npm project and need: Temporal.io SDK Worker sub-package.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @temporalio/worker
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
- Latest stable recorded at creation: 1.28.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @temporalio/worker version 1.28.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@temporalio%2fworker | 2026-12-12 |
| `ev-002` | Demand evidence: 6,733,109 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@temporalio%2Fworker | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
