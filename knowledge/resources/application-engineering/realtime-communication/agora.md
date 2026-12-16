---
schema_version: "2.0.0"
id: "tech:agora"
record_revision: 3
kind: "cloud_service"
name: "Agora"
aliases: ["Agora RTC"]
summary: "Managed realtime engagement platform providing voice, video, messaging, and interactive live-streaming SDKs and APIs for applications."
primary_category: "application-engineering"
subcategory: "realtime-communication"
tags: ["managed-saas", "api-first", "messaging", "free-tier"]
maintainer: {name: "Agora", type: "company", url: "https://www.agora.io"}
links: {official_site: "https://www.agora.io", documentation: "https://docs.agora.io/en", repository: "https://github.com/AgoraIO/AgoraRtcEngine_iOS", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Hosted RTC pricing is usage-based with free tiers; current rates and limits were not verified in this revision."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Starter
      price_usd_month: 0
      summary: Free support plan; no further limits specified.
platforms: ["cloud", "browser", "ios", "android"]
software_status:
  state: "active"
  replaced_by: null
  note: "Agora is a continuously updated managed SaaS; features and pricing change by plan."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-16"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: [{major: "0", status: "current", released_at: null}]
fit:
  use_when:
    - {statement: "You need hosted voice/video calls, live streaming, or realtime messaging SDKs without operating media infrastructure.", evidence_ids: ["ev-002"]}
    - {statement: "Web, iOS, and Android clients should join the same channels through Agora RTC/RTM SDKs and tokens.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You require self-hosting the media server on your own infrastructure for data control or cost reasons.", evidence_ids: ["ev-002"]}
    - {statement: "Your need is a developer-controlled WebRTC SFU with full server-side participant and recording control.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Agora removes media operations and global routing burden, but media minutes, regions, and feature availability are governed by the vendor plan.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:livekit", relation: "alternative_to", status: "conditional", conditions: "LiveKit offers an open-source self-hostable SFU plus cloud; Agora is a fully managed RTC SaaS.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:pusher", relation: "alternative_to", status: "conditional", conditions: "Pusher focuses on hosted data pub/sub; Agora additionally provides managed RTC media and engagement SDKs.", evidence_ids: ["ev-002"]}
  - target_id: "tech:100ms"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both provide managed realtime engagement; Agora centres on RTC and RTM channels and SDKs while 100ms centres on interactive live-video rooms, streaming, and recording."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access_to_agora", "app_certificate"]
  trust_notes: "Mint Agora RTC/RTM tokens server-side with short expiries per channel and user, and never ship the Agora app certificate in clients."
evidence:
  - {id: "ev-001", claim: "Agora presents Agora on agora.io as its managed realtime voice, video, and messaging platform.", source_url: "https://www.agora.io", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Agora documentation covers RTC voice/video, RTM messaging, tokens, client SDKs, and cloud recording integrations.", source_url: "https://docs.agora.io/en", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official Agora site presents Agora as a managed realtime voice, video, and messaging platform sold under commercial plans."
    source_url: "https://www.agora.io"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:agora: pricing.tiers (source: https://www.agora.io/en/pricing/).'
    source_url: https://www.agora.io/en/pricing/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-005
    claim: "Official iOS SDK repository for Agora maintained by Agora: description is iOS Package for Agora Video RTE SDK and README links official docs.agora.io documentation."
    source_url: https://github.com/AgoraIO/AgoraRtcEngine_iOS
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: 2026-12-16
unknowns:
  - "Exact/latest version does not apply to the hosted service; SDK versions were not pinned in this revision."
  - "Agora pricing per minute, region coverage, and compliance certifications were not verified in this revision."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST", "RTC SDKs", "RTM SDK"]
  auth_methods: ["app_certificate", "rtc_rtm_tokens"]
---

# Agora

## Overview
Agora is a managed realtime engagement platform providing voice/video (RTC), messaging (RTM), and live-streaming SDKs. Applications create channels, issue tokens from their servers, and let web or mobile clients join Agora's hosted media and messaging network.

## When to use
- Hosted calls, telehealth, tutoring, social audio, and live-streaming features.
- Multi-platform apps wanting one vendor SDK surface for media and data channels.
- See the fit evidence IDs in the frontmatter for the documented basis of these conditions.

## When to avoid
- Self-hosted SFU requirements or strict media data-residency control.
- Text-only pub/sub where a data channel service is sufficient.

## Installation and setup
Create an Agora project and app certificate, then install a client SDK:

```bash
npm install agora-rtc-sdk-ng
```

## Configuration and usage
Join an RTC channel from a browser client with a server-minted token:

```typescript
import AgoraRTC from "agora-rtc-sdk-ng";

const client = AgoraRTC.createClient({ mode: "rtc", codec: "vp8" });
await client.join("your-app-id", "room-1", tokenFromServer, 12345);
const track = await AgoraRTC.createMicrophoneAudioTrack();
await client.publish([track]);
```

## Limitations and trade-offs
- Per-minute media pricing dominates cost at large audience scale.
- Vendor routing and recording features constrain deployment topology.
- Token expiry and channel lifecycle must be engineered in your backend.

## Security and trust
- Mint Agora RTC/RTM tokens server-side with short expiries per channel and user, and never ship the Agora app certificate in clients.
- Authorize channel joins in your own backend before issuing tokens.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Agora is a continuously updated SaaS with versioned SDKs; pin SDK versions and follow Agora release notes for protocol changes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Agora presents Agora on agora.io as its managed realtime voice, video, and messaging platform. | https://www.agora.io | 2026-12-11 |
| `ev-002` | Official Agora documentation covers RTC voice/video, RTM messaging, tokens, client SDKs, and cloud recording integrations. | https://docs.agora.io/en | 2026-12-11 |

**Unknowns:** Exact/latest version does not apply to the hosted service; SDK versions were not pinned in this revision. Agora pricing per minute, region coverage, and compliance certifications were not verified in this revision.
