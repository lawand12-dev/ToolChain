---
schema_version: "2.0.0"
id: "tech:vue-i18n"
record_revision: 3
kind: "library"
name: "Vue I18n"
aliases: []
summary: "Vue i18n internationalization plugin for Vue applications."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "vue-i18n", github_repo: "intlify/vue-i18n"}
links:
  official_site: "https://github.com/intlify/vue-i18n/tree/master/packages/vue-i18n#readme"
  documentation: https://vue-i18n.intlify.dev
  repository: "https://github.com/intlify/vue-i18n"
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
  note: "Listed on the npm registry at version 11.4.29 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"11.4.29","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2014-05-04"},{"major":"1","status":"eol","released_at":"2015-01-09","snapshot_path":"knowledge/versions/tech-vue-i18n/1.md","migration_url":"https://registry.npmjs.org/vue-i18n"},{"major":"2","status":"eol","released_at":"2015-06-28","snapshot_path":"knowledge/versions/tech-vue-i18n/2.md","migration_url":"https://registry.npmjs.org/vue-i18n"},{"major":"3","status":"eol","released_at":"2016-04-18","snapshot_path":"knowledge/versions/tech-vue-i18n/3.md","migration_url":"https://registry.npmjs.org/vue-i18n"},{"major":"4","status":"eol","released_at":"2016-05-10","snapshot_path":"knowledge/versions/tech-vue-i18n/4.md","migration_url":"https://registry.npmjs.org/vue-i18n"},{"major":"5","status":"eol","released_at":"2017-02-04","snapshot_path":"knowledge/versions/tech-vue-i18n/5.md","migration_url":"https://registry.npmjs.org/vue-i18n"},{"major":"6","status":"eol","released_at":"2017-04-05","snapshot_path":"knowledge/versions/tech-vue-i18n/6.md","migration_url":"https://registry.npmjs.org/vue-i18n"},{"major":"7","status":"eol","released_at":"2017-05-29","snapshot_path":"knowledge/versions/tech-vue-i18n/7.md","migration_url":"https://registry.npmjs.org/vue-i18n"},{"major":"8","status":"eol","released_at":"2018-06-23","snapshot_path":"knowledge/versions/tech-vue-i18n/8.md","migration_url":"https://registry.npmjs.org/vue-i18n"},{"major":"9","status":"unknown","released_at":"2021-02-27"},{"major":"10","status":"unknown","released_at":"2024-09-10"},{"major":"11","status":"current","released_at":"2024-12-24"},{"major":"12","status":"unknown","released_at":"2025-03-17"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Vue i18n internationalization plugin for Vue applications."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:vue
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: "tech:i18next"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "vue-i18n and i18next both provide internationalization; vue-i18n is a Vue plugin while i18next is framework-agnostic."
    status: "conditional"
    evidence_ids: ["ev-008"]
  - target_id: "tech:react-intl"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "vue-i18n and React Intl both localize component trees; vue-i18n targets Vue while React Intl targets React."
    status: "conditional"
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official intlify/vue-i18n LICENSE file contains The MIT License text for Vue I18n.", source_url: "https://raw.githubusercontent.com/intlify/vue-i18n/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official intlify/vue-i18n release v11.4.29 is the vue-i18n 11.4.29 release recorded for this package.", source_url: "https://github.com/intlify/vue-i18n/releases/tag/v11.4.29", source_tier: "tier1_official_primary", version_scope: "11.4.29", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official packages/vue-i18n/package.json at tag v11.4.29 sets name vue-i18n, version 11.4.29, license MIT, main index.js and module dist/vue-i18n.mjs.", source_url: "https://raw.githubusercontent.com/intlify/vue-i18n/v11.4.29/packages/vue-i18n/package.json", source_tier: "tier1_official_primary", version_scope: "11.4.29", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official vue-i18n README describes Vue I18n as an internationalization plugin for Vue.js."
    source_url: "https://raw.githubusercontent.com/intlify/vue-i18n/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Vue I18n documentation is published at vue-i18n.intlify.dev."
    source_url: "https://vue-i18n.intlify.dev"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official packages/vue-i18n/package.json at tag v11.4.29 lists peerDependencies vue ^3.0.0."
    source_url: "https://raw.githubusercontent.com/intlify/vue-i18n/v11.4.29/packages/vue-i18n/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "11.4.29"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official intlify/vue-i18n releases page lists the 11.x release history for this package."
    source_url: "https://github.com/intlify/vue-i18n/releases"
    source_tier: "tier1_official_primary"
    version_scope: "11.x"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official i18next website presents i18next as the open-source way to make a site or app multilingual across React, Next, Astro and many other frameworks."
    source_url: "https://www.i18next.com/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official FormatJS React Intl documentation covers installation, message declaration, extraction and React Intl components."
    source_url: "https://formatjs.github.io/docs/react-intl/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "vue-i18n"
  install_command: "npm install vue-i18n"
  module_formats: ["esm", "cjs"]
maintainer:
  name: kazupon
  type: unknown
---

# Vue I18n

## Overview
Vue i18n internationalization plugin for Vue applications.

## When to use
- You are working on a npm project and need: Vue i18n internationalization plugin for Vue applications.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install vue-i18n
```

## Configuration and usage
See the upstream documentation at https://github.com/intlify/vue-i18n/tree/master/packages/vue-i18n#readme; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 11.4.29 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists vue-i18n version 11.4.29 under license MIT (accessed 2026-12-12). | registry.npmjs.org/vue-i18n | 2026-12-12 |
| `ev-002` | Demand evidence: 5,748,515 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/vue-i18n | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
