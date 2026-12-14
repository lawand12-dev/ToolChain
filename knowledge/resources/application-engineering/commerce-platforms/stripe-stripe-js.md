---
schema_version: "2.0.0"
id: "tech:stripe-stripe-js"
record_revision: 2
kind: "library"
name: "Stripe.js"
aliases: []
summary: "Stripe.js loader for Stripe payment elements in the browser."
primary_category: "application-engineering"
subcategory: "commerce-platforms"
tags: ["open-source"]
external_ids: {npm_package: "@stripe/stripe-js", github_repo: "stripe/stripe-js"}
links:
  official_site: "https://stripe.com/docs/js"
  documentation: null
  repository: "https://github.com/stripe/stripe-js"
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
  note: "Listed on the npm registry at version 10.5.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"10.5.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2020-02-19"},{"major":"2","status":"unknown","released_at":"2023-08-07"},{"major":"3","status":"unknown","released_at":"2024-02-12"},{"major":"4","status":"unknown","released_at":"2024-06-17"},{"major":"5","status":"unknown","released_at":"2024-11-18"},{"major":"6","status":"unknown","released_at":"2025-03-10"},{"major":"7","status":"unknown","released_at":"2025-04-01"},{"major":"8","status":"unknown","released_at":"2025-10-01"},{"major":"9","status":"unknown","released_at":"2026-03-26"},{"major":"10","status":"current","released_at":"2026-10-01"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Stripe.js loader for Stripe payment elements in the browser."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:typescript
    relation: works_with
    status: conditional
    evidence_ids: ["ev-006"]
  - target_id: tech:nodejs
    relation: requires
    status: conditional
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @stripe/stripe-js version 10.5.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@stripe%2fstripe-js", "source_tier": "tier2_registry_advisory", "version_scope": "10.5.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 22,077,585 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@stripe/stripe-js", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms @stripe/stripe-js module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40stripe%2Fstripe-js","source_tier":"tier2_registry_advisory","version_scope":"10.5.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:stripe-stripe-js: maintainer.name, maintainer.type (source: https://registry.npmjs.org/%40stripe%2Fstripe-js).'
    source_url: https://registry.npmjs.org/%40stripe%2Fstripe-js
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/%40stripe%2Fstripe-js). npm time: major 1 last published 2023-07-31; major 5 first published 2024-11-18; zero publishes since'
    source_url: https://registry.npmjs.org/%40stripe%2Fstripe-js
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:typescript for tech:stripe-stripe-js: README: ''Updates for this package only impact tooling around the `loadStripe` helper itself and the TypeScript type definitions provided for Stripe.js.'' (source:…'
    source_url: https://raw.githubusercontent.com/stripe/stripe-js/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:nodejs for tech:stripe-stripe-js: README heading ''# Stripe.js as a CommonJS module or ES module'' + Minimum requirements bullet: ''Node.js: v12.16'' (source:…'
    source_url: https://raw.githubusercontent.com/stripe/stripe-js/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@stripe/stripe-js"
  install_command: "npm install @stripe/stripe-js"
  module_formats: ["esm", "cjs"]
maintainer:
  name: rado-stripe
  type: unknown
---

# Stripe.js

## Overview
Stripe.js loader for Stripe payment elements in the browser.

## When to use
- You are working on a npm project and need: Stripe.js loader for Stripe payment elements in the browser.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @stripe/stripe-js
```

## Configuration and usage
See the upstream documentation at https://stripe.com/docs/js; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 10.5.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @stripe/stripe-js version 10.5.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@stripe%2fstripe-js | 2026-12-12 |
| `ev-002` | Demand evidence: 22,077,585 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@stripe/stripe-js | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
