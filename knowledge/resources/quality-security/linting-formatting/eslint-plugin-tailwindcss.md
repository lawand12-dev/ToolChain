---
schema_version: "2.0.0"
id: "tech:eslint-plugin-tailwindcss"
record_revision: 1
kind: "developer_tool"
name: "eslint-plugin-tailwindcss"
aliases: []
summary: "Rules enforcing best practices while using Tailwind CSS."
primary_category: "quality-security"
subcategory: "linting-formatting"
tags: ["open-source"]
external_ids: {npm_package: "eslint-plugin-tailwindcss", github_repo: "francoismassart/eslint-plugin-tailwindcss"}
links:
  official_site: null
  documentation: https://www.npmjs.com/package/eslint-plugin-tailwindcss
  repository: "https://github.com/francoismassart/eslint-plugin-tailwindcss"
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
  note: "Listed on the npm registry at version 4.4.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.4.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2021-03-26"},{"major":"2","status":"eol","released_at":"2022-01-21","snapshot_path":"knowledge/versions/tech-eslint-plugin-tailwindcss/2.md","migration_url":"https://registry.npmjs.org/eslint-plugin-tailwindcss"},{"major":"3","status":"unknown","released_at":"2021-12-27"},{"major":"4","status":"current","released_at":"2026-06-21"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Rules enforcing best practices while using Tailwind CSS."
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
  - target_id: tech:postcss-nested
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists eslint-plugin-tailwindcss version 4.4.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/eslint-plugin-tailwindcss", "source_tier": "tier2_registry_advisory", "version_scope": "4.4.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 2,648,610 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/eslint-plugin-tailwindcss", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:eslint-plugin-tailwindcss: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/francoismassart/eslint-plugin-tailwindcss).'
    source_url: https://github.com/francoismassart/eslint-plugin-tailwindcss
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:postcss for tech:eslint-plugin-tailwindcss: npm registry dependencies of eslint-plugin-tailwindcss@4.4.0: postcss ^8.4.4 (source: https://registry.npmjs.org/eslint-plugin-tailwindcss).'
    source_url: https://registry.npmjs.org/eslint-plugin-tailwindcss
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:postcss-nested for tech:eslint-plugin-tailwindcss: npm registry dependencies of eslint-plugin-tailwindcss@4.4.0: postcss-nested ^7.0.2 (source: https://registry.npmjs.org/eslint-plugin-tailwindcss).'
    source_url: https://registry.npmjs.org/eslint-plugin-tailwindcss
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:eslint-plugin-tailwindcss: versions.tracked_majors (source: https://github.com/francoismassart/eslint-plugin-tailwindcss/releases).'
    source_url: https://github.com/francoismassart/eslint-plugin-tailwindcss/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/francoismassart/eslint-plugin-tailwindcss). README for francoismassart/eslint-plugin-tailwindcss describes “Rules enforcing best practices while using Tailwind CSS…'
    source_url: https://github.com/francoismassart/eslint-plugin-tailwindcss
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-008
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/eslint-plugin-tailwindcss). npm time: major 1 last published 2021-11-18; major 4 first published 2024-06-20; zero publishes since || npm time: ma…'
    source_url: https://registry.npmjs.org/eslint-plugin-tailwindcss
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: francoismassart
  type: unknown
  url: https://github.com/francoismassart
spec:
  interface: cli
  install_methods:
    - npm
  primary_workflows:
    - tailwindcss_best_practice_rules
  config_files:
    - eslint.config.mjs
  ci_integration: null
  offline_capable: true
  lsp_or_ide_support: true
---

# eslint-plugin-tailwindcss

## Overview
Rules enforcing best practices while using Tailwind CSS.

## When to use
- You are working on a npm project and need: Rules enforcing best practices while using Tailwind CSS.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install eslint-plugin-tailwindcss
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
- Latest stable recorded at creation: 4.4.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists eslint-plugin-tailwindcss version 4.4.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/eslint-plugin-tailwindcss | 2026-12-12 |
| `ev-002` | Demand evidence: 2,648,610 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/eslint-plugin-tailwindcss | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
