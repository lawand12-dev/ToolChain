---
schema_version: "2.0.0"
id: "tech:libphonenumber-js"
record_revision: 2
kind: "library"
name: "Libphonenumber.js"
aliases: []
summary: "Libphonenumber-js phone number parsing and formatting library."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {npm_package: "libphonenumber-js"}
links:
  official_site: null
  documentation: https://gitlab.com/catamphetamine/libphonenumber-js#readme
  repository: null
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
  note: "Listed on the npm registry at version 1.13.18 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.13.18", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2016-11-23"}, {major: "1", status: "current", released_at: "2018-01-21"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Libphonenumber-js phone number parsing and formatting library."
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
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists libphonenumber-js version 1.13.18 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/libphonenumber-js", "source_tier": "tier2_registry_advisory", "version_scope": "1.13.18", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 49,845,695 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/libphonenumber-js", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms libphonenumber-js module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/libphonenumber-js","source_tier":"tier2_registry_advisory","version_scope":"1.13.18","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:libphonenumber-js: maintainer.name, maintainer.type, links.documentation (source: https://registry.npmjs.org/libphonenumber-js).'
    source_url: https://registry.npmjs.org/libphonenumber-js
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:typescript for tech:libphonenumber-js: README heading ''# libphonenumber-js'' + ''A simpler and smaller rewrite of Google Android''s [`libphonenumber`] library in javascript/typescript.'' (JavaScript has no…'
    source_url: https://raw.githubusercontent.com/catamphetamine/libphonenumber-js/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "libphonenumber-js"
  install_command: "npm install libphonenumber-js"
  module_formats: ["esm", "cjs"]
maintainer:
  name: catamphetamine
  type: unknown
---

# Libphonenumber.js

## Overview
Libphonenumber-js phone number parsing and formatting library.

## When to use
- You are working on a npm project and need: Libphonenumber-js phone number parsing and formatting library.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install libphonenumber-js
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
- Latest stable recorded at creation: 1.13.18 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists libphonenumber-js version 1.13.18 under license MIT (accessed 2026-12-12). | registry.npmjs.org/libphonenumber-js | 2026-12-12 |
| `ev-002` | Demand evidence: 49,845,695 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/libphonenumber-js | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
