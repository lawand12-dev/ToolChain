---
schema_version: "2.0.0"
id: "tech:degit"
record_revision: 1
kind: "developer_tool"
name: "degit"
aliases: []
summary: degit provides straightforward project scaffolding by downloading a GitHub repo snapshot to the current directory or a new folder.
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source"]
external_ids: {npm_package: "degit", github_repo: "Rich-Harris/degit"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/Rich-Harris/degit"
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
  note: "Listed on the npm registry at version 3.10.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.10.1","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2026-09-04"},{"major":"2","status":"unknown","released_at":"2026-09-04"},{"major":"3","status":"current","released_at":"2026-09-04"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Straightforward project scaffolding."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:git
    relation: works_with
    status: verified
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists degit version 3.10.1 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/degit", "source_tier": "tier2_registry_advisory", "version_scope": "3.10.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 827,615 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/degit", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:degit: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/Rich-Harris/degit).'
    source_url: https://github.com/Rich-Harris/degit
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:degit: versions.tracked_majors (source: https://github.com/Rich-Harris/degit/releases).'
    source_url: https://github.com/Rich-Harris/degit/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/Rich-Harris/degit). README for Rich-Harris/degit describes “Straightforward project scaffolding.” (heading: degit — straightforward project scaffolding); install t…'
    source_url: https://github.com/Rich-Harris/degit
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/degit). npm time: major 1 last published 2017-08-06; major 3 first published 2026-05-21; zero publishes since'
    source_url: https://registry.npmjs.org/degit
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:git for tech:degit: README: ''**degit** makes copies of git repositories.'' (source: https://raw.githubusercontent.com/Rich-Harris/degit/HEAD/README.md).'
    source_url: https://raw.githubusercontent.com/Rich-Harris/degit/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/Rich-Harris/degit). README: ''degit - straightforward project scaffolding'', ''downloads tar snapshots by default'', ''Download the default branch of a GitHub repo to the cur…'
    source_url: https://github.com/Rich-Harris/degit
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: Rich-Harris
  type: unknown
  url: https://github.com/Rich-Harris
spec:
  interface: cli
  install_methods:
    - npm
    - npx
  primary_workflows:
    - git_repository_template_scaffolding
    - tarball_project_download
  config_files: []
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: false
---

# degit

## Overview
Straightforward project scaffolding.

## When to use
- You are working on a npm project and need: Straightforward project scaffolding.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install degit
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
- Latest stable recorded at creation: 3.10.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists degit version 3.10.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/degit | 2026-12-12 |
| `ev-002` | Demand evidence: 827,615 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/degit | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
