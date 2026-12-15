---
schema_version: "2.0.0"
id: "tech:segment-analytics-next"
record_revision: 3
kind: "library"
name: "Analytics Next"
aliases: []
summary: "Segment Analytics Next browser tracking library."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {npm_package: "@segment/analytics-next", github_repo: "segmentio/analytics-next"}
links:
  official_site: null
  documentation: "https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/website/javascript"
  repository: "https://github.com/segmentio/analytics-next"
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
  note: "Listed on the npm registry at version 1.84.4 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.84.4", lts: null, tracked_majors: [{major: "1", status: "current", released_at: "2021-02-09"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Segment Analytics Next browser tracking library."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:js-cookie
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:node-fetch
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:tslib
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official @segment/analytics-next package.json declares the MIT license.", source_url: "https://raw.githubusercontent.com/segmentio/analytics-next/HEAD/packages/browser/package.json", source_tier: "tier1_official_primary", version_scope: "1.84.4", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official segmentio/analytics-next repository presents the monorepo for Segment JavaScript and TypeScript SDKs including @segment/analytics-next for web browsers.", source_url: "https://github.com/segmentio/analytics-next", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official @segment/analytics-next package.json declares main ./dist/cjs/index.js and module ./dist/pkg/index.js.", source_url: "https://raw.githubusercontent.com/segmentio/analytics-next/HEAD/packages/browser/package.json", source_tier: "tier1_official_primary", version_scope: "1.84.4", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official segmentio/analytics-next repository is the project repository for @segment/analytics-next."
    source_url: "https://github.com/segmentio/analytics-next"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official @segment/analytics-next packages/browser/package.json lists js-cookie ^3.0.7 as a dependency."
    source_url: "https://raw.githubusercontent.com/segmentio/analytics-next/HEAD/packages/browser/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "1.84.4"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official @segment/analytics-next packages/browser/package.json lists node-fetch ^2.6.7 as a dependency."
    source_url: "https://raw.githubusercontent.com/segmentio/analytics-next/HEAD/packages/browser/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "1.84.4"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official @segment/analytics-next packages/browser/package.json lists tslib ^2.4.1 as a dependency."
    source_url: "https://raw.githubusercontent.com/segmentio/analytics-next/HEAD/packages/browser/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "1.84.4"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@segment/analytics-next"
  install_command: "npm install @segment/analytics-next"
  module_formats: ["esm", "cjs"]
maintainer:
  name: twilio-supply-chain
  type: unknown
---

# Analytics Next

## Overview
Segment Analytics Next browser tracking library.

## When to use
- You are working on a npm project and need: Segment Analytics Next browser tracking library.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @segment/analytics-next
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
- Latest stable recorded at creation: 1.84.4 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official @segment/analytics-next package.json declares the MIT license. | https://raw.githubusercontent.com/segmentio/analytics-next/HEAD/packages/browser/package.json | 2026-12-15 |
| `ev-002` | Official segmentio/analytics-next repository presents the monorepo for Segment JavaScript and TypeScript SDKs including @segment/analytics-next for web browsers. | https://github.com/segmentio/analytics-next | 2026-12-15 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
