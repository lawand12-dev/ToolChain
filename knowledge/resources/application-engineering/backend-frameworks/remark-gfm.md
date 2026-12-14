---
schema_version: "2.0.0"
id: "tech:remark-gfm"
record_revision: 2
kind: "library"
name: "remark-gfm"
aliases: []
summary: "remark plugin to support GFM (autolink literals, footnotes, strikethrough, tables, tasklists)."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "remark-gfm", github_repo: "remarkjs/remark-gfm"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/remarkjs/remark-gfm"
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
  note: "Listed on the npm registry at version 4.0.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.0.1","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2020-10-04"},{"major":"2","status":"eol","released_at":"2021-08-06","snapshot_path":"knowledge/versions/tech-remark-gfm/2.md","migration_url":"https://registry.npmjs.org/remark-gfm"},{"major":"3","status":"eol","released_at":"2021-10-03","snapshot_path":"knowledge/versions/tech-remark-gfm/3.md","migration_url":"https://registry.npmjs.org/remark-gfm"},{"major":"4","status":"current","released_at":"2023-09-18"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: remark plugin to support GFM (autolink literals, footnotes, strikethrough, tables, tasklists)."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:remark-parse
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:unified
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists remark-gfm version 4.0.1 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/remark-gfm", "source_tier": "tier2_registry_advisory", "version_scope": "4.0.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 82,409,429 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/remark-gfm", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms remark-gfm module formats esm (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/remark-gfm","source_tier":"tier2_registry_advisory","version_scope":"4.0.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:remark-gfm: maintainer.name, maintainer.type (source: https://registry.npmjs.org/remark-gfm).'
    source_url: https://registry.npmjs.org/remark-gfm
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:remark-parse for tech:remark-gfm: npm registry dependencies of remark-gfm@4.0.1: ^11.0.0 (source: https://registry.npmjs.org/remark-gfm).'
    source_url: https://registry.npmjs.org/remark-gfm
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:unified for tech:remark-gfm: npm registry dependencies of remark-gfm@4.0.1: ^11.0.0 (source: https://registry.npmjs.org/remark-gfm).'
    source_url: https://registry.npmjs.org/remark-gfm
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/remark-gfm). npm time: major 1 last published 2020-10-04; major 4 first published 2023-09-18; zero publishes since || npm time: major 2 last publ…'
    source_url: https://registry.npmjs.org/remark-gfm
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "remark-gfm"
  install_command: "npm install remark-gfm"
  module_formats: ["esm"]
maintainer:
  name: johno
  type: unknown
---

# remark-gfm

## Overview
remark plugin to support GFM (autolink literals, footnotes, strikethrough, tables, tasklists).

## When to use
- You are working on a npm project and need: remark plugin to support GFM (autolink literals, footnotes, strikethrough, tables, tasklists).

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install remark-gfm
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
- Latest stable recorded at creation: 4.0.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists remark-gfm version 4.0.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/remark-gfm | 2026-12-12 |
| `ev-002` | Demand evidence: 82,409,429 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/remark-gfm | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
