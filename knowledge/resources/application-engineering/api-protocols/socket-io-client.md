---
schema_version: "2.0.0"
id: "tech:socket-io-client"
record_revision: 3
kind: "library"
name: "Socket.io Client"
aliases: []
summary: "Socket.IO client library for realtime communication."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {npm_package: "socket.io-client", github_repo: "socketio/socket"}
links:
  official_site: "https://github.com/socketio/socket.io/tree/main/packages/socket.io-client#readme"
  documentation: "https://github.com/socketio/socket.io/blob/HEAD/packages/socket.io-client/README.md"
  repository: "https://github.com/socketio/socket"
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
  note: "Listed on the npm registry at version 4.8.4 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.8.4","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2011-06-21"},{"major":"1","status":"eol","released_at":"2014-05-28","snapshot_path":"knowledge/versions/tech-socket-io-client/1.md","migration_url":"https://registry.npmjs.org/socket.io-client"},{"major":"2","status":"unknown","released_at":"2017-05-08"},{"major":"3","status":"unknown","released_at":"2020-11-05"},{"major":"4","status":"current","released_at":"2021-03-10"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Socket.IO client library for realtime communication."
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
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "socket.io-client is the realtime application framework client for Socket.IO servers."
    status: "verified"
    evidence_ids: ["ev-003"]
  - target_id: "tech:websocket-client"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "socket.io-client package.json keywords include websocket for its realtime transport."
    status: "verified"
    evidence_ids: ["ev-003"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official package.json at HEAD declares Socket.io Client under the MIT license.", source_url: "https://github.com/socketio/socket.io/blob/HEAD/packages/socket.io-client/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official socketio/socket.io release socket.io-client@4.8.4 confirms version 4.8.4 of Socket.io Client.", source_url: "https://github.com/socketio/socket.io/releases/tag/socket.io-client@4.8.4", source_tier: "tier1_official_primary", version_scope: "4.8.4", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official package.json at HEAD declares Socket.io Client: Realtime application framework client.", source_url: "https://github.com/socketio/socket.io/blob/HEAD/packages/socket.io-client/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official GitHub repository socketio/socket.io is the upstream source repository for Socket.io Client."
    source_url: "https://github.com/socketio/socket.io"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official package.json at HEAD lists debug among Socket.io Client's dependency fields."
    source_url: "https://github.com/socketio/socket.io/blob/HEAD/packages/socket.io-client/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official README at HEAD is the project README for Socket.io Client in the socketio/socket.io repository."
    source_url: "https://github.com/socketio/socket.io/blob/HEAD/packages/socket.io-client/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "socket.io-client"
  install_command: "npm install socket.io-client"
  module_formats: ["esm", "cjs"]
maintainer:
  name: rauchg
  type: unknown
---

# Socket.io Client

## Overview
Socket.IO client library for realtime communication.

## When to use
- You are working on a npm project and need: Socket.IO client library for realtime communication.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install socket.io-client
```

## Configuration and usage
See the upstream documentation at https://github.com/socketio/socket.io/tree/main/packages/socket.io-client#readme; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 4.8.4 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists socket.io-client version 4.8.4 under license MIT (accessed 2026-12-12). | registry.npmjs.org/socket.io-client | 2026-12-12 |
| `ev-002` | Demand evidence: 24,001,119 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/socket.io-client | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
