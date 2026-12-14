---
schema_version: "2.0.0"
id: "tech:eslint-plugin-svelte"
record_revision: 1
kind: "developer_tool"
name: "eslint-plugin-svelte"
aliases: []
summary: "ESLint plugin for Svelte using AST."
primary_category: "quality-security"
subcategory: "linting-formatting"
tags: ["open-source"]
external_ids: {npm_package: "eslint-plugin-svelte", github_repo: "sveltejs/eslint-plugin-svelte"}
links:
  official_site: "https://sveltejs.github.io/eslint-plugin-svelte"
  documentation: null
  repository: "https://github.com/sveltejs/eslint-plugin-svelte"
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
  note: "Listed on the npm registry at version 3.24.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.24.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2021-06-18"},{"major":"2","status":"current","released_at":"2022-06-30"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: ESLint plugin for Svelte using AST."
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
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:postcss-load-config
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:semver
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists eslint-plugin-svelte version 3.24.1 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/eslint-plugin-svelte", "source_tier": "tier2_registry_advisory", "version_scope": "3.24.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 2,632,793 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/eslint-plugin-svelte", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:eslint-plugin-svelte: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/sveltejs/eslint-plugin-svelte).'
    source_url: https://github.com/sveltejs/eslint-plugin-svelte
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:postcss for tech:eslint-plugin-svelte: npm registry dependencies of eslint-plugin-svelte@3.24.1: postcss ^8.5.10 (source: https://registry.npmjs.org/eslint-plugin-svelte).'
    source_url: https://registry.npmjs.org/eslint-plugin-svelte
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:postcss-load-config for tech:eslint-plugin-svelte: npm registry dependencies of eslint-plugin-svelte@3.24.1: postcss-load-config ^3.1.4 (source: https://registry.npmjs.org/eslint-plugin-svelte).'
    source_url: https://registry.npmjs.org/eslint-plugin-svelte
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:semver for tech:eslint-plugin-svelte: npm registry dependencies of eslint-plugin-svelte@3.24.1: semver ^7.6.3 (source: https://registry.npmjs.org/eslint-plugin-svelte).'
    source_url: https://registry.npmjs.org/eslint-plugin-svelte
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: registry draft applied to tech:eslint-plugin-svelte: versions.tracked_majors (source: https://github.com/sveltejs/eslint-plugin-svelte/releases).'
    source_url: https://github.com/sveltejs/eslint-plugin-svelte/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/sveltejs/eslint-plugin-svelte). README for sveltejs/eslint-plugin-svelte describes “ESLint plugin for Svelte using AST.” (heading: eslint-plugin-svelte); install t…'
    source_url: https://github.com/sveltejs/eslint-plugin-svelte
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-009
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/eslint-plugin-svelte). npm time: major 0 last published 2021-02-23; major 2 first published 2022-06-30; zero publishes since'
    source_url: https://registry.npmjs.org/eslint-plugin-svelte
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: sveltejs
  type: company
  url: https://github.com/sveltejs
spec:
  interface: cli
  install_methods:
    - npm
    - npx
  primary_workflows:
    - svelte_eslint_rules
    - svelte_ast_linting
  config_files:
    - vite.config.js
    - eslint.config.js
    - postcss.config.js
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: true
---

# eslint-plugin-svelte

## Overview
ESLint plugin for Svelte using AST.

## When to use
- You are working on a npm project and need: ESLint plugin for Svelte using AST.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install eslint-plugin-svelte
```

## Configuration and usage
See the upstream documentation at https://sveltejs.github.io/eslint-plugin-svelte; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.24.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists eslint-plugin-svelte version 3.24.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/eslint-plugin-svelte | 2026-12-12 |
| `ev-002` | Demand evidence: 2,632,793 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/eslint-plugin-svelte | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
