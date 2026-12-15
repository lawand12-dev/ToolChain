---
schema_version: "2.0.0"
id: "tech:tcpdump"
record_revision: 2
kind: "developer_tool"
name: "tcpdump"
aliases: ["tcpdump packet capture"]
summary: "Command-line packet capture and analysis tool that sniffs traffic on an interface, filters it with BPF expressions, and dumps packets for inspection."
primary_category: "developer-tools"
subcategory: "debugging-profiling"
tags: ["open-source", "debugging", "cli-first", "local-first", "observability", "systems-programming"]
maintainer:
  name: "The Tcpdump Group"
  type: "community"
  url: "https://www.tcpdump.org"
external_ids:
  github_repo: "the-tcpdump-group/tcpdump"
links:
  official_site: "https://www.tcpdump.org/"
  documentation: "https://github.com/the-tcpdump-group/tcpdump/blob/HEAD/README.md"
  repository: "https://github.com/the-tcpdump-group/tcpdump"
  changelog: "https://github.com/the-tcpdump-group/tcpdump/releases"
license:
  spdx: "BSD-3-Clause"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "BSD-3-Clause licensed open-source packet capture tool."
  status: "verified"
platforms: ["linux", "macos", "windows"]
languages: ["C"]
software_status:
  state: "active"
  note: "The classic libpcap-based capture tool; the command-line counterpart to Wireshark's GUI analysis."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "4.99.7"
  tracked_majors:
    - major: "4"
      status: "current"
      released_at: null
fit:
  use_when:
    - {statement: "You debug network behaviour from a server shell where no GUI packet analyser is available.", evidence_ids: ["ev-002"]}
    - {statement: "You capture a short pcap on an interface and open it later in Wireshark for deep analysis.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need interactive protocol dissection and follow-stream views, where Wireshark is the right tool.", evidence_ids: ["ev-002"]}
    - {statement: "Encrypted traffic must be decrypted with session keys beyond a plain capture.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Universal low-level packet capture from any shell, traded against terse text output best finished in a GUI analyser.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:wireshark", relation: "alternative_to", conditions: "Both analyse packets via libpcap captures; tcpdump is the CLI capture tool, Wireshark is the interactive GUI analyser.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:nmap", relation: "works_with", conditions: "tcpdump captures the packets that Nmap probes generate, making the two tools complementary for network diagnosis.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:strace", relation: "works_with", conditions: "tcpdump shows packet-level traffic while strace shows the system calls of the process generating it, so the pair narrows network faults from both sides.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["network_capture", "root_capabilities"]
  trust_notes: "Capturing packets needs capture privileges and can contain credentials; restrict pcap files like sensitive logs."
evidence:
  - {id: "ev-001", claim: "The official the-tcpdump-group/tcpdump repository publishes tcpdump under BSD-style licence terms in its LICENSE file.", source_url: "https://github.com/the-tcpdump-group/tcpdump", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official tcpdump website describes tcpdump and libpcap for capturing and analysing network traffic.", source_url: "https://www.tcpdump.org/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 4.99.7 confirmed via Official tcpdump.org homepage, Latest Releases: 'stable: tcpdump 4.99.7 (2026-09-21)'. (accessed 2026-12-12).", "source_url": "https://www.tcpdump.org/", "source_tier": "tier1_official_primary", "version_scope": "4.99.7", "observed_at": "2026-12-12"}
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; distro packages move independently."
spec:
  interface: "cli"
  install_methods: ["apt", "dnf", "homebrew", "pacman"]
  primary_workflows: ["packet_capture", "network_debugging", "pcap_collection"]
  config_files: []
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# tcpdump

## Overview
tcpdump captures packets from a network interface using libpcap, applies Berkeley Packet Filter expressions to select interesting traffic, and prints or stores packets in pcap format. It is the shell-native way to answer whether packets arrive, leave, or carry the bytes you expect on a remote host.

## When to use
- You debug network behaviour from a server shell where no GUI packet analyser is available.
- You capture a short pcap on an interface and open it later in Wireshark for deep analysis.

## When to avoid
- You need interactive protocol dissection and follow-stream views, where Wireshark is the right tool.
- Encrypted traffic must be decrypted with session keys beyond a plain capture.

## Installation and setup
Install tcpdump from your distro:
```bash
sudo apt install tcpdump
tcpdump --version
```

## Configuration and usage
Capture HTTPS traffic on one interface to a file you can later open in Wireshark:
```bash
sudo tcpdump -i eth0 -nn 'port 443' -c 100 -w capture.pcap
# inspect live without saving: sudo tcpdump -i eth0 -nn port 53
```

## Limitations and trade-offs
- Text dissection is minimal; deep protocol analysis belongs in Wireshark.
- High-bandwidth captures can drop packets without snaplen and buffering care.
- TLS payloads stay opaque without keys, by design.

## Security and trust
- Packet captures routinely contain tokens and personal data; encrypt pcaps at rest and delete them promptly.
- Only run tcpdump with capture capabilities on hosts and segments you are authorised to observe.

## Version notes
- Exact latest stable release was not pinned for this record; check tcpdump.org or GitHub releases (BSD-3-Clause).
- Filter syntax is stable across decades, which makes tcpdump safe to script in runbooks.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | tcpdump repository and BSD licence | github.com | 2026-12-11 |
| `ev-002` | Official tcpdump website | tcpdump.org | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; distro packages move independently.
