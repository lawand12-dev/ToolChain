---
schema_version: "2.0.0"
id: "tech:pubnub"
record_revision: 2
kind: "cloud_service"
name: "PubNub"
aliases: ["PubNub Realtime Network"]
summary: "Managed realtime pub/sub and chat platform providing global messaging channels, presence, storage, and functions via client SDKs and APIs."
primary_category: "application-engineering"
subcategory: "realtime-communication"
tags: ["managed-saas", "messaging", "api-first", "distributed-systems"]
maintainer: {name: "PubNub", type: "company", url: "https://www.pubnub.com"}
links: {official_site: "https://www.pubnub.com", documentation: "https://www.pubnub.com/docs", repository: null, changelog: null, pricing: null, security_advisories: null}
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Hosted realtime pricing is usage-based; current tiers and limits were not verified in this revision."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: $0 forever; includes 200 MAU or 1M transactions, single-region processing, 1 GB storage with 7-day retention, 5 Function deployments (stopped after 7 days), up to 10 keysets, and 3 months usage history.
    - name: Intro
      price_usd_month: 25
      summary: $25/month; includes 500 MAU and 1.5M transactions, single-region processing, up to 6 months message storage, 10 Function deployments, unlimited keysets, and 6 months usage history.
    - name: Growth
      price_usd_month: 98
      summary: $98/month; includes 1,000 MAU and 3M transactions, multi-region processing, 30 Function deployments, and 12 months usage history.
    - name: Pro
      price_usd_month: null
      summary: Custom pricing; tailored MAU packages, transaction limits, and usage allowances, with volume discounts; includes unlimited data storage and 24 months usage history.
platforms: ["cloud", "browser", "ios", "android"]
software_status:
  state: "active"
  replaced_by: null
  note: "PubNub is a continuously updated managed SaaS; features and pricing change by plan."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You need global pub/sub messaging, presence, and chat features without operating realtime infrastructure.", evidence_ids: ["ev-002"]}
    - {statement: "Web, mobile, and IoT clients should share SDK-based channels with server-side publish and access controls.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You require self-hosting of the message broker or offline operation inside your own network.", evidence_ids: ["ev-002"]}
    - {statement: "Your workload is WebRTC media streaming rather than data messaging and presence.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "PubNub removes broker operations and global delivery burden, but message limits, cost, and data residency are governed by the vendor plan.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:pusher", relation: "alternative_to", status: "conditional", conditions: "Pusher Channels focuses on hosted pub/sub for web and mobile; PubNub additionally targets chat, presence, and IoT scale.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:ably", relation: "alternative_to", status: "conditional", conditions: "Ably and PubNub are both managed realtime pub/sub platforms with different pricing and feature emphasis.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:signalwire", relation: "alternative_to", status: "conditional", conditions: "SignalWire offers cloud voice, messaging, and video APIs; PubNub focuses on realtime pub/sub, presence, and chat infrastructure.", evidence_ids: ["ev-002"]}
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access_to_pubnub", "publish_subscribe_keys"]
  trust_notes: "Keep secret keys server-side, use Access Manager tokens scoped to channels and users, and never embed publish/secret keys in public clients."
evidence:
  - {id: "ev-001", claim: "PubNub presents PubNub on pubnub.com as its managed realtime messaging and chat platform.", source_url: "https://www.pubnub.com", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official PubNub documentation covers publish/subscribe, presence, history, access management, functions, and client SDKs.", source_url: "https://www.pubnub.com/docs", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official PubNub site presents its managed realtime messaging and chat platform."
    source_url: "https://www.pubnub.com"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:pubnub: pricing.tiers (source: https://www.pubnub.com/pricing/).'
    source_url: https://www.pubnub.com/pricing/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact/latest version does not apply to the hosted service; SDK versions were not pinned in this revision."
  - "PubNub pricing, message limits, and region coverage were not verified in this revision."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST", "WebSocket pub/sub", "Client SDKs"]
  auth_methods: ["publish_subscribe_keys", "access_manager_tokens"]
---

# PubNub

## Overview
PubNub is a managed realtime network for publishing and subscribing to channels across web, mobile, and IoT clients. It provides presence, message history and storage, access-managed tokens, and serverless functions alongside SDKs for most platforms.

## When to use
- Chat, collaboration, notifications, and telemetry feeds needing global realtime delivery.
- Products that want hosted pub/sub with presence without running brokers.
- See the fit evidence IDs in the frontmatter for the documented basis of these conditions.

## When to avoid
- Self-hosted or air-gapped messaging requirements.
- Audio/video media streaming, which needs an RTC platform such as LiveKit or Agora.

## Installation and setup
Create a PubNub app and keys, then install a client SDK:

```bash
npm install pubnub
```

## Configuration and usage
Publish and subscribe on a channel (keys from your PubNub app; keep secret key server-side):

```javascript
import PubNub from "pubnub";

const pubnub = new PubNub({ publishKey: "pub-c-...", subscribeKey: "sub-c-..." });
pubnub.subscribe({ channels: ["room-1"] });
pubnub.addListener({ message: (m) => console.log(m.content) });
await pubnub.publish({ channel: "room-1", message: { text: "hello" } });
```

## Limitations and trade-offs
- Usage pricing scales with messages and features such as history and storage.
- Vendor channels and access rules become part of your application architecture.
- Offline or private-network delivery is not available in the hosted model.

## Security and trust
- Keep secret keys server-side, use Access Manager tokens scoped to channels and users, and never embed publish/secret keys in public clients.
- Validate message payloads server-side and treat client-published content as untrusted.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- PubNub is a continuously updated SaaS with versioned SDKs; pin SDK versions and follow PubNub release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | PubNub presents PubNub on pubnub.com as its managed realtime messaging and chat platform. | https://www.pubnub.com | 2026-12-11 |
| `ev-002` | Official PubNub documentation covers publish/subscribe, presence, history, access management, functions, and client SDKs. | https://www.pubnub.com/docs | 2026-12-11 |

**Unknowns:** Exact/latest version does not apply to the hosted service; SDK versions were not pinned in this revision. PubNub pricing, message limits, and region coverage were not verified in this revision.
