---
schema_version: "2.0.0"
id: "tech:wireshark"
record_revision: 2
kind: "developer_tool"
name: "Wireshark"
aliases: ["wireshark", "tshark"]
summary: "Network protocol analyser with a deep dissector library, live capture, and display filters; ships GUI plus the `tshark` terminal tool."
primary_category: "developer-tools"
subcategory: "debugging-profiling"
tags: ["open-source", "debugging", "observability", "desktop", "local-first"]
maintainer:
  name: "Wireshark Foundation / community"
  type: "foundation"
  url: "https://www.wireshark.org"
external_ids:
  github_repo: "wireshark/wireshark"
links:
  official_site: "https://www.wireshark.org"
  documentation: "https://www.wireshark.org/docs/"
  repository: "https://github.com/wireshark/wireshark"
  changelog: "https://www.wireshark.org/news/"
license:
  spdx: "GPL-2.0-or-later"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "GPL-2.0-or-later licensed open-source analyser."
  status: "verified"
platforms: ["linux", "macos", "windows"]
languages: ["C", "C++"]
software_status:
  state: "active"
  note: "Reference network dissector; browser traffic is usually better inspected with Chrome DevTools complements."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "5.0.0"
  tracked_majors:
    - major: "5"
      status: "current"
      released_at: null
fit:
  use_when:
    - {statement: "You debug wire protocols, TLS handshakes, DNS, or middlebox behaviour that application logs cannot explain.", evidence_ids: ["ev-002"]}
    - {statement: "You follow streams/TCP reassembly or apply display filters to separate one conversation from a busy capture.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You only need HTTP request/response inspection in a browser, where Chrome DevTools is faster and TLS is decrypted by the browser.", evidence_ids: ["ev-002"]}
    - {statement: "Capturing on segments you do not own or lack authorisation for; pcaps contain full payloads.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Unmatched protocol depth and filters, traded against capture privileges and pcap sensitivity obligations.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - target_id: tech:qt
    relation: requires
    status: conditional
    evidence_ids: ["ev-004"]
  - target_id: "tech:tcpdump"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Wireshark decodes captured packets in a graphical interface while tcpdump prints packet summaries in a terminal."
    status: "conditional"
    evidence_ids: ["ev-004"]
  - target_id: "tech:nmap"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Wireshark inspects captured network packets while Nmap discovers hosts and services by probing them."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  permissions_required: ["network_capture_privileges", "filesystem_write"]
  trust_notes: "Capture requires dumpcap privileges; pcap files contain payloads and credentials in cleartext unless encrypted — handle as secrets."
evidence:
  - {id: "ev-001", claim: "The official wireshark/wireshark repository publishes Wireshark under GPL-2.0-or-later terms.", source_url: "https://github.com/wireshark/wireshark", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Wireshark documentation covers capture setup, display filters, dissectors, and tshark usage.", source_url: "https://www.wireshark.org/docs/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 5.0.0 confirmed via Official Wireshark news page: 'Wireshark 5.0.0 Released' (after 5.0.0rc releases; 4.6.x is maintenance line). (accessed 2026-12-12).", "source_url": "https://www.wireshark.org/news/", "source_tier": "tier1_official_primary", "version_scope": "5.0.0", "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official wireshark/wireshark README states Wireshark uses Qt and libpcap and npcap as packet capture and filtering libraries."
    source_url: "https://raw.githubusercontent.com/wireshark/wireshark/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check wireshark.org/download for the current release."
  - "Capture permissions differ per OS (dumpcap capabilities and groups); no single setup covers all platforms."
spec:
  interface: "gui"
  install_methods: ["installer", "homebrew", "apt", "dnf", "winget"]
  primary_workflows: ["packet_capture", "protocol_dissection", "stream_following", "display_filtering"]
  config_files: ["~/.config/wireshark/"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Wireshark

## Overview

Wireshark is the reference network protocol analyser. It captures packets (via dumpcap/tshark) or reads pcap files, then dissects hundreds of protocols with display filters, conversation statistics, and follow-stream views. `tshark` provides the same dissectors as a terminal/CI tool, while the GUI is built for interactive deep dives.

## When to use

- You debug wire protocols, TLS handshakes, DNS, or middlebox behaviour that application logs cannot explain.
- You follow streams/TCP reassembly or apply display filters to separate one conversation from a busy capture.

## When to avoid

- You only need HTTP request/response inspection in a browser, where Chrome DevTools is faster and TLS is decrypted by the browser.
- Capturing on segments you do not own or lack authorisation for; pcaps contain full payloads.

## Installation and setup

Install Wireshark (includes tshark) from your OS vendor:

```bash
brew install --cask wireshark
tshark -D
```

## Configuration and usage

List interfaces, then capture a bounded sample with a display filter:

```bash
tshark -D
tshark -i any -c 100 -Y "dns or tls.handshake.type==1" -w dns-tls.pcapng
```

Effective display filters: `ip.addr==10.0.0.5 && tcp.port==443`, `http.request.method==POST`, `tls.handshake.extensions_server_name`.

## Limitations and trade-offs

- TLS 1.3 payloads stay encrypted without per-connection key logs; browser debugging is often the easier path.
- Live capture needs privileges and correct interface selection (Npcap on Windows, dumpcap caps on Linux).
- Large captures grow quickly; bound with `-c`, ring buffers, or BPF capture filters.

## Security and trust

- pcap/pcapng files contain full payloads — treat captures as secrets, encrypt at rest, and delete when done.
- Only capture traffic on networks you own or are authorised to inspect; payload content can include credentials.

## Version notes

- Exact latest stable release was not pinned for this record; check wireshark.org for the current release (GPL-2.0-or-later).
- Dissector bugs are patched in point releases; keep Wireshark updated when opening untrusted pcaps.

## Sources and unknowns

| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Wireshark repository and GPL licence | github.com | 2026-12-11 |
| `ev-002` | Official Wireshark documentation | www.wireshark.org | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check wireshark.org/download for the current release. Capture permissions differ per OS (dumpcap capabilities and groups); no single setup covers all platforms.
