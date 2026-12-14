---
schema_version: "2.0.0"
id: "tech:happy-dom"
record_revision: 2
kind: "library"
name: "happy-dom"
aliases: []
summary: "Happy DOM is a JavaScript implementation of a web browser without its graphical user interface."
primary_category: "quality-security"
subcategory: "testing-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "happy-dom", github_repo: "capricorn86/happy-dom"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/capricorn86/happy-dom"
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
  note: "Listed on the npm registry at version 21.0.4 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"21.0.4","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2019-09-15"},{"major":"1","status":"eol","released_at":"2020-10-04","snapshot_path":"knowledge/versions/tech-happy-dom/1.md","migration_url":"https://registry.npmjs.org/happy-dom"},{"major":"2","status":"eol","released_at":"2020-12-14","snapshot_path":"knowledge/versions/tech-happy-dom/2.md","migration_url":"https://registry.npmjs.org/happy-dom"},{"major":"3","status":"eol","released_at":"2022-04-26","snapshot_path":"knowledge/versions/tech-happy-dom/3.md","migration_url":"https://registry.npmjs.org/happy-dom"},{"major":"4","status":"eol","released_at":"2022-05-19","snapshot_path":"knowledge/versions/tech-happy-dom/4.md","migration_url":"https://registry.npmjs.org/happy-dom"},{"major":"5","status":"eol","released_at":"2022-05-31","snapshot_path":"knowledge/versions/tech-happy-dom/5.md","migration_url":"https://registry.npmjs.org/happy-dom"},{"major":"6","status":"eol","released_at":"2022-06-30","snapshot_path":"knowledge/versions/tech-happy-dom/6.md","migration_url":"https://registry.npmjs.org/happy-dom"},{"major":"7","status":"eol","released_at":"2022-10-05","snapshot_path":"knowledge/versions/tech-happy-dom/7.md","migration_url":"https://registry.npmjs.org/happy-dom"},{"major":"8","status":"eol","released_at":"2022-12-07","snapshot_path":"knowledge/versions/tech-happy-dom/8.md","migration_url":"https://registry.npmjs.org/happy-dom"},{"major":"9","status":"eol","released_at":"2023-04-01","snapshot_path":"knowledge/versions/tech-happy-dom/9.md","migration_url":"https://registry.npmjs.org/happy-dom"},{"major":"10","status":"eol","released_at":"2023-07-05","snapshot_path":"knowledge/versions/tech-happy-dom/10.md","migration_url":"https://registry.npmjs.org/happy-dom"},{"major":"11","status":"eol","released_at":"2023-09-06","snapshot_path":"knowledge/versions/tech-happy-dom/11.md","migration_url":"https://registry.npmjs.org/happy-dom"},{"major":"12","status":"eol","released_at":"2023-09-15","snapshot_path":"knowledge/versions/tech-happy-dom/12.md","migration_url":"https://registry.npmjs.org/happy-dom"},{"major":"13","status":"unknown","released_at":"2024-01-10"},{"major":"14","status":"unknown","released_at":"2024-03-19"},{"major":"15","status":"unknown","released_at":"2024-08-21"},{"major":"16","status":"unknown","released_at":"2024-12-27"},{"major":"17","status":"unknown","released_at":"2025-02-05"},{"major":"18","status":"unknown","released_at":"2025-06-10"},{"major":"19","status":"unknown","released_at":"2025-09-28"},{"major":"20","status":"unknown","released_at":"2025-10-09"},{"major":"21","status":"current","released_at":"2026-10-11"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Happy DOM is a JavaScript implementation of a web browser without its graphical user interface."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:types-node
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:entities
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:ws
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists happy-dom version 21.0.4 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/happy-dom", "source_tier": "tier2_registry_advisory", "version_scope": "21.0.4", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 40,965,905 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/happy-dom", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms happy-dom module formats esm (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/happy-dom","source_tier":"tier2_registry_advisory","version_scope":"21.0.4","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:happy-dom: maintainer.name, maintainer.type (source: https://registry.npmjs.org/happy-dom).'
    source_url: https://registry.npmjs.org/happy-dom
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:types-node for tech:happy-dom: npm registry dependencies of happy-dom@21.0.4: >=20.0.0 (source: https://registry.npmjs.org/happy-dom).'
    source_url: https://registry.npmjs.org/happy-dom
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:entities for tech:happy-dom: npm registry dependencies of happy-dom@21.0.4: ^7.0.1 (source: https://registry.npmjs.org/happy-dom).'
    source_url: https://registry.npmjs.org/happy-dom
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:ws for tech:happy-dom: npm registry dependencies of happy-dom@21.0.4: ^8.21.0 (source: https://registry.npmjs.org/happy-dom).'
    source_url: https://registry.npmjs.org/happy-dom
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/happy-dom). npm time: major 0 last published 2020-05-14; major 3 first published 2022-04-26; zero publishes since || npm time: major 1 last publi…'
    source_url: https://registry.npmjs.org/happy-dom
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "happy-dom"
  install_command: "npm install happy-dom"
  module_formats: ["esm"]
maintainer:
  name: davidortner
  type: unknown
---

# happy-dom

## Overview
Happy DOM is a JavaScript implementation of a web browser without its graphical user interface.

## When to use
- You are working on a npm project and need: Happy DOM is a JavaScript implementation of a web browser without its graphical user interface.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install happy-dom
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
- Latest stable recorded at creation: 21.0.4 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists happy-dom version 21.0.4 under license MIT (accessed 2026-12-12). | registry.npmjs.org/happy-dom | 2026-12-12 |
| `ev-002` | Demand evidence: 40,965,905 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/happy-dom | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
