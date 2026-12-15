---
schema_version: "2.0.0"
id: "tech:postcss-import"
record_revision: 2
kind: "library"
name: "postcss-import"
aliases: []
summary: postcss-import is a PostCSS plugin to transform `@import` rules by inlining content from local files, node modules or web_modules.
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "postcss-import", github_repo: "postcss/postcss-import"}
links:
  official_site: null
  documentation: "https://github.com/postcss/postcss-import/blob/HEAD/README.md"
  repository: "https://github.com/postcss/postcss-import"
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
  note: "Listed on the npm registry at version 17.0.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"17.0.1","lts":null,"tracked_majors":[{"major":"5","status":"eol","released_at":"2015-01-26"},{"major":"6","status":"eol","released_at":"2015-06-17","snapshot_path":"knowledge/versions/tech-postcss-import/6.md","migration_url":"https://registry.npmjs.org/postcss-import"},{"major":"7","status":"eol","released_at":"2015-08-25","snapshot_path":"knowledge/versions/tech-postcss-import/7.md","migration_url":"https://registry.npmjs.org/postcss-import"},{"major":"8","status":"eol","released_at":"2016-01-27","snapshot_path":"knowledge/versions/tech-postcss-import/8.md","migration_url":"https://registry.npmjs.org/postcss-import"},{"major":"9","status":"eol","released_at":"2016-12-03","snapshot_path":"knowledge/versions/tech-postcss-import/9.md","migration_url":"https://registry.npmjs.org/postcss-import"},{"major":"10","status":"eol","released_at":"2017-05-12","snapshot_path":"knowledge/versions/tech-postcss-import/10.md","migration_url":"https://registry.npmjs.org/postcss-import"},{"major":"11","status":"eol","released_at":"2017-09-16","snapshot_path":"knowledge/versions/tech-postcss-import/11.md","migration_url":"https://registry.npmjs.org/postcss-import"},{"major":"12","status":"eol","released_at":"2018-08-04","snapshot_path":"knowledge/versions/tech-postcss-import/12.md","migration_url":"https://registry.npmjs.org/postcss-import"},{"major":"13","status":"eol","released_at":"2020-10-20","snapshot_path":"knowledge/versions/tech-postcss-import/13.md","migration_url":"https://registry.npmjs.org/postcss-import"},{"major":"14","status":"current","released_at":"2020-12-14"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: PostCSS plugin to import CSS files."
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
  - target_id: "tech:vite"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "postcss-import runs inside the PostCSS pipeline used by Vite."
    status: "verified"
    evidence_ids: ["ev-005"]
  - target_id: "tech:tailwindcss"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "postcss-import inlines import statements in Tailwind CSS builds."
    status: "verified"
    evidence_ids: ["ev-002"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE file in the postcss-import repository states MIT terms.", source_url: "https://github.com/postcss/postcss-import/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official postcss-import repository README describes postcss-import and its usage.", source_url: "https://github.com/postcss/postcss-import/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official package.json manifest in the postcss-import repository declares the postcss-import package."
    source_url: "https://github.com/postcss/postcss-import/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official postcss/postcss-import release 17.0.1 confirms postcss-import version 17.0.1 published."
    source_url: "https://github.com/postcss/postcss-import/releases/tag/17.0.1"
    source_tier: "tier1_official_primary"
    version_scope: "17.0.1"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official postcss-import documentation describes using postcss-import."
    source_url: "https://github.com/postcss/postcss-import/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/postcss/postcss-import). npm registry postcss-import@17.0.1 (main/types/exports inspected) plus README for postcss/postcss-import describing “PostCSS plugin to imp…'
    source_url: https://github.com/postcss/postcss-import
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-007"
    claim: "Official postcss/postcss-import releases page lists published postcss-import releases."
    source_url: "https://github.com/postcss/postcss-import/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-008
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/postcss/postcss-import). README: ''PostCSS plugin to transform `@import` rules by inlining content. This plugin can consume local files, node modules or web_modules.'''
    source_url: https://github.com/postcss/postcss-import
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: postcss
  type: company
  url: https://github.com/postcss
spec:
  package_ecosystem: npm
  package_name: postcss-import
  install_command: npm install postcss-import
  module_formats:
    - cjs
  runtime_requirements: Node.js with PostCSS
  tree_shakeable: null
  typescript_types: definitely_typed
  zero_dependencies: false
---

# postcss-import

## Overview
PostCSS plugin to import CSS files.

## When to use
- You are working on a npm project and need: PostCSS plugin to import CSS files.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install postcss-import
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
- Latest stable recorded at creation: 17.0.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists postcss-import version 17.0.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/postcss-import | 2026-12-12 |
| `ev-002` | Demand evidence: 53,181,028 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/postcss-import | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
