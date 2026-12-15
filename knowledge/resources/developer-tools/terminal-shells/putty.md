---
schema_version: "2.0.0"
id: "tech:putty"
record_revision: 2
kind: "developer_tool"
name: "PuTTY"
aliases: ["PuTTY SSH client", "PuTTY suite"]
summary: "Free SSH and Telnet client for Windows and Unix with an xterm terminal emulator, serial console support, and bundled Plink, PSCP, PSFTP, Pageant, and PuTTYgen tools."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source", "terminal", "desktop", "security", "local-first"]
maintainer:
  name: "Simon Tatham and PuTTY contributors"
  type: "individual"
  url: "https://www.chiark.greenend.org.uk/~sgtatham/putty/"
links:
  official_site: "https://www.chiark.greenend.org.uk/~sgtatham/putty/"
  documentation: "https://www.chiark.greenend.org.uk/~sgtatham/putty/docs.html"
  repository: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-002"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source software; official licence page states anyone can use PuTTY without restriction, including for commercial purposes."
  status: "verified"
  evidence_ids: ["ev-002"]
platforms: ["windows", "linux"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained by Simon Tatham and volunteers. Download only from the official project site or its mirrors; lookalike domains are a known download risk."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.85"
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You are on Windows and need a graphical SSH or Telnet client with saved sessions, host keys, and port forwarding.", evidence_ids: ["ev-001"]}
    - {statement: "You need the bundled Windows companions Plink, PSCP, or PSFTP for scripted SSH commands and SFTP/SCP file copies.", evidence_ids: ["ev-001"]}
  avoid_when:
    - {statement: "You need a native Unix/macOS OpenSSH client workflow with ssh_config, agents, and shell integration already in place.", evidence_ids: ["ev-001"]}
    - {statement: "You expect a modern GPU terminal or a graphical SFTP file manager; PuTTY is a terminal client, not a file-manager GUI.", evidence_ids: ["ev-001"]}
  tradeoffs:
    - {statement: "A small, mature, self-contained SSH client with key tools, traded against a dated Windows GUI and registry-based session storage.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - target_id: tech:winscp
    relation: alternative_to
    status: verified
    evidence_ids: ["ev-004"]
  - target_id: "tech:openssh"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both provide SSH client access; PuTTY is a Windows GUI client with bundled key tools, while OpenSSH is the OpenBSD command-line suite."
    status: "conditional"
    evidence_ids: ["ev-001"]
  - target_id: "tech:waveterm"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are terminal clients with SSH support; PuTTY is a single-purpose Windows SSH/Telnet client, while WaveTerm is a cross-platform AI terminal."
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_read", "filesystem_write", "outbound_network"]
  trust_notes: "Download only from the official PuTTY site or mirrors, verify host keys on first connection, and protect Pageant/PuTTYgen private keys like any SSH credential. Lookalike download domains are a documented risk."
evidence:
  - {id: "ev-001", claim: "Official PuTTY site presents PuTTY as a free SSH and Telnet implementation for Windows and Unix, with an xterm terminal emulator, written and maintained primarily by Simon Tatham.", source_url: "https://www.chiark.greenend.org.uk/~sgtatham/putty/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official PuTTY licence page states the PuTTY executables and source code are distributed under the MIT licence, with the full MIT-style permission text reproduced there.", source_url: "https://www.chiark.greenend.org.uk/~sgtatham/putty/licence.html", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 0.85 confirmed via Official PuTTY latest-release page: 'latest released version of PuTTY. Currently this is 0.85, released on 2026-08-16' (confirmed by curl over http and Context scrape over https). (accessed 2026-12-12).", "source_url": "https://www.chiark.greenend.org.uk/~sgtatham/putty/latest.html", "source_tier": "tier1_official_primary", "version_scope": "0.85", "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official WinSCP documentation describes integrating PuTTY with WinSCP, showing the two Windows tools are used together for SSH and file transfer."
    source_url: "https://winscp.net/eng/docs/start"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Latest-stable pin intentionally left null in this record; re-check the official PuTTY site for the current release before citing a version."
  - "No canonical GitHub repository is claimed here (repository null); official distribution is via the project site and its mirrors."
  - "Relationships to sibling SSH tooling are omitted: no pre-existing OpenSSH/SSH record was verified in the baseline catalog at creation time."
  - "putty.org is not treated as the official PuTTY domain here; official distribution is the chiark project site (and the project-run putty.software landing page)."
spec:
  interface: "gui"
  install_methods: ["installer", "portable_binary"]
  primary_workflows: ["ssh_terminal_sessions", "telnet_and_serial_consoles", "sftp_and_scp_transfers_via_psftp_pscp", "ssh_key_management_via_puttygen_pageant", "port_forwarding_and_tunneling"]
  ci_integration: false
  offline_capable: null
  lsp_or_ide_support: false
---

# PuTTY

## Overview
PuTTY is a free SSH and Telnet client originally written by Simon Tatham for Windows, also available for Unix platforms, with an integrated xterm terminal emulator. The suite bundles more than the graphical client: Plink for scripted SSH commands, PSCP and PSFTP for SCP/SFTP copies, Pageant as an SSH authentication agent, and PuTTYgen for generating and converting private keys. Sessions, host keys, and forwarding rules are saved per-host in the GUI, which makes PuTTY the default SSH entry point on many Windows desktops.

## When to use
- You are on Windows and need a graphical SSH or Telnet client with saved sessions, host keys, and port forwarding.
- You need the bundled Windows companions Plink, PSCP, or PSFTP for scripted SSH commands and SFTP/SCP file copies.

## When to avoid
- You need a native Unix/macOS OpenSSH client workflow with ssh_config, agents, and shell integration already in place.
- You expect a modern GPU terminal or a graphical SFTP file manager; PuTTY is a terminal client, not a file-manager GUI.

## Installation and setup
Download PuTTY only from the official project site or a listed mirror, then either run the Windows installer or use the portable executables without installing:
```text
# Windows: run the installer from the official PuTTY download page,
# or copy the portable putty.exe / plink.exe / pscp.exe binaries to a folder on PATH.
# Verify you are on the project site (chiark.greenend.org.uk/~sgtatham/putty/), not a lookalike domain.
```

## Configuration and usage
Create a saved session in the GUI (host, port, connection type), accept and store the host key on first connect, then load the session for repeat connections. From a terminal, the companions cover the scripted cases:
```bash
plink -ssh user@host.example "uptime"
pscp local-file.txt user@host.example:/tmp/
psftp user@host.example
```

## Limitations and trade-offs
- Windows-centric GUI and session storage differ from OpenSSH conventions (ssh_config, authorized_keys tooling, ssh-agent interfaces).
- No graphical file manager in PuTTY itself; PSFTP is a command-line/text interface, so drag-and-drop transfer needs a separate GUI tool.
- Telnet and serial modes are legacy paths kept for device/console access, not modern remote-shell practice.

## Security and trust
- Download only from the official PuTTY site or mirrors: lookalike domains copying PuTTY pages to distribute malicious downloads are a documented problem.
- Treat the first-connection host-key prompt as a real verification step; a changed key can mean a man-in-the-middle.
- Protect PuTTYgen private keys and Pageant sessions like any SSH credential, and keep the client patched — the official site publishes security fixes promptly.

## Version notes
- Latest-stable pin is intentionally null in this record; check the official PuTTY site or its stable download page for the current release before citing a version.
- PuTTY is MIT-licensed per the official licence page, including for commercial use, provided copyright and licence notices are retained in redistributions.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Official PuTTY project site | chiark.greenend.org.uk/~sgtatham/putty/ | 2026-12-11 |
| `ev-002` | Official PuTTY licence page (MIT) | chiark.greenend.org.uk/~sgtatham/putty/licence.html | 2026-12-11 |

**Unknowns:** Latest-stable pin intentionally left null in this record; re-check the official PuTTY site for the current release before citing a version. No canonical GitHub repository is claimed here (repository null); official distribution is via the project site and its mirrors. Relationships to sibling SSH tooling are omitted: no pre-existing OpenSSH/SSH record was verified in the baseline catalog at creation time. putty.org is not treated as the official PuTTY domain here; official distribution is the chiark project site (and the project-run putty.software landing page).
