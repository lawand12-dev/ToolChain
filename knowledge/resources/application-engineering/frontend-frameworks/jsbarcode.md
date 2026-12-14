---
schema_version: "2.0.0"
id: "tech:jsbarcode"
record_revision: 2
kind: "library"
name: "Jsbarcode"
aliases: []
summary: "JsBarcode barcode generator for web applications."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "jsbarcode", github_repo: "lindell/JsBarcode"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/lindell/JsBarcode"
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
  note: "Listed on the npm registry at version 3.12.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.12.3","lts":null,"tracked_majors":[{"major":"2","status":"eol","released_at":"2016-02-24"},{"major":"3","status":"current","released_at":"2016-04-30"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: JsBarcode barcode generator for web applications."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:nodejs
    relation: works_with
    status: verified
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists jsbarcode version 3.12.3 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/jsbarcode", "source_tier": "tier2_registry_advisory", "version_scope": "3.12.3", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 2,772,644 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/jsbarcode", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms jsbarcode module formats cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/jsbarcode","source_tier":"tier2_registry_advisory","version_scope":"3.12.3","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:jsbarcode: maintainer.name, maintainer.type (source: https://registry.npmjs.org/jsbarcode).'
    source_url: https://registry.npmjs.org/jsbarcode
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:nodejs for tech:jsbarcode: README intro: "works in browsers and with Node.js" (source: https://raw.githubusercontent.com/lindell/JsBarcode/HEAD/README.md).'
    source_url: https://raw.githubusercontent.com/lindell/JsBarcode/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/jsbarcode). npm time: major 2 last published 2016-03-30; major 4 first published 2019-01-20; zero publishes since'
    source_url: https://registry.npmjs.org/jsbarcode
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "jsbarcode"
  install_command: "npm install jsbarcode"
  module_formats: ["cjs"]
maintainer:
  name: lindell
  type: unknown
---

# Jsbarcode

## Overview
JsBarcode barcode generator for web applications.

## When to use
- You are working on a npm project and need: JsBarcode barcode generator for web applications.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install jsbarcode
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
- Latest stable recorded at creation: 3.12.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists jsbarcode version 3.12.3 under license MIT (accessed 2026-12-12). | registry.npmjs.org/jsbarcode | 2026-12-12 |
| `ev-002` | Demand evidence: 2,772,644 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/jsbarcode | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
