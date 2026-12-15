---
schema_version: "2.0.0"
id: "tech:webrtc"
record_revision: 2
kind: "engineering_resource"
name: "WebRTC"
aliases: ["WebRTC specification"]
summary: "Open web standard and browser APIs for real-time voice, video, and data communication between peers without plugins, using RTCPeerConnection and media streams."
primary_category: "application-engineering"
subcategory: "realtime-communication"
tags: ["open-standard", "frontend", "api-first"]
maintainer: {name: "W3C and IETF", type: "foundation", url: "https://www.w3.org"}
external_ids: {github_repo: "w3c/webrtc-pc"}
links: {official_site: "https://webrtc.org", documentation: "https://developer.mozilla.org/en-US/docs/Web/API/WebRTC_API", repository: "https://github.com/w3c/webrtc-pc", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: LicenseRef-W3C-Software-and-Document-License
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "free"
  summary: "Published open specification; browser and native implementations are provided by platform vendors."
  status: "unknown"
  evidence_ids: ["ev-001"]
platforms: ["browser", "ios", "android", "cross-platform"]
languages: ["JavaScript", "TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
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
    - {statement: "You need browser peer-to-peer voice, video, or data channels with low latency and no plugin.", evidence_ids: ["ev-002"]}
    - {statement: "You are building calling, screen sharing, or realtime data features on standard browser APIs.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need many-to-many media routing, recording, or PSTN bridging without a media server/SFU.", evidence_ids: ["ev-002"]}
    - {statement: "Your clients cannot use WebRTC-capable browsers or native WebRTC stacks.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "WebRTC standardizes peer media transport, but signalling, NAT traversal, and multi-party routing remain application infrastructure.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:ws", relation: "alternative_to", status: "conditional", conditions: "ws provides server-mediated WebSocket messaging in Node.js; WebRTC DataChannels provide peer-to-peer realtime data between browsers.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:livekit", relation: "works_with", status: "verified", conditions: "LiveKit is a WebRTC server whose sessions exchange audio and video over WebRTC transports.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:mediasoup", relation: "works_with", status: "verified", conditions: "mediasoup is a WebRTC SFU library that routes media over WebRTC transports.", evidence_ids: ["ev-002"]}
security:
  execution_model: "static_reference"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "WebRTC media is encrypted by specification (DTLS-SRTP): still authenticate signalling, authorize rooms, and validate peer/user identities."
evidence:
  - {id: "ev-001", claim: "WebRTC is an open web standard promoted at webrtc.org; the W3C WebRTC specification source lives in the w3c/webrtc-pc repository on GitHub.", source_url: "https://github.com/w3c/webrtc-pc", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The W3C WebRTC specification defines RTCPeerConnection, media streams, data channels, and peer connection negotiation for browsers.", source_url: "https://www.w3.org/TR/webrtc/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official w3c/webrtc-pc LICENSE.md states repository documents are licensed under the W3C Software and Document License."
    source_url: "https://raw.githubusercontent.com/w3c/webrtc-pc/HEAD/LICENSE.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable specification edition was not verified in this revision; check the W3C WebRTC specification for the current edition."
  - "Browser feature support (for example advanced codecs) varies and was not pinned in this revision."
spec:
  resource_subtype: "open_standard"
  format: "W3C and IETF specifications with browser APIs (getUserMedia, RTCPeerConnection, RTCDataChannel)"
  intended_audience: "Browser application developers and realtime media implementers"
  standard_body: "W3C WebRTC Working Group and IETF"
  spec_version: null
---

# WebRTC

## Overview
WebRTC is an open standard for real-time communication in browsers. APIs such as getUserMedia capture local media, RTCPeerConnection negotiates encrypted peer-to-peer audio, video, and data channels (usually via ICE/STUN/TURN), and an application-supplied signalling channel exchanges session descriptions and candidates.

## When to use
- One-to-one browser calls, screen sharing, and peer-to-peer data channels.
- Low-latency media/data features inside web applications.

## When to avoid
- Large webinars or group calls without an SFU/media-server layer.
- Environments where browsers cannot reach peer endpoints even via TURN.

## Installation and setup
WebRTC is a browser standard, not an installable package. Reach it through the native JavaScript/TypeScript APIs (and native SDKs on mobile):

```javascript
// Chromium, Firefox, Safari, and mobile WebRTC stacks expose these APIs natively.
const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
```

## Configuration and usage
Create a peer connection and attach a local stream (signalling omitted):

```typescript
const pc = new RTCPeerConnection({ iceServers: [{ urls: "stun:stun.l.google.com:19302" }] });
stream.getTracks().forEach((track) => pc.addTrack(track, stream));
const offer = await pc.createOffer();
await pc.setLocalDescription(offer);
// Send pc.localDescription and ICE candidates over your signalling channel.
```

## Limitations and trade-offs
- Signalling is intentionally out of scope: you must build or buy it.
- NAT/firewall traversal needs STUN and usually TURN servers.
- Multi-party media needs an SFU (LiveKit, mediasoup, Janus) rather than mesh peer connections.

## Security and trust
- WebRTC media is encrypted by specification (DTLS-SRTP): still authenticate signalling, authorize rooms, and validate peer/user identities.
- Authenticate signalling and authorize every room/peer; encryption does not replace access control.
- Serve pages over HTTPS (required for getUserMedia) and validate any SDP/candidate handling on servers.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- WebRTC evolves as living web standards plus IETF RFCs; target standard browser APIs and test codec/feature availability per browser.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | WebRTC is an open web standard promoted at webrtc.org; the W3C WebRTC specification source lives in the w3c/webrtc-pc repository on GitHub. | https://github.com/w3c/webrtc-pc | 2026-12-11 |
| `ev-002` | The W3C WebRTC specification defines RTCPeerConnection, media streams, data channels, and peer connection negotiation for browsers. | https://www.w3.org/TR/webrtc/ | 2026-12-11 |

**Unknowns:** Exact latest stable specification edition was not verified in this revision; check the W3C WebRTC specification for the current edition. Browser feature support (for example advanced codecs) varies and was not pinned in this revision.
