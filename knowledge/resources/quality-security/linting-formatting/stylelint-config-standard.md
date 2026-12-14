---
schema_version: "2.0.0"
id: "tech:stylelint-config-standard"
record_revision: 1
kind: "developer_tool"
name: "stylelint-config-standard"
aliases: []
summary: "Standard shareable config for Stylelint."
primary_category: "quality-security"
subcategory: "linting-formatting"
tags: ["open-source"]
external_ids: {npm_package: "stylelint-config-standard", github_repo: "stylelint/stylelint-config-standard"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/stylelint/stylelint-config-standard"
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
  note: "Listed on the npm registry at version 41.1.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"41.1.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2016-01-11"},{"major":"1","status":"eol","released_at":"2016-01-20"},{"major":"2","status":"eol","released_at":"2016-01-22"},{"major":"3","status":"eol","released_at":"2016-01-27"},{"major":"4","status":"eol","released_at":"2016-03-07"},{"major":"5","status":"eol","released_at":"2016-04-07"},{"major":"6","status":"eol","released_at":"2016-04-19"},{"major":"7","status":"eol","released_at":"2016-05-07"},{"major":"8","status":"eol","released_at":"2016-05-19"},{"major":"9","status":"eol","released_at":"2016-06-13"},{"major":"10","status":"eol","released_at":"2016-06-30"},{"major":"11","status":"eol","released_at":"2016-07-13"},{"major":"12","status":"eol","released_at":"2016-08-02"},{"major":"13","status":"eol","released_at":"2016-08-28"},{"major":"14","status":"eol","released_at":"2016-10-22"},{"major":"15","status":"eol","released_at":"2016-11-19"},{"major":"16","status":"eol","released_at":"2017-02-02"},{"major":"17","status":"eol","released_at":"2017-07-16"},{"major":"18","status":"eol","released_at":"2017-11-26"},{"major":"19","status":"eol","released_at":"2019-09-15"},{"major":"20","status":"eol","released_at":"2020-02-09"},{"major":"21","status":"eol","released_at":"2021-03-06"},{"major":"22","status":"eol","released_at":"2021-04-24"},{"major":"23","status":"eol","released_at":"2021-10-21"},{"major":"24","status":"eol","released_at":"2021-11-14"},{"major":"25","status":"eol","released_at":"2022-02-08"},{"major":"26","status":"eol","released_at":"2022-06-08"},{"major":"27","status":"eol","released_at":"2022-08-11"},{"major":"28","status":"eol","released_at":"2022-08-21"},{"major":"29","status":"eol","released_at":"2022-10-15"},{"major":"30","status":"eol","released_at":"2023-02-09"},{"major":"31","status":"eol","released_at":"2023-03-16"},{"major":"32","status":"eol","released_at":"2023-04-01"},{"major":"33","status":"eol","released_at":"2023-04-16"},{"major":"34","status":"eol","released_at":"2023-07-04"},{"major":"35","status":"eol","released_at":"2023-12-08"},{"major":"36","status":"unknown","released_at":"2023-12-25"},{"major":"37","status":"unknown","released_at":"2025-01-12"},{"major":"38","status":"unknown","released_at":"2025-04-06"},{"major":"39","status":"unknown","released_at":"2025-07-29"},{"major":"40","status":"unknown","released_at":"2026-01-15"},{"major":"41","status":"current","released_at":"2026-11-03"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Standard shareable config for Stylelint."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:stylelint
    relation: requires
    status: verified
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists stylelint-config-standard version 41.1.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/stylelint-config-standard", "source_tier": "tier2_registry_advisory", "version_scope": "41.1.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 8,969,854 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/stylelint-config-standard", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:stylelint-config-standard: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/stylelint/stylelint-config-standard).'
    source_url: https://github.com/stylelint/stylelint-config-standard
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:stylelint-config-standard: versions.tracked_majors (source: https://github.com/stylelint/stylelint-config-standard/releases).'
    source_url: https://github.com/stylelint/stylelint-config-standard/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:stylelint for tech:stylelint-config-standard: npm registry peerDependencies of stylelint-config-standard@41.1.0: stylelint@^18.0.0 (source: https://registry.npmjs.org/stylelint-config-standard).'
    source_url: https://registry.npmjs.org/stylelint-config-standard
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/stylelint/stylelint-config-standard). README for stylelint/stylelint-config-standard describes “Standard shareable config for Stylelint.” (heading: stylelint-confi…'
    source_url: https://github.com/stylelint/stylelint-config-standard
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/stylelint-config-standard). npm time: major 0 last published 2016-01-12; major 16 first published 2017-02-02; zero publishes since || npm time: m…'
    source_url: https://registry.npmjs.org/stylelint-config-standard
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: stylelint
  type: company
  url: https://github.com/stylelint
spec:
  interface: cli
  install_methods:
    - npm
  primary_workflows:
    - shareable_stylelint_config
    - standard_css_rules
  config_files: []
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# stylelint-config-standard

## Overview
Standard shareable config for Stylelint.

## When to use
- You are working on a npm project and need: Standard shareable config for Stylelint.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install stylelint-config-standard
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
- Latest stable recorded at creation: 41.1.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists stylelint-config-standard version 41.1.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/stylelint-config-standard | 2026-12-12 |
| `ev-002` | Demand evidence: 8,969,854 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/stylelint-config-standard | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
