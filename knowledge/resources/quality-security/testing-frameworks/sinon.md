---
schema_version: "2.0.0"
id: "tech:sinon"
record_revision: 3
kind: "library"
name: "Sinon"
aliases: []
summary: "Standalone test spies, stubs and mocks for JavaScript."
primary_category: "quality-security"
subcategory: "testing-frameworks"
tags: [open-source]
external_ids: {npm_package: "sinon", github_repo: "sinonjs/sinon"}
links:
  official_site: "https://sinonjs.org/"
  documentation: "https://github.com/sinonjs/sinon/blob/HEAD/README.md"
  repository: "https://github.com/sinonjs/sinon"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-3-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-3-Clause licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 22.1.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"22.1.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2010-12-20"},{"major":"1","status":"eol","released_at":"2010-12-20","snapshot_path":"knowledge/versions/tech-sinon/1.md","migration_url":"https://registry.npmjs.org/sinon"},{"major":"2","status":"eol","released_at":"2017-03-15","snapshot_path":"knowledge/versions/tech-sinon/2.md","migration_url":"https://registry.npmjs.org/sinon"},{"major":"3","status":"eol","released_at":"2017-08-03","snapshot_path":"knowledge/versions/tech-sinon/3.md","migration_url":"https://registry.npmjs.org/sinon"},{"major":"4","status":"eol","released_at":"2017-09-26","snapshot_path":"knowledge/versions/tech-sinon/4.md","migration_url":"https://registry.npmjs.org/sinon"},{"major":"5","status":"eol","released_at":"2018-01-11","snapshot_path":"knowledge/versions/tech-sinon/5.md","migration_url":"https://registry.npmjs.org/sinon"},{"major":"6","status":"eol","released_at":"2018-06-11","snapshot_path":"knowledge/versions/tech-sinon/6.md","migration_url":"https://registry.npmjs.org/sinon"},{"major":"7","status":"eol","released_at":"2018-10-14","snapshot_path":"knowledge/versions/tech-sinon/7.md","migration_url":"https://registry.npmjs.org/sinon"},{"major":"8","status":"eol","released_at":"2019-12-22","snapshot_path":"knowledge/versions/tech-sinon/8.md","migration_url":"https://registry.npmjs.org/sinon"},{"major":"9","status":"eol","released_at":"2020-02-19","snapshot_path":"knowledge/versions/tech-sinon/9.md","migration_url":"https://registry.npmjs.org/sinon"},{"major":"10","status":"eol","released_at":"2021-03-22","snapshot_path":"knowledge/versions/tech-sinon/10.md","migration_url":"https://registry.npmjs.org/sinon"},{"major":"11","status":"eol","released_at":"2021-05-24","snapshot_path":"knowledge/versions/tech-sinon/11.md","migration_url":"https://registry.npmjs.org/sinon"},{"major":"12","status":"eol","released_at":"2021-11-03","snapshot_path":"knowledge/versions/tech-sinon/12.md","migration_url":"https://registry.npmjs.org/sinon"},{"major":"13","status":"eol","released_at":"2022-01-28","snapshot_path":"knowledge/versions/tech-sinon/13.md","migration_url":"https://registry.npmjs.org/sinon"},{"major":"14","status":"eol","released_at":"2022-05-07","snapshot_path":"knowledge/versions/tech-sinon/14.md","migration_url":"https://registry.npmjs.org/sinon"},{"major":"15","status":"eol","released_at":"2022-11-28","snapshot_path":"knowledge/versions/tech-sinon/15.md","migration_url":"https://registry.npmjs.org/sinon"},{"major":"16","status":"eol","released_at":"2023-09-13","snapshot_path":"knowledge/versions/tech-sinon/16.md","migration_url":"https://registry.npmjs.org/sinon"},{"major":"17","status":"unknown","released_at":"2023-10-20"},{"major":"18","status":"unknown","released_at":"2024-05-15"},{"major":"19","status":"unknown","released_at":"2024-09-13"},{"major":"20","status":"unknown","released_at":"2025-03-24"},{"major":"21","status":"unknown","released_at":"2025-06-13"},{"major":"22","status":"current","released_at":"2026-05-05"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Standalone test spies, stubs and mocks for JavaScript."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:sinonjs-fake-timers
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: "tech:mocha"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Sinon.JS provides spies, stubs and mocks that work with test frameworks such as Mocha."
    status: "verified"
    evidence_ids: ["ev-004"]
  - target_id: "tech:jest"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Sinon and Jest both provide test doubles in JavaScript, with Sinon focused on spies, stubs and mocks."
    status: "conditional"
    evidence_ids: ["ev-003"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official sinonjs/sinon LICENSE file is the license text for Sinon (BSD-3-Clause).", source_url: "https://github.com/sinonjs/sinon/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official sinonjs/sinon release v22.1.0 confirms version 22.1.0 of Sinon.", source_url: "https://github.com/sinonjs/sinon/releases/tag/v22.1.0", source_tier: "tier1_official_primary", version_scope: "22.1.0", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official package.json at HEAD declares Sinon: JavaScript test spies, stubs and mocks.", source_url: "https://github.com/sinonjs/sinon/blob/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official GitHub repository sinonjs/sinon is the upstream source repository for Sinon."
    source_url: "https://github.com/sinonjs/sinon"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official package.json at HEAD lists @sinonjs/fake-timers among Sinon's dependency fields."
    source_url: "https://github.com/sinonjs/sinon/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official README at HEAD is the project README for Sinon in the sinonjs/sinon repository."
    source_url: "https://github.com/sinonjs/sinon/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "sinon"
  install_command: "npm install sinon"
  module_formats: ["esm", "cjs"]
maintainer:
  name: fatso83
  type: unknown
---

# Sinon

## Overview
Standalone test spies, stubs and mocks for JavaScript.

## When to use
- You are working on a npm project and need: Standalone test spies, stubs and mocks for JavaScript.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install sinon
```

## Configuration and usage
See the upstream documentation at https://sinonjs.org/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 22.1.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists sinon version 22.1.0 under license BSD-3-Clause (accessed 2026-12-12). | registry.npmjs.org/sinon | 2026-12-12 |
| `ev-002` | Demand evidence: 13,970,310 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/sinon | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
