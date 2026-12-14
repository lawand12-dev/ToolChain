---
schema_version: "2.0.0"
id: "tech:textlint"
record_revision: 1
kind: "developer_tool"
name: "textlint"
aliases: []
summary: "The pluggable linting tool for natural language."
primary_category: "quality-security"
subcategory: "linting-formatting"
tags: ["open-source"]
external_ids: {npm_package: "textlint", github_repo: "textlint/textlint"}
links:
  official_site: null
  documentation: https://textlint.org
  repository: "https://github.com/textlint/textlint"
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
  note: "Listed on the npm registry at version 16.1.4 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"16.1.4","lts":null,"tracked_majors":[{"major":"12","status":"eol","released_at":"2021-05-24"},{"major":"13","status":"eol","released_at":"2023-01-27","snapshot_path":"knowledge/versions/tech-textlint/13.md","migration_url":"https://api.github.com/repos/textlint/textlint/releases?per_page=100&page=1"},{"major":"14","status":"unknown","released_at":"2024-02-03"},{"major":"15","status":"unknown","released_at":"2025-06-22"},{"major":"16","status":"current","released_at":"2026-11-15"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: The pluggable linting tool for natural language."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:modelcontextprotocol-server
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:debug
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:glob
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:zod
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists textlint version 16.1.4 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/textlint", "source_tier": "tier2_registry_advisory", "version_scope": "16.1.4", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 501,199 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/textlint", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:textlint: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/textlint/textlint).'
    source_url: https://github.com/textlint/textlint
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:modelcontextprotocol-server for tech:textlint: npm registry dependencies of textlint@16.1.4: @modelcontextprotocol/server ^2.4.0 (source: https://registry.npmjs.org/textlint).'
    source_url: https://registry.npmjs.org/textlint
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:debug for tech:textlint: npm registry dependencies of textlint@16.1.4: debug ^4.4.3 (source: https://registry.npmjs.org/textlint).'
    source_url: https://registry.npmjs.org/textlint
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:glob for tech:textlint: npm registry dependencies of textlint@16.1.4: glob ^13.0.7 (source: https://registry.npmjs.org/textlint).'
    source_url: https://registry.npmjs.org/textlint
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:zod for tech:textlint: npm registry dependencies of textlint@16.1.4: zod ^4.6.7 (source: https://registry.npmjs.org/textlint).'
    source_url: https://registry.npmjs.org/textlint
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: registry draft applied to tech:textlint: versions.tracked_majors (source: https://github.com/textlint/textlint/releases).'
    source_url: https://github.com/textlint/textlint/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/textlint/textlint). README for textlint/textlint describes “The pluggable linting tool for natural language.” (heading: textlint); install tokens seen: npm, npx; c…'
    source_url: https://github.com/textlint/textlint
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-010
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/textlint). npm time: major 12 last published 2023-01-25; major 14 first published 2024-02-03; zero publishes since'
    source_url: https://registry.npmjs.org/textlint
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-011
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://api.github.com/repos/textlint/textlint/releases?per_page=100&page=1). github releases textlint/textlint: major 13 last tag v13.4.1 published 2023-11-25; major 15 fi…'
    source_url: https://api.github.com/repos/textlint/textlint/releases?per_page=100&page=1
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: textlint
  type: company
  url: https://github.com/textlint
spec:
  interface: cli
  install_methods:
    - npm
    - npx
  primary_workflows:
    - natural_language_linting
    - text_rule_checks
  config_files:
    - .textlintrc
  ci_integration: null
  offline_capable: true
  lsp_or_ide_support: true
---

# textlint

## Overview
The pluggable linting tool for natural language.

## When to use
- You are working on a npm project and need: The pluggable linting tool for natural language.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install textlint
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
- Latest stable recorded at creation: 16.1.4 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists textlint version 16.1.4 under license MIT (accessed 2026-12-12). | registry.npmjs.org/textlint | 2026-12-12 |
| `ev-002` | Demand evidence: 501,199 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/textlint | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
