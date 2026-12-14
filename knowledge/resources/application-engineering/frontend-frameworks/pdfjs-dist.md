---
schema_version: "2.0.0"
id: "tech:pdfjs-dist"
record_revision: 2
kind: "library"
name: "pdfjs-dist"
aliases: []
summary: "Generic build of Mozilla's PDF.js library."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "pdfjs-dist", github_repo: "mozilla/pdf"}
links:
  official_site: "https://mozilla.github.io/pdf.js/"
  documentation: null
  repository: "https://github.com/mozilla/pdf"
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
  note: "Listed on the npm registry at version 6.5.438 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"6.5.438","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2014-09-22"},{"major":"2","status":"eol","released_at":"2017-10-31","snapshot_path":"knowledge/versions/tech-pdfjs-dist/2.md","migration_url":"https://registry.npmjs.org/pdfjs-dist"},{"major":"3","status":"eol","released_at":"2022-10-29","snapshot_path":"knowledge/versions/tech-pdfjs-dist/3.md","migration_url":"https://registry.npmjs.org/pdfjs-dist"},{"major":"4","status":"unknown","released_at":"2023-11-05"},{"major":"5","status":"unknown","released_at":"2025-03-15"},{"major":"6","status":"current","released_at":"2026-05-30"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Generic build of Mozilla's PDF.js library."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:napi-rs-canvas
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists pdfjs-dist version 6.5.438 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/pdfjs-dist", "source_tier": "tier2_registry_advisory", "version_scope": "6.5.438", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 67,047,841 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/pdfjs-dist", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms pdfjs-dist module formats cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/pdfjs-dist","source_tier":"tier2_registry_advisory","version_scope":"6.5.438","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:pdfjs-dist: maintainer.name, maintainer.type (source: https://registry.npmjs.org/pdfjs-dist).'
    source_url: https://registry.npmjs.org/pdfjs-dist
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship integrates_with tech:napi-rs-canvas for tech:pdfjs-dist: npm registry optionalDependencies of pdfjs-dist@6.5.438: @napi-rs/canvas@^1.0.13 (optional integration the package uses when present) (source:…'
    source_url: https://registry.npmjs.org/pdfjs-dist
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/pdfjs-dist). npm time: major 1 last published 2018-06-06; major 3 first published 2022-10-29; zero publishes since || npm time: major 2 last publ…'
    source_url: https://registry.npmjs.org/pdfjs-dist
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "pdfjs-dist"
  install_command: "npm install pdfjs-dist"
  module_formats: ["cjs"]
maintainer:
  name: yurydelendik
  type: unknown
---

# pdfjs-dist

## Overview
Generic build of Mozilla's PDF.js library.

## When to use
- You are working on a npm project and need: Generic build of Mozilla's PDF.js library.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install pdfjs-dist
```

## Configuration and usage
See the upstream documentation at https://mozilla.github.io/pdf.js/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 6.5.438 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists pdfjs-dist version 6.5.438 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/pdfjs-dist | 2026-12-12 |
| `ev-002` | Demand evidence: 67,047,841 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/pdfjs-dist | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
