---
schema_version: "2.0.0"
id: "tech:ws"
record_revision: 2
kind: "library"
name: "ws (WebSocket client/server library)"
aliases: ["ws"]
summary: "Simple Node.js WebSocket library implementing RFC 6455 for building WebSocket servers and clients with a small, fast event-based API."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source", "javascript", "nodejs", "messaging", "api-first", "runtime"]
maintainer: {name: "ws contributors", type: "community", url: "https://github.com/websockets/ws"}
external_ids: {npm_package: "ws", purl: "pkg:npm/ws", github_repo: "websockets/ws"}
links: {official_site: null, documentation: "https://github.com/websockets/ws/blob/HEAD/README.md", repository: "https://github.com/websockets/ws", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["JavaScript", "TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "8.23.2"
  lts: null
  tracked_majors: [{"major": "8", "status": "current", "released_at": "2021-07-28"}]
fit:
  use_when:
    - {statement: "You build Node.js WebSocket servers/clients and want a minimal RFC 6455 implementation.", evidence_ids: ["ev-002"]}
    - {statement: "You need raw, fast message handling under your own protocol layer.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You want rooms, presence, and fallbacks built in rather than implementing them (Socket.IO territory).", evidence_ids: ["ev-002"]}
    - {statement: "Your client must run in browsers where native WebSocket is standard.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "ws is minimal and fast, leaving reconnect, rooms, and protocol design entirely to you.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:nodejs", relation: "requires", status: "verified", conditions: "ws is a server-oriented Node.js WebSocket library.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:socket-io", relation: "alternative_to", status: "conditional", conditions: "Socket.IO layers rooms/reconnection/fallbacks over WebSockets; ws is the raw protocol primitive.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:express", relation: "works_with", status: "conditional", conditions: "ws attaches to HTTP servers such as those created with Express to serve WebSocket endpoints.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "WebSocket servers must authenticate upgrades, validate message payloads/schemas, and enforce size/rate limits."
evidence:
  - {id: "ev-001", claim: "ws is distributed under the MIT License in the websockets/ws repository on GitHub.", source_url: "https://github.com/websockets/ws/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official websockets/ws README documents the WebSocketServer and client usage for Node.js.", source_url: "https://github.com/websockets/ws#readme", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"Official websockets/ws release 8.23.2 confirms latest stable version 8.23.2.","source_url":"https://github.com/websockets/ws/releases/tag/8.23.2","source_tier":"tier1_official_primary","version_scope":"8.23.2","observed_at":"2026-12-15"}
  - {"id": "ev-004", "claim": "Official websockets/ws releases page publishes the 8.x release history used for tracked majors.", "source_url": "https://github.com/websockets/ws/releases", "source_tier": "tier1_official_primary", "version_scope": "8.x", "observed_at": "2026-12-15"}
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official ws releases."
  - "Official site is the GitHub repository itself, so official_site is null to avoid duplicate link labels."
spec:
  package_ecosystem: "npm"
  package_name: "ws"
  install_command: "npm install ws"
  module_formats: ["esm", "cjs"]
  typescript_types: "definitely_typed"
---

# ws (WebSocket client/server library)

## Overview
ws is a simple, fast WebSocket library for Node.js implementing RFC 6455. It provides a WebSocketServer and client with an event-based API, leaving higher-level concerns such as rooms, presence, and reconnection to your application.

## When to use
- Node.js WebSocket endpoints with your own message protocol.
- Raw, high-throughput realtime channels.

## When to avoid
- Apps wanting rooms/presence/fallbacks out of the box (use Socket.IO).
- Browser-only clients where native WebSocket suffices.

## Installation and setup
```bash
npm install ws
```

## Configuration and usage
A minimal ws server:

```typescript
import { WebSocketServer } from "ws";

const wss = new WebSocketServer({ port: 8080 });

wss.on("connection", (socket) => {
  socket.send("Hello from ws");
});
```

## Limitations and trade-offs
- ws is minimal and fast, leaving reconnect, rooms, and protocol design entirely to you.
- No rooms, acknowledgements, or reconnection logic included.
- Browser clients need the separate native WebSocket API.

## Security and trust
- WebSocket servers must authenticate upgrades, validate message payloads/schemas, and enforce size/rate limits.
- Authenticate the HTTP upgrade, validate every message, and cap payload size and connection rate.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- ws versions semantically on the 8.x line; check release notes for Node support changes.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | ws is distributed under the MIT License in the websockets/ws repository on GitHub. | https://github.com/websockets/ws/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | The official websockets/ws README documents the WebSocketServer and client usage for Node.js. | https://github.com/websockets/ws#readme | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official ws releases. Official site is the GitHub repository itself, so official_site is null to avoid duplicate link labels.
