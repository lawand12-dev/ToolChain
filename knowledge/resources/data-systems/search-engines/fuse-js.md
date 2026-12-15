---
schema_version: "2.0.0"
id: "tech:fuse-js"
record_revision: 3
kind: "library"
name: "Fuse.js"
aliases: []
summary: "Fuse.js lightweight fuzzy search library."
primary_category: "data-systems"
subcategory: "search-engines"
tags: ["open-source"]
external_ids: {npm_package: "fuse.js", github_repo: "krisk/Fuse"}
links:
  official_site: null
  documentation: https://fusejs.io/
  repository: "https://github.com/krisk/Fuse"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "Apache-2.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "Apache-2.0 licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 7.5.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"7.5.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2014-04-07"},{"major":"2","status":"eol","released_at":"2016-02-05","snapshot_path":"knowledge/versions/tech-fuse-js/2.md","migration_url":"https://registry.npmjs.org/fuse.js"},{"major":"3","status":"eol","released_at":"2017-04-27","snapshot_path":"knowledge/versions/tech-fuse-js/3.md","migration_url":"https://registry.npmjs.org/fuse.js"},{"major":"5","status":"eol","released_at":"2020-04-02","snapshot_path":"knowledge/versions/tech-fuse-js/5.md","migration_url":"https://registry.npmjs.org/fuse.js"},{"major":"6","status":"eol","released_at":"2020-05-14","snapshot_path":"knowledge/versions/tech-fuse-js/6.md","migration_url":"https://registry.npmjs.org/fuse.js"},{"major":"7","status":"current","released_at":"2023-10-25"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Fuse.js lightweight fuzzy search library."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:typescript
    relation: works_with
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: "tech:minisearch"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Fuse.js and MiniSearch both provide in-memory search over document collections in JavaScript, with Fuse.js focused on fuzzy matching."
    status: "conditional"
    evidence_ids: ["ev-008"]
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Fuse.js provides lightweight fuzzy search for JavaScript applications running in browsers and Node.js."
    status: "conditional"
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official krisk/Fuse LICENSE file states the Apache-2.0 license terms for Fuse.js.", source_url: "https://raw.githubusercontent.com/krisk/Fuse/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official krisk/Fuse README presents the Fuse.js project.", source_url: "https://raw.githubusercontent.com/krisk/Fuse/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official krisk/Fuse release v7.5.0 confirms Fuse.js version 7.5.0.", source_url: "https://github.com/krisk/Fuse/releases/tag/v7.5.0", source_tier: "tier1_official_primary", version_scope: "7.5.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official krisk/Fuse repository contains the Fuse.js source code and project files."
    source_url: "https://github.com/krisk/Fuse"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "The official Fuse.js documentation site presents Fuse.js."
    source_url: "https://fusejs.io/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official krisk/Fuse releases page lists versioned releases of Fuse.js."
    source_url: "https://github.com/krisk/Fuse/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official krisk/Fuse README describes Fuse.js as a lightweight fuzzy-search library written in TypeScript."
    source_url: "https://raw.githubusercontent.com/krisk/Fuse/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official lucaong/minisearch repository presents Minisearch."
    source_url: "https://github.com/lucaong/minisearch"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official nodejs/node repository presents Node.js."
    source_url: "https://github.com/nodejs/node"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "fuse.js"
  install_command: "npm install fuse.js"
  module_formats: ["esm", "cjs"]
maintainer:
  name: krisk
  type: unknown
---

# Fuse.js

## Overview
Fuse.js lightweight fuzzy search library.

## When to use
- You are working on a npm project and need: Fuse.js lightweight fuzzy search library.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install fuse.js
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
- Latest stable recorded at creation: 7.5.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists fuse.js version 7.5.0 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/fuse.js | 2026-12-12 |
| `ev-002` | Demand evidence: 21,794,167 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/fuse.js | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
