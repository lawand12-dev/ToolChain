---
schema_version: "2.0.0"
id: "tech:formkit-auto-animate"
record_revision: 2
kind: "library"
name: "AutoAnimate"
aliases: []
summary: "Auto-animate utility adding movement to DOM list changes."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "@formkit/auto-animate", github_repo: "formkit/auto-animate"}
links:
  official_site: null
  documentation: https://auto-animate.formkit.com
  repository: "https://github.com/formkit/auto-animate"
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
  note: "Listed on the npm registry at version 0.11.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.11.0", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2023-06-16"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Auto-animate utility adding movement to DOM list changes."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:react
    relation: works_with
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:solidjs
    relation: works_with
    status: conditional
    evidence_ids: ["ev-007"]
  - target_id: tech:vue
    relation: works_with
    status: verified
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @formkit/auto-animate version 0.11.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@formkit%2fauto-animate", "source_tier": "tier2_registry_advisory", "version_scope": "0.11.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 2,783,108 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@formkit/auto-animate", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms @formkit/auto-animate module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40formkit%2Fauto-animate","source_tier":"tier2_registry_advisory","version_scope":"0.11.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:formkit-auto-animate: maintainer.name, maintainer.type (source: https://registry.npmjs.org/%40formkit%2Fauto-animate).'
    source_url: https://registry.npmjs.org/%40formkit%2Fauto-animate
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:formkit-auto-animate: links.documentation (source: https://github.com/formkit/auto-animate).'
    source_url: https://github.com/formkit/auto-animate
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:react for tech:formkit-auto-animate: README: "You can use it with Vue, React, Solid or any other JavaScript application" (source: https://raw.githubusercontent.com/formkit/auto-animate/HEAD/README.md).'
    source_url: https://raw.githubusercontent.com/formkit/auto-animate/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:solidjs for tech:formkit-auto-animate: README: "You can use it with Vue, React, Solid or any other JavaScript application" (Solid named, catalog record is SolidJS) (source:…'
    source_url: https://raw.githubusercontent.com/formkit/auto-animate/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: relationship works_with tech:vue for tech:formkit-auto-animate: README: "You can use it with Vue, React, Solid or any other JavaScript application" (source: https://raw.githubusercontent.com/formkit/auto-animate/HEAD/README.md).'
    source_url: https://raw.githubusercontent.com/formkit/auto-animate/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@formkit/auto-animate"
  install_command: "npm install @formkit/auto-animate"
  module_formats: ["esm", "cjs"]
maintainer:
  name: justin-schroeder
  type: unknown
---

# AutoAnimate

## Overview
Auto-animate utility adding movement to DOM list changes.

## When to use
- You are working on a npm project and need: Auto-animate utility adding movement to DOM list changes.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @formkit/auto-animate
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
- Latest stable recorded at creation: 0.11.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @formkit/auto-animate version 0.11.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@formkit%2fauto-animate | 2026-12-12 |
| `ev-002` | Demand evidence: 2,783,108 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@formkit/auto-animate | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
