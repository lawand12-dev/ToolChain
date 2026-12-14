---
schema_version: "2.0.0"
id: "tech:docx"
record_revision: 2
kind: "library"
name: "Docx"
aliases: []
summary: "Docx library generating Word .docx documents in JavaScript."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "docx", github_repo: "dolanmiu/docx"}
links:
  official_site: "https://docx.js.org"
  documentation: null
  repository: "https://github.com/dolanmiu/docx"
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
  note: "Listed on the npm registry at version 9.16.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"9.16.2","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2016-03-27"},{"major":"1","status":"eol","released_at":"2016-07-19","snapshot_path":"knowledge/versions/tech-docx/1.md","migration_url":"https://registry.npmjs.org/docx"},{"major":"2","status":"eol","released_at":"2017-04-01","snapshot_path":"knowledge/versions/tech-docx/2.md","migration_url":"https://registry.npmjs.org/docx"},{"major":"3","status":"eol","released_at":"2017-09-16","snapshot_path":"knowledge/versions/tech-docx/3.md","migration_url":"https://registry.npmjs.org/docx"},{"major":"4","status":"eol","released_at":"2018-08-23","snapshot_path":"knowledge/versions/tech-docx/4.md","migration_url":"https://registry.npmjs.org/docx"},{"major":"5","status":"eol","released_at":"2019-12-31","snapshot_path":"knowledge/versions/tech-docx/5.md","migration_url":"https://registry.npmjs.org/docx"},{"major":"6","status":"eol","released_at":"2021-03-21","snapshot_path":"knowledge/versions/tech-docx/6.md","migration_url":"https://registry.npmjs.org/docx"},{"major":"7","status":"eol","released_at":"2021-09-27","snapshot_path":"knowledge/versions/tech-docx/7.md","migration_url":"https://registry.npmjs.org/docx"},{"major":"8","status":"unknown","released_at":"2023-03-19"},{"major":"9","status":"current","released_at":"2024-10-10"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Docx library generating Word .docx documents in JavaScript."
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
  - target_id: tech:nanoid
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists docx version 9.16.2 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/docx", "source_tier": "tier2_registry_advisory", "version_scope": "9.16.2", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 14,273,926 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/docx", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms docx module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/docx","source_tier":"tier2_registry_advisory","version_scope":"9.16.2","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:docx: maintainer.name, maintainer.type (source: https://registry.npmjs.org/docx).'
    source_url: https://registry.npmjs.org/docx
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:types-node for tech:docx: npm registry dependencies of docx@9.16.2: ^26.6.2 (source: https://registry.npmjs.org/docx).'
    source_url: https://registry.npmjs.org/docx
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:nanoid for tech:docx: npm registry dependencies of docx@9.16.2: ^6.0.1 (source: https://registry.npmjs.org/docx).'
    source_url: https://registry.npmjs.org/docx
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/docx). npm time: major 0 last published 2016-03-27; major 2 first published 2017-04-01; zero publishes since || npm time: major 1 last published…'
    source_url: https://registry.npmjs.org/docx
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "docx"
  install_command: "npm install docx"
  module_formats: ["esm", "cjs"]
maintainer:
  name: dolanmiu
  type: unknown
---

# Docx

## Overview
Docx library generating Word .docx documents in JavaScript.

## When to use
- You are working on a npm project and need: Docx library generating Word .docx documents in JavaScript.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install docx
```

## Configuration and usage
See the upstream documentation at https://docx.js.org; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 9.16.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists docx version 9.16.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/docx | 2026-12-12 |
| `ev-002` | Demand evidence: 14,273,926 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/docx | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
