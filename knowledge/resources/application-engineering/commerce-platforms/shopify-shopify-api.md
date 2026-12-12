---
schema_version: "2.0.0"
id: "tech:shopify-shopify-api"
record_revision: 2
kind: "library"
name: "Shopify API"
aliases: []
summary: "Shopify API library for app authentication and GraphQL Admin."
primary_category: "application-engineering"
subcategory: "commerce-platforms"
tags: ["open-source"]
external_ids: {npm_package: "@shopify/shopify-api", github_repo: "Shopify/shopify-app-js"}
links:
  official_site: "https://github.com/Shopify/shopify-app-js/tree/main/packages/apps/shopify-api"
  documentation: null
  repository: "https://github.com/Shopify/shopify-app-js"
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
  note: "Listed on the npm registry at version 15.1.4 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "15.1.4", lts: null, tracked_majors: []}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Shopify API library for app authentication and GraphQL Admin."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships: []
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @shopify/shopify-api version 15.1.4 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@shopify%2fshopify-api", "source_tier": "tier2_registry_advisory", "version_scope": "15.1.4", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 1,104,352 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@shopify/shopify-api", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms @shopify/shopify-api module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40shopify%2Fshopify-api","source_tier":"tier2_registry_advisory","version_scope":"15.1.4","observed_at":"2026-12-12"}
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@shopify/shopify-api"
  install_command: "npm install @shopify/shopify-api"
  module_formats: ["esm", "cjs"]
---

# Shopify API

## Overview
Shopify API library for app authentication and GraphQL Admin.

## When to use
- You are working on a npm project and need: Shopify API library for app authentication and GraphQL Admin.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @shopify/shopify-api
```

## Configuration and usage
See the upstream documentation at https://github.com/Shopify/shopify-app-js/tree/main/packages/apps/shopify-api; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 15.1.4 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @shopify/shopify-api version 15.1.4 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@shopify%2fshopify-api | 2026-12-12 |
| `ev-002` | Demand evidence: 1,104,352 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@shopify/shopify-api | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
