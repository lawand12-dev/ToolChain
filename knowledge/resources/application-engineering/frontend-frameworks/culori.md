---
schema_version: "2.0.0"
id: "tech:culori"
record_revision: 2
kind: "library"
name: "Culori"
aliases: []
summary: "Culori color library handling many color spaces in TypeScript."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "culori", github_repo: "Evercoder/culori"}
links:
  official_site: null
  documentation: https://culorijs.org
  repository: "https://github.com/Evercoder/culori"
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
  note: "Listed on the npm registry at version 4.0.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.0.2","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2018-03-27"},{"major":"1","status":"eol","released_at":"2021-10-01","snapshot_path":"knowledge/versions/tech-culori/1.md","migration_url":"https://registry.npmjs.org/culori"},{"major":"2","status":"unknown","released_at":"2021-10-13"},{"major":"3","status":"unknown","released_at":"2023-02-23"},{"major":"4","status":"current","released_at":"2024-01-19"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Culori color library handling many color spaces in TypeScript."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:plotly-js
    relation: works_with
    status: conditional
    evidence_ids: ["ev-007"]
  - target_id: tech:preline
    relation: works_with
    status: conditional
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists culori version 4.0.2 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/culori", "source_tier": "tier2_registry_advisory", "version_scope": "4.0.2", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 8,005,382 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/culori", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms culori module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/culori","source_tier":"tier2_registry_advisory","version_scope":"4.0.2","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:culori: maintainer.name, maintainer.type (source: https://registry.npmjs.org/culori).'
    source_url: https://registry.npmjs.org/culori
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:culori: links.documentation (source: https://github.com/danburzo/culori).'
    source_url: https://github.com/danburzo/culori
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/culori). npm time: major 0 last published 2021-08-09; major 3 first published 2023-02-23; zero publishes since || npm time: major 1 last publishe…'
    source_url: https://registry.npmjs.org/culori
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:plotly-js for tech:culori: Reciprocity draft: reverse of original catalog edge tech:plotly-js -requires(unknown)-> tech:culori (ev-005 on tech:plotly-js); re-fetched evidence_url 2026-12-14 (HTTP 200): npm…'
    source_url: https://registry.npmjs.org/plotly.js
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: relationship works_with tech:preline for tech:culori: Reciprocity draft: reverse of original catalog edge tech:preline -requires(unknown)-> tech:culori (ev-005 on tech:preline); re-fetched evidence_url 2026-12-14 (HTTP 200): npm…'
    source_url: https://registry.npmjs.org/preline
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "culori"
  install_command: "npm install culori"
  module_formats: ["esm", "cjs"]
maintainer:
  name: danburzo
  type: unknown
---

# Culori

## Overview
Culori color library handling many color spaces in TypeScript.

## When to use
- You are working on a npm project and need: Culori color library handling many color spaces in TypeScript.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install culori
```

## Configuration and usage
See the upstream documentation at https://github.com/Evercoder/culori#readme; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 4.0.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists culori version 4.0.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/culori | 2026-12-12 |
| `ev-002` | Demand evidence: 8,005,382 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/culori | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
