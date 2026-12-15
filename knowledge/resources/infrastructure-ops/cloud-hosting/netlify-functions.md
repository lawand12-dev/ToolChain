---
schema_version: "2.0.0"
id: "tech:netlify-functions"
record_revision: 3
kind: "library"
name: "@netlify/functions"
aliases: []
summary: "TypeScript utilities for interacting with Netlify Functions."
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["open-source"]
external_ids: {npm_package: "@netlify/functions", github_repo: "netlify/primitives"}
links:
  official_site: null
  documentation: https://github.com/netlify/primitives/blob/HEAD/packages/functions/prod/README.md
  repository: https://github.com/netlify/primitives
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
  note: "Listed on the npm registry at version 7.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"7.0.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2021-02-22"},{"major":"1","status":"eol","released_at":"2022-02-15","snapshot_path":"knowledge/versions/tech-netlify-functions/1.md","migration_url":"https://registry.npmjs.org/%40netlify%2Ffunctions"},{"major":"2","status":"unknown","released_at":"2023-08-22"},{"major":"3","status":"unknown","released_at":"2024-12-19"},{"major":"4","status":"unknown","released_at":"2025-05-28"},{"major":"5","status":"unknown","released_at":"2025-10-14"},{"major":"6","status":"unknown","released_at":"2026-08-18"},{"major":"7","status":"current","released_at":"2026-12-10"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: TypeScript utilities for interacting with Netlify Functions."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:netlify", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "The repository describes JavaScript and TypeScript utilities for Netlify Functions and refers readers to the Netlify Functions documentation.", "status": "verified", "evidence_ids": ["ev-003"]}
  - target_id: "tech:aws-lambda"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Netlify Functions and AWS Lambda both run event-driven serverless functions, with Netlify Functions integrated into Netlify's deployment platform."
    status: "conditional"
    evidence_ids: ["ev-007", "ev-001"]
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Netlify Functions are JavaScript and TypeScript utilities, so they run in Node.js-based Netlify projects."
    status: "conditional"
    evidence_ids: ["ev-008", "ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official @netlify/functions package.json in netlify/primitives lists version 7.0.0 under the MIT license.", source_url: "https://raw.githubusercontent.com/netlify/primitives/HEAD/packages/functions/prod/package.json", source_tier: "tier1_official_primary", version_scope: "7.0.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official @netlify/functions LICENSE file in netlify/primitives states the MIT license terms.", source_url: "https://raw.githubusercontent.com/netlify/primitives/HEAD/packages/functions/prod/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "integrates_with tie to tech:netlify documented: The repository describes JavaScript and TypeScript utilities for Netlify Functions and refers readers to the Netlify Functions documentation.", "source_url": "https://github.com/netlify/functions", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official netlify/primitives repository is the canonical source repository for @netlify/functions, per the package manifest repository field.", source_url: "https://github.com/netlify/primitives", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official @netlify/functions README in netlify/primitives describes the package as JavaScript and TypeScript utilities for Netlify Functions."
    source_url: "https://github.com/netlify/primitives/blob/HEAD/packages/functions/prod/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official netlify/primitives releases page publishes the repository release history."
    source_url: "https://github.com/netlify/primitives/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official AWS Lambda site presents Lambda as a serverless compute service that runs code in response to events."
    source_url: "https://aws.amazon.com/lambda/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Node.js site presents Node.js as an open-source, cross-platform JavaScript runtime."
    source_url: "https://nodejs.org"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@netlify/functions"
  install_command: "npm install @netlify/functions"
  module_formats: ["esm", "cjs"]
maintainer:
  name: netlify-bot
  type: unknown
---

# @netlify/functions

## Overview
TypeScript utilities for interacting with Netlify Functions.

## When to use
- You are working on a npm project and need: TypeScript utilities for interacting with Netlify Functions.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @netlify/functions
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
- Latest stable recorded at creation: 7.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @netlify/functions version 7.0.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@netlify%2ffunctions | 2026-12-12 |
| `ev-002` | Demand evidence: 1,248,484 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@netlify%2Ffunctions | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
