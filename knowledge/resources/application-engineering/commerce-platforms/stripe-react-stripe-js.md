---
schema_version: "2.0.0"
id: "tech:stripe-react-stripe-js"
record_revision: 3
kind: "library"
name: "React Stripe.js"
aliases: []
summary: "React Stripe.js components for Payment Element flows."
primary_category: "application-engineering"
subcategory: "commerce-platforms"
tags: ["open-source"]
external_ids: {npm_package: "@stripe/react-stripe-js", github_repo: "stripe/react-stripe-js"}
links:
  official_site: null
  documentation: https://stripe.com/docs/stripe-js/react
  repository: "https://github.com/stripe/react-stripe-js"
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
  note: "Listed on the npm registry at version 8.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"8.0.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2020-02-19"},{"major":"2","status":"unknown","released_at":"2023-03-13"},{"major":"3","status":"unknown","released_at":"2024-11-19"},{"major":"4","status":"unknown","released_at":"2025-09-02"},{"major":"5","status":"unknown","released_at":"2025-10-01"},{"major":"6","status":"unknown","released_at":"2026-03-26"},{"major":"7","status":"unknown","released_at":"2026-10-01"},{"major":"8","status":"current","released_at":"2026-12-03"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: React Stripe.js components for Payment Element flows."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:react
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:stripe-stripe-js
    relation: requires
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: "tech:typescript"
    relation: "integrates_with"
    source_version_range: null
    target_version_range: null
    conditions: "The @stripe/react-stripe-js package.json ships TypeScript types at dist/react-stripe.d.ts."
    status: "verified"
    evidence_ids: ["ev-003"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official stripe/react-stripe-js LICENSE file contains the MIT License text.", source_url: "https://raw.githubusercontent.com/stripe/react-stripe-js/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official stripe/react-stripe-js release v8.0.0 is the @stripe/react-stripe-js 8.0.0 release recorded for this package.", source_url: "https://github.com/stripe/react-stripe-js/releases/tag/v8.0.0", source_tier: "tier1_official_primary", version_scope: "8.0.0", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official package.json at tag v8.0.0 sets name @stripe/react-stripe-js, version 8.0.0, license MIT, main dist/react-stripe.js, module dist/react-stripe.esm.mjs and types dist/react-stripe.d.ts.", source_url: "https://raw.githubusercontent.com/stripe/react-stripe-js/v8.0.0/package.json", source_tier: "tier1_official_primary", version_scope: "8.0.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official React Stripe.js README presents React components for Stripe.js and Elements and states the minimum supported React version is v16.8."
    source_url: "https://raw.githubusercontent.com/stripe/react-stripe-js/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Stripe React Stripe.js documentation is published at docs.stripe.com/sdks/stripejs-react."
    source_url: "https://docs.stripe.com/sdks/stripejs-react"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official package.json at tag v8.0.0 lists react >=16.8.0 <20.0.0 as a peer dependency of @stripe/react-stripe-js."
    source_url: "https://raw.githubusercontent.com/stripe/react-stripe-js/v8.0.0/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "8.0.0"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official package.json at tag v8.0.0 lists @stripe/stripe-js >=10.3.0 <11.0.0 as a peer dependency."
    source_url: "https://raw.githubusercontent.com/stripe/react-stripe-js/v8.0.0/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "8.0.0"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official stripe/react-stripe-js releases page lists the 8.x release history for this package."
    source_url: "https://github.com/stripe/react-stripe-js/releases"
    source_tier: "tier1_official_primary"
    version_scope: "8.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@stripe/react-stripe-js"
  install_command: "npm install @stripe/react-stripe-js"
  module_formats: ["esm", "cjs"]
maintainer:
  name: rado-stripe
  type: unknown
---

# React Stripe.js

## Overview
React Stripe.js components for Payment Element flows.

## When to use
- You are working on a npm project and need: React Stripe.js components for Payment Element flows.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @stripe/react-stripe-js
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
- Latest stable recorded at creation: 8.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @stripe/react-stripe-js version 8.0.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@stripe%2freact-stripe-js | 2026-12-12 |
| `ev-002` | Demand evidence: 14,704,847 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@stripe/react-stripe-js | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
