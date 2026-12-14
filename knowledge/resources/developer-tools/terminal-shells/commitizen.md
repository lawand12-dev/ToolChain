---
schema_version: "2.0.0"
id: "tech:commitizen"
record_revision: 1
kind: "developer_tool"
name: "commitizen"
aliases: []
summary: "Git commit, but play nice with conventions."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source"]
external_ids: {npm_package: "commitizen", github_repo: "commitizen/cz-cli"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/commitizen/cz-cli"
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
  note: "Listed on the npm registry at version 6.1.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"6.1.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2015-05-07"},{"major":"2","status":"eol","released_at":"2015-10-16","snapshot_path":"knowledge/versions/tech-commitizen/2.md","migration_url":"https://registry.npmjs.org/commitizen"},{"major":"3","status":"eol","released_at":"2018-10-01","snapshot_path":"knowledge/versions/tech-commitizen/3.md","migration_url":"https://registry.npmjs.org/commitizen"},{"major":"4","status":"unknown","released_at":"2019-07-18"},{"major":"5","status":"unknown","released_at":"2026-12-02"},{"major":"6","status":"current","released_at":"2026-12-06"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Git commit, but play nice with conventions."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:dedent
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:inquirer
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:minimist
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists commitizen version 6.1.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/commitizen", "source_tier": "tier2_registry_advisory", "version_scope": "6.1.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 2,494,259 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/commitizen", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:commitizen: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/commitizen/cz-cli).'
    source_url: https://github.com/commitizen/cz-cli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:dedent for tech:commitizen: npm registry dependencies of commitizen@6.1.0: dedent 1.7.2 (source: https://registry.npmjs.org/commitizen).'
    source_url: https://registry.npmjs.org/commitizen
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:inquirer for tech:commitizen: npm registry dependencies of commitizen@6.1.0: inquirer 8.2.7 (source: https://registry.npmjs.org/commitizen).'
    source_url: https://registry.npmjs.org/commitizen
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:minimist for tech:commitizen: npm registry dependencies of commitizen@6.1.0: minimist 1.2.8 (source: https://registry.npmjs.org/commitizen).'
    source_url: https://registry.npmjs.org/commitizen
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: registry draft applied to tech:commitizen: versions.tracked_majors (source: https://github.com/commitizen/cz-cli/releases).'
    source_url: https://github.com/commitizen/cz-cli/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/commitizen/cz-cli). README for commitizen/cz-cli describes “Git commit, but play nice with conventions.” (heading: Commitizen for contributors); install tokens see…'
    source_url: https://github.com/commitizen/cz-cli
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-009
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/commitizen). npm time: major 1 last published 2015-09-28; major 3 first published 2018-10-01; zero publishes since || npm time: major 2 last publ…'
    source_url: https://registry.npmjs.org/commitizen
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: commitizen
  type: company
  url: https://github.com/commitizen
spec:
  interface: cli
  install_methods:
    - npm
    - npx
  primary_workflows:
    - conventional_commit_prompting
    - commit_hook_checks
  config_files:
    - .husky
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# commitizen

## Overview
Git commit, but play nice with conventions.

## When to use
- You are working on a npm project and need: Git commit, but play nice with conventions.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install commitizen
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
- Latest stable recorded at creation: 6.1.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists commitizen version 6.1.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/commitizen | 2026-12-12 |
| `ev-002` | Demand evidence: 2,494,259 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/commitizen | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
