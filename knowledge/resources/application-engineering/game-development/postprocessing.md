---
schema_version: "2.0.0"
id: "tech:postprocessing"
record_revision: 3
kind: "library"
name: "Postprocessing"
aliases: []
summary: "Post-processing effects library for Three.js and WebGL."
primary_category: "application-engineering"
subcategory: "game-development"
tags: ["open-source"]
external_ids: {npm_package: "postprocessing", github_repo: "pmndrs/postprocessing"}
links:
  official_site: null
  documentation: "https://github.com/pmndrs/postprocessing/blob/HEAD/README.md"
  repository: "https://github.com/pmndrs/postprocessing"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "Zlib", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "Zlib licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 6.39.6 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"6.39.6","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2015-12-08"},{"major":"1","status":"eol","released_at":"2016-03-16","snapshot_path":"knowledge/versions/tech-postprocessing/1.md","migration_url":"https://registry.npmjs.org/postprocessing"},{"major":"2","status":"eol","released_at":"2017-02-12","snapshot_path":"knowledge/versions/tech-postprocessing/2.md","migration_url":"https://registry.npmjs.org/postprocessing"},{"major":"3","status":"eol","released_at":"2017-10-03","snapshot_path":"knowledge/versions/tech-postprocessing/3.md","migration_url":"https://registry.npmjs.org/postprocessing"},{"major":"4","status":"eol","released_at":"2017-12-14","snapshot_path":"knowledge/versions/tech-postprocessing/4.md","migration_url":"https://registry.npmjs.org/postprocessing"},{"major":"5","status":"eol","released_at":"2018-09-28","snapshot_path":"knowledge/versions/tech-postprocessing/5.md","migration_url":"https://registry.npmjs.org/postprocessing"},{"major":"6","status":"current","released_at":"2019-03-03"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Post-processing effects library for Three.js and WebGL."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Zlib terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:threejs
    relation: requires
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: "tech:react-three-postprocessing"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "@react-three/postprocessing wraps the postprocessing library for React applications using three.js."
    status: "verified"
    evidence_ids: ["ev-003"]
  - target_id: "tech:three-stdlib"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Postprocessing provides effects for three.js scenes, complementing three-stdlib utilities for three.js applications."
    status: "verified"
    evidence_ids: ["ev-004"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official pmndrs/postprocessing LICENSE.md file is the license text for Postprocessing (Zlib).", source_url: "https://github.com/pmndrs/postprocessing/blob/HEAD/LICENSE.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official pmndrs/postprocessing release v6.39.6 confirms version 6.39.6 of Postprocessing.", source_url: "https://github.com/pmndrs/postprocessing/releases/tag/v6.39.6", source_tier: "tier1_official_primary", version_scope: "6.39.6", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official package.json at HEAD declares Postprocessing: A post processing library for three.js.", source_url: "https://github.com/pmndrs/postprocessing/blob/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official GitHub repository pmndrs/postprocessing is the upstream source repository for Postprocessing."
    source_url: "https://github.com/pmndrs/postprocessing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official package.json at HEAD lists three among Postprocessing's dependency fields."
    source_url: "https://github.com/pmndrs/postprocessing/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official README at HEAD is the project README for Postprocessing in the pmndrs/postprocessing repository."
    source_url: "https://github.com/pmndrs/postprocessing/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "postprocessing"
  install_command: "npm install postprocessing"
  module_formats: ["esm", "cjs"]
maintainer:
  name: vanruesc
  type: unknown
---

# Postprocessing

## Overview
Post-processing effects library for Three.js and WebGL.

## When to use
- You are working on a npm project and need: Post-processing effects library for Three.js and WebGL.

## When to avoid
- Your license policy cannot accept Zlib terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install postprocessing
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
- Latest stable recorded at creation: 6.39.6 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists postprocessing version 6.39.6 under license Zlib (accessed 2026-12-12). | registry.npmjs.org/postprocessing | 2026-12-12 |
| `ev-002` | Demand evidence: 1,922,195 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/postprocessing | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
