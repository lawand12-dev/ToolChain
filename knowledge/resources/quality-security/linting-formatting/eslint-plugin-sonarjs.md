---
schema_version: "2.0.0"
id: "tech:eslint-plugin-sonarjs"
record_revision: 1
kind: "developer_tool"
name: "eslint-plugin-sonarjs"
aliases: []
summary: eslint-plugin-sonarjs is SonarSource's ESLint plugin from SonarJS, which inspects JavaScript, TypeScript, and CSS for bugs, vulnerabilities, and maintainability issues.
primary_category: "quality-security"
subcategory: "linting-formatting"
tags: ["open-source"]
external_ids: {npm_package: "eslint-plugin-sonarjs", github_repo: "SonarSource/SonarJS"}
links:
  official_site: null
  documentation: https://community.sonarsource.com/
  repository: "https://github.com/SonarSource/SonarJS"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "LGPL-3.0-only", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "LGPL-3.0-only licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 4.2.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.2.3","lts":null,"tracked_majors":[{"major":"3","status":"eol","released_at":"2017-06-28"},{"major":"4","status":"eol","released_at":"2017-12-18","snapshot_path":"knowledge/versions/tech-eslint-plugin-sonarjs/4.md","migration_url":"https://api.github.com/repos/SonarSource/SonarJS/releases?per_page=100&page=1"},{"major":"5","status":"eol","released_at":"2018-10-04","snapshot_path":"knowledge/versions/tech-eslint-plugin-sonarjs/5.md","migration_url":"https://api.github.com/repos/SonarSource/SonarJS/releases?per_page=100&page=1"},{"major":"6","status":"eol","released_at":"2019-11-15","snapshot_path":"knowledge/versions/tech-eslint-plugin-sonarjs/6.md","migration_url":"https://api.github.com/repos/SonarSource/SonarJS/releases?per_page=100&page=1"},{"major":"7","status":"eol","released_at":"2020-12-04","snapshot_path":"knowledge/versions/tech-eslint-plugin-sonarjs/7.md","migration_url":"https://api.github.com/repos/SonarSource/SonarJS/releases?per_page=100&page=1"},{"major":"8","status":"eol","released_at":"2021-06-07","snapshot_path":"knowledge/versions/tech-eslint-plugin-sonarjs/8.md","migration_url":"https://api.github.com/repos/SonarSource/SonarJS/releases?per_page=100&page=1"},{"major":"9","status":"eol","released_at":"2022-03-08","snapshot_path":"knowledge/versions/tech-eslint-plugin-sonarjs/9.md","migration_url":"https://api.github.com/repos/SonarSource/SonarJS/releases?per_page=100&page=1"},{"major":"10","status":"unknown","released_at":"2023-02-10"},{"major":"11","status":"unknown","released_at":"2025-07-07"},{"major":"12","status":"unknown","released_at":"2026-02-20"},{"major":"13","status":"unknown","released_at":"2026-06-19"},{"major":"14","status":"current","released_at":"2026-09-25"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: SonarJS rules for ESLint."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept LGPL-3.0-only terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:minimatch
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:semver
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:yaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists eslint-plugin-sonarjs version 4.2.3 under license LGPL-3.0-only (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/eslint-plugin-sonarjs", "source_tier": "tier2_registry_advisory", "version_scope": "4.2.3", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 6,971,085 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/eslint-plugin-sonarjs", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:eslint-plugin-sonarjs: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/SonarSource/SonarJS).'
    source_url: https://github.com/SonarSource/SonarJS
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:minimatch for tech:eslint-plugin-sonarjs: npm registry dependencies of eslint-plugin-sonarjs@4.2.3: minimatch ^11.0.9 (source: https://registry.npmjs.org/eslint-plugin-sonarjs).'
    source_url: https://registry.npmjs.org/eslint-plugin-sonarjs
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:semver for tech:eslint-plugin-sonarjs: npm registry dependencies of eslint-plugin-sonarjs@4.2.3: semver ^7.8.6 (source: https://registry.npmjs.org/eslint-plugin-sonarjs).'
    source_url: https://registry.npmjs.org/eslint-plugin-sonarjs
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:yaml for tech:eslint-plugin-sonarjs: npm registry dependencies of eslint-plugin-sonarjs@4.2.3: yaml ^2.9.1 (source: https://registry.npmjs.org/eslint-plugin-sonarjs).'
    source_url: https://registry.npmjs.org/eslint-plugin-sonarjs
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: registry draft applied to tech:eslint-plugin-sonarjs: versions.tracked_majors (source: https://github.com/SonarSource/SonarJS/releases).'
    source_url: https://github.com/SonarSource/SonarJS/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/SonarSource/SonarJS). README for SonarSource/SonarJS describes “SonarJS rules for ESLint.” (heading: SonarJS); install tokens seen: npm.'
    source_url: https://github.com/SonarSource/SonarJS
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-009
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/SonarSource/SonarJS). README: ''SonarJS inspects JavaScript, TypeScript, and CSS for bugs, vulnerabilities, and maintainability issues.'' and ''This repository now hosts es…'
    source_url: https://github.com/SonarSource/SonarJS
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-010
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://api.github.com/repos/SonarSource/SonarJS/releases?per_page=100&page=1). github releases SonarSource/SonarJS: major 3 last tag 3.3.0.5702 published 2017-11-22; major…'
    source_url: https://api.github.com/repos/SonarSource/SonarJS/releases?per_page=100&page=1
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: SonarSource
  type: company
  url: https://github.com/SonarSource
spec:
  interface: cli
  install_methods:
    - npm
  primary_workflows:
    - sonarjs_eslint_rules
    - code_quality_linting
  config_files: []
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: true
---

# eslint-plugin-sonarjs

## Overview
SonarJS rules for ESLint.

## When to use
- You are working on a npm project and need: SonarJS rules for ESLint.

## When to avoid
- Your license policy cannot accept LGPL-3.0-only terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install eslint-plugin-sonarjs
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
- Latest stable recorded at creation: 4.2.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists eslint-plugin-sonarjs version 4.2.3 under license LGPL-3.0-only (accessed 2026-12-12). | registry.npmjs.org/eslint-plugin-sonarjs | 2026-12-12 |
| `ev-002` | Demand evidence: 6,971,085 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/eslint-plugin-sonarjs | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
