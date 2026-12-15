---
schema_version: "2.0.0"
id: "tech:eslint-config-airbnb"
record_revision: 2
kind: "developer_tool"
name: "eslint-config-airbnb"
aliases: []
summary: "Airbnb's ESLint config, following our styleguide."
primary_category: "quality-security"
subcategory: "linting-formatting"
tags: ["open-source"]
external_ids: {npm_package: "eslint-config-airbnb", github_repo: "airbnb/javascript"}
links:
  official_site: null
  documentation: "https://github.com/airbnb/javascript/blob/HEAD/packages/eslint-config-airbnb/README.md"
  repository: "https://github.com/airbnb/javascript"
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
  note: "Listed on the npm registry at version 19.0.4 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "19.0.4", lts: null, tracked_majors: [{"major": "19", "status": "current", "released_at": null}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Airbnb's ESLint config, following our styleguide."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:eslint
    relation: requires
    status: verified
    evidence_ids: ["ev-004"]
  - target_id: tech:eslint-plugin-react
    relation: requires
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: tech:eslint-plugin-import
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:jsx-a11y
    relation: requires
    status: verified
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "The eslint-config-airbnb LICENSE.md file in airbnb/javascript states the MIT License terms for the package.", "source_url": "https://github.com/airbnb/javascript/blob/HEAD/packages/eslint-config-airbnb/LICENSE.md", "source_tier": "tier1_official_primary", "version_scope": "19.0.4", "observed_at": "2026-12-15"}
  - {"id": "ev-002", "claim": "The eslint-config-airbnb README presents Airbnb's ESLint config, following the Airbnb styleguide.", "source_url": "https://github.com/airbnb/javascript/blob/HEAD/packages/eslint-config-airbnb/README.md", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-15"}
  - id: "ev-003"
    claim: "The airbnb/javascript repository presents the Airbnb JavaScript style guide, including eslint-config-airbnb."
    source_url: "https://github.com/airbnb/javascript"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "The eslint-config-airbnb package.json manifest declares eslint as a peer dependency."
    source_url: "https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "The eslint-config-airbnb package.json manifest declares eslint-plugin-react as a peer dependency."
    source_url: "https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "The eslint-config-airbnb package.json manifest declares eslint-plugin-import as a peer dependency."
    source_url: "https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "The eslint-config-airbnb package.json manifest declares eslint-plugin-jsx-a11y as a peer dependency."
    source_url: "https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-008
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/airbnb/javascript). README for airbnb/javascript describes “Airbnb''s ESLint config, following our styleguide.” (heading: Airbnb JavaScript Style Guide() {); instal…'
    source_url: https://github.com/airbnb/javascript
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: airbnb
  type: company
  url: https://github.com/airbnb
spec:
  interface: cli
  install_methods:
    - npm
  primary_workflows:
    - shareable_eslint_config
    - styleguide_rule_enforcement
  config_files:
    - webpack.config.js
    - .eslintrc
    - .eslintrc.js
    - .eslintrc.json
  ci_integration: null
  offline_capable: true
  lsp_or_ide_support: true
---

# eslint-config-airbnb

## Overview
Airbnb's ESLint config, following our styleguide.

## When to use
- You are working on a npm project and need: Airbnb's ESLint config, following our styleguide.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install eslint-config-airbnb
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
- Latest stable recorded at creation: 19.0.4 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists eslint-config-airbnb version 19.0.4 under license MIT (accessed 2026-12-12). | registry.npmjs.org/eslint-config-airbnb | 2026-12-12 |
| `ev-002` | Demand evidence: 3,580,537 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/eslint-config-airbnb | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
