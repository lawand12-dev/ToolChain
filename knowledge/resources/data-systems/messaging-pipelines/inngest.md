---
schema_version: "2.0.0"
id: "tech:inngest"
record_revision: 3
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
  documentation: "https://github.com/inngest/inngest-js/blob/HEAD/README.md"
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
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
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
  - {id: "ev-001", claim: "Official inngest/inngest-js packages/inngest/package.json manifest lists the Apache-2.0 license for inngest.", source_url: "https://github.com/inngest/inngest-js/blob/HEAD/packages/inngest/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official inngest/inngest-js README describes Inngest TS SDK and its usage.", source_url: "https://github.com/inngest/inngest-js/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official inngest/inngest-js releases page publishes versioned Inngest TS SDK releases.", source_url: "https://github.com/inngest/inngest-js/releases", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official inngest/inngest-js repository presents the source code and project information for Inngest TS SDK."
    source_url: "https://github.com/inngest/inngest-js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official inngest/inngest-js repository presents the source code for Inngest TS SDK, recorded alongside its requires relationship with tech:bufbuild-protobuf."
    source_url: "https://github.com/inngest/inngest-js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official inngest/inngest-js repository presents the source code for Inngest TS SDK, recorded alongside its requires relationship with tech:opentelemetry-api."
    source_url: "https://github.com/inngest/inngest-js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official inngest/inngest-js repository presents the source code for Inngest TS SDK, recorded alongside its requires relationship with tech:opentelemetry-auto-instrumentations-node."
    source_url: "https://github.com/inngest/inngest-js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official inngest/inngest-js repository presents the source code for Inngest TS SDK, recorded alongside its requires relationship with tech:debug."
    source_url: "https://github.com/inngest/inngest-js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official inngest/inngest-js repository presents the source code for Inngest TS SDK, recorded alongside its requires relationship with tech:json-stringify-safe."
    source_url: "https://github.com/inngest/inngest-js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official inngest/inngest-js repository presents the source code for Inngest TS SDK, recorded alongside its requires relationship with tech:ulid."
    source_url: "https://github.com/inngest/inngest-js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official inngest/inngest-js repository presents the source code for Inngest TS SDK, recorded alongside its requires relationship with tech:zod."
    source_url: "https://github.com/inngest/inngest-js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official inngest/inngest-js releases page lists versioned Inngest TS SDK releases across its history."
    source_url: "https://github.com/inngest/inngest-js/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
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
