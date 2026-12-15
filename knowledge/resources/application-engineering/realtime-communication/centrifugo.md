---
schema_version: "2.0.0"
id: "tech:centrifugo"
record_revision: 2
kind: "developer_tool"
name: "Centrifugo"
aliases: []
summary: "Open-source scalable realtime messaging server written in Go delivering pub/sub messages over WebSocket, SSE, and HTTP streaming transports."
primary_category: "application-engineering"
subcategory: "realtime-communication"
tags: ["open-source", "self-hosted", "messaging", "api-first", "go", "distributed-systems"]
maintainer: {name: "Centrifugal Contributors", type: "community", url: "https://centrifugal.github.io/centrifugo/"}
external_ids: {github_repo: "centrifugal/centrifugo"}
links: {official_site: "https://centrifugal.github.io/centrifugo/", documentation: "https://centrifugal.dev", repository: "https://github.com/centrifugal/centrifugo", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source server; Centrifugo Cloud and hosting costs are separate where used."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud", "browser"]
languages: ["Go"]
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
  latest_stable: "6.10.5"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2015-05-23'
    - major: '1'
      status: eol
      released_at: '2015-10-27'
      snapshot_path: "knowledge/versions/tech-centrifugo/1.md"
      migration_url: "https://api.github.com/repos/centrifugal/centrifugo/releases?per_page=100&page=1"
    - major: '2'
      status: eol
      released_at: '2018-09-18'
      snapshot_path: "knowledge/versions/tech-centrifugo/2.md"
      migration_url: "https://api.github.com/repos/centrifugal/centrifugo/releases?per_page=100&page=1"
    - major: '3'
      status: eol
      released_at: '2021-09-01'
      snapshot_path: "knowledge/versions/tech-centrifugo/3.md"
      migration_url: "https://api.github.com/repos/centrifugal/centrifugo/releases?per_page=100&page=1"
    - major: '4'
      status: eol
      released_at: '2022-07-20'
      snapshot_path: "knowledge/versions/tech-centrifugo/4.md"
      migration_url: "https://api.github.com/repos/centrifugal/centrifugo/releases?per_page=100&page=1"
    - major: '5'
      status: unknown
      released_at: '2023-06-29'
    - major: '6'
      status: current
      released_at: '2025-01-16'
fit:
  use_when:
    - {statement: "You want a self-hosted, language-agnostic pub/sub server with WebSocket, SSE, and HTTP-streaming transports.", evidence_ids: ["ev-002"]}
    - {statement: "Your backend should publish via a simple HTTP or gRPC server API while clients subscribe through SDKs or raw transports.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You prefer a fully managed global realtime network and do not want to operate servers.", evidence_ids: ["ev-002"]}
    - {statement: "Your use case is WebRTC media forwarding, which needs an SFU rather than a messaging server.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Centrifugo keeps realtime data on your infrastructure with any backend stack, but scaling, auth, and monitoring are yours to operate.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:redis", relation: "works_with", status: "conditional", conditions: "Centrifugo clusters can coordinate through Redis in distributed deployments when configured.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:ably", relation: "alternative_to", status: "conditional", conditions: "Ably is managed SaaS pub/sub; Centrifugo is the self-hostable open-source server option.", evidence_ids: ["ev-002"]}
  - target_id: "tech:socket-io"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Socket.IO provides realtime client-server messaging inside an application, while Centrifugo is a standalone self-hosted pub/sub server."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Centrifugo connection tokens authorize subscriptions: issue short-lived tokens server-side, restrict server API keys, and terminate TLS before clients connect."
