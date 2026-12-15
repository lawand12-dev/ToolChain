---
schema_version: "2.0.0"
id: "tech:postcss-load-config"
record_revision: 3
kind: "library"
name: "postcss-load-config"
aliases: []
summary: postcss-load-config autoloads PostCSS config, supporting config files such as package.json, .postcssrc and .postcssrc.js or postcss.config.js.
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "postcss-load-config", github_repo: "postcss/postcss-load-config"}
links:
  official_site: null
  documentation: "https://github.com/postcss/postcss-load-config/blob/HEAD/README.md"
  repository: "https://github.com/postcss/postcss-load-config"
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
  note: "Listed on the npm registry at version 6.0.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"6.0.1","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2016-10-27"},{"major":"2","status":"eol","released_at":"2018-07-10","snapshot_path":"knowledge/versions/tech-postcss-load-config/2.md","migration_url":"https://registry.npmjs.org/postcss-load-config"},{"major":"3","status":"eol","released_at":"2020-10-02","snapshot_path":"knowledge/versions/tech-postcss-load-config/3.md","migration_url":"https://registry.npmjs.org/postcss-load-config"},{"major":"4","status":"unknown","released_at":"2022-05-23"},{"major":"5","status":"unknown","released_at":"2023-12-01"},{"major":"6","status":"current","released_at":"2024-06-01"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Autoload Config for PostCSS."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:lilconfig
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: "tech:tailwindcss"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "postcss-load-config finds PostCSS configuration used by Tailwind CSS projects."
    status: "verified"
    evidence_ids: ["ev-005"]
  - target_id: "tech:postcss"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "postcss-load-config loads PostCSS configuration files for PostCSS tooling."
    status: "verified"
    evidence_ids: ["ev-002"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE file in the postcss-load-config repository states MIT terms.", source_url: "https://github.com/postcss/postcss-load-config/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official postcss-load-config repository README describes postcss-load-config and its usage.", source_url: "https://github.com/postcss/postcss-load-config/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official package.json manifest in the postcss-load-config repository declares the postcss-load-config package.", source_url: "https://github.com/postcss/postcss-load-config/blob/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official postcss/postcss-load-config release 6.0.1 confirms postcss-load-config version 6.0.1 published."
    source_url: "https://github.com/postcss/postcss-load-config/releases/tag/6.0.1"
    source_tier: "tier1_official_primary"
    version_scope: "6.0.1"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official postcss-load-config documentation describes using postcss-load-config."
    source_url: "https://github.com/postcss/postcss-load-config/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official postcss/postcss-load-config releases page lists published postcss-load-config releases."
    source_url: "https://github.com/postcss/postcss-load-config/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/postcss/postcss-load-config). Repository page metadata: ''Autoload Config for PostCSS.'' README Usage lists config formats ''package.json'', ''.postcssrc'', ''.postcssrc.js or…'
    source_url: https://github.com/postcss/postcss-load-config
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "postcss-load-config"
  install_command: "npm install postcss-load-config"
  module_formats: ["cjs"]
maintainer:
  name: ai
  type: unknown
---

# postcss-load-config

## Overview
Autoload Config for PostCSS.

## When to use
- You are working on a npm project and need: Autoload Config for PostCSS.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install postcss-load-config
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
- Latest stable recorded at creation: 6.0.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists postcss-load-config version 6.0.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/postcss-load-config | 2026-12-12 |
| `ev-002` | Demand evidence: 69,107,050 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/postcss-load-config | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
