---
schema_version: "2.0.0"
id: "tech:luxon"
record_revision: 3
kind: "library"
name: "Luxon"
aliases: []
summary: "Modern, immutable, string-friendly datetime library wrapping the Intl API."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: [open-source]
external_ids: {npm_package: "luxon", github_repo: "moment/luxon"}
links:
  official_site: null
  documentation: "https://moment.github.io/luxon/"
  repository: "https://github.com/moment/luxon"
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
  note: "Listed on the npm registry at version 3.7.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.7.2","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2017-05-24"},{"major":"1","status":"unknown","released_at":"2018-03-24"},{"major":"2","status":"unknown","released_at":"2021-07-09"},{"major":"3","status":"current","released_at":"2022-07-09"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Modern, immutable, string-friendly datetime library wrapping the Intl API."
      evidence_ids: ["ev-001"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-001"]
relationships:
  - {"target_id": "tech:moment", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Luxon is the immutable, Intl-based date-time library for JavaScript from the moment organisation, positioned as the modern alternative to the mutable Moment.js API.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:date-fns", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Luxon is an immutable date-time library for JavaScript, while date-fns provides modular date utility functions.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:dayjs", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Luxon provides an immutable Intl-based date-time API, while Day.js provides a small date library with a Moment-compatible API.", "status": "verified", "evidence_ids": ["ev-002"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE.md file in moment/luxon at HEAD contains MIT-style permission terms for Luxon under JS Foundation copyright.", source_url: "https://github.com/moment/luxon/blob/HEAD/LICENSE.md", source_tier: "tier1_official_primary", version_scope: "3.7.2", observed_at: "2026-12-15"}
  - {"id": "ev-002", "claim": "alternative_to tie to tech:moment documented: Luxon is the immutable, Intl-based date-time library for JavaScript from the moment organisation, positioned as the modern alternative to the mutable Moment.js API.", "source_url": "https://github.com/moment/luxon", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-003", claim: "Official package.json in moment/luxon at HEAD declares main build/node/luxon.js and module build/es6/luxon.mjs entries for luxon.", source_url: "https://github.com/moment/luxon/blob/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: "3.7.2", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official moment/luxon release 3.7.2 is published upstream for the luxon package."
    source_url: "https://github.com/moment/luxon/releases/tag/3.7.2"
    source_tier: "tier1_official_primary"
    version_scope: "3.7.2"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official moment/luxon releases page lists the upstream releases of the luxon package."
    source_url: "https://github.com/moment/luxon/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "luxon"
  install_command: "npm install luxon"
  module_formats: ["esm", "cjs"]
maintainer:
  name: icambron
  type: unknown
---

# Luxon

## Overview
Modern, immutable, string-friendly datetime library wrapping the Intl API.

## When to use
- You are working on a npm project and need: Modern, immutable, string-friendly datetime library wrapping the Intl API.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install luxon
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
- Latest stable recorded at creation: 3.7.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists luxon version 3.7.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/luxon | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
