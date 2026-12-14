---
schema_version: "2.0.0"
id: "tech:eslint-plugin-vue"
record_revision: 1
kind: "developer_tool"
name: "eslint-plugin-vue"
aliases: []
summary: eslint-plugin-vue is the official ESLint plugin for Vue.js, with documentation on its official website.
primary_category: "quality-security"
subcategory: "linting-formatting"
tags: ["open-source"]
external_ids: {npm_package: "eslint-plugin-vue", github_repo: "vuejs/eslint-plugin-vue"}
links:
  official_site: "https://eslint.vuejs.org"
  documentation: null
  repository: "https://github.com/vuejs/eslint-plugin-vue"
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
  note: "Listed on the npm registry at version 10.13.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"10.13.0","lts":null,"tracked_majors":[{"major":"3","status":"eol","released_at":"2017-06-18"},{"major":"4","status":"eol","released_at":"2018-01-06","snapshot_path":"knowledge/versions/tech-eslint-plugin-vue/4.md","migration_url":"https://registry.npmjs.org/eslint-plugin-vue"},{"major":"5","status":"eol","released_at":"2019-02-14","snapshot_path":"knowledge/versions/tech-eslint-plugin-vue/5.md","migration_url":"https://registry.npmjs.org/eslint-plugin-vue"},{"major":"6","status":"eol","released_at":"2019-11-07","snapshot_path":"knowledge/versions/tech-eslint-plugin-vue/6.md","migration_url":"https://registry.npmjs.org/eslint-plugin-vue"},{"major":"7","status":"eol","released_at":"2020-09-30","snapshot_path":"knowledge/versions/tech-eslint-plugin-vue/7.md","migration_url":"https://registry.npmjs.org/eslint-plugin-vue"},{"major":"8","status":"eol","released_at":"2021-10-29","snapshot_path":"knowledge/versions/tech-eslint-plugin-vue/8.md","migration_url":"https://registry.npmjs.org/eslint-plugin-vue"},{"major":"9","status":"unknown","released_at":"2022-05-18"},{"major":"10","status":"current","released_at":"2025-03-05"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Official ESLint plugin for Vue.js."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:semver
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists eslint-plugin-vue version 10.13.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/eslint-plugin-vue", "source_tier": "tier2_registry_advisory", "version_scope": "10.13.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 10,410,642 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/eslint-plugin-vue", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:eslint-plugin-vue: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/vuejs/eslint-plugin-vue).'
    source_url: https://github.com/vuejs/eslint-plugin-vue
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:semver for tech:eslint-plugin-vue: npm registry dependencies of eslint-plugin-vue@10.13.0: semver ^7.8.5 (source: https://registry.npmjs.org/eslint-plugin-vue).'
    source_url: https://registry.npmjs.org/eslint-plugin-vue
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:eslint-plugin-vue: versions.tracked_majors (source: https://github.com/vuejs/eslint-plugin-vue/releases).'
    source_url: https://github.com/vuejs/eslint-plugin-vue/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/vuejs/eslint-plugin-vue). README for vuejs/eslint-plugin-vue describes “Official ESLint plugin for Vue.js.” (heading: eslint-plugin-vue); install tokens seen: npm.'
    source_url: https://github.com/vuejs/eslint-plugin-vue
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/eslint-plugin-vue). npm time: major 3 last published 2017-11-16; major 6 first published 2019-11-06; zero publishes since || npm time: major 4 la…'
    source_url: https://registry.npmjs.org/eslint-plugin-vue
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-008
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/vuejs/eslint-plugin-vue). README: ''Official ESLint plugin for Vue.js'' and Documentation ''Please refer to the official website.'' (eslint.vuejs.org)'
    source_url: https://github.com/vuejs/eslint-plugin-vue
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: vuejs
  type: company
  url: https://github.com/vuejs
spec:
  interface: cli
  install_methods:
    - npm
  primary_workflows:
    - vue_specific_lint_rules
  config_files: []
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: true
---

# eslint-plugin-vue

## Overview
Official ESLint plugin for Vue.js.

## When to use
- You are working on a npm project and need: Official ESLint plugin for Vue.js.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install eslint-plugin-vue
```

## Configuration and usage
See the upstream documentation at https://eslint.vuejs.org; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 10.13.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists eslint-plugin-vue version 10.13.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/eslint-plugin-vue | 2026-12-12 |
| `ev-002` | Demand evidence: 10,410,642 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/eslint-plugin-vue | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
