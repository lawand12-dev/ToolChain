---
schema_version: "2.0.0"
id: "tech:postcss-nested"
record_revision: 3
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
  documentation: "https://github.com/postcss/postcss-nested/blob/HEAD/README.md"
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
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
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
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "postcss-nested's package.json lists typescript in devDependencies, so TypeScript tooling is used when developing the plugin."
    status: "verified"
    evidence_ids: ["ev-003"]
  - target_id: "tech:postcss-import"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both postcss-nested and postcss-import are PostCSS plugins that extend CSS processing."
    status: "conditional"
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official postcss/postcss-nested LICENSE file is the license text for postcss-nested (MIT).", source_url: "https://github.com/postcss/postcss-nested/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official postcss/postcss-nested release 9.0.1 confirms version 9.0.1 of postcss-nested.", source_url: "https://github.com/postcss/postcss-nested/releases/tag/9.0.1", source_tier: "tier1_official_primary", version_scope: "9.0.1", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official package.json at HEAD declares postcss-nested: PostCSS plugin to unwrap nested rules like how Sass does it.", source_url: "https://github.com/postcss/postcss-nested/blob/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official GitHub repository postcss/postcss-nested is the upstream source repository for postcss-nested."
    source_url: "https://github.com/postcss/postcss-nested"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official package.json at HEAD lists postcss among postcss-nested's dependency fields."
    source_url: "https://github.com/postcss/postcss-nested/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official README at HEAD presents postcss-nested as a PostCSS plugin to unwrap nested rules closer to Sass syntax."
    source_url: "https://github.com/postcss/postcss-nested/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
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
