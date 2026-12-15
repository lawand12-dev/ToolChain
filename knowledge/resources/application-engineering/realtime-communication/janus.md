---
schema_version: "2.0.0"
id: "tech:janus"
record_revision: 2
kind: "developer_tool"
name: "Janus Gateway"
aliases: ["Janus"]
summary: "Open-source general-purpose WebRTC server and gateway with pluggable session plugins for audio and video rooms, streaming, SIP, and data channels."
primary_category: "application-engineering"
subcategory: "realtime-communication"
tags: ["open-source", "self-hosted", "api-first"]
maintainer: {name: "Meetecho", type: "company", url: "https://janus.conf.meetecho.com"}
external_ids: {github_repo: "meetecho/janus-gateway"}
links: {official_site: "https://janus.conf.meetecho.com", documentation: "https://janus.conf.meetecho.com/docs/", repository: "https://github.com/meetecho/janus-gateway", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "GPL-2.0-or-later"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "GPL-licensed open-source project; commercial support from Meetecho is separate."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux"]
languages: ["C"]
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: 1.3.3
  lts: null
  tracked_majors:
  - major: "1"
    status: "current"
    released_at: null
fit:
  use_when:
    - {statement: "You need a deployable WebRTC gateway/server with plugin-based rooms, streaming, SIP, or recording on Linux.", evidence_ids: ["ev-002"]}
    - {statement: "You want C plugins and a general media server rather than a single-purpose SFU library.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You prefer a managed cloud SFU or a Node/TypeScript media library you embed.", evidence_ids: ["ev-002"]}
    - {statement: "Your deployment target is not Linux or your team cannot build/operate a C daemon.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Janus is flexible and battle-tested in gateways, but operating plugins, transports, and C builds is infrastructure work.", evidence_ids: ["ev-002"]}
relationships:
  - target_id: tech:webrtc
    relation: works_with
    status: verified
    evidence_ids: ["ev-003"]
  - target_id: tech:mediasoup
    relation: alternative_to
    conditions: "Both are WebRTC media servers; Janus is a general-purpose gateway with plugins while mediasoup is a Node.js Selective Forwarding Unit library."
    status: conditional
    evidence_ids: ["ev-002"]
  - target_id: tech:livekit
    relation: alternative_to
    conditions: "Both provide WebRTC media infrastructure; Janus is an open-source gateway while LiveKit is a platform with managed and self-hosted SFU options."
    status: conditional
    evidence_ids: ["ev-002"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Janus exposes network-facing transports and plugins: lock down admin/API endpoints, validate plugin configuration, and keep the gateway patched."
evidence:
  - {id: "ev-001", claim: "Janus Gateway is distributed under the GNU General Public License v2 or later in the meetecho/janus-gateway repository on GitHub.", source_url: "https://github.com/meetecho/janus-gateway/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Janus documentation describes the general-purpose WebRTC server, session plugins, transports, and configuration.", source_url: "https://janus.conf.meetecho.com/docs/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official Janus documentation describes Janus as a general purpose WebRTC server for browser media communication."
    source_url: "https://janus.conf.meetecho.com/docs/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official Janus changelog lists version 1.3.3 among Janus releases."
    source_url: "https://janus.conf.meetecho.com/docs/CHANGELOG.html"
    source_tier: "tier1_official_primary"
    version_scope: "1.3.3"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official Janus releases."
  - "Distribution package availability per Linux distribution was not pinned in this revision."
spec:
  interface: "daemon"
  install_methods: ["Build from source with autotools from the janus-gateway repository", "Linux distribution packages where available"]
  primary_workflows: ["Run janus with session plugins (videoroom, streaming, sip, data)", "Handle signalling over WebSocket/HTTP transports", "Bridge WebRTC media to RTP/SIP endpoints and record sessions"]
  config_files: ["janus.jcfg", "janus.transport.websockets.jcfg", "janus.plugin.videoroom.jcfg"]
  ci_integration: null
  offline_capable: true
  lsp_or_ide_support: null
---

# Janus Gateway

## Overview
Janus Gateway is Meetecho's open-source, general-purpose WebRTC server written in C. A core handles sessions and transports (WebSocket, HTTP, and more), while plugins implement videorooms, streaming, SIP bridging, recording, and data channels.

## When to use
- Linux deployments needing a WebRTC gateway with rooms, SIP, or media streaming plugins.
- Bridging browser WebRTC to RTP/SIP ecosystems.

## When to avoid
- Managed-cloud media or embedding an SFU library in a Node app.
- Non-Linux or appliance-style deployments without build operations.

## Installation and setup
Build and install from source on Linux (dependencies per Janus docs):

```bash
git clone https://github.com/meetecho/janus-gateway.git
cd janus-gateway
./autogen.sh && ./configure --disable-docs && make -j
sudo make install
sudo janus
```

## Configuration and usage
Attach to the videoroom plugin with the Janus JavaScript library:

```javascript
Janus.init({ debug: "all", callback: () => {
  const session = new Janus.Session();
  session.attach("janus.plugin.videoroom", {
    success: (handle) => handle.send({ message: { request: "list" } }),
    onmessage: (msg, jsep) => console.log("videoroom:", msg, jsep),
    onerror: (err) => console.error(err),
  });
}});
```

## Limitations and trade-offs
- Plugin and transport configuration is extensive; misconfiguration exposes media endpoints.
- Building from source ties you to distribution libraries and updates.
- The plugin API is powerful but lower-level than hosted SFU SDKs.

## Security and trust
- Janus exposes network-facing transports and plugins: lock down admin/API endpoints, validate plugin configuration, and keep the gateway patched.
- Put Janus behind firewall rules for RTP/UDP ranges and restrict admin and monitor endpoints.
- Review plugin configuration (secrets, certificates) and patch the gateway like any network service.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Janus releases from the gateway repository with plugin-specific changes; pin a release and test plugin configs after upgrades.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Janus Gateway is distributed under the GNU General Public License v2 or later in the meetecho/janus-gateway repository on GitHub. | https://github.com/meetecho/janus-gateway/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Janus documentation describes the general-purpose WebRTC server, session plugins, transports, and configuration. | https://janus.conf.meetecho.com/docs/ | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Janus releases. Distribution package availability per Linux distribution was not pinned in this revision.
