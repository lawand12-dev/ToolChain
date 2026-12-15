---
schema_version: "2.0.0"
id: "tech:livekit"
record_revision: 2
kind: "cloud_service"
name: "LiveKit"
aliases: []
summary: "Open-source WebRTC SFU server and cloud platform for building scalable live audio and video applications with rooms, participants, and client SDKs."
primary_category: "application-engineering"
subcategory: "realtime-communication"
tags: ["open-source", "self-hosted", "api-first", "typescript", "javascript"]
maintainer: {name: "LiveKit", type: "company", url: "https://livekit.io"}
external_ids: {github_repo: "livekit/livekit"}
links: {official_site: "https://livekit.io", documentation: "https://docs.livekit.io", repository: "https://github.com/livekit/livekit", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Open-source server under Apache-2.0; LiveKit Cloud is usage-priced, with current tiers not verified in this record."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Build
      price_usd_month: 0
      summary: $0/month; includes 1,000 agent session minutes, 5 concurrent agent sessions, 1 agent deployment, and 5,000 WebRTC minutes.
    - name: Ship
      price_usd_month: 50
      summary: Starting at $50/month; includes 5,000 agent session minutes, 20 concurrent agent sessions, 2 agent deployments, and 150,000 WebRTC minutes.
    - name: Scale
      price_usd_month: 500
      summary: Starting at $500/month; includes 50,000 agent session minutes, up to 600 concurrent agent sessions, 4 agent deployments, and 1.5M WebRTC minutes.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing; includes everything in Scale, plus volume pricing, a shared Slack channel, SSO, and a support SLA.
platforms: ["linux", "macos", "windows", "cloud", "browser", "ios", "android"]
languages: ["Go", "TypeScript", "JavaScript"]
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
  latest_stable: "1.14.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2021-04-16"
    - major: '1'
      status: current
      released_at: "2022-05-18"
fit:
  use_when:
    - {statement: "You need scalable multi-party WebRTC audio/video with rooms, tracks, data, and participant management.", evidence_ids: ["ev-002"]}
    - {statement: "You want an open-source SFU you can self-host, or equivalent hosted cloud with the same APIs.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You only need one-to-one peer calls that vanilla WebRTC handles (no SFU required).", evidence_ids: ["ev-002"]}
    - {statement: "Your use case is text pub/sub messaging without media (Pusher/Ably territory).", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "LiveKit's SFU scales group media efficiently, but you still operate signalling tokens, TURN, and bandwidth costs.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:redis", relation: "works_with", status: "conditional", conditions: "LiveKit server clusters can coordinate through Redis in distributed deployments when configured.", evidence_ids: ["ev-002"]}
  - target_id: "tech:webrtc"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "LiveKit is a WebRTC SFU that uses WebRTC transports for real-time audio and video."
    status: "verified"
    evidence_ids: ["ev-002", "ev-006"]
  - target_id: "tech:mediasoup"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "LiveKit and mediasoup are both WebRTC SFUs; LiveKit ships a server with rooms and SDKs while mediasoup is a Node.js SFU library."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-007"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "LiveKit access tokens authorize rooms: mint short-lived participant tokens server-side and never embed server API secrets in clients."
evidence:
  - {id: "ev-001", claim: "LiveKit server is distributed under the Apache License 2.0 in the livekit/livekit repository on GitHub.", source_url: "https://github.com/livekit/livekit/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official LiveKit documentation describes the WebRTC SFU server, rooms and participants, client SDKs, tokens, and cloud deployment.", source_url: "https://docs.livekit.io", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official livekit/livekit release v1.14.0 confirms latest stable version 1.14.0 published 2026-12-10.", source_url: "https://github.com/livekit/livekit/releases/tag/v1.14.0", source_tier: "tier1_official_primary", version_scope: "1.14.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official livekit/livekit releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/livekit/livekit/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official WebRTC site describes WebRTC as real-time communication APIs for browsers and apps."
    source_url: "https://webrtc.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official mediasoup documentation describes a WebRTC SFU for selective forwarding."
    source_url: "https://mediasoup.org/documentation/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:livekit: pricing.tiers (source: https://livekit.com/pricing).'
    source_url: https://livekit.com/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable server version was not verified in this revision; check the official LiveKit releases."
  - "LiveKit Cloud pricing, region coverage, and participant limits were not verified in this revision."
spec:
  service_model: "saas_api"
  self_hostable: true
  api_styles: ["WebRTC SFU", "REST", "WebSocket signalling", "Client SDKs"]
  auth_methods: ["JWT access tokens", "API key/secret pairs"]
---

# LiveKit

## Overview
LiveKit is an open-source WebRTC Selective Forwarding Unit (SFU) and platform. Participants publish audio/video/data tracks into rooms, the server forwards media efficiently to subscribers, and client SDKs plus server APIs manage tokens, participants, recording, and egress.

## When to use
- Group video/audio, live streaming, telehealth, and realtime collaboration media.
- Products wanting self-hosted SFU or hosted LiveKit Cloud with SDK parity.

## When to avoid
- Simple 1:1 calls that do not need an SFU.
- Text-only realtime messaging with no media tracks.

## Installation and setup
Run the LiveKit server locally in dev mode with Docker, and install a client SDK in your app:

```bash
docker run --rm -p 7880:7880 -p 7881:7881 -p 7882:7882/udp livekit/livekit-server --dev --bind 0.0.0.0
npm install livekit-client
```

## Configuration and usage
Connect a browser client and enable the camera (token minted by your server):

```typescript
import { Room } from "livekit-client";

const room = new Room();
await room.connect("ws://localhost:7880", tokenFromServer);
await room.localParticipant.setCameraEnabled(true);
await room.localParticipant.setMicrophoneEnabled(true);
```

## Limitations and trade-offs
- SFU forwarding consumes server bandwidth per subscriber; capacity planning matters.
- You must secure token minting and TURN/network exposure yourself when self-hosting.
- Client SDK features and server versions move independently and need pinning.

## Security and trust
- LiveKit access tokens authorize rooms: mint short-lived participant tokens server-side and never embed server API secrets in clients.
- Mint participant tokens server-side with short expiries and room-scoped grants.
- Restrict UDP/TCP media ports deliberately and monitor bandwidth abuse.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- LiveKit server and client SDKs version independently; pin compatible server/SDK versions and follow release notes for protocol changes.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | LiveKit server is distributed under the Apache License 2.0 in the livekit/livekit repository on GitHub. | https://github.com/livekit/livekit/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official LiveKit documentation describes the WebRTC SFU server, rooms and participants, client SDKs, tokens, and cloud deployment. | https://docs.livekit.io | 2026-12-11 |

**Unknowns:** Exact latest stable server version was not verified in this revision; check the official LiveKit releases. LiveKit Cloud pricing, region coverage, and participant limits were not verified in this revision.
