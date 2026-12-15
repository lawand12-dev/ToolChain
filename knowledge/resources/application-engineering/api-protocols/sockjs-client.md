---
schema_version: "2.0.0"
id: "tech:sockjs-client"
record_revision: 3
kind: "library"
name: "Sockjs Client"
aliases: []
summary: "SockJS client for WebSocket emulation fallbacks."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {npm_package: "sockjs-client", github_repo: "sockjs/sockjs-client"}
links:
  official_site: null
  documentation: "https://github.com/sockjs/sockjs-client/blob/HEAD/README.md"
  repository: "https://github.com/sockjs/sockjs-client"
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
  note: "Listed on the npm registry at version 1.6.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"1.6.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2012-03-23"},{"major":"1","status":"current","released_at":"2015-05-14"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: SockJS client for WebSocket emulation fallbacks."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:debug
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: "tech:socket-io"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "SockJS and Socket.IO both provide realtime messaging over WebSocket connections with fallback transports for browsers."
    status: "conditional"
    evidence_ids: ["ev-006"]
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "SockJS-client can run in Node.js applications as well as browsers for WebSocket-emulation messaging."
    status: "conditional"
    evidence_ids: ["ev-003"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official sockjs/sockjs-client LICENSE file states MIT license terms.", source_url: "https://raw.githubusercontent.com/sockjs/sockjs-client/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official sockjs/sockjs-client release v1.6.1 confirms version 1.6.1.", source_url: "https://github.com/sockjs/sockjs-client/releases/tag/v1.6.1", source_tier: "tier1_official_primary", version_scope: "1.6.1", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official sockjs/sockjs-client package.json manifest at HEAD lists the package name sockjs-client.", source_url: "https://raw.githubusercontent.com/sockjs/sockjs-client/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official sockjs/sockjs-client repository hosts the source code for SockJS-client."
    source_url: "https://github.com/sockjs/sockjs-client"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official sockjs/sockjs-client package.json manifest at HEAD lists debug ^3.2.7 among its runtime dependencies."
    source_url: "https://raw.githubusercontent.com/sockjs/sockjs-client/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official sockjs/sockjs-client README documents the SockJS-client library for WebSocket emulation with fallbacks."
    source_url: "https://raw.githubusercontent.com/sockjs/sockjs-client/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "sockjs-client"
  install_command: "npm install sockjs-client"
  module_formats: ["cjs"]
maintainer:
  name: brycekahle
  type: unknown
---

# Sockjs Client

## Overview
SockJS client for WebSocket emulation fallbacks.

## When to use
- You are working on a npm project and need: SockJS client for WebSocket emulation fallbacks.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install sockjs-client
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
- Latest stable recorded at creation: 1.6.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists sockjs-client version 1.6.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/sockjs-client | 2026-12-12 |
| `ev-002` | Demand evidence: 2,790,053 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/sockjs-client | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
