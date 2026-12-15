---
schema_version: "2.0.0"
id: "tech:jsdom"
record_revision: 3
kind: "library"
name: "jsdom"
aliases: []
summary: "Pure-JavaScript implementation of DOM and HTML standards for testing and scraping in Node."
primary_category: "quality-security"
subcategory: "testing-frameworks"
tags: [open-source]
external_ids: {npm_package: "jsdom", github_repo: "jsdom/jsdom"}
links:
  official_site: null
  documentation: "https://github.com/jsdom/jsdom/blob/HEAD/README.md"
  repository: "https://github.com/jsdom/jsdom"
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
  note: "Listed on the npm registry at version 31.2.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"31.2.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2011-11-21"},{"major":"1","status":"eol","released_at":"2014-09-28","snapshot_path":"knowledge/versions/tech-jsdom/1.md","migration_url":"https://registry.npmjs.org/jsdom"},{"major":"2","status":"eol","released_at":"2014-12-28","snapshot_path":"knowledge/versions/tech-jsdom/2.md","migration_url":"https://registry.npmjs.org/jsdom"},{"major":"3","status":"eol","released_at":"2015-01-18","snapshot_path":"knowledge/versions/tech-jsdom/3.md","migration_url":"https://registry.npmjs.org/jsdom"},{"major":"4","status":"eol","released_at":"2015-02-22","snapshot_path":"knowledge/versions/tech-jsdom/4.md","migration_url":"https://registry.npmjs.org/jsdom"},{"major":"5","status":"eol","released_at":"2015-04-16","snapshot_path":"knowledge/versions/tech-jsdom/5.md","migration_url":"https://registry.npmjs.org/jsdom"},{"major":"6","status":"eol","released_at":"2015-08-05","snapshot_path":"knowledge/versions/tech-jsdom/6.md","migration_url":"https://registry.npmjs.org/jsdom"},{"major":"7","status":"eol","released_at":"2015-10-17","snapshot_path":"knowledge/versions/tech-jsdom/7.md","migration_url":"https://registry.npmjs.org/jsdom"},{"major":"8","status":"eol","released_at":"2016-01-27","snapshot_path":"knowledge/versions/tech-jsdom/8.md","migration_url":"https://registry.npmjs.org/jsdom"},{"major":"9","status":"eol","released_at":"2016-05-06","snapshot_path":"knowledge/versions/tech-jsdom/9.md","migration_url":"https://registry.npmjs.org/jsdom"},{"major":"10","status":"eol","released_at":"2017-04-24","snapshot_path":"knowledge/versions/tech-jsdom/10.md","migration_url":"https://registry.npmjs.org/jsdom"},{"major":"11","status":"eol","released_at":"2017-05-21","snapshot_path":"knowledge/versions/tech-jsdom/11.md","migration_url":"https://registry.npmjs.org/jsdom"},{"major":"12","status":"eol","released_at":"2018-08-19","snapshot_path":"knowledge/versions/tech-jsdom/12.md","migration_url":"https://registry.npmjs.org/jsdom"},{"major":"13","status":"eol","released_at":"2018-10-29","snapshot_path":"knowledge/versions/tech-jsdom/13.md","migration_url":"https://registry.npmjs.org/jsdom"},{"major":"14","status":"eol","released_at":"2019-03-10","snapshot_path":"knowledge/versions/tech-jsdom/14.md","migration_url":"https://registry.npmjs.org/jsdom"},{"major":"15","status":"eol","released_at":"2019-04-21","snapshot_path":"knowledge/versions/tech-jsdom/15.md","migration_url":"https://registry.npmjs.org/jsdom"},{"major":"16","status":"eol","released_at":"2020-01-13","snapshot_path":"knowledge/versions/tech-jsdom/16.md","migration_url":"https://registry.npmjs.org/jsdom"},{"major":"17","status":"eol","released_at":"2021-08-13","snapshot_path":"knowledge/versions/tech-jsdom/17.md","migration_url":"https://registry.npmjs.org/jsdom"},{"major":"18","status":"eol","released_at":"2021-10-08","snapshot_path":"knowledge/versions/tech-jsdom/18.md","migration_url":"https://registry.npmjs.org/jsdom"},{"major":"19","status":"eol","released_at":"2021-12-02","snapshot_path":"knowledge/versions/tech-jsdom/19.md","migration_url":"https://registry.npmjs.org/jsdom"},{"major":"20","status":"eol","released_at":"2022-06-19","snapshot_path":"knowledge/versions/tech-jsdom/20.md","migration_url":"https://registry.npmjs.org/jsdom"},{"major":"21","status":"eol","released_at":"2023-01-07","snapshot_path":"knowledge/versions/tech-jsdom/21.md","migration_url":"https://registry.npmjs.org/jsdom"},{"major":"22","status":"eol","released_at":"2023-05-02","snapshot_path":"knowledge/versions/tech-jsdom/22.md","migration_url":"https://registry.npmjs.org/jsdom"},{"major":"23","status":"unknown","released_at":"2023-11-26"},{"major":"24","status":"unknown","released_at":"2024-01-21"},{"major":"25","status":"unknown","released_at":"2024-08-25"},{"major":"26","status":"unknown","released_at":"2025-01-09"},{"major":"27","status":"unknown","released_at":"2025-09-13"},{"major":"28","status":"unknown","released_at":"2026-02-02"},{"major":"29","status":"unknown","released_at":"2026-03-15"},{"major":"30","status":"unknown","released_at":"2026-07-27"},{"major":"31","status":"current","released_at":"2026-11-05"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Pure-JavaScript implementation of DOM and HTML standards for testing and scraping in Node."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:jest"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Jest provides a jsdom test environment built on jsdom for testing DOM code."
    status: "conditional"
    evidence_ids: ["ev-003"]
  - target_id: "tech:happy-dom"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "jsdom and happy-dom both implement the DOM in JavaScript; jsdom follows WHATWG standards closely while happy-dom prioritises speed."
    status: "conditional"
    evidence_ids: ["ev-003"]
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "jsdom is a pure-JavaScript implementation of the WHATWG DOM and HTML standards for use with Node.js.", "status": "verified", "evidence_ids": ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official jsdom/jsdom LICENSE.txt file states MIT License terms for jsdom.", source_url: "https://raw.githubusercontent.com/jsdom/jsdom/HEAD/LICENSE.txt", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official jsdom/jsdom release v31.2.0 publishes jsdom version 31.2.0.", source_url: "https://github.com/jsdom/jsdom/releases/tag/v31.2.0", source_tier: "tier1_official_primary", version_scope: "31.2.0", observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "works_with tie to tech:nodejs documented: jsdom is a pure-JavaScript implementation of the WHATWG DOM and HTML standards for use with Node.js.", "source_url": "https://github.com/jsdom/jsdom", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official jsdom/jsdom package.json at HEAD defines the jsdom package metadata.", source_url: "https://raw.githubusercontent.com/jsdom/jsdom/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official jsdom/jsdom repository hosts the jsdom source code."
    source_url: "https://github.com/jsdom/jsdom"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official jsdom/jsdom releases page publishes the jsdom release history."
    source_url: "https://github.com/jsdom/jsdom/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "jsdom"
  install_command: "npm install jsdom"
  module_formats: ["cjs"]
maintainer:
  name: timothygu
  type: unknown
---

# jsdom

## Overview
Pure-JavaScript implementation of DOM and HTML standards for testing and scraping in Node.

## When to use
- You are working on a npm project and need: Pure-JavaScript implementation of DOM and HTML standards for testing and scraping in Node.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install jsdom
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
- Latest stable recorded at creation: 31.2.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists jsdom version 31.2.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/jsdom | 2026-12-12 |
| `ev-002` | Demand evidence: 176,142,605 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/jsdom | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
