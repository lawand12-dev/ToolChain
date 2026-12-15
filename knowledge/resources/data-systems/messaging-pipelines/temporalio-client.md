---
schema_version: "2.0.0"
id: "tech:temporalio-client"
record_revision: 3
kind: "library"
name: "Temporal TypeScript Client"
aliases: []
summary: The Temporal TypeScript SDK is a framework for authoring workflows and activities using TypeScript or JavaScript, with @temporalio/client providing client-level features such as starting or interacting with Workflows.
primary_category: "data-systems"
subcategory: "messaging-pipelines"
tags: ["open-source"]
external_ids: {npm_package: "@temporalio/client", github_repo: "temporalio/sdk-typescript"}
links:
  official_site: null
  documentation: https://github.com/temporalio/sdk-typescript/tree/main/packages/client
  repository: "https://github.com/temporalio/sdk-typescript"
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
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.28.0", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2021-03-02"}, {major: "1", status: "current", released_at: "2022-07-26"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Temporal.io SDK Client sub-package."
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
    evidence_ids: ["ev-005"]
  - target_id: tech:uuid
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:temporal
    relation: works_with
    conditions: "@temporalio/client is the TypeScript client package for authoring Temporal workflows and activities."
    status: verified
    evidence_ids: ["ev-003"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official temporalio/sdk-typescript LICENSE file states the MIT license terms for the project.", source_url: "https://raw.githubusercontent.com/temporalio/sdk-typescript/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official temporalio/sdk-typescript release v1.28.0 confirms version 1.28.0 of @temporalio/client is published.", source_url: "https://github.com/temporalio/sdk-typescript/releases/tag/v1.28.0", source_tier: "tier1_official_primary", version_scope: "1.28.0", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official temporalio/sdk-typescript README presents the Temporal TypeScript SDK as the framework for authoring workflows and activities.", source_url: "https://raw.githubusercontent.com/temporalio/sdk-typescript/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official temporalio/sdk-typescript client package directory contains the @temporalio/client TypeScript SDK package."
    source_url: "https://github.com/temporalio/sdk-typescript/tree/main/packages/client"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official temporalio/sdk-typescript releases page publishes the 1.x release history for @temporalio/client."
    source_url: "https://github.com/temporalio/sdk-typescript/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official temporalio/sdk-typescript tags page lists the v1.28.0 tag covering the @temporalio/client package."
    source_url: "https://github.com/temporalio/sdk-typescript/tags"
    source_tier: "tier1_official_primary"
    version_scope: "1.28.0"
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/temporalio/sdk-typescript). README: ''Temporal TypeScript SDK is the framework for authoring workflows and activities using either the TypeScript or JavaScript programmin…'
    source_url: https://github.com/temporalio/sdk-typescript
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@temporalio/client"
  install_command: "npm install @temporalio/client"
  module_formats: ["cjs"]
maintainer:
  name: mjameswh
  type: unknown
---

# Temporal TypeScript Client

## Overview
Temporal.io SDK Client sub-package.

## When to use
- You are working on a npm project and need: Temporal.io SDK Client sub-package.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @temporalio/client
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
| `ev-001` | npm registry lists @temporalio/client version 1.28.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@temporalio%2fclient | 2026-12-12 |
| `ev-002` | Demand evidence: 7,542,862 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@temporalio%2Fclient | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
