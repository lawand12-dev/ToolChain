---
schema_version: "2.0.0"
id: "tech:ably"
record_revision: 2
kind: "cloud_service"
name: "Ably"
aliases: []
summary: "Hosted realtime messaging platform providing pub/sub channels, presence, history, and queueing over WebSocket client libraries for live applications."
primary_category: "application-engineering"
subcategory: "realtime-communication"
tags: ["managed-saas", "api-first", "messaging", "free-tier"]
maintainer: {name: "Ably", type: "company", url: "https://ably.com"}
external_ids: {github_repo: "ably/ably-js"}
links: {official_site: "https://ably.com", documentation: "https://ably.com/docs", repository: "https://github.com/ably/ably-js", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "Apache-2.0"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Proprietary hosted platform with a free tier and paid usage-based plans; current tiers and limits were not verified in this record."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Free; up to 500 MAUs, no commitment.
    - name: Pro
      price_usd_month: 29
      summary: $29/month at 1K MAUs, billed annually; email support SLA under 1 business day and 99.999% uptime SLO.
    - name: Business
      price_usd_month: 349
      summary: $349/month at 1K MAUs, billed annually; includes support and service-impaired SLAs, 99.999% uptime SLA, and listed business features.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing based around usage; custom number of MAUs, annual billing only, with volume discounts and enhanced support.
platforms: ["cloud", "browser", "ios", "android", "linux", "macos", "windows"]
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
  scheme: "unversioned"
  latest_stable: 3.4.0
  lts: null
  tracked_majors:
  - major: "3"
    status: "current"
    released_at: null
fit:
  use_when:
    - {statement: "You want hosted realtime pub/sub with presence, history, queueing, and multiplatform client libraries.", evidence_ids: ["ev-002"]}
    - {statement: "Your app needs reliable fan-out and resumable subscriptions without operating brokers.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You must self-host the realtime broker or keep traffic entirely on your own network.", evidence_ids: ["ev-002"]}
    - {statement: "Your need is WebRTC media (voice/video) rather than data messaging channels.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Ably manages global realtime delivery, but messages, connections, and history become metered SaaS usage.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:socket-io", relation: "alternative_to", status: "conditional", conditions: "Socket.IO is a self-hosted library; Ably is a hosted realtime platform with managed delivery, presence, and history.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:pusher", relation: "alternative_to", status: "conditional", conditions: "Both are hosted realtime publish/subscribe services; Ably and Pusher Channels differ in pricing models and SDK ecosystems.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:livekit", relation: "alternative_to", status: "conditional", conditions: "Both are realtime communication platforms; Ably carries pub/sub data messages while LiveKit carries WebRTC audio and video media.", evidence_ids: ["ev-002"]}
security:
  execution_model: "network_service"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Ably root API keys are full account credentials: issue scoped, capability-limited tokens server-side and never embed root keys in clients."
evidence:
  - {id: "ev-001", claim: "Ably describes its hosted realtime platform on the official Ably site under proprietary SaaS terms; no single SPDX licence expression applies to the hosted service.", source_url: "https://ably.com", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Ably documentation covers channels, publish/subscribe, presence, history, authentication with tokens and capabilities, and client libraries.", source_url: "https://ably.com/docs", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official ably/ably-js LICENSE file states the Apache-2.0 license terms.", "source_url": "https://raw.githubusercontent.com/ably/ably-js/HEAD/LICENSE", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-15"}
  - id: "ev-004"
    claim: "Official ably-pubsub-js release 3.4.0 confirms Ably JavaScript client version 3.4.0."
    source_url: "https://github.com/ably/ably-pubsub-js/releases/tag/3.4.0"
    source_tier: "tier1_official_primary"
    version_scope: "3.4.0"
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:ably: pricing.tiers (source: https://ably.com/pricing).'
    source_url: https://ably.com/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact current plan tiers, message/connection limits, and prices were not verified in this revision; check the official Ably pricing page."
  - "The ably-js client library licence does not describe the hosted Ably platform licence."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST", "WebSocket", "Realtime client SDKs"]
  auth_methods: ["API keys", "Token authentication with capabilities", "JWT"]
---

# Ably

## Overview
Ably is a hosted realtime messaging platform. Applications publish messages to named channels and clients subscribe over WebSocket-based client libraries, with presence, history/replay, queueing, and token-authenticated capabilities for secure access control.

## When to use
- Chat, live updates, presence, and collaborative features on a hosted realtime fabric.
- Apps needing history, resumability, and global edge delivery without brokers.

## When to avoid
- Self-hosted/air-gapped broker requirements.
- WebRTC media transport, which Ably does not provide.

## Installation and setup
Install the Ably JavaScript SDK:

```bash
npm install ably
```

## Configuration and usage
Subscribe and publish on a channel (use a scoped token in production):

```typescript
import { Realtime } from "ably";

const realtime = new Realtime({ key: process.env.ABLY_API_KEY ?? "" });
const channel = realtime.channels.get("chat");

await channel.subscribe("message", (msg) => {
  console.log("received", msg.data);
});
await channel.publish("message", { text: "Hello from Ably" });
```

## Limitations and trade-offs
- Usage pricing scales with messages, connections, and stored history.
- Channel and capability design replaces lower-level protocol control (Socket.IO/ws territory).
- Hosted-only delivery may not meet data-residency or offline requirements.

## Security and trust
- Ably root API keys are full account credentials: issue scoped, capability-limited tokens server-side and never embed root keys in clients.
- Use token authentication with minimal channel capabilities for clients; keep root keys server-only.
- Set namespace/permissions rules and rotate keys after any exposure.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Ably is continuously updated SaaS; pin ably SDK versions per client platform and review SDK changelogs for auth/API changes.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Ably describes its hosted realtime platform on the official Ably site under proprietary SaaS terms; no single SPDX licence expression applies to the hosted service. | https://ably.com | 2026-12-11 |
| `ev-002` | Official Ably documentation covers channels, publish/subscribe, presence, history, authentication with tokens and capabilities, and client libraries. | https://ably.com/docs | 2026-12-11 |

**Unknowns:** Exact current plan tiers, message/connection limits, and prices were not verified in this revision; check the official Ably pricing page. The ably-js client library licence does not describe the hosted Ably platform licence.
