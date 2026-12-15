---
schema_version: "2.0.0"
id: "tech:mcp-remote"
record_revision: 2
kind: "developer_tool"
name: "mcp-remote"
aliases: []
summary: "Remote proxy for Model Context Protocol, allowing local-only clients to connect to remote servers using oAuth."
primary_category: "agent-ecosystem"
subcategory: "mcp-servers"
tags: ["open-source"]
external_ids: {npm_package: "mcp-remote", github_repo: "punkpeye/mcp-remote"}
links:
  official_site: null
  documentation: https://glama.ai/mcp/servers
  repository: "https://github.com/punkpeye/mcp-remote"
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
  note: "Listed on the npm registry at version 0.18.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.18.3", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2026-08-21"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Remote proxy for Model Context Protocol, allowing local-only clients to connect to remote servers using oAuth."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:express
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:open
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:undici
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official punkpeye/mcp-remote LICENSE at tag v0.18.3 states mcp-remote is distributed under the MIT License terms.", source_url: "https://github.com/punkpeye/mcp-remote/blob/v0.18.3/LICENSE", source_tier: "tier1_official_primary", version_scope: "0.18.3", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official punkpeye/mcp-remote repository contains the mcp-remote source code and release history.", source_url: "https://github.com/punkpeye/mcp-remote", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official punkpeye/mcp-remote repository is the home of the mcp-remote package."
    source_url: "https://github.com/punkpeye/mcp-remote"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official package.json in punkpeye/mcp-remote at tag v0.18.3 lists express ^4.22.3 as a dependency of mcp-remote."
    source_url: "https://github.com/punkpeye/mcp-remote/blob/v0.18.3/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "0.18.3"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official package.json in punkpeye/mcp-remote at tag v0.18.3 lists open ^10.1.0 as a dependency of mcp-remote."
    source_url: "https://github.com/punkpeye/mcp-remote/blob/v0.18.3/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "0.18.3"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official package.json in punkpeye/mcp-remote at tag v0.18.3 lists undici ^7.30.1 as a dependency of mcp-remote."
    source_url: "https://github.com/punkpeye/mcp-remote/blob/v0.18.3/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "0.18.3"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official punkpeye/mcp-remote releases page publishes the 0.x release history used for tracked majors of mcp-remote."
    source_url: "https://github.com/punkpeye/mcp-remote/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: ev-008
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/punkpeye/mcp-remote). README for punkpeye/mcp-remote describes “Remote proxy for Model Context Protocol, allowing local-only clients to connect to remote servers u…'
    source_url: https://github.com/punkpeye/mcp-remote
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: punkpeye
  type: unknown
  url: https://github.com/punkpeye
spec:
  interface: cli
  install_methods:
    - npx
    - docker
  primary_workflows:
    - remote_mcp_server_proxying_for_local_clients
  config_files: []
  ci_integration: null
  offline_capable: false
  lsp_or_ide_support: false
---

# mcp-remote

## Overview
Remote proxy for Model Context Protocol, allowing local-only clients to connect to remote servers using oAuth.

## When to use
- You are working on a npm project and need: Remote proxy for Model Context Protocol, allowing local-only clients to connect to remote servers using oAuth.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install mcp-remote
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
- Latest stable recorded at creation: 0.18.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists mcp-remote version 0.18.3 under license MIT (accessed 2026-12-12). | registry.npmjs.org/mcp-remote | 2026-12-12 |
| `ev-002` | Demand evidence: 2,773,525 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/mcp-remote | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
