---
schema_version: "2.0.0"
id: "tech:daily"
record_revision: 2
kind: "cloud_service"
name: "Daily.co"
aliases: ["Daily"]
summary: "Managed WebRTC API platform providing embeddable video calls, live streaming, and recording services through REST APIs and client SDKs."
primary_category: "application-engineering"
subcategory: "realtime-communication"
tags: ["managed-saas", "api-first", "free-tier"]
maintainer: {name: "Daily", type: "company", url: "https://www.daily.co"}
links: {official_site: "https://www.daily.co", documentation: "https://docs.daily.co", repository: null, changelog: null, pricing: null, security_advisories: null}
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Hosted Daily pricing is usage based with free tiers; current rates and limits were not verified in this revision."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Usage
      price_usd_month: null
      summary: 'Usage-based per participant-minute: first 10,000 free/month, then /bin/bash.0040/min for 10,001-100,000 video+audio minutes, decreasing with volume to /bin/bash.0015 at 50,000,000+.'
platforms: ["cloud", "browser", "ios", "android"]
software_status:
  state: "active"
  replaced_by: null
  note: "Daily is a continuously updated managed platform; features and pricing change by plan."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors:
    - major: "0"
      status: "current"
      released_at: null
fit:
  use_when:
    - {statement: "You need embeddable multi-party video calls with rooms, recording, and live streaming without operating media infrastructure.", evidence_ids: ["ev-002"]}
    - {statement: "Your web or mobile app should join Daily rooms through REST-created rooms and client SDKs with server-issued tokens.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You require self-hosting the media server for data control or cost reasons.", evidence_ids: ["ev-002"]}
    - {statement: "Your need is text-only pub/sub messaging with no media tracks.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Daily removes WebRTC operations, but participant-minutes, regions, and recording features follow vendor plans.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:livekit", relation: "alternative_to", status: "conditional", conditions: "LiveKit offers an open-source self-hostable SFU plus cloud; Daily is a fully managed WebRTC API platform.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:agora", relation: "alternative_to", status: "conditional", conditions: "Agora provides managed RTC channels and messaging SDKs; Daily centres on embeddable WebRTC calls, streaming, and recording.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:webrtc", relation: "requires", status: "verified", conditions: "Daily is a managed WebRTC platform, so calls depend on WebRTC browser and client transports.", evidence_ids: ["ev-002"]}
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access_to_daily", "daily_api_key"]
  trust_notes: "Keep the Daily API key server-side, create rooms and tokens in your backend, and never embed the API key in client bundles."
evidence:
  - {id: "ev-001", claim: "Daily presents Daily.co as its managed WebRTC platform for video calls, live streaming, and recording.", source_url: "https://www.daily.co", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Daily documentation covers rooms, tokens, client SDKs, recording, live streaming, REST APIs, and webhooks.", source_url: "https://docs.daily.co", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official Daily pricing page describes usage-based participant-minute pricing for hosted video rooms, streaming, and recording."
    source_url: "https://www.daily.co/pricing/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:daily: pricing.tiers (source: https://www.daily.co/pricing/video-sdk/).'
    source_url: https://www.daily.co/pricing/video-sdk/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact/latest version does not apply to the hosted service; SDK versions were not pinned in this revision."
  - "Daily pricing per participant-minute, region coverage, and compliance certifications were not verified here."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST", "WebRTC", "JavaScript SDK", "Webhooks"]
  auth_methods: ["API key"]
---

# Daily.co

## Overview
Daily is a managed WebRTC platform for embedding video calls into applications. Your server creates rooms and issues tokens through REST APIs, web and mobile clients join with Daily SDKs or frames, and Daily operates media routing, recording, and live streaming.

The appeal is call infrastructure as an API, with no SFU, TURN, or media-server operations in your stack.

## When to use
- Embedded video calls, telehealth, tutoring, and support sessions in web or mobile apps.
- Products wanting recording or live streaming of Daily calls without media servers.

## When to avoid
- Self-hosted SFU requirements or strict media data-residency control.
- Text-only realtime messaging where a data service suffices.

## Installation and setup
```bash
npm install @daily-co/daily-js
```

## Configuration and usage
Join a Daily call object from a browser client with a server token:

```typescript
import Daily from "@daily-co/daily-js";

const call = Daily.createCallObject();
await call.join({ url: roomUrlFromServer, token: tokenFromServer });
```

## Limitations and trade-offs
- Participant-minute pricing dominates cost at large audience scale.
- Vendor routing and recording features constrain deployment topology.
- Room lifecycle and token policy must still be engineered in your backend.

## Security and trust
- Mint room tokens server-side with short expiries and never ship the Daily API key to clients.
- Authorise room joins in your backend before issuing tokens or room URLs.
- License status is unknown in SPDX terms (see ev-001); product claims are evidenced by ev-002.

## Version notes
- Daily is a continuously updated SaaS with versioned SDKs; pin SDK versions and follow Daily release notes.
- Exact SDK majors are not pinned where unverified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Daily presents Daily.co as its managed WebRTC platform for video calls, live streaming, and recording. | https://www.daily.co | 2026-12-11 |
| `ev-002` | Official Daily documentation covers rooms, tokens, client SDKs, recording, live streaming, REST APIs, and webhooks. | https://docs.daily.co | 2026-12-11 |

**Unknowns:** Exact/latest version does not apply to the hosted service; SDK versions were not pinned in this revision. Daily pricing per participant-minute, region coverage, and compliance certifications were not verified here.
