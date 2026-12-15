---
schema_version: "2.0.0"
id: "tech:knip"
record_revision: 3
kind: "developer_tool"
name: "knip"
aliases: []
summary: "Find and fix unused dependencies, exports and files in your TypeScript and JavaScript projects."
primary_category: "quality-security"
subcategory: "linting-formatting"
tags: ["open-source"]
external_ids: {npm_package: "knip", github_repo: "webpro-nl/knip"}
links:
  official_site: "https://knip.dev"
  documentation: "https://github.com/webpro-nl/knip/blob/HEAD/README.md"
  repository: "https://github.com/webpro-nl/knip"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "ISC", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "ISC licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 6.55.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "6.55.0", lts: null, tracked_majors: [{major: "5", status: "current", released_at: "2024-05-06"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Find and fix unused dependencies, exports and files in your TypeScript and JavaScript projects."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept ISC terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:picomatch
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:smol-toml
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:yaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official Knip LICENSE file states ISC terms.", source_url: "https://raw.githubusercontent.com/webpro-nl/knip/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official Knip root package.json describes Knip as finding unused dependencies, exports and files in TypeScript and JavaScript projects.", source_url: "https://raw.githubusercontent.com/webpro-nl/knip/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official webpro-nl/knip repository is the project repository for Knip."
    source_url: "https://github.com/webpro-nl/knip"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official Knip packages/knip/package.json lists picomatch ^4.0.7 as a dependency."
    source_url: "https://raw.githubusercontent.com/webpro-nl/knip/HEAD/packages/knip/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Knip packages/knip/package.json lists smol-toml ^1.9.1 as a dependency."
    source_url: "https://raw.githubusercontent.com/webpro-nl/knip/HEAD/packages/knip/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Knip packages/knip/package.json lists yaml ^2.9.1 as a dependency."
    source_url: "https://raw.githubusercontent.com/webpro-nl/knip/HEAD/packages/knip/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official webpro-nl/knip releases page publishes the Knip release history used for tracked majors."
    source_url: "https://github.com/webpro-nl/knip/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-008
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/webpro-nl/knip). README for webpro-nl/knip describes “Find and fix unused dependencies, exports and files in your TypeScript and JavaScript projects.” (heading: Ge…'
    source_url: https://github.com/webpro-nl/knip
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: webpro-nl
  type: company
  url: https://github.com/webpro-nl
spec:
  interface: cli
  install_methods:
    - npm
  primary_workflows:
    - unused_code_detection
    - unused_dependency_reporting
  config_files: []
  ci_integration: null
  offline_capable: true
  lsp_or_ide_support: true
---

# knip

## Overview
Find and fix unused dependencies, exports and files in your TypeScript and JavaScript projects.

## When to use
- You are working on a npm project and need: Find and fix unused dependencies, exports and files in your TypeScript and JavaScript projects.

## When to avoid
- Your license policy cannot accept ISC terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install knip
```

## Configuration and usage
See the upstream documentation at https://knip.dev; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 6.55.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Knip LICENSE file states ISC terms. | https://raw.githubusercontent.com/webpro-nl/knip/HEAD/LICENSE | 2026-12-15 |
| `ev-002` | Official Knip root package.json describes Knip as finding unused dependencies, exports and files in TypeScript and JavaScript projects. | https://raw.githubusercontent.com/webpro-nl/knip/HEAD/package.json | 2026-12-15 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
