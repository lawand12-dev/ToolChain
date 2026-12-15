---
schema_version: "2.0.0"
id: "tech:freeswitch"
record_revision: 2
kind: "developer_tool"
name: "FreeSWITCH"
aliases: ["FreeSWITCH telecom stack"]
summary: "Open-source software-defined telecom platform providing PSTN/SIP trunking, media switching, conferencing, and telephony applications."
primary_category: "application-engineering"
subcategory: "realtime-communication"
tags: ["open-source", "self-hosted", "messaging", "api-first"]
maintainer: {name: "SignalWire / FreeSWITCH project", type: "company", url: "https://freeswitch.org"}
external_ids: {github_repo: "signalwire/freeswitch"}
links: {official_site: "https://freeswitch.org", documentation: "https://freeswitch.com/#getting-started", repository: "https://github.com/signalwire/freeswitch", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MPL-1.1"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MPL-1.1-licensed open-source project; SignalWire services are separate."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["C"]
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
  latest_stable: "1.11.5"
  lts: null
  tracked_majors:
    - major: '1'
      status: current
      released_at: "2019-12-31"
fit:
  use_when:
    - {statement: "You build telephony platforms needing SIP trunking, media switching, conferencing, IVR, and call control.", evidence_ids: ["ev-002"]}
    - {statement: "You want a programmable telecom switch you self-host and drive via APIs/events.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You only need WebRTC browser media rooms (LiveKit/SFU territory) without PSTN/SIP telephony.", evidence_ids: ["ev-002"]}
    - {statement: "You cannot operate telephony infrastructure, codecs, and carrier interconnections.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "FreeSWITCH is a full telecom stack, but carrier/SIP operations, media scaling, and security hardening are substantial self-hosted duties.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:webrtc", relation: "works_with", status: "conditional", conditions: "FreeSWITCH bridges WebRTC clients to SIP/PSTN media through its media stack when configured.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:livekit", relation: "alternative_to", status: "conditional", conditions: "LiveKit is a WebRTC SFU for browser media; FreeSWITCH targets telephony switching and PSTN/SIP interconnect.", evidence_ids: ["ev-002"]}
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "FreeSWITCH README links example Dockerfiles for building FreeSWITCH from source."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "FreeSWITCH exposes SIP/ESL surfaces: firewall signalling/media ports, authenticate ESL/API clients, encrypt media where required, and patch aggressively."
evidence:
  - {id: "ev-001", claim: "FreeSWITCH is distributed under the Mozilla Public License 1.1 per the LICENSE file in signalwire/freeswitch.", source_url: "https://github.com/signalwire/freeswitch/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official FreeSWITCH repository describes FreeSWITCH as a software-defined telecom stack for PSTN, SIP trunking, and media switching.", source_url: "https://freeswitch.org", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official signalwire/freeswitch release v1.11.5 confirms version 1.11.5 exists as a published GitHub release.", source_url: "https://github.com/signalwire/freeswitch/releases/tag/v1.11.5", source_tier: "tier1_official_primary", version_scope: "1.11.5", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official signalwire/freeswitch repository publishes the FreeSWITCH source code."
    source_url: "https://github.com/signalwire/freeswitch"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official signalwire/freeswitch releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/signalwire/freeswitch/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official FreeSWITCH README links example Dockerfiles to build FreeSWITCH and dependencies from source."
    source_url: "https://raw.githubusercontent.com/signalwire/freeswitch/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official FreeSWITCH releases."
  - "SignalWire commercial support/pricing boundaries were not verified in this revision."
spec:
  interface: "daemon"
  install_methods: ["Build from source from signalwire/freeswitch", "Install distribution packages / containers where available"]
  primary_workflows: ["Terminate SIP trunks and route calls with the XML dialplan", "Bridge media, conferencing, recording, and IVR applications", "Control calls via ESL/mod_event_socket APIs"]
  config_files: ["freeswitch.xml", "vars.xml", "dialplan/default.xml", "sofia.conf.xml"]
  ci_integration: null
  offline_capable: true
  lsp_or_ide_support: null
---

# FreeSWITCH

## Overview
FreeSWITCH is an open-source software-defined telecom platform. It switches media and signalling for PSTN and SIP trunking, conferencing, IVR, recording, and custom telephony applications driven by the XML dialplan and event-socket APIs.

## When to use
- Telephony platforms, carriers, contact centres, and programmable voice products.
- SIP/PSTN bridging where WebRTC-only SFUs are insufficient.

## When to avoid
- Browser-only WebRTC rooms with no telephony/SIP requirement.
- Teams that cannot operate SIP security, codecs, and carrier interconnects.

## Installation and setup
Build or install FreeSWITCH from the signalwire/freeswitch source, then start the daemon:
```bash
# Build/install FreeSWITCH per official docs (signalwire/freeswitch)
freeswitch -nonat
```

## Configuration and usage
A minimal XML dialplan extension that answers a call:
```xml
<extension name="hello">
  <condition>
    <action application="answer"/>
    <action application="playback" data="hello.wav"/>
    <action application="hangup"/>
  </condition>
</extension>
```

## Limitations and trade-offs
- Telephony operations (SIP security, NAT, codecs, carriers) are complex and unforgiving.
- Scaling media and recording needs deliberate capacity and storage planning.
- Dialplan/API model differs from Asterisk; staff expertise does not transfer 1:1.

## Security and trust
- FreeSWITCH exposes SIP/ESL surfaces: firewall signalling/media ports, authenticate ESL/API clients, encrypt media where required, and patch aggressively.
- Never expose ESL/mod_event_socket unauthenticated; firewall SIP/RTP and rotate credentials.
- License claims are evidenced by ev-001 (MPL-1.1); product claims are evidenced by ev-002.

## Version notes
- FreeSWITCH releases stable branches with security fixes; pin a branch and follow SignalWire/FreeSWITCH release notes.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | FreeSWITCH is distributed under the Mozilla Public License 1.1 per the LICENSE file in signalwire/freeswitch. | https://github.com/signalwire/freeswitch/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official FreeSWITCH repository describes FreeSWITCH as a software-defined telecom stack for PSTN, SIP trunking, and media switching. | https://freeswitch.org | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official FreeSWITCH releases. SignalWire commercial support/pricing boundaries were not verified in this revision.
