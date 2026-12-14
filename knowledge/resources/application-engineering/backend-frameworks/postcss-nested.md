---
schema_version: "2.0.0"
id: "tech:postcss-nested"
record_revision: 2
kind: "library"
name: "postcss-nested"
aliases: []
summary: "PostCSS plugin to unwrap nested rules like how Sass does it."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "postcss-nested", github_repo: "postcss/postcss-nested"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/postcss/postcss-nested"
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
  note: "Listed on the npm registry at version 9.0.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"9.0.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2014-11-11"},{"major":"1","status":"eol","released_at":"2015-08-23","snapshot_path":"knowledge/versions/tech-postcss-nested/1.md","migration_url":"https://registry.npmjs.org/postcss-nested"},{"major":"2","status":"eol","released_at":"2017-05-08","snapshot_path":"knowledge/versions/tech-postcss-nested/2.md","migration_url":"https://registry.npmjs.org/postcss-nested"},{"major":"3","status":"eol","released_at":"2017-12-11","snapshot_path":"knowledge/versions/tech-postcss-nested/3.md","migration_url":"https://registry.npmjs.org/postcss-nested"},{"major":"4","status":"eol","released_at":"2018-09-07","snapshot_path":"knowledge/versions/tech-postcss-nested/4.md","migration_url":"https://registry.npmjs.org/postcss-nested"},{"major":"5","status":"eol","released_at":"2020-09-15","snapshot_path":"knowledge/versions/tech-postcss-nested/5.md","migration_url":"https://registry.npmjs.org/postcss-nested"},{"major":"6","status":"unknown","released_at":"2022-10-06"},{"major":"7","status":"unknown","released_at":"2024-10-29"},{"major":"8","status":"unknown","released_at":"2026-07-29"},{"major":"9","status":"current","released_at":"2026-10-15"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: PostCSS plugin to unwrap nested rules like how Sass does it."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:postcss
    relation: requires
    status: verified
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists postcss-nested version 9.0.1 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/postcss-nested", "source_tier": "tier2_registry_advisory", "version_scope": "9.0.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 52,180,279 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/postcss-nested", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms postcss-nested module formats esm (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/postcss-nested","source_tier":"tier2_registry_advisory","version_scope":"9.0.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:postcss-nested: maintainer.name, maintainer.type (source: https://registry.npmjs.org/postcss-nested).'
    source_url: https://registry.npmjs.org/postcss-nested
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:postcss for tech:postcss-nested: npm registry peerDependencies of postcss-nested@9.0.1: postcss@^8.2.14 (source: https://registry.npmjs.org/postcss-nested).'
    source_url: https://registry.npmjs.org/postcss-nested
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/postcss-nested). npm time: major 0 last published 2015-05-29; major 2 first published 2017-05-08; zero publishes since || npm time: major 1 last…'
    source_url: https://registry.npmjs.org/postcss-nested
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "postcss-nested"
  install_command: "npm install postcss-nested"
  module_formats: ["esm"]
maintainer:
  name: ai
  type: unknown
---

# postcss-nested

## Overview
PostCSS plugin to unwrap nested rules like how Sass does it.

## When to use
- You are working on a npm project and need: PostCSS plugin to unwrap nested rules like how Sass does it.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install postcss-nested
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
- Latest stable recorded at creation: 9.0.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists postcss-nested version 9.0.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/postcss-nested | 2026-12-12 |
| `ev-002` | Demand evidence: 52,180,279 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/postcss-nested | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
