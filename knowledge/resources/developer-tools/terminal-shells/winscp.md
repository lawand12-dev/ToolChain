---
schema_version: "2.0.0"
id: "tech:winscp"
record_revision: 2
kind: "developer_tool"
name: "WinSCP"
aliases: ["WinSCP SFTP client", "Windows SCP client"]
summary: "Free SFTP, SCP, and FTP client for Windows with a graphical file-manager interface, integrated text editor, directory synchronization, and scripting and task automation for secure file transfers."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source", "gpl", "desktop", "security", "local-first"]
maintainer:
  name: "WinSCP project"
  type: "community"
  url: "https://winscp.net/eng/index.php"
links:
  official_site: "https://winscp.net/eng/index.php"
  documentation: "https://winscp.net/eng/docs/start"
  repository: "https://github.com/winscp/winscp"
license:
  spdx: "GPL-3.0-or-later"
  status: "verified"
  evidence_ids: ["ev-002"]
pricing:
  model: "open_source_free"
  summary: "GPL-3.0-or-later free software from the official site; a Microsoft Store convenience listing is mentioned in official docs, so re-check any store price before citing it."
  status: "unknown"
  evidence_ids: ["ev-002", "ev-003"]
platforms: ["windows"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained Windows SFTP/SCP/FTP client. Official downloads page lists a current 6.7-series release line at observation time; the exact pin is intentionally not recorded here."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "6.7.2"
  tracked_majors: [{"major": "6", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You are on Windows and need a graphical SFTP, SCP, or FTP file manager for routine uploads, downloads, and remote browsing.", evidence_ids: ["ev-001"]}
    - {statement: "You want an integrated text editor, directory synchronization, and scripting/task automation around secure file transfers.", evidence_ids: ["ev-001", "ev-003"]}
  avoid_when:
    - {statement: "You need an SSH terminal rather than a file manager; use an SSH client such as PuTTY or a native OpenSSH client for interactive shells.", evidence_ids: ["ev-001"]}
    - {statement: "You are on Linux or macOS, or need a headless server-side transfer tool; WinSCP is a Windows GUI application.", evidence_ids: ["ev-001"]}
  tradeoffs:
    - {statement: "A polished two-panel GUI file manager with editor and sync built in, traded against Windows-only availability and GUI-first automation.", evidence_ids: ["ev-001", "ev-003"]}
relationships:
  - target_id: tech:putty
    relation: alternative_to
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: "tech:openssh"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "WinSCP can authenticate with PuTTYgen/Pageant or OpenSSH-style keys for SFTP sessions."
    status: "conditional"
    evidence_ids: ["ev-003"]
  - target_id: "tech:rsync"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both synchronize files with remote hosts; WinSCP provides GUI SFTP browsing and sync on Windows, while rsync provides delta-transfer synchronization from the command line."
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_read", "filesystem_write", "outbound_network"]
  trust_notes: "Verify SSH host keys on first connection, avoid saving production passwords where policy forbids it, and treat remote filenames and server banners as untrusted input. Download only from winscp.net or official stores."
evidence:
  - {id: "ev-001", claim: "Official WinSCP site presents WinSCP as a free SFTP and FTP client for Windows with a graphical interface, integrated text editor, common file operations, and scripting and task automation.", source_url: "https://winscp.net/eng/index.php", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official WinSCP licence page states WinSCP is free software under GPL version 3 or any later version, while the WinSCP .NET assembly uses the MPL separately.", source_url: "https://winscp.net/eng/docs/license", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official WinSCP download and install pages describe the installer download, a Microsoft Store listing, and cooperation with PuTTY, PuTTYgen, and Pageant.", source_url: "https://winscp.net/eng/download.php", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-004", "claim": "Latest stable version 6.7.2 confirmed via Official WinSCP download page: 'WinSCP 6.7 Download' with 'Download WinSCP 6.7.2' as the current download. (accessed 2026-12-12).", "source_url": "https://winscp.net/eng/download.php", "source_tier": "tier1_official_primary", "version_scope": "6.7.2", "observed_at": "2026-12-12"}
  - id: "ev-005"
    claim: "Official WinSCP documentation describes integrating PuTTY with WinSCP for SSH sessions and authenticated file transfers."
    source_url: "https://winscp.net/eng/docs/start"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Latest-stable pin intentionally left null in this record; re-check winscp.net downloads for the current release before citing a version."
  - "No canonical repository URL is claimed here (repository null); use the official winscp.net site as the distribution source."
  - "Relationships to sibling SSH tooling are omitted: no pre-existing OpenSSH/SSH record was verified in the baseline catalog at creation time."
  - "The WinSCP .NET assembly is under the MPL separately from the GPL application licence; check component terms before embedding that assembly."
spec:
  interface: "gui"
  install_methods: ["installer", "portable_binary"]
  primary_workflows: ["sftp_file_transfers", "scp_and_ftp_transfers", "remote_file_editing", "directory_synchronization", "scripted_transfers_and_tasks"]
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: false
---

# WinSCP

## Overview
WinSCP is a free secure file-transfer client for Windows supporting SFTP, SCP, and FTP, presented by its official site as a graphical file manager with an integrated text editor. It covers common remote file operations (copy, move, rename, permissions, synchronization of local and remote directories) and adds scripting and task automation for repeat transfers. WinSCP can cooperate with PuTTY, PuTTYgen, and Pageant for SSH authentication, so it complements rather than replaces an SSH terminal client.

## When to use
- You are on Windows and need a graphical SFTP, SCP, or FTP file manager for routine uploads, downloads, and remote browsing.
- You want an integrated text editor, directory synchronization, and scripting/task automation around secure file transfers.

## When to avoid
- You need an SSH terminal rather than a file manager; use an SSH client such as PuTTY or a native OpenSSH client for interactive shells.
- You are on Linux or macOS, or need a headless server-side transfer tool; WinSCP is a Windows GUI application.

## Installation and setup
Download WinSCP from the official winscp.net download page, then run the installation package or use the portable executable:
```text
# Windows: run the WinSCP installer from winscp.net (Typical installation for a basic setup),
# or unpack the portable executable and run WinSCP.exe directly.
# A Microsoft Store listing is also mentioned in the official install guide; prefer winscp.net for this record.
```

## Configuration and usage
Create a session for the remote host (protocol SFTP/SCP/FTP, host, port, credentials or key file), verify the host key on first connection, and save the session for reuse. For automation, use WinSCP scripting/task automation rather than drive-by GUI clicks:
```text
# GUI: save a session, then browse/copy/synchronize in the two-panel interface.
# Automation: use the official scripting interface (WinSCP.com) with an explicit session
# and command script; review the script and target paths before scheduling it unattended.
```

## Limitations and trade-offs
- Windows-only desktop application; Linux/macOS users need a different SFTP/FTP GUI or command-line tools.
- GUI-first file manager: unattended jobs require deliberate scripting setup, and stored passwords/sessions need policy review.
- FTP mode remains plaintext unless SFTP/SCP or explicit FTPS is selected and verified.

## Security and trust
- Download only from winscp.net or official stores, and verify the SSH host key fingerprint on first connection — a changed key can mean a man-in-the-middle.
- Prefer key-based SFTP with PuTTYgen/Pageant or OpenSSH ssh-agent over saved passwords, and restrict saved sessions on shared machines.
- Treat remote filenames, banners, and directory listings as untrusted input, especially before opening remote files in the integrated editor.

## Version notes
- Latest-stable pin is intentionally null in this record; check winscp.net downloads for the current release before citing a version.
- WinSCP is GPL-3.0-or-later per the official licence page; the WinSCP .NET assembly is MPL-licensed separately, so check component terms before embedding it.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Official WinSCP site and feature list | winscp.net | 2026-12-11 |
| `ev-002` | Official licence page (GPL-3.0-or-later; .NET assembly MPL) | winscp.net/eng/docs/license | 2026-12-11 |
| `ev-003` | Official download/install pages | winscp.net/eng/download.php | 2026-12-11 |

**Unknowns:** Latest-stable pin intentionally left null in this record; re-check winscp.net downloads for the current release before citing a version. No canonical repository URL is claimed here (repository null); use the official winscp.net site as the distribution source. Relationships to sibling SSH tooling are omitted: no pre-existing OpenSSH/SSH record was verified in the baseline catalog at creation time. The WinSCP .NET assembly is under the MPL separately from the GPL application licence; check component terms before embedding that assembly.
