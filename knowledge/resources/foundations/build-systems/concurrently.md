---
schema_version: "2.0.0"
id: "tech:concurrently"
record_revision: 1
kind: "developer_tool"
name: "concurrently"
aliases: []
summary: concurrently runs multiple commands concurrently, like npm run watch-js and watch-less scripts but in a single tool.
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source"]
external_ids: {npm_package: "concurrently", github_repo: "open-cli-tools/concurrently"}
links:
  official_site: null
  documentation: https://www.npmjs.com/package/concurrently
  repository: "https://github.com/open-cli-tools/concurrently"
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
  note: "Listed on the npm registry at version 10.1.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"10.1.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2015-02-07"},{"major":"1","status":"eol","released_at":"2015-11-15","snapshot_path":"knowledge/versions/tech-concurrently/1.md","migration_url":"https://registry.npmjs.org/concurrently"},{"major":"2","status":"eol","released_at":"2016-02-16","snapshot_path":"knowledge/versions/tech-concurrently/2.md","migration_url":"https://registry.npmjs.org/concurrently"},{"major":"3","status":"eol","released_at":"2016-09-26","snapshot_path":"knowledge/versions/tech-concurrently/3.md","migration_url":"https://registry.npmjs.org/concurrently"},{"major":"4","status":"eol","released_at":"2018-08-24","snapshot_path":"knowledge/versions/tech-concurrently/4.md","migration_url":"https://registry.npmjs.org/concurrently"},{"major":"5","status":"eol","released_at":"2019-10-07","snapshot_path":"knowledge/versions/tech-concurrently/5.md","migration_url":"https://registry.npmjs.org/concurrently"},{"major":"6","status":"eol","released_at":"2021-02-20","snapshot_path":"knowledge/versions/tech-concurrently/6.md","migration_url":"https://registry.npmjs.org/concurrently"},{"major":"7","status":"eol","released_at":"2022-01-03","snapshot_path":"knowledge/versions/tech-concurrently/7.md","migration_url":"https://registry.npmjs.org/concurrently"},{"major":"8","status":"eol","released_at":"2023-03-28","snapshot_path":"knowledge/versions/tech-concurrently/8.md","migration_url":"https://registry.npmjs.org/concurrently"},{"major":"9","status":"unknown","released_at":"2024-09-08"},{"major":"10","status":"current","released_at":"2026-05-28"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Run commands concurrently."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:chalk
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:rxjs
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:supports-color
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:tree-kill
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:yargs
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists concurrently version 10.1.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/concurrently", "source_tier": "tier2_registry_advisory", "version_scope": "10.1.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 31,845,878 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/concurrently", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:concurrently: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/open-cli-tools/concurrently).'
    source_url: https://github.com/open-cli-tools/concurrently
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:chalk for tech:concurrently: npm registry dependencies of concurrently@10.1.0: chalk 6.0.1 (source: https://registry.npmjs.org/concurrently).'
    source_url: https://registry.npmjs.org/concurrently
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:rxjs for tech:concurrently: npm registry dependencies of concurrently@10.1.0: rxjs 7.8.2 (source: https://registry.npmjs.org/concurrently).'
    source_url: https://registry.npmjs.org/concurrently
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:supports-color for tech:concurrently: npm registry dependencies of concurrently@10.1.0: supports-color 11.0.0 (source: https://registry.npmjs.org/concurrently).'
    source_url: https://registry.npmjs.org/concurrently
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:tree-kill for tech:concurrently: npm registry dependencies of concurrently@10.1.0: tree-kill 1.2.2 (source: https://registry.npmjs.org/concurrently).'
    source_url: https://registry.npmjs.org/concurrently
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:yargs for tech:concurrently: npm registry dependencies of concurrently@10.1.0: yargs 18.2.0 (source: https://registry.npmjs.org/concurrently).'
    source_url: https://registry.npmjs.org/concurrently
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: registry draft applied to tech:concurrently: versions.tracked_majors (source: https://github.com/open-cli-tools/concurrently/releases).'
    source_url: https://github.com/open-cli-tools/concurrently/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/open-cli-tools/concurrently). README for open-cli-tools/concurrently describes “Run commands concurrently.” (heading: concurrently); install tokens seen: npm, yarn…'
    source_url: https://github.com/open-cli-tools/concurrently
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-011
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/concurrently). npm time: major 0 last published 2015-05-27; major 3 first published 2016-09-18; zero publishes since || npm time: major 1 last pu…'
    source_url: https://registry.npmjs.org/concurrently
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-012
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/open-cli-tools/concurrently). README: ''Run multiple commands concurrently.'' and ''Like npm run watch-js & npm run watch-less but better.'''
    source_url: https://github.com/open-cli-tools/concurrently
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: open-cli-tools
  type: company
  url: https://github.com/open-cli-tools
spec:
  interface: cli
  install_methods:
    - npm
    - yarn
    - pnpm
    - bun
  primary_workflows:
    - parallel_command_running
    - development_process_orchestration
  config_files: []
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# concurrently

## Overview
Run commands concurrently.

## When to use
- You are working on a npm project and need: Run commands concurrently.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install concurrently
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
- Latest stable recorded at creation: 10.1.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists concurrently version 10.1.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/concurrently | 2026-12-12 |
| `ev-002` | Demand evidence: 31,845,878 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/concurrently | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
