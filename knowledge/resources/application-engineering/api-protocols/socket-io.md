---
schema_version: "2.0.0"
id: "tech:socket-io"
record_revision: 2
kind: "library"
name: "Socket.IO"
aliases: ["Socket.IO server"]
summary: "Node.js realtime library providing bidirectional event-based communication over WebSockets with fallbacks, rooms, and namespaces."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source", "javascript", "nodejs", "messaging", "api-first"]
maintainer: {name: "Socket.IO Contributors", type: "community", url: "https://socket.io"}
external_ids: {context7_id: "/socketio/socket.io", npm_package: "socket.io", purl: "pkg:npm/socket.io", github_repo: "socketio/socket.io"}
links:
  official_site: "https://socket.io"
  documentation: "https://socket.io/docs/v4/"
  repository: "https://github.com/socketio/socket.io"
  changelog: "https://github.com/socketio/socket.io/releases"
  security_advisories: "https://github.com/socketio/socket.io/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source Node.js realtime library and client."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "browser", "cloud"]
languages: ["JavaScript", "TypeScript"]
software_status:
  state: "active"
  note: "Socket.IO v4 is the current documented major line."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "4.8.4"
  tracked_majors: [{"major": "4", "status": "current", "released_at": "2021-03-10"}]
fit:
  use_when:
    - {statement: "You need realtime bidirectional events in the browser (chat, live updates, collaboration) from a Node.js server.", evidence_ids: ["ev-002"]}
    - {statement: "You want rooms/namespaces, acknowledgements, and automatic reconnection with WebSocket fallback transports.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your messaging is MQTT/AMQP broker pub/sub between devices/services rather than browser events from your app server.", evidence_ids: ["ev-002"]}
    - {statement: "You need durable message queues, retained messages, or offline delivery semantics instead of live sockets.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Socket.IO simplifies browser realtime with fallbacks and rooms, but horizontal scaling requires a shared adapter (for example Redis) across nodes.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:nodejs", relation: "requires", conditions: "Socket.IO server runs on Node.js and attaches to an HTTP server.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:redis", relation: "works_with", conditions: "The Socket.IO Redis adapter shares room/event state across multiple server instances.", status: "conditional", evidence_ids: ["ev-002"]}
  - target_id: tech:cors
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:debug
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Authenticate sockets before joining rooms, validate every event payload, and restrict CORS origins explicitly."
evidence:
  - id: "ev-001"
    claim: "Socket.IO is distributed under the MIT License in the socketio/socket.io repository."
    source_url: "https://github.com/socketio/socket.io"
    source_tier: "tier1_official_primary"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Socket.IO v4 documentation describes the server, client, rooms, namespaces, and emitting/listening to events."
    source_url: "https://socket.io/docs/v4/"
    source_tier: "tier1_official_primary"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official socketio/socket.io release socket.io@4.8.4 publishes socket.io version 4.8.4."
    source_url: "https://github.com/socketio/socket.io/releases/tag/socket.io%404.8.4"
    source_tier: "tier1_official_primary"
    version_scope: "4.8.4"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official socketio/socket.io releases page publishes the 4.x release history used for tracked majors."
    source_url: "https://github.com/socketio/socket.io/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official socketio/socket.io packages/socket.io/package.json at socket.io@4.8.4 lists cors ~2.8.5 as a dependency of socket.io."
    source_url: "https://github.com/socketio/socket.io/blob/socket.io%404.8.4/packages/socket.io/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official socketio/socket.io packages/socket.io/package.json at socket.io@4.8.4 lists debug ~4.4.1 as a dependency of socket.io."
    source_url: "https://github.com/socketio/socket.io/blob/socket.io%404.8.4/packages/socket.io/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns: ["Exact latest Socket.IO patch was not verified in this revision; check the official Socket.IO releases."]
spec:
  package_ecosystem: "npm"
  package_name: "socket.io"
  install_command: "npm install socket.io"
  module_formats: ["esm", "cjs"]
  runtime_requirements: "Node.js >= 14 (check current docs)"
  tree_shakeable: true
  typescript_types: "bundled"
  zero_dependencies: false
---

# Socket.IO

## Overview
Socket.IO is a Node.js realtime library for bidirectional, event-based communication between browsers/clients and servers. It uses WebSockets with fallbacks, provides rooms and namespaces for routing events, acknowledgements, and automatic reconnection handling.

## When to use
- Chat, live dashboards, collaborative editing indicators, and game/event updates in web apps.
- Node.js backends needing rooms, presence-style broadcasts, and request/response acknowledgements.

## When to avoid
- Device-to-device MQTT broker messaging or durable queues with delivery guarantees.
- Stateless request/response APIs that plain HTTP/WebSocket handlers cover more simply.

## Installation and setup
Install the server package (clients install `socket.io-client`):

```bash
npm install socket.io
npm install socket.io-client
```

## Configuration and usage
Attach a server and emit an event on connection:

```javascript
import { Server } from "socket.io";

const io = new Server(3000, {
  cors: { origin: "http://localhost:5173" },
});

io.on("connection", (socket) => {
  socket.emit("hello", { ok: true });
});
```

## Limitations and trade-offs
- Multiple server instances need the Redis (or equivalent) adapter to share rooms and broadcasts.
- Socket.IO is a transport/session layer, not a durable broker with retained/offline messages.

## Security and trust
- Authenticate the handshake and authorize room joins; never trust client-claimed identity in events.
- Validate and size-limit every event payload and restrict CORS to your real origins.

## Version notes
- Socket.IO v4 is the documented major; review the v4 migration notes from v3-era code.
- Pin server and client versions compatibly and test fallback transports in restricted networks.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MIT license | https://github.com/socketio/socket.io | 2026-12-11 |
| `ev-002` | Official Socket.IO v4 documentation | https://socket.io/docs/v4/ | 2026-12-11 |

**Unknowns:** Exact latest Socket.IO patch was not verified in this revision; check the official Socket.IO releases.
