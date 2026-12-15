---
schema_version: "2.0.0"
id: "tech:nock"
record_revision: 2
kind: "developer_tool"
name: "nock"
aliases: []
summary: "HTTP server mocking and expectations library for Node.js."
primary_category: "quality-security"
subcategory: "testing-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "nock", github_repo: "nock/nock"}
links:
  official_site: null
  documentation: "https://github.com/nock/nock/blob/HEAD/README.md"
  repository: "https://github.com/nock/nock"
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
  note: "Listed on the npm registry at version 15.0.7 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"15.0.7","lts":null,"tracked_majors":[{"major":"9","status":"eol","released_at":"2017-10-20"},{"major":"10","status":"eol","released_at":"2018-09-14","snapshot_path":"knowledge/versions/tech-nock/10.md","migration_url":"https://registry.npmjs.org/nock"},{"major":"11","status":"eol","released_at":"2019-09-04","snapshot_path":"knowledge/versions/tech-nock/11.md","migration_url":"https://registry.npmjs.org/nock"},{"major":"12","status":"eol","released_at":"2020-02-16","snapshot_path":"knowledge/versions/tech-nock/12.md","migration_url":"https://registry.npmjs.org/nock"},{"major":"13","status":"unknown","released_at":"2020-06-15"},{"major":"14","status":"unknown","released_at":"2025-01-24"},{"major":"15","status":"current","released_at":"2025-09-29"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: HTTP server mocking and expectations library for Node.js."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:nodejs
    relation: works_with
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: "tech:vitest"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Nock intercepts HTTP requests made during Vitest test suites."
    status: "verified"
    evidence_ids: ["ev-006"]
  - target_id: "tech:jest"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Nock intercepts HTTP requests made during Jest test suites."
    status: "verified"
    evidence_ids: ["ev-002"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE file in the nock repository states MIT terms.", source_url: "https://github.com/nock/nock/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official nock repository README describes nock and its usage.", source_url: "https://github.com/nock/nock/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official package.json manifest in the nock repository declares the nock package."
    source_url: "https://github.com/nock/nock/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official nock/nock release v15.0.7 confirms nock version 15.0.7 published."
    source_url: "https://github.com/nock/nock/releases/tag/v15.0.7"
    source_tier: "tier1_official_primary"
    version_scope: "15.0.7"
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/nock/nock). README for nock/nock describes “HTTP server mocking and expectations library for Node.js.” (heading: Nock); install tokens seen: pnpm.'
    source_url: https://github.com/nock/nock
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-006"
    claim: "Official nock documentation describes using nock."
    source_url: "https://github.com/nock/nock/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official nock/nock releases page lists published nock releases."
    source_url: "https://github.com/nock/nock/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: nock
  type: company
  url: https://github.com/nock
spec:
  interface: cli
  install_methods:
    - pnpm
  primary_workflows:
    - http_interception_mocking
    - api_mock_expectations
  config_files: []
  ci_integration: null
  offline_capable: true
  lsp_or_ide_support: false
---

# nock

## Overview
HTTP server mocking and expectations library for Node.js.

## When to use
- You are working on a npm project and need: HTTP server mocking and expectations library for Node.js.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install nock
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
- Latest stable recorded at creation: 15.0.7 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists nock version 15.0.7 under license MIT (accessed 2026-12-12). | registry.npmjs.org/nock | 2026-12-12 |
| `ev-002` | Demand evidence: 8,852,607 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/nock | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
