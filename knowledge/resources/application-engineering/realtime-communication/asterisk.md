---
schema_version: "2.0.0"
id: "tech:asterisk"
record_revision: 2
kind: "developer_tool"
name: "Asterisk"
aliases: ["Asterisk PBX", "Asterisk Project"]
summary: "Open-source communications framework and PBX for building voice, video, and messaging applications over SIP, WebRTC, and PSTN channels."
primary_category: "application-engineering"
subcategory: "realtime-communication"
tags: ["open-source", "self-hosted", "messaging", "api-first", "gpl"]
maintainer: {name: "Sangoma / Asterisk Project", type: "company", url: "https://www.asterisk.org"}
external_ids: {github_repo: "asterisk/asterisk"}
links: {official_site: "https://www.asterisk.org", documentation: "https://docs.asterisk.org", repository: "https://github.com/asterisk/asterisk", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "GPL-2.0-only"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "GPL-2.0 open-source project; Sangoma commercial licensing/support is separate."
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
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "24.0.0"
  lts: null
  tracked_majors:
    - major: '16'
      status: eol
      released_at: '2023-07-07'
    - major: '18'
      status: unknown
      released_at: '2023-05-23'
    - major: '19'
      status: eol
      released_at: '2023-07-07'
      snapshot_path: "knowledge/versions/tech-asterisk/19.md"
      migration_url: "https://api.github.com/repos/asterisk/asterisk/releases?per_page=100&page=1"
    - major: '20'
      status: unknown
      released_at: '2023-05-23'
    - major: '21'
      status: unknown
      released_at: '2023-10-18'
    - major: '22'
      status: unknown
      released_at: '2024-10-17'
    - major: '23'
      status: unknown
      released_at: '2025-10-15'
    - major: '24'
      status: current
      released_at: '2026-11-05'
fit:
  use_when:
    - {statement: "You build PBX or communications applications with dialplans, channels, queues, and SIP/WebRTC/PSTN bridges.", evidence_ids: ["ev-002"]}
    - {statement: "You want a mature open-source telephony framework you self-host and program.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You only need browser WebRTC SFU rooms without PBX telephony features.", evidence_ids: ["ev-002"]}
    - {statement: "You cannot accept GPL-2.0 terms or operate telephony/SIP infrastructure.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Asterisk brings decades of telephony maturity, but GPL terms, dialplan complexity, and SIP operations are real constraints.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:webrtc", relation: "works_with", status: "conditional", conditions: "Asterisk bridges WebRTC endpoints to SIP/PSTN channels through its channel drivers when configured.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:livekit", relation: "alternative_to", status: "conditional", conditions: "LiveKit serves browser WebRTC SFU media; Asterisk serves PBX/telephony channels and applications.", evidence_ids: ["ev-002"]}
  - target_id: "tech:openssl"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Building Asterisk from source lists openssl-devel among its install dependencies."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Asterisk exposes SIP/AMI/ARI surfaces: use strong secrets, TLS/SRTP where required, firewall management interfaces, and apply Sangoma security advisories."
evidence:
  - {id: "ev-001", claim: "Asterisk is distributed under GPL version 2 per the LICENSE file in asterisk/asterisk, with alternative licenses available from Sangoma.", source_url: "https://github.com/asterisk/asterisk/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Asterisk site and documentation describe Asterisk as a free and open-source framework for building communications applications, sponsored by Sangoma.", source_url: "https://docs.asterisk.org", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 24.0.0 confirmed via Official Asterisk downloads server: 'Change Log for Release asterisk-24.0.0' with tarball asterisk-24.0.0.tar.gz (newest mainline); LTS line is at 22.12.0 and the 21/20 lines at 21.12.3/20.22.0 in the same index.…", "source_url": "https://downloads.asterisk.org/pub/telephony/asterisk/ChangeLog-24-current.md", "source_tier": "tier1_official_primary", "version_scope": "24.0.0", "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official asterisk/asterisk releases page publishes the 24.x release history used for tracked majors."
    source_url: "https://github.com/asterisk/asterisk/releases"
    source_tier: "tier1_official_primary"
    version_scope: "24.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official asterisk/asterisk releases page lists versioned Asterisk releases."
    source_url: "https://github.com/asterisk/asterisk/releases"
    source_tier: "tier1_official_primary"
    version_scope: "24.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Asterisk README lists openssl-devel among the dependencies installed by package managers for building Asterisk from source."
    source_url: "https://raw.githubusercontent.com/asterisk/asterisk/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official Asterisk releases."
  - "Certified Asterisk versus community Asterisk support boundaries were not pinned in this revision."
spec:
  interface: "daemon"
  install_methods: ["Build from source from asterisk/asterisk", "Install distribution packages where available"]
  primary_workflows: ["Route calls with extensions.conf dialplan contexts", "Bridge SIP/WebRTC/PSTN channels, queues, voicemail, and conferences", "Automate via AMI and ARI interfaces"]
  config_files: ["extensions.conf", "sip.conf / pjsip.conf", "modules.conf", "asterisk.conf"]
  ci_integration: null
  offline_capable: true
  lsp_or_ide_support: null
---

# Asterisk

## Overview
Asterisk is a free and open-source framework for building communications applications, sponsored by Sangoma. It acts as a PBX/programmable switch connecting SIP, WebRTC, and PSTN channels with dialplans, queues, voicemail, conferencing, and AMI/ARI automation.

## When to use
- PBX and communications products needing channels, dialplans, queues, and media bridging.
- Self-hosted telephony tied to SIP trunks and WebRTC clients.

## When to avoid
- Pure browser WebRTC media rooms with no PBX/telephony needs.
- Products that cannot accept GPL-2.0 licensing for distributed Asterisk derivatives.

## Installation and setup
Build or install Asterisk from the asterisk/asterisk source, then start the daemon:
```bash
# Build/install Asterisk per official docs (asterisk/asterisk)
asterisk -vvvvs
```

## Configuration and usage
A minimal dialplan extension in extensions.conf:
```ini
[from-internal]
exten => 100,1,Answer()
 same => n,Echo()
 same => n,Hangup()
```

## Limitations and trade-offs
- GPL-2.0 terms constrain proprietary distribution of modified Asterisk code.
- Dialplan/module configuration is powerful but intricate at scale.
- Certified/commercial Asterisk support is separate from the GPL community build.

## Security and trust
- Asterisk exposes SIP/AMI/ARI surfaces: use strong secrets, TLS/SRTP where required, firewall management interfaces, and apply Sangoma security advisories.
- Harden SIP authentication, restrict AMI/ARI to trusted networks, and follow Asterisk security advisories.
- License claims are evidenced by ev-001 (GPL-2.0); product claims are evidenced by ev-002 (official documentation).

## Version notes
- Asterisk publishes LTS/certified and standard release lines; pin a supported branch and apply security releases promptly.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Asterisk is distributed under GPL version 2 per the LICENSE file in asterisk/asterisk, with alternative licenses available from Sangoma. | https://github.com/asterisk/asterisk/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Asterisk site and documentation describe Asterisk as a free and open-source framework for building communications applications, sponsored by Sangoma. | https://docs.asterisk.org | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Asterisk releases. Certified Asterisk versus community Asterisk support boundaries were not pinned in this revision.
