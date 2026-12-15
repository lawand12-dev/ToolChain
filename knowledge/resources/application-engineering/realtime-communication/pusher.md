---
schema_version: "2.0.0"
id: "tech:pusher"
record_revision: 2
kind: "cloud_service"
name: "Pusher"
aliases: ["Pusher Channels"]
summary: "Hosted realtime messaging service providing publish and subscribe Channels with WebSocket connections, presence, and client events for live applications."
primary_category: "application-engineering"
subcategory: "realtime-communication"
tags: ["managed-saas", "api-first", "messaging", "free-tier"]
maintainer: {name: "Pusher", type: "company", url: "https://pusher.com"}
external_ids: {github_repo: "pusher/pusher-js"}
links: {official_site: "https://pusher.com", documentation: "https://pusher.com/docs/channels/", repository: "https://github.com/pusher/pusher-js", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Proprietary hosted service with a free tier and paid usage-based plans; current tiers and limits were not verified in this record."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Sandbox
      price_usd_month: 0
      summary: Free; 200k messages per day and 100 concurrent connections; Standard support.
    - name: Startup
      price_usd_month: 49
      summary: $49/month; 1 million messages per day and 500 concurrent connections; Standard support.
    - name: Pro
      price_usd_month: 99
      summary: $99/month; 4 million messages per day and 2,000 concurrent connections; Standard support.
    - name: Business
      price_usd_month: 299
      summary: $299/month; 10 million messages per day and 5,000 concurrent connections; Premium support.
    - name: Premium
      price_usd_month: 499
      summary: $499/month; 20 million messages per day and 10,000 concurrent connections; Premium support.
    - name: Growth
      price_usd_month: 699
      summary: $699/month; 40 million messages per day and 15,000 concurrent connections; Premium support.
    - name: Plus
      price_usd_month: 899
      summary: $899/month; 60 million messages per day and 20,000 concurrent connections; Premium support.
    - name: Growth Plus
      price_usd_month: 1199
      summary: $1,199/month; 90 million messages per day and 30,000 concurrent connections; Premium support.
    - name: Enterprise
      price_usd_month: null
      summary: Custom plan; scale to millions of connections and messages; contact sales for details.
    - name: Standard
      price_usd_month: null
      summary: Support package; price shown as “See fixed plans.” Includes extensive product documentation, product tutorials, 24/7 platform monitoring, and best-effort response times.
    - name: Priority
      price_usd_month: null
      summary: Support package; from $3,000/month. Includes extensive product documentation, product tutorials, 24/7 platform monitoring, and target 1-hour response times.
platforms: ["cloud", "browser", "ios", "android"]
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
  latest_stable: 8.6.0
  lts: null
  tracked_majors:
  - major: "8"
    status: "current"
    released_at: null
fit:
  use_when:
    - {statement: "You want hosted WebSocket pub/sub, presence, and client events without running realtime infrastructure.", evidence_ids: ["ev-002"]}
    - {statement: "Your app needs browser/mobile subscriptions to named channels with server-side publish APIs.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You must self-host realtime infrastructure or keep message data on your own network.", evidence_ids: ["ev-002"]}
    - {statement: "Your workload needs WebRTC media routing rather than data messaging.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Pusher removes realtime operations, but connections, messages, and bandwidth become metered SaaS usage.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:socket-io", relation: "alternative_to", status: "conditional", conditions: "Socket.IO is a self-hosted library you operate; Pusher Channels is a hosted service with managed connections and presence.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:ably", relation: "alternative_to", status: "conditional", conditions: "Both are hosted realtime pub/sub services; Pusher Channels and Ably differ in pricing models and client SDK ecosystems.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:supabase", relation: "alternative_to", status: "conditional", conditions: "Both provide hosted realtime messaging; Pusher Channels is a dedicated pub/sub service while Supabase Realtime is built on PostgreSQL changes and presence.", evidence_ids: ["ev-002"]}
security:
  execution_model: "network_service"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Pusher app secrets sign publish requests and private-channel auth: keep cluster keys server-side and authenticate your channel-auth endpoint."
evidence:
  - {id: "ev-001", claim: "Pusher describes its hosted Channels realtime service on the official Pusher site under proprietary SaaS terms; no single SPDX licence expression applies to the hosted service.", source_url: "https://pusher.com", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Pusher Channels documentation covers channels, presence, events, client libraries, server SDKs, and channel authentication.", source_url: "https://pusher.com/docs/channels/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official pusher/pusher-js package.json manifest lists the package license as MIT.", "source_url": "https://raw.githubusercontent.com/pusher/pusher-js/HEAD/package.json", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-15"}
  - id: "ev-004"
    claim: "Official pusher/pusher-js release v8.6.0 confirms pusher-js version 8.6.0."
    source_url: "https://github.com/pusher/pusher-js/releases/tag/v8.6.0"
    source_tier: "tier1_official_primary"
    version_scope: "8.6.0"
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:pusher: pricing.tiers (source: https://pusher.com/channels/pricing/).'
    source_url: https://pusher.com/channels/pricing/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact current plan tiers, connection/message limits, and prices were not verified in this revision; check the official Pusher pricing page."
  - "The pusher-js client library licence does not describe the hosted Channels service licence."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST publishing API", "WebSocket client protocol"]
  auth_methods: ["App key/secret pairs", "Signed channel authorization endpoint"]
---

# Pusher

## Overview
Pusher Channels is a hosted realtime messaging service. Servers publish events to channels through REST APIs/SDKs, and browser/mobile clients subscribe over persistent WebSocket connections, with public, private, and presence channels plus client-event rules.

## When to use
- Live updates, chat/notifications, presence, and collaborative features without a WebSocket fleet.
- Products that want SDKs for web and mobile over one hosted channel model.

## When to avoid
- Self-hosted or air-gapped realtime requirements.
- Media streaming/WebRTC SFU needs that Channels does not provide.

## Installation and setup
Install the server SDK and the browser client:

```bash
npm install pusher
npm install pusher-js
```

## Configuration and usage
Publish an event server-side and subscribe in the browser:

```typescript
import Pusher from "pusher";

const pusher = new Pusher({
  appId: process.env.PUSHER_APP_ID ?? "",
  key: process.env.PUSHER_KEY ?? "",
  secret: process.env.PUSHER_SECRET ?? "",
  cluster: process.env.PUSHER_CLUSTER ?? "mt1",
  useTLS: true,
});
await pusher.trigger("public-feed", "new-post", { title: "Hello Pusher" });
```

## Limitations and trade-offs
- Metered connections/messages make high-fan-out apps need usage monitoring.
- Private/presence channels require your own auth endpoint implementation.
- Vendor channel/event model replaces protocol-level control.

## Security and trust
- Pusher app secrets sign publish requests and private-channel auth: keep cluster keys server-side and authenticate your channel-auth endpoint.
- Never expose the app secret in client bundles; only the key is public.
- Authenticate private/presence channel subscriptions on your server before signing.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Channels is continuously updated SaaS; pin pusher and pusher-js SDK versions and follow their changelogs for client API changes.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Pusher describes its hosted Channels realtime service on the official Pusher site under proprietary SaaS terms; no single SPDX licence expression applies to the hosted service. | https://pusher.com | 2026-12-11 |
| `ev-002` | Official Pusher Channels documentation covers channels, presence, events, client libraries, server SDKs, and channel authentication. | https://pusher.com/docs/channels/ | 2026-12-11 |

**Unknowns:** Exact current plan tiers, connection/message limits, and prices were not verified in this revision; check the official Pusher pricing page. The pusher-js client library licence does not describe the hosted Channels service licence.
