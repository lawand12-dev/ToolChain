---
schema_version: "2.0.0"
id: "tech:adyen-adyen-web"
record_revision: 3
kind: "library"
name: "Adyen Web"
aliases: []
summary: "Adyen Web Drop-in and components for web payments."
primary_category: "application-engineering"
subcategory: "commerce-platforms"
tags: ["open-source"]
external_ids: {npm_package: "@adyen/adyen-web", github_repo: "Adyen/adyen-web"}
links:
  official_site: "https://docs.adyen.com/checkout"
  documentation: https://docs.adyen.com/online-payments
  repository: "https://github.com/Adyen/adyen-web"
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
  note: "Listed on the npm registry at version 6.50.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "6.50.0", lts: null, tracked_majors: [{"major": "6", "status": "current", "released_at": "2024-07-24"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Adyen Web Drop-in and components for web payments."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:classnames
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:preact
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: "tech:stripe-stripe-js"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Adyen Web and Stripe.js both provide hosted payment checkout UI; Adyen Web offers Drop-in and Components while Stripe.js loads Stripe Elements."
    status: "conditional"
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official Adyen/adyen-web LICENSE file contains the MIT License text for Adyen Web.", source_url: "https://raw.githubusercontent.com/Adyen/adyen-web/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official Adyen/adyen-web release v6.50.0 is the @adyen/adyen-web 6.50.0 release recorded for this package.", source_url: "https://github.com/Adyen/adyen-web/releases/tag/v6.50.0", source_tier: "tier1_official_primary", version_scope: "6.50.0", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official Adyen/adyen-web releases page lists the 6.x release history for this package.", source_url: "https://github.com/Adyen/adyen-web/releases", source_tier: "tier1_official_primary", version_scope: "6.x", observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official packages/lib/package.json at tag v6.50.0 sets name @adyen/adyen-web, version 6.50.0, license MIT, type module, main dist/cjs/index.cjs and module dist/es-legacy/index.js.", source_url: "https://raw.githubusercontent.com/Adyen/adyen-web/v6.50.0/packages/lib/package.json", source_tier: "tier1_official_primary", version_scope: "6.50.0", observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official Adyen Web README describes building blocks to create a checkout experience, via Web Drop-in or Web Components, for the shopper payment method of choice."
    source_url: "https://raw.githubusercontent.com/Adyen/adyen-web/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official packages/lib/package.json at tag v6.50.0 lists classnames 2.5.1 as a dependency of @adyen/adyen-web."
    source_url: "https://raw.githubusercontent.com/Adyen/adyen-web/v6.50.0/packages/lib/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "6.50.0"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official packages/lib/package.json at tag v6.50.0 lists preact 10.29.8 as a dependency of @adyen/adyen-web."
    source_url: "https://raw.githubusercontent.com/Adyen/adyen-web/v6.50.0/packages/lib/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "6.50.0"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Adyen online payments documentation is published at docs.adyen.com/online-payments."
    source_url: "https://docs.adyen.com/online-payments"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official stripe/stripe-js repository describes the package for importing Stripe.js as a CommonJS or ES module."
    source_url: "https://github.com/stripe/stripe-js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@adyen/adyen-web"
  install_command: "npm install @adyen/adyen-web"
  module_formats: ["esm", "cjs"]
maintainer:
  name: adyencom
  type: unknown
---

# Adyen Web

## Overview
Adyen Web Drop-in and components for web payments.

## When to use
- You are working on a npm project and need: Adyen Web Drop-in and components for web payments.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @adyen/adyen-web
```

## Configuration and usage
See the upstream documentation at https://docs.adyen.com/checkout; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 6.50.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @adyen/adyen-web version 6.50.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@adyen%2fadyen-web | 2026-12-12 |
| `ev-002` | Demand evidence: 920,213 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@adyen/adyen-web | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
