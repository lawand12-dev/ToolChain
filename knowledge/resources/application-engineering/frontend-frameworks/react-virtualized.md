---
schema_version: "2.0.0"
id: "tech:react-virtualized"
record_revision: 3
kind: "library"
name: "React Virtualized"
aliases: []
summary: "React Virtualized components for windowed lists and tables."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "react-virtualized", github_repo: "bvaughn/react-virtualized"}
links:
  official_site: "https://react-virtualized-docs.vercel.app/"
  documentation: "https://github.com/bvaughn/react-virtualized/blob/HEAD/README.md"
  repository: "https://github.com/bvaughn/react-virtualized"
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
  note: "Listed on the npm registry at version 10.0.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"10.0.2","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2015-11-27"},{"major":"1","status":"eol","released_at":"2015-11-28","snapshot_path":"knowledge/versions/tech-react-virtualized/1.md","migration_url":"https://registry.npmjs.org/react-virtualized"},{"major":"2","status":"eol","released_at":"2015-12-04","snapshot_path":"knowledge/versions/tech-react-virtualized/2.md","migration_url":"https://registry.npmjs.org/react-virtualized"},{"major":"3","status":"eol","released_at":"2016-01-10","snapshot_path":"knowledge/versions/tech-react-virtualized/3.md","migration_url":"https://registry.npmjs.org/react-virtualized"},{"major":"4","status":"eol","released_at":"2016-01-13","snapshot_path":"knowledge/versions/tech-react-virtualized/4.md","migration_url":"https://registry.npmjs.org/react-virtualized"},{"major":"5","status":"eol","released_at":"2016-02-15","snapshot_path":"knowledge/versions/tech-react-virtualized/5.md","migration_url":"https://registry.npmjs.org/react-virtualized"},{"major":"6","status":"eol","released_at":"2016-03-19","snapshot_path":"knowledge/versions/tech-react-virtualized/6.md","migration_url":"https://registry.npmjs.org/react-virtualized"},{"major":"7","status":"eol","released_at":"2016-05-09","snapshot_path":"knowledge/versions/tech-react-virtualized/7.md","migration_url":"https://registry.npmjs.org/react-virtualized"},{"major":"8","status":"eol","released_at":"2016-09-18","snapshot_path":"knowledge/versions/tech-react-virtualized/8.md","migration_url":"https://registry.npmjs.org/react-virtualized"},{"major":"9","status":"unknown","released_at":"2017-02-17"},{"major":"10","status":"current","released_at":"2026-10-18"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: React Virtualized components for windowed lists and tables."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:clsx
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: "tech:react"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "react-virtualized provides React components and declares react as a peer dependency."
    status: "verified"
    evidence_ids: ["ev-003"]
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "react-virtualized package.json exports TypeScript declarations for its React components."
    status: "verified"
    evidence_ids: ["ev-003"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official bvaughn/react-virtualized LICENSE file is the license text for React Virtualized (MIT).", source_url: "https://github.com/bvaughn/react-virtualized/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official bvaughn/react-virtualized release 10.0.2 confirms version 10.0.2 of React Virtualized.", source_url: "https://github.com/bvaughn/react-virtualized/releases/tag/10.0.2", source_tier: "tier1_official_primary", version_scope: "10.0.2", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official package.json at HEAD declares React Virtualized: React components for efficiently rendering large, scrollable lists and tabular data.", source_url: "https://github.com/bvaughn/react-virtualized/blob/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official GitHub repository bvaughn/react-virtualized is the upstream source repository for React Virtualized."
    source_url: "https://github.com/bvaughn/react-virtualized"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official package.json at HEAD lists clsx among React Virtualized's dependency fields."
    source_url: "https://github.com/bvaughn/react-virtualized/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official README at HEAD is the project README for React Virtualized in the bvaughn/react-virtualized repository."
    source_url: "https://github.com/bvaughn/react-virtualized/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "react-virtualized"
  install_command: "npm install react-virtualized"
  module_formats: ["esm", "cjs"]
maintainer:
  name: trysound
  type: unknown
---

# React Virtualized

## Overview
React Virtualized components for windowed lists and tables.

## When to use
- You are working on a npm project and need: React Virtualized components for windowed lists and tables.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install react-virtualized
```

## Configuration and usage
See the upstream documentation at https://react-virtualized-docs.vercel.app/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 10.0.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists react-virtualized version 10.0.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/react-virtualized | 2026-12-12 |
| `ev-002` | Demand evidence: 2,653,506 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/react-virtualized | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
