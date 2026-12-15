---
schema_version: "2.0.0"
id: "tech:paypal-paypal-server-sdk"
record_revision: 3
kind: "library"
name: "@paypal/paypal-server-sdk"
aliases: []
summary: "PayPal's SDK for interacting with the REST APIs."
primary_category: "application-engineering"
subcategory: "commerce-platforms"
tags: ["open-source"]
external_ids: {npm_package: "@paypal/paypal-server-sdk", github_repo: "paypal/PayPal-TypeScript-Server-SDK"}
links:
  official_site: null
  documentation: "https://github.com/paypal/PayPal-TypeScript-Server-SDK/blob/HEAD/README.md"
  repository: "https://github.com/paypal/PayPal-TypeScript-Server-SDK"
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
  note: "Listed on the npm registry at version 2.5.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "2.5.0", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2024-09-09"}, {major: "1", status: "unknown", released_at: "2025-03-24"}, {major: "2", status: "current", released_at: "2025-11-10"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: PayPal's SDK for interacting with the REST APIs."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:paypal", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both are PayPal server SDKs for Node.js backends, with this TypeScript SDK providing Orders, Payments and Subscriptions controllers for the PayPal REST APIs per the evidence and the PayPal catalog record describing a server SDK library…", "status": "verified", "evidence_ids": ["ev-003"]}
  - target_id: tech:tslib
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The TypeScript PayPal Server SDK serves Node.js backends through Orders, Payments and Subscriptions controllers."
    status: "verified"
    evidence_ids: ["ev-003"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official PayPal-TypeScript-Server-SDK LICENSE file states the PayPal Server SDK is released under the license in that file.", source_url: "https://github.com/paypal/PayPal-TypeScript-Server-SDK/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official paypal/PayPal-TypeScript-Server-SDK release tag 2.5.0 confirms version 2.5.0 of @paypal/paypal-server-sdk.", source_url: "https://github.com/paypal/PayPal-TypeScript-Server-SDK/releases/tag/2.5.0", source_tier: "tier1_official_primary", version_scope: "2.5.0", observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "alternative_to tie to tech:paypal documented: Both are PayPal server SDKs for Node.js backends, with this TypeScript SDK providing Orders, Payments and Subscriptions controllers for the PayPal REST APIs per the evidence and the PayPal catalog record…", "source_url": "https://github.com/paypal/PayPal-TypeScript-Server-SDK", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official package manifest at tag 2.5.0 declares main entry dist/cjs/index.js and module entry dist/esm/index.js.", source_url: "https://github.com/paypal/PayPal-TypeScript-Server-SDK/blob/2.5.0/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official package manifest at tag 2.5.0 declares @paypal/paypal-server-sdk version 2.5.0 under the MIT license."
    source_url: "https://github.com/paypal/PayPal-TypeScript-Server-SDK/blob/2.5.0/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "2.5.0"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official package manifest at tag 2.5.0 lists tslib among the dependencies of @paypal/paypal-server-sdk."
    source_url: "https://github.com/paypal/PayPal-TypeScript-Server-SDK/blob/2.5.0/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "2.5.0"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@paypal/paypal-server-sdk"
  install_command: "npm install @paypal/paypal-server-sdk"
  module_formats: ["esm", "cjs"]
maintainer:
  name: sdk-integrations-npm
  type: unknown
---

# @paypal/paypal-server-sdk

## Overview
PayPal's SDK for interacting with the REST APIs.

## When to use
- You are working on a npm project and need: PayPal's SDK for interacting with the REST APIs.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @paypal/paypal-server-sdk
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
- Latest stable recorded at creation: 2.5.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @paypal/paypal-server-sdk version 2.5.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@paypal%2fpaypal-server-sdk | 2026-12-12 |
| `ev-002` | Demand evidence: 197,615 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@paypal%2Fpaypal-server-sdk | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
