---
schema_version: "2.0.0"
id: "tech:braintree-web"
record_revision: 3
kind: "library"
name: "Braintree Web"
aliases: []
summary: "Braintree Web library for client-side payment processing."
primary_category: "application-engineering"
subcategory: "commerce-platforms"
tags: ["open-source"]
external_ids: {npm_package: "braintree-web", github_repo: "braintree/braintree-web"}
links:
  official_site: null
  documentation: https://developer.paypal.com/braintree/docs/start/hello-client/javascript/v3
  repository: "https://github.com/braintree/braintree-web"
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
  note: "Listed on the npm registry at version 3.148.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.148.0","lts":null,"tracked_majors":[{"major":"2","status":"eol","released_at":"2014-11-14"},{"major":"3","status":"current","released_at":"2016-08-10"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Braintree Web library for client-side payment processing."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:braintree
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: "tech:stripe-stripe-js"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Braintree Web and Stripe.js both provide client-side payment integration in browsers, with Braintree operated by PayPal and Stripe.js operated by Stripe."
    status: "conditional"
    evidence_ids: ["ev-008"]
  - target_id: "tech:adyen-adyen-web"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Braintree Web and Adyen Web both provide client-side payment components for online checkout, from different payment providers."
    status: "conditional"
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official braintree/braintree-web LICENSE file states the MIT license terms for Braintree Web.", source_url: "https://raw.githubusercontent.com/braintree/braintree-web/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official braintree/braintree-web README presents the Braintree Web project.", source_url: "https://raw.githubusercontent.com/braintree/braintree-web/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official braintree/braintree-web release v3.148.0 confirms Braintree Web version 3.148.0.", source_url: "https://github.com/braintree/braintree-web/releases/tag/v3.148.0", source_tier: "tier1_official_primary", version_scope: "3.148.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official braintree/braintree-web repository contains the Braintree Web source code and project files."
    source_url: "https://github.com/braintree/braintree-web"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "The official Braintree Web documentation site presents Braintree Web."
    source_url: "https://developer.paypal.com/braintree/docs/start/hello-client/javascript/v3"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official braintree/braintree-web README describes braintree-web as the client-side component for integrating Braintree payments."
    source_url: "https://raw.githubusercontent.com/braintree/braintree-web/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official braintree/braintree-web releases page lists versioned releases of Braintree Web."
    source_url: "https://github.com/braintree/braintree-web/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official stripe/stripe-js repository presents Stripe.js."
    source_url: "https://github.com/stripe/stripe-js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official Adyen/adyen-web repository presents Adyen Web."
    source_url: "https://github.com/Adyen/adyen-web"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "braintree-web"
  install_command: "npm install braintree-web"
  module_formats: ["cjs"]
maintainer:
  name: braintree
  type: unknown
---

# Braintree Web

## Overview
Braintree Web library for client-side payment processing.

## When to use
- You are working on a npm project and need: Braintree Web library for client-side payment processing.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install braintree-web
```

## Configuration and usage
See the upstream documentation at https://github.com/braintree/braintree-web; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.148.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists braintree-web version 3.148.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/braintree-web | 2026-12-12 |
| `ev-002` | Demand evidence: 1,380,627 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/braintree-web | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
