---
schema_version: "2.0.0"
id: "tech:soketi"
record_revision: 1
kind: "developer_tool"
name: "Soketi"
aliases: ["soketi"]
summary: "Open-source self-hostable WebSockets server compatible with the Pusher protocol for broadcasting events to many clients over channels."
primary_category: "application-engineering"
subcategory: "realtime-communication"
tags: ["open-source", "self-hosted", "messaging", "api-first", "nodejs", "javascript"]
maintainer: {name: "Soketi Contributors", type: "community", url: "https://soketi.app"}
external_ids: {github_repo: "soketi/soketi"}
links: {official_site: "https://soketi.app", documentation: "https://docs.soketi.app", repository: "https://github.com/soketi/soketi", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source server; hosting costs are separate."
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
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.6.1"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2021-06-21"
    - major: '1'
      status: current
      released_at: "2022-05-12"
fit:
  use_when:
    - {statement: "You want a self-hosted Pusher-compatible WebSockets server so existing Pusher-protocol clients and server SDKs keep working.", evidence_ids: ["ev-002"]}
    - {statement: "You need app-based channels, presence, and broadcasting without per-message hosted pricing.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You prefer a fully managed global realtime network with vendor operations and compliance evidence.", evidence_ids: ["ev-002"]}
    - {statement: "Your workload is WebRTC media, which needs an SFU or RTC platform rather than data broadcasting.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Soketi removes hosted per-message cost and keeps data in your infrastructure, but you operate scaling, TLS, and availability yourself.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:pusher", relation: "alternative_to", status: "conditional", conditions: "Pusher Channels is hosted SaaS; Soketi implements the Pusher protocol for self-hosting.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:redis", relation: "works_with", status: "conditional", conditions: "Soketi can use Redis as a scaling adapter when running multiple nodes.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:docker", relation: "works_with", status: "conditional", conditions: "Official Soketi deployment runs the server in Docker containers.", evidence_ids: ["ev-002"]}
security:
  execution_model: "network_service"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Soketi app secrets authenticate broadcasting: keep them server-side, use private channels with signed auth endpoints, and put the server behind TLS."
evidence:
  - {id: "ev-001", claim: "Soketi is distributed under the MIT License in the soketi/soketi repository on GitHub.", source_url: "https://github.com/soketi/soketi", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Soketi documentation covers installing the server, app configuration, Pusher-protocol clients, channels, presence, and scaling.", source_url: "https://docs.soketi.app", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms soketi/soketi latest stable version 1.6.1 (accessed 2026-12-12).","source_url":"https://github.com/soketi/soketi/releases/tag/1.6.1","source_tier":"tier2_registry_advisory","version_scope":"1.6.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:soketi: versions.tracked_majors (source: https://github.com/soketi/soketi/releases).'
    source_url: https://github.com/soketi/soketi/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable Soketi version was not verified in this revision; check the official Soketi releases."
  - "Managed hosting options and pricing for Soketi were not verified in this revision."
spec:
  interface: "daemon"
  install_methods: ["Docker", "npm"]
  primary_workflows: ["broadcast events to channels", "serve Pusher-protocol WebSocket clients", "manage apps, presence, and private-channel auth"]
---

# Soketi

## Overview
Soketi is an open-source, self-hostable WebSockets server implementing the Pusher protocol. Backend applications publish events to apps and channels through Pusher-compatible server SDKs, browser and mobile clients subscribe with Pusher-protocol libraries, and operators run the server on their own infrastructure.

## When to use
- Self-hosted realtime notifications, feeds, and collaboration updates.
- Replacing hosted Pusher Channels while retaining protocol compatibility.

## When to avoid
- Fully managed global delivery with vendor SLAs and compliance packs.
- Audio/video media, which Soketi does not forward.

## Installation and setup
Run Soketi with Docker using a default app id and secret (replace secrets before production):

```bash
docker run -p 6001:6001 \
  -e SOKETI_DEFAULT_APP_ID="app-id" \
  -e SOKETI_DEFAULT_APP_KEY="app-key" \
  -e SOKETI_DEFAULT_APP_SECRET="app-secret" \
  quay.io/soketi/soketi:latest
```

## Configuration and usage
Broadcast from a Node.js backend with a Pusher-compatible server SDK pointed at Soketi:

```javascript
import Pusher from "pusher";

const pusher = new Pusher({ appId: "app-id", key: "app-key", secret: "app-secret", host: "localhost", port: "6001", useTLS: false });
await pusher.trigger("chat-room", "message", { text: "hello" });
```

## Limitations and trade-offs
- Self-hosting means you run upgrades, scaling adapters, TLS, and monitoring.
- Protocol compatibility covers Pusher-style features; verify any exotic Pusher add-on you rely on.
- Presence and private channels need a correctly implemented auth endpoint in your app.

## Security and trust
- Soketi app secrets authenticate broadcasting: keep them server-side, use private channels with signed auth endpoints, and put the server behind TLS.
- Scope app keys per environment and rotate secrets if exposed.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Soketi server versions and client SDK versions move independently; pin compatible server and Pusher-protocol SDK versions.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Soketi is distributed under the MIT License in the soketi/soketi repository on GitHub. | https://github.com/soketi/soketi | 2026-12-11 |
| `ev-002` | Official Soketi documentation covers installing the server, app configuration, Pusher-protocol clients, channels, presence, and scaling. | https://docs.soketi.app | 2026-12-11 |

**Unknowns:** Exact latest stable Soketi version was not verified in this revision; check the official Soketi releases. Managed hosting options and pricing for Soketi were not verified in this revision.
