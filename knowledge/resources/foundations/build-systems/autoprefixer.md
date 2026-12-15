---
schema_version: "2.0.0"
id: "tech:autoprefixer"
record_revision: 2
kind: "developer_tool"
name: "autoprefixer"
aliases: []
summary: "Parse CSS and add vendor prefixes to CSS rules using values from the Can I Use website."
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source"]
external_ids: {npm_package: "autoprefixer", github_repo: "postcss/autoprefixer"}
links:
  official_site: null
  documentation: https://twitter.com/autoprefixer
  repository: "https://github.com/postcss/autoprefixer"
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
  note: "Listed on the npm registry at version 10.7.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "10.7.1", lts: null, tracked_majors: [{"major": "10", "status": "current", "released_at": "2020-09-15"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Parse CSS and add vendor prefixes to CSS rules using values from the Can I Use website."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:picocolors
    relation: requires
    conditions: "The autoprefixer package declares picocolors as a dependency in its package.json."
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: "tech:postcss"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Autoprefixer is a PostCSS plugin and its package.json declares a postcss dependency range."
    status: "verified"
    evidence_ids: ["ev-007"]
  - target_id: "tech:postcss-import"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Autoprefixer and postcss-import are both PostCSS plugins combined in one PostCSS pipeline."
    status: "conditional"
    evidence_ids: ["ev-007", "ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official postcss/autoprefixer LICENSE file contains The MIT License text for Autoprefixer.", source_url: "https://github.com/postcss/autoprefixer/blob/main/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official postcss/autoprefixer repository describes Autoprefixer parsing CSS and adding vendor prefixes using Can I Use data.", source_url: "https://github.com/postcss/autoprefixer", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official postcss/autoprefixer release 10.7.1 confirms autoprefixer version 10.7.1.", source_url: "https://github.com/postcss/autoprefixer/releases/tag/10.7.1", source_tier: "tier1_official_primary", version_scope: "10.7.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official postcss/autoprefixer repository contains the Autoprefixer PostCSS plugin source."
    source_url: "https://github.com/postcss/autoprefixer"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official autoprefixer package.json declares picocolors ^1.1.1 as a dependency."
    source_url: "https://github.com/postcss/autoprefixer/blob/main/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/postcss/autoprefixer). README for postcss/autoprefixer describes “Parse CSS and add vendor prefixes to CSS rules using values from the Can I Use website.” (heading…'
    source_url: https://github.com/postcss/autoprefixer
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-007"
    claim: "Official autoprefixer package.json declares a postcss dependency range for the PostCSS plugin."
    source_url: "https://github.com/postcss/autoprefixer/blob/main/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official postcss-import repository presents postcss-import as a PostCSS plugin for CSS imports."
    source_url: "https://github.com/postcss/postcss-import"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: postcss
  type: company
  url: https://github.com/postcss
spec:
  interface: cli
  install_methods:
    - npm
    - npx
  primary_workflows:
    - css_vendor_prefixing
    - postcss_plugin_processing
  config_files:
    - webpack.config.js
    - postcss.config.js
  ci_integration: null
  offline_capable: true
  lsp_or_ide_support: false
---

# autoprefixer

## Overview
Parse CSS and add vendor prefixes to CSS rules using values from the Can I Use website.

## When to use
- You are working on a npm project and need: Parse CSS and add vendor prefixes to CSS rules using values from the Can I Use website.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install autoprefixer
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
- Latest stable recorded at creation: 10.7.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists autoprefixer version 10.7.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/autoprefixer | 2026-12-12 |
| `ev-002` | Demand evidence: 86,141,155 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/autoprefixer | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
