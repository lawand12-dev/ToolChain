---
schema_version: "2.0.0"
id: "tech:razorpay"
record_revision: 2
kind: "library"
name: "Razorpay Node SDK"
aliases: []
summary: The Razorpay Node SDK is the official Node.js library for the Razorpay API.
primary_category: "application-engineering"
subcategory: "commerce-platforms"
tags: ["open-source"]
external_ids: {npm_package: "razorpay", github_repo: "razorpay/razorpay-node"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/razorpay/razorpay-node"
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
  note: "Listed on the npm registry at version 2.9.8 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2.9.8","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2016-09-27"},{"major":"1","status":"unknown","released_at":"2016-10-13"},{"major":"2","status":"current","released_at":"2018-06-14"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Official Node SDK for Razorpay API."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:axios
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists razorpay version 2.9.8 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/razorpay", "source_tier": "tier2_registry_advisory", "version_scope": "2.9.8", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 448,284 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/razorpay", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms razorpay module formats cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/razorpay","source_tier":"tier2_registry_advisory","version_scope":"2.9.8","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:razorpay: maintainer.name, maintainer.type (source: https://registry.npmjs.org/razorpay).'
    source_url: https://registry.npmjs.org/razorpay
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:axios for tech:razorpay: npm registry dependencies of razorpay@2.9.8: ^1.18.1 (source: https://registry.npmjs.org/razorpay).'
    source_url: https://registry.npmjs.org/razorpay
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/razorpay). npm time: major 0 last published 2016-09-28; major 2 first published 2018-06-14; zero publishes since'
    source_url: https://registry.npmjs.org/razorpay
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/razorpay/razorpay-node). README: ''Razorpay Node SDK'' ''Official nodejs library for Razorpay API.'''
    source_url: https://github.com/razorpay/razorpay-node
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "razorpay"
  install_command: "npm install razorpay"
  module_formats: ["cjs"]
maintainer:
  name: razorpay-dev
  type: unknown
---

# Razorpay Node SDK

## Overview
Official Node SDK for Razorpay API.

## When to use
- You are working on a npm project and need: Official Node SDK for Razorpay API.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install razorpay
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
- Latest stable recorded at creation: 2.9.8 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists razorpay version 2.9.8 under license MIT (accessed 2026-12-12). | registry.npmjs.org/razorpay | 2026-12-12 |
| `ev-002` | Demand evidence: 448,284 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/razorpay | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
