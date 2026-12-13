---
schema_version: "2.0.0"
id: "tech:adyen-adyen-web"
record_revision: 2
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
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
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @adyen/adyen-web version 6.50.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@adyen%2fadyen-web", "source_tier": "tier2_registry_advisory", "version_scope": "6.50.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 920,213 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@adyen/adyen-web", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "Tracked majors (6) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://registry.npmjs.org/%40adyen%2Fadyen-web", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-004","claim":"npm registry confirms @adyen/adyen-web module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40adyen%2Fadyen-web","source_tier":"tier2_registry_advisory","version_scope":"6.50.0","observed_at":"2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:adyen-adyen-web: maintainer.name, maintainer.type (source: https://registry.npmjs.org/%40adyen%2Fadyen-web).'
    source_url: https://registry.npmjs.org/%40adyen%2Fadyen-web
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:classnames for tech:adyen-adyen-web: npm registry dependencies of @adyen/adyen-web@6.50.0: 2.5.1 (source: https://registry.npmjs.org/%40adyen%2Fadyen-web).'
    source_url: https://registry.npmjs.org/%40adyen%2Fadyen-web
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:preact for tech:adyen-adyen-web: npm registry dependencies of @adyen/adyen-web@6.50.0: 10.29.8 (source: https://registry.npmjs.org/%40adyen%2Fadyen-web).'
    source_url: https://registry.npmjs.org/%40adyen%2Fadyen-web
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: registry draft applied to tech:adyen-adyen-web: links.documentation (source: https://github.com/Adyen/adyen-web).'
    source_url: https://github.com/Adyen/adyen-web
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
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
