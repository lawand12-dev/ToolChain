---
schema_version: "2.0.0"
id: "tech:react-dropzone"
record_revision: 3
kind: "library"
name: "React Dropzone"
aliases: []
summary: "React hook and component for file dropzone uploads."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "react-dropzone", github_repo: "react-dropzone/react-dropzone"}
links:
  official_site: null
  documentation: https://react-dropzone.js.org/
  repository: "https://github.com/react-dropzone/react-dropzone"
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
  note: "Listed on the npm registry at version 20.2.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"20.2.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2014-09-27"},{"major":"1","status":"eol","released_at":"2015-02-09","snapshot_path":"knowledge/versions/tech-react-dropzone/1.md","migration_url":"https://registry.npmjs.org/react-dropzone"},{"major":"2","status":"eol","released_at":"2015-08-26","snapshot_path":"knowledge/versions/tech-react-dropzone/2.md","migration_url":"https://registry.npmjs.org/react-dropzone"},{"major":"3","status":"eol","released_at":"2015-10-25","snapshot_path":"knowledge/versions/tech-react-dropzone/3.md","migration_url":"https://registry.npmjs.org/react-dropzone"},{"major":"4","status":"eol","released_at":"2017-08-04","snapshot_path":"knowledge/versions/tech-react-dropzone/4.md","migration_url":"https://registry.npmjs.org/react-dropzone"},{"major":"5","status":"eol","released_at":"2018-08-17","snapshot_path":"knowledge/versions/tech-react-dropzone/5.md","migration_url":"https://registry.npmjs.org/react-dropzone"},{"major":"6","status":"eol","released_at":"2018-10-02","snapshot_path":"knowledge/versions/tech-react-dropzone/6.md","migration_url":"https://registry.npmjs.org/react-dropzone"},{"major":"7","status":"eol","released_at":"2018-10-26","snapshot_path":"knowledge/versions/tech-react-dropzone/7.md","migration_url":"https://registry.npmjs.org/react-dropzone"},{"major":"8","status":"eol","released_at":"2018-12-10","snapshot_path":"knowledge/versions/tech-react-dropzone/8.md","migration_url":"https://registry.npmjs.org/react-dropzone"},{"major":"9","status":"eol","released_at":"2019-02-22","snapshot_path":"knowledge/versions/tech-react-dropzone/9.md","migration_url":"https://registry.npmjs.org/react-dropzone"},{"major":"10","status":"eol","released_at":"2019-03-05","snapshot_path":"knowledge/versions/tech-react-dropzone/10.md","migration_url":"https://registry.npmjs.org/react-dropzone"},{"major":"11","status":"eol","released_at":"2020-04-26","snapshot_path":"knowledge/versions/tech-react-dropzone/11.md","migration_url":"https://registry.npmjs.org/react-dropzone"},{"major":"12","status":"eol","released_at":"2022-02-06","snapshot_path":"knowledge/versions/tech-react-dropzone/12.md","migration_url":"https://registry.npmjs.org/react-dropzone"},{"major":"13","status":"eol","released_at":"2022-04-30","snapshot_path":"knowledge/versions/tech-react-dropzone/13.md","migration_url":"https://registry.npmjs.org/react-dropzone"},{"major":"14","status":"unknown","released_at":"2022-05-01"},{"major":"15","status":"unknown","released_at":"2026-02-10"},{"major":"16","status":"unknown","released_at":"2026-07-12"},{"major":"17","status":"unknown","released_at":"2026-07-12"},{"major":"18","status":"unknown","released_at":"2026-07-18"},{"major":"19","status":"unknown","released_at":"2026-07-18"},{"major":"20","status":"current","released_at":"2026-08-02"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: React hook and component for file dropzone uploads."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:react
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:types-react
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: "tech:typescript"
    relation: "integrates_with"
    source_version_range: null
    target_version_range: null
    conditions: "react-dropzone lists @types/react as an optional peer dependency, supporting TypeScript React projects."
    status: "conditional"
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official react-dropzone/react-dropzone LICENSE file contains The MIT License text.", source_url: "https://raw.githubusercontent.com/react-dropzone/react-dropzone/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official react-dropzone/react-dropzone release v20.2.1 is the react-dropzone 20.2.1 release recorded for this package.", source_url: "https://github.com/react-dropzone/react-dropzone/releases/tag/v20.2.1", source_tier: "tier1_official_primary", version_scope: "20.2.1", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official package.json at tag v20.2.1 sets name react-dropzone, license MIT, type module, main ./dist/index.cjs and module ./dist/index.js.", source_url: "https://raw.githubusercontent.com/react-dropzone/react-dropzone/v20.2.1/package.json", source_tier: "tier1_official_primary", version_scope: "20.2.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official package.json at tag v20.2.1 describes react-dropzone as a simple HTML5 drag-drop zone with React.js and lists Param Aggarwal as author."
    source_url: "https://raw.githubusercontent.com/react-dropzone/react-dropzone/v20.2.1/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "20.2.1"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official react-dropzone/react-dropzone repository contains the react-dropzone source code."
    source_url: "https://github.com/react-dropzone/react-dropzone"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official package.json at tag v20.2.1 lists react >=18 as a peer dependency of react-dropzone."
    source_url: "https://raw.githubusercontent.com/react-dropzone/react-dropzone/v20.2.1/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "20.2.1"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official package.json at tag v20.2.1 lists @types/react * as an optional peer dependency of react-dropzone."
    source_url: "https://raw.githubusercontent.com/react-dropzone/react-dropzone/v20.2.1/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "20.2.1"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official react-dropzone/react-dropzone releases page lists the 20.x release history for this package."
    source_url: "https://github.com/react-dropzone/react-dropzone/releases"
    source_tier: "tier1_official_primary"
    version_scope: "20.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "react-dropzone"
  install_command: "npm install react-dropzone"
  module_formats: ["esm", "cjs"]
maintainer:
  name: rolandjitsu
  type: unknown
---

# React Dropzone

## Overview
React hook and component for file dropzone uploads.

## When to use
- You are working on a npm project and need: React hook and component for file dropzone uploads.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install react-dropzone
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
- Latest stable recorded at creation: 20.2.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists react-dropzone version 20.2.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/react-dropzone | 2026-12-12 |
| `ev-002` | Demand evidence: 20,599,202 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/react-dropzone | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
