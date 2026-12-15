---
schema_version: "2.0.0"
id: "tech:paypal-react-paypal-js"
record_revision: 3
kind: "library"
name: "React PayPal JS"
aliases: []
summary: "React PayPal JS components for Checkout buttons."
primary_category: "application-engineering"
subcategory: "commerce-platforms"
tags: ["open-source"]
external_ids: {npm_package: "@paypal/react-paypal-js", github_repo: "paypal/paypal-js"}
links:
  official_site: "https://paypal.github.io/paypal-js/web-sdk-v6-react-storybook/"
  documentation: https://paypal.github.io/paypal-js/
  repository: "https://github.com/paypal/paypal-js"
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
  note: "Listed on the npm registry at version 10.6.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"10.6.2","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2020-10-09"},{"major":"2","status":"eol","released_at":"2020-10-30","snapshot_path":"knowledge/versions/tech-paypal-react-paypal-js/2.md","migration_url":"https://registry.npmjs.org/%40paypal%2Freact-paypal-js"},{"major":"3","status":"eol","released_at":"2020-11-13","snapshot_path":"knowledge/versions/tech-paypal-react-paypal-js/3.md","migration_url":"https://registry.npmjs.org/%40paypal%2Freact-paypal-js"},{"major":"4","status":"eol","released_at":"2021-01-19","snapshot_path":"knowledge/versions/tech-paypal-react-paypal-js/4.md","migration_url":"https://registry.npmjs.org/%40paypal%2Freact-paypal-js"},{"major":"5","status":"eol","released_at":"2021-03-11","snapshot_path":"knowledge/versions/tech-paypal-react-paypal-js/5.md","migration_url":"https://registry.npmjs.org/%40paypal%2Freact-paypal-js"},{"major":"6","status":"eol","released_at":"2021-04-12","snapshot_path":"knowledge/versions/tech-paypal-react-paypal-js/6.md","migration_url":"https://registry.npmjs.org/%40paypal%2Freact-paypal-js"},{"major":"7","status":"eol","released_at":"2021-06-04","snapshot_path":"knowledge/versions/tech-paypal-react-paypal-js/7.md","migration_url":"https://registry.npmjs.org/%40paypal%2Freact-paypal-js"},{"major":"8","status":"unknown","released_at":"2023-06-12"},{"major":"9","status":"unknown","released_at":"2026-02-26"},{"major":"10","status":"current","released_at":"2026-06-04"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: React PayPal JS components for Checkout buttons."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:react
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: "tech:paypal"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "react-paypal-js provides React components for the PayPal JS SDK, while PayPal server SDKs create and capture the orders those components check out."
    status: "conditional"
    evidence_ids: ["ev-003"]
  - target_id: "tech:stripe-react-stripe-js"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both provide React payment components for hosted checkout; react-paypal-js targets PayPal checkout while Stripe React components target Payment Element flows."
    status: "conditional"
    evidence_ids: ["ev-004"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official paypal/paypal-js release @paypal/react-paypal-js@10.6.2 confirms latest stable version 10.6.2.", source_url: "https://github.com/paypal/paypal-js/releases/tag/%40paypal%2Freact-paypal-js%4010.6.2", source_tier: "tier1_official_primary", version_scope: "10.6.2", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official paypal/paypal-js LICENSE states Apache License Version 2.0 terms.", source_url: "https://raw.githubusercontent.com/paypal/paypal-js/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official packages/react-paypal-js README describes react-paypal-js as React components for the PayPal JS SDK.", source_url: "https://raw.githubusercontent.com/paypal/paypal-js/HEAD/packages/react-paypal-js/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official paypal/paypal-js repository contains the @paypal/react-paypal-js source code."
    source_url: "https://github.com/paypal/paypal-js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official paypal/paypal-js releases page publishes the 10.x release history."
    source_url: "https://github.com/paypal/paypal-js/releases"
    source_tier: "tier1_official_primary"
    version_scope: "10.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official packages/react-paypal-js/package.json at HEAD lists @paypal/react-paypal-js version 10.6.2 with peerDependencies react ^16.8.0 || ^17 || ^18 || ^19."
    source_url: "https://raw.githubusercontent.com/paypal/paypal-js/HEAD/packages/react-paypal-js/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "10.6.2"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official documentation for @paypal/react-paypal-js is published at https://paypal.github.io/paypal-js/."
    source_url: "https://paypal.github.io/paypal-js/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@paypal/react-paypal-js"
  install_command: "npm install @paypal/react-paypal-js"
  module_formats: ["esm", "cjs"]
maintainer:
  name: sdk-integrations-npm
  type: unknown
---

# React PayPal JS

## Overview
React PayPal JS components for Checkout buttons.

## When to use
- You are working on a npm project and need: React PayPal JS components for Checkout buttons.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @paypal/react-paypal-js
```

## Configuration and usage
See the upstream documentation at https://paypal.github.io/paypal-js/web-sdk-v6-react-storybook/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 10.6.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @paypal/react-paypal-js version 10.6.2 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/@paypal%2freact-paypal-js | 2026-12-12 |
| `ev-002` | Demand evidence: 724,024 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@paypal/react-paypal-js | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