evidence:
  - {id: "ev-001", claim: "Centrifugo is distributed under the Apache License 2.0 in the centrifugal/centrifugo repository on GitHub.", source_url: "https://github.com/centrifugal/centrifugo", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Centrifugo documentation describes the realtime messaging server, transports, server API, client SDKs, channels, presence, and history.", source_url: "https://centrifugal.github.io/centrifugo/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official centrifugal/centrifugo release v6.10.5 confirms latest stable version 6.10.5.", source_url: "https://github.com/centrifugal/centrifugo/releases/tag/v6.10.5", source_tier: "tier1_official_primary", version_scope: "6.10.5", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official centrifugal/centrifugo repository presents Centrifugo as a scalable realtime messaging server with WebSocket, SSE, and HTTP streaming transports."
    source_url: "https://github.com/centrifugal/centrifugo"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official centrifugal/centrifugo releases page publishes the 6.x release history used for tracked majors."
    source_url: "https://github.com/centrifugal/centrifugo/releases"
    source_tier: "tier1_official_primary"
    version_scope: "6.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official centrifugal/centrifugo releases page lists versioned Centrifugo releases."
    source_url: "https://github.com/centrifugal/centrifugo/releases"
    source_tier: "tier1_official_primary"
    version_scope: "6.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable Centrifugo version was not verified in this revision; check the official Centrifugo releases."
  - "Centrifugo Cloud pricing and feature boundaries were not verified in this revision."
spec:
  interface: "daemon"
  install_methods: ["Docker", "binary release", "Go build"]
  primary_workflows: ["publish messages to channels via server API", "subscribe clients over WebSocket, SSE, or HTTP streaming", "manage presence, history, and channel namespaces"]
---

# Centrifugo

## Overview
Centrifugo is an open-source scalable realtime messaging server written in Go. Backends publish to channels over a simple HTTP or gRPC server API, while clients subscribe over WebSocket, Server-Sent Events, or HTTP streaming using official SDKs, with namespaces controlling presence, history, and permissions.

## When to use
- Self-hosted pub/sub for chat, feeds, dashboards, and collaboration updates.
- Polyglot backends that want one realtime server independent of app language.
- See the fit evidence IDs in the frontmatter for the documented basis of these conditions.

## When to avoid
- Managed global pub/sub with vendor operations and compliance evidence.
- Media streaming workloads that need WebRTC SFU forwarding.

## Installation and setup
Run Centrifugo in Docker with a minimal config file mounted in:

```bash
cat > config.json <<'JSON'
{"namespaces":[{"name":"chat","presence":true,"history_size":10,"history_ttl":"60s"}]}
JSON
docker run -p 8000:8000 -v "$PWD/config.json:/centrifugo/config.json" centrifugal/centrifugo:latest -c /centrifugo/config.json
```

## Configuration and usage
Subscribe from a browser with the JavaScript client SDK (token issued by your server):

```javascript
import { Centrifuge } from "centrifuge";

const c = new Centrifuge("ws://localhost:8000/connection/websocket", tokenFromServer);
await c.connect();
const sub = c.newSubscription("chat:general");
sub.on("publication", (ctx) => console.log(ctx.data));
await sub.subscribe();
```

## Limitations and trade-offs
- You operate clustering, TLS, token issuance, and monitoring when self-hosting.
- Namespace and client-config features require deliberate security review.
- Managed cloud parity and pricing differ from the open-source server.

## Security and trust
- Centrifugo connection tokens authorize subscriptions: issue short-lived tokens server-side, restrict server API keys, and terminate TLS before clients connect.
- Validate published payloads in your backend and treat client messages as untrusted.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Server and client SDK versions move independently; pin compatible server and SDK versions and follow Centrifugo release notes.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Centrifugo is distributed under the Apache License 2.0 in the centrifugal/centrifugo repository on GitHub. | https://github.com/centrifugal/centrifugo | 2026-12-11 |
| `ev-002` | Official Centrifugo documentation describes the realtime messaging server, transports, server API, client SDKs, channels, presence, and history. | https://centrifugal.github.io/centrifugo/ | 2026-12-11 |

**Unknowns:** Exact latest stable Centrifugo version was not verified in this revision; check the official Centrifugo releases. Centrifugo Cloud pricing and feature boundaries were not verified in this revision.
