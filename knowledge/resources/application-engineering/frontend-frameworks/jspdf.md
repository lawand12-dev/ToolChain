---
schema_version: "2.0.0"
id: "tech:jspdf"
record_revision: 2
kind: "library"
name: "jsPDF"
aliases: []
summary: "JavaScript PDF generation library for client-side documents."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "jspdf", github_repo: "parallax/jsPDF"}
links:
  official_site: null
  documentation: https://parall.ax/products/jspdf
  repository: "https://github.com/parallax/jsPDF"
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
  note: "Listed on the npm registry at version 4.2.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.2.1","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2015-05-19"},{"major":"2","status":"unknown","released_at":"2020-08-11"},{"major":"3","status":"unknown","released_at":"2025-02-19"},{"major":"4","status":"current","released_at":"2026-01-03"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: JavaScript PDF generation library for client-side documents."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:dompurify
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:html2canvas
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists jspdf version 4.2.1 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/jspdf", "source_tier": "tier2_registry_advisory", "version_scope": "4.2.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 22,926,630 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/jspdf", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms jspdf module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/jspdf","source_tier":"tier2_registry_advisory","version_scope":"4.2.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:jspdf: maintainer.name, maintainer.type (source: https://registry.npmjs.org/jspdf).'
    source_url: https://registry.npmjs.org/jspdf
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:jspdf: links.documentation (source: https://github.com/parallax/jsPDF).'
    source_url: https://github.com/parallax/jsPDF
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship integrates_with tech:dompurify for tech:jspdf: npm registry optionalDependencies of jspdf@4.2.1: dompurify@^3.3.1 (optional integration the package uses when present) (source: https://registry.npmjs.org/jspdf).'
    source_url: https://registry.npmjs.org/jspdf
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship integrates_with tech:html2canvas for tech:jspdf: npm registry optionalDependencies of jspdf@4.2.1: html2canvas@^1.0.0-rc.5 (optional integration the package uses when present) (source: https://registry.npmjs.org/jspdf).'
    source_url: https://registry.npmjs.org/jspdf
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/jspdf). npm time: major 1 last published 2018-12-27; major 2 first published 2020-08-11; zero publishes since'
    source_url: https://registry.npmjs.org/jspdf
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "jspdf"
  install_command: "npm install jspdf"
  module_formats: ["esm", "cjs"]
maintainer:
  name: mrjameshall
  type: unknown
---

# jsPDF

## Overview
JavaScript PDF generation library for client-side documents.

## When to use
- You are working on a npm project and need: JavaScript PDF generation library for client-side documents.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install jspdf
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
- Latest stable recorded at creation: 4.2.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists jspdf version 4.2.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/jspdf | 2026-12-12 |
| `ev-002` | Demand evidence: 22,926,630 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/jspdf | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
