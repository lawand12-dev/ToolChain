---
schema_version: "2.0.0"
id: "tech:less"
record_revision: 2
kind: "runtime_toolchain"
name: "less"
aliases: []
summary: Less, which stands for Leaner Style Sheets, is a backwards-compatible language extension for CSS, and Less.js is the JavaScript tool that converts Less styles to CSS styles.
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source"]
external_ids: {npm_package: "less", github_repo: "less/less"}
links:
  official_site: null
  documentation: "https://lesscss.org/usage/"
  repository: "https://github.com/less/less"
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
  note: "Listed on the npm registry at version 4.9.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.9.1","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2013-07-22"},{"major":"2","status":"eol","released_at":"2014-11-09","snapshot_path":"knowledge/versions/tech-less/2.md","migration_url":"https://registry.npmjs.org/less"},{"major":"4","status":"current","released_at":"2020-12-18"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Leaner CSS (less package)."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:graceful-fs
    relation: requires
    status: conditional
    evidence_ids: ["ev-006"]
  - target_id: tech:make-dir
    relation: requires
    status: conditional
    evidence_ids: ["ev-007"]
  - target_id: "tech:sass"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Less and Sass are both CSS preprocessors; Less extends CSS with variables and mixins while Sass uses its own stylesheet syntaxes."
    status: "conditional"
    evidence_ids: ["ev-010"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official less/less LICENSE at HEAD states Apache-2.0 terms for less.", source_url: "https://raw.githubusercontent.com/less/less/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official less/less release v4.9.1 confirms less version 4.9.1.", source_url: "https://github.com/less/less/releases/tag/v4.9.1", source_tier: "tier1_official_primary", version_scope: "4.9.1", observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official less/less repository is published under the less GitHub account and hosts the less source."
    source_url: "https://github.com/less/less"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official less/less releases page publishes the 4.x release history used for tracked majors."
    source_url: "https://github.com/less/less/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/less/less). README for less/less describes “Leaner CSS (less package).”; install tokens seen: npm.'
    source_url: https://github.com/less/less
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-006"
    claim: "Official less/less packages/less/package.json manifest at release v4.9.1 lists graceful-fs for the less package."
    source_url: "https://raw.githubusercontent.com/less/less/v4.9.1/packages/less/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official less/less packages/less/package.json manifest at release v4.9.1 lists make-dir for the less package."
    source_url: "https://raw.githubusercontent.com/less/less/v4.9.1/packages/less/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official less/less releases page lists versioned less releases with their publication history."
    source_url: "https://github.com/less/less/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-009
    claim: 'Staging draft evidence: summary enriched from official page (source: https://lesscss.org). Official Less documentation (linked from the less README): ''Less (which stands for Leaner Style Sheets) is a backwards-compatible language extension for CSS. This is…'
    source_url: https://lesscss.org
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-010"
    claim: "Official Sass site describes Sass as a CSS preprocessor compiler."
    source_url: "https://sass-lang.com/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: less
  type: company
  url: https://github.com/less
spec:
  role: compiler
  target_languages:
    - Less
    - CSS
  install_methods:
    - npm
  lockfile_formats: []
  supported_specs:
    - Less stylesheet language
    - CSS compilation output
  native_targets:
    - node
    - web
---

# less

## Overview
Leaner CSS (less package).

## When to use
- You are working on a npm project and need: Leaner CSS (less package).

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install less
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
- Latest stable recorded at creation: 4.9.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists less version 4.9.1 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/less | 2026-12-12 |
| `ev-002` | Demand evidence: 15,427,976 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/less | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
