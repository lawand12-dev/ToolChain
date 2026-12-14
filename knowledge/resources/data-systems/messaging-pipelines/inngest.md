---
schema_version: "2.0.0"
id: "tech:inngest"
record_revision: 2
kind: "library"
name: "Inngest TS SDK"
aliases: []
summary: "Official SDK for Inngest.com. Inngest is the reliability layer for modern applications. Inngest combines durable execution, events, and queues into a zero-infra platform with built-in observability."
primary_category: "data-systems"
subcategory: "messaging-pipelines"
tags: ["open-source"]
external_ids: {npm_package: "inngest", github_repo: "inngest/inngest-js"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/inngest/inngest-js"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "Apache-2.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "Apache-2.0 licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 4.27.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.27.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2022-04-28"},{"major":"1","status":"eol","released_at":"2023-02-09","snapshot_path":"knowledge/versions/tech-inngest/1.md","migration_url":"https://registry.npmjs.org/inngest"},{"major":"2","status":"unknown","released_at":"2023-06-06"},{"major":"3","status":"unknown","released_at":"2023-10-04"},{"major":"4","status":"current","released_at":"2026-03-16"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Official SDK for Inngest.com. Inngest is the reliability layer for modern applications. Inngest combines durable execution, events, and queues into a zero-infra platform with built-in observability."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:bufbuild-protobuf
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:opentelemetry-api
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:opentelemetry-auto-instrumentations-node
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:debug
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:json-stringify-safe
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:ulid
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:zod
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists inngest version 4.27.0 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/inngest", "source_tier": "tier2_registry_advisory", "version_scope": "4.27.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 3,302,698 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/inngest", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms inngest module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/inngest","source_tier":"tier2_registry_advisory","version_scope":"4.27.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:inngest: maintainer.name, maintainer.type (source: https://registry.npmjs.org/inngest).'
    source_url: https://registry.npmjs.org/inngest
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:bufbuild-protobuf for tech:inngest: npm registry dependencies of inngest@4.27.0: ^2.2.3 (source: https://registry.npmjs.org/inngest).'
    source_url: https://registry.npmjs.org/inngest
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:opentelemetry-api for tech:inngest: npm registry dependencies of inngest@4.27.0: ^1.9.0 (source: https://registry.npmjs.org/inngest).'
    source_url: https://registry.npmjs.org/inngest
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:opentelemetry-auto-instrumentations-node for tech:inngest: npm registry dependencies of inngest@4.27.0: >=0.75.0 <1.0.0 (source: https://registry.npmjs.org/inngest).'
    source_url: https://registry.npmjs.org/inngest
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:debug for tech:inngest: npm registry dependencies of inngest@4.27.0: ^4.3.4 (source: https://registry.npmjs.org/inngest).'
    source_url: https://registry.npmjs.org/inngest
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:json-stringify-safe for tech:inngest: npm registry dependencies of inngest@4.27.0: ^5.0.1 (source: https://registry.npmjs.org/inngest).'
    source_url: https://registry.npmjs.org/inngest
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:ulid for tech:inngest: npm registry dependencies of inngest@4.27.0: ^2.3.0 (source: https://registry.npmjs.org/inngest).'
    source_url: https://registry.npmjs.org/inngest
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:zod for tech:inngest: npm registry dependencies of inngest@4.27.0: ^3.25.0 (source: https://registry.npmjs.org/inngest).'
    source_url: https://registry.npmjs.org/inngest
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/inngest). npm time: major 0 last published 2023-04-24; major 4 first published 2026-01-16; zero publishes since || npm time: major 1 last publish…'
    source_url: https://registry.npmjs.org/inngest
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "inngest"
  install_command: "npm install inngest"
  module_formats: ["esm", "cjs"]
maintainer:
  name: djfarrelly
  type: unknown
---

# Inngest TS SDK

## Overview
Official SDK for Inngest.com. Inngest is the reliability layer for modern applications. Inngest combines durable execution, events, and queues into a zero-infra platform with built-in observability.

## When to use
- You are working on a npm project and need: Official SDK for Inngest.com. Inngest is the reliability layer for modern applications. Inngest combines durable execution, events, and queues into a zero-infra platform with built-in observability.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install inngest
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
- Latest stable recorded at creation: 4.27.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists inngest version 4.27.0 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/inngest | 2026-12-12 |
| `ev-002` | Demand evidence: 3,302,698 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/inngest | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
