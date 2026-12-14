---
schema_version: "2.0.0"
id: "tech:html2canvas"
record_revision: 2
kind: "library"
name: "Html2canvas"
aliases: []
summary: "Converts HTML elements to canvas renderings in the browser."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "html2canvas", github_repo: "niklasvh/html2canvas"}
links:
  official_site: "https://html2canvas.hertzen.com"
  documentation: https://html2canvas.hertzen.com/getting-started.html
  repository: "https://github.com/niklasvh/html2canvas"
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
  note: "Listed on the npm registry at version 1.4.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.4.1", lts: null, tracked_majors: [{major: "1", status: "current", released_at: "2021-07-04"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Converts HTML elements to canvas renderings in the browser."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:nodejs
    relation: incompatible_with
    status: conditional
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists html2canvas version 1.4.1 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/html2canvas", "source_tier": "tier2_registry_advisory", "version_scope": "1.4.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 27,971,038 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/html2canvas", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms html2canvas module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/html2canvas","source_tier":"tier2_registry_advisory","version_scope":"1.4.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:html2canvas: maintainer.name, maintainer.type (source: https://registry.npmjs.org/html2canvas).'
    source_url: https://registry.npmjs.org/html2canvas
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:html2canvas: links.documentation (source: https://html2canvas.hertzen.com/getting-started.html).'
    source_url: https://html2canvas.hertzen.com/getting-started.html
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship incompatible_with tech:nodejs for tech:html2canvas: README title ''html2canvas'' ... ''However, as it is heavily dependent on the browser, this library is *not suitable* to be used in nodejs.'' (source:…'
    source_url: https://raw.githubusercontent.com/niklasvh/html2canvas/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "html2canvas"
  install_command: "npm install html2canvas"
  module_formats: ["esm", "cjs"]
maintainer:
  name: niklasvh
  type: unknown
---

# Html2canvas

## Overview
Converts HTML elements to canvas renderings in the browser.

## When to use
- You are working on a npm project and need: Converts HTML elements to canvas renderings in the browser.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install html2canvas
```

## Configuration and usage
See the upstream documentation at https://html2canvas.hertzen.com; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.4.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists html2canvas version 1.4.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/html2canvas | 2026-12-12 |
| `ev-002` | Demand evidence: 27,971,038 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/html2canvas | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
