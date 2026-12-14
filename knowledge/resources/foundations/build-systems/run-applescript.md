---
schema_version: "2.0.0"
id: "tech:run-applescript"
record_revision: 2
kind: "library"
name: "run-applescript"
aliases: []
summary: run-applescript lets you run AppleScript and get the result, with runAppleScript returning a Promise with the script result.
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source"]
external_ids: {npm_package: "run-applescript", github_repo: "sindresorhus/run-applescript"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/sindresorhus/run-applescript"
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
  note: "Listed on the npm registry at version 7.1.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"7.1.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2014-08-18"},{"major":"2","status":"eol","released_at":"2015-10-05","snapshot_path":"knowledge/versions/tech-run-applescript/2.md","migration_url":"https://registry.npmjs.org/run-applescript"},{"major":"3","status":"eol","released_at":"2016-04-26","snapshot_path":"knowledge/versions/tech-run-applescript/3.md","migration_url":"https://registry.npmjs.org/run-applescript"},{"major":"4","status":"eol","released_at":"2019-10-28","snapshot_path":"knowledge/versions/tech-run-applescript/4.md","migration_url":"https://registry.npmjs.org/run-applescript"},{"major":"5","status":"eol","released_at":"2021-03-07","snapshot_path":"knowledge/versions/tech-run-applescript/5.md","migration_url":"https://registry.npmjs.org/run-applescript"},{"major":"6","status":"eol","released_at":"2021-08-12","snapshot_path":"knowledge/versions/tech-run-applescript/6.md","migration_url":"https://registry.npmjs.org/run-applescript"},{"major":"7","status":"current","released_at":"2023-12-18"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Run AppleScript and get the result."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:bundle-name
    relation: works_with
    status: conditional
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists run-applescript version 7.1.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/run-applescript", "source_tier": "tier2_registry_advisory", "version_scope": "7.1.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 105,330,974 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/run-applescript", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms run-applescript module formats esm (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/run-applescript","source_tier":"tier2_registry_advisory","version_scope":"7.1.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:run-applescript: maintainer.name, maintainer.type (source: https://registry.npmjs.org/run-applescript).'
    source_url: https://registry.npmjs.org/run-applescript
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/run-applescript). npm time: major 1 last published 2014-08-18; major 2 first published 2015-10-05; zero publishes since || npm time: major 2 last…'
    source_url: https://registry.npmjs.org/run-applescript
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-006
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/sindresorhus/run-applescript). README (repository page excerpt): ''Run AppleScript and get the result'' and ''runAppleScript(script, options?) Returns a Promise with the sc…'
    source_url: https://github.com/sindresorhus/run-applescript
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:bundle-name for tech:run-applescript: Reciprocity draft: reverse of original catalog edge tech:bundle-name -requires(unknown)-> tech:run-applescript (ev-005 on tech:bundle-name); re-fetched evidence_url…'
    source_url: https://registry.npmjs.org/bundle-name
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "run-applescript"
  install_command: "npm install run-applescript"
  module_formats: ["esm"]
maintainer:
  name: sindresorhus
  type: unknown
---

# run-applescript

## Overview
Run AppleScript and get the result.

## When to use
- You are working on a npm project and need: Run AppleScript and get the result.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install run-applescript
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
- Latest stable recorded at creation: 7.1.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists run-applescript version 7.1.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/run-applescript | 2026-12-12 |
| `ev-002` | Demand evidence: 105,330,974 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/run-applescript | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
