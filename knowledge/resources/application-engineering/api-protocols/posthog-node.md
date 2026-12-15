---
schema_version: "2.0.0"
id: "tech:posthog-node"
record_revision: 3
kind: "library"
name: "Posthog Node"
aliases: []
summary: "PostHog Node analytics and feature flag client."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {npm_package: "posthog-node", github_repo: "PostHog/posthog-js"}
links:
  official_site: null
  documentation: https://posthog.com/docs/libraries/js
  repository: "https://github.com/PostHog/posthog-js"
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
  note: "Listed on the npm registry at version 6.9.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"6.9.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2020-02-20"},{"major":"2","status":"eol","released_at":"2022-08-15","snapshot_path":"knowledge/versions/tech-posthog-node/2.md","migration_url":"https://registry.npmjs.org/posthog-node"},{"major":"3","status":"unknown","released_at":"2023-04-17"},{"major":"4","status":"unknown","released_at":"2024-03-18"},{"major":"5","status":"unknown","released_at":"2025-06-10"},{"major":"6","status":"current","released_at":"2026-11-17"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: PostHog Node analytics and feature flag client."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:rxjs
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:opentelemetry-api
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: "tech:posthog"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The posthog-node package.json describes posthog-node as the PostHog Node.js integration."
    status: "verified"
    evidence_ids: ["ev-003"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official packages/node/package.json at tag posthog-node@6.9.0 lists name posthog-node, version 6.9.0 and license MIT.", source_url: "https://raw.githubusercontent.com/PostHog/posthog-js/posthog-node%406.9.0/packages/node/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official PostHog/posthog-js release posthog-node@6.9.0 is the posthog-node 6.9.0 release recorded for this package.", source_url: "https://github.com/PostHog/posthog-js/releases/tag/posthog-node%406.9.0", source_tier: "tier1_official_primary", version_scope: "6.9.0", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official packages/node/package.json at tag posthog-node@6.9.0 describes posthog-node as the PostHog Node.js integration, with main dist/entrypoints/index.node.js.", source_url: "https://raw.githubusercontent.com/PostHog/posthog-js/posthog-node%406.9.0/packages/node/package.json", source_tier: "tier1_official_primary", version_scope: "6.9.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official packages/node/package.json at tag posthog-node@6.9.0 lists PostHog as the posthog-node author."
    source_url: "https://raw.githubusercontent.com/PostHog/posthog-js/posthog-node%406.9.0/packages/node/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "6.9.0"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official PostHog Node.js library documentation is published at posthog.com/docs/libraries/node."
    source_url: "https://posthog.com/docs/libraries/node"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official packages/node/package.json at tag posthog-node@6.9.0 lists rxjs ^7.0.0 as a peer dependency of posthog-node."
    source_url: "https://raw.githubusercontent.com/PostHog/posthog-js/posthog-node%406.9.0/packages/node/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "6.9.0"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official packages/node/package.json at tag posthog-node@6.9.0 lists @opentelemetry/api ^1.2.0 as a peer dependency of posthog-node."
    source_url: "https://raw.githubusercontent.com/PostHog/posthog-js/posthog-node%406.9.0/packages/node/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "6.9.0"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official PostHog/posthog-js releases page lists versioned package releases including posthog-node releases."
    source_url: "https://github.com/PostHog/posthog-js/releases"
    source_tier: "tier1_official_primary"
    version_scope: "6.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "posthog-node"
  install_command: "npm install posthog-node"
  module_formats: ["esm", "cjs"]
maintainer:
  name: fuziontech
  type: unknown
---

# Posthog Node

## Overview
PostHog Node analytics and feature flag client.

## When to use
- You are working on a npm project and need: PostHog Node analytics and feature flag client.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install posthog-node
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
- Latest stable recorded at creation: 6.9.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists posthog-node version 6.9.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/posthog-node | 2026-12-12 |
| `ev-002` | Demand evidence: 24,501,014 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/posthog-node | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
