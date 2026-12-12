---
schema_version: "2.0.0"
id: "tech:openssh"
record_revision: 1
kind: "developer_tool"
name: "OpenSSH"
aliases: ["ssh", "scp", "sftp"]
summary: "OpenSSH secure remote login and file transfer suite providing the ssh, scp, sftp, and sshd programs for encrypted administration of Unix-like systems."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source", "terminal", "cli-first", "security", "local-first"]
maintainer:
  name: "OpenSSH project (OpenBSD)"
  type: "community"
  url: "https://www.openssh.com"
external_ids:
  github_repo: "openssh/openssh-portable"
links:
  official_site: "https://www.openssh.com"
  documentation: "https://www.openssh.com/manual.html"
  repository: "https://github.com/openssh/openssh-portable"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: null
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Free open-source suite under a mixture of BSD-style and ISC-style component licences; no single SPDX claimed."
  status: "unknown"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["C"]
software_status:
  state: "active"
  replaced_by: null
  note: "Ships by default on Linux/macOS; the portable tree is the basis for nearly all non-OpenBSD builds."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "major_minor"
  latest_stable: "10.6p2"
  lts: null
  tracked_majors: []
fit:
  use_when:
    - {statement: "You need encrypted remote shell access, port forwarding, or jump-host access to servers and containers.", evidence_ids: ["ev-002"]}
    - {statement: "You copy files between hosts over authenticated, encrypted channels with scp/sftp.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need unauthenticated or plaintext remote access; OpenSSH is deliberately authenticated-only.", evidence_ids: ["ev-002"]}
    - {statement: "You are exposing sshd directly to the internet without key-only auth and fail2ban-style controls.", evidence_ids: ["ev-001"]}
  tradeoffs:
    - {statement: "Ubiquitous encrypted administration, traded against key-management discipline: a private key is a login credential.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:git", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "Git remotes commonly authenticate and transport over SSH using OpenSSH keys and config.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access", "credential_store", "filesystem_read"]
  trust_notes: "Use key-based auth with passphrases/agent, disable password auth on servers, pin known_hosts entries, and restrict sshd with AllowUsers/Groups and key-only AuthenticationMethods."
evidence:
  - {id: "ev-001", claim: "Portable OpenSSH LICENCE file lists multiple BSD-style and ISC-style component licences rather than one SPDX licence.", source_url: "https://github.com/openssh/openssh-portable/blob/master/LICENCE", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official OpenSSH manuals document ssh/scp/sftp clients, key types, config files, and the sshd server.", source_url: "https://www.openssh.com/manual.html", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 10.6p2 confirmed via Official OpenSSH release notes top entry: 'OpenSSH 10.6p2 (2026-11-05)' / 'Portable OpenSSH 10.6p2 was released on 2026-11-05'. (accessed 2026-12-12).", "source_url": "https://www.openssh.com/releasenotes.html", "source_tier": "tier1_official_primary", "version_scope": "10.6p2", "observed_at": "2026-12-12"}
unknowns:
  - "Exact latest stable OpenSSH release was not pinned for this record on 2026-12-11; check openssh.com releases before citing one."
  - "No single SPDX identifier is claimed: components carry BSD-style and ISC-style licences per the portable LICENCE file."
spec:
  interface: "cli"
  install_methods: ["preinstalled on most systems (openssh-client)", "apt/dnf/brew package managers", "openssh-server package for sshd"]
  primary_workflows: ["remote-login", "file-transfer", "port-forwarding", "jump-host-access"]
  config_files: ["~/.ssh/config", "~/.ssh/authorized_keys", "/etc/ssh/sshd_config"]
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: false
---

# OpenSSH

## Overview

OpenSSH is the reference secure-shell suite: `ssh` for encrypted remote login and command execution, `scp`/`sftp` for file transfer, and `sshd` as the server daemon. Clients authenticate with key pairs managed under `~/.ssh/`, support jump hosts and local/remote/dynamic port forwarding, and are configured per-host in `~/.ssh/config` — making OpenSSH the substrate for most remote administration, Git-over-SSH, and CI deployments.

## When to use

- You need encrypted remote shell access, port forwarding, or jump-host access to servers and containers.
- You copy files between hosts over authenticated, encrypted channels with scp/sftp.

## When to avoid

- You need unauthenticated or plaintext remote access; OpenSSH is deliberately authenticated-only.
- You are exposing sshd directly to the internet without key-only auth and fail2ban-style controls.

## Installation and setup

```bash
ssh -V
sudo apt install openssh-client   # add openssh-server only where sshd is required
```

## Configuration and usage

Key-based login with a per-host config stanza and forwarding:

```bash
ssh-keygen -t ed25519 -f ~/.ssh/id_ed25519
ssh-copy-id user@server.example.com
ssh -L 5432:127.0.0.1:5432 server.example.com   # local forward to a remote database port
scp ./artifact.tar.gz user@server.example.com:/srv/app/
```

```
# ~/.ssh/config
Host prod
  HostName server.example.com
  User deploy
  IdentityFile ~/.ssh/id_ed25519
  Port 2222
```

## Limitations and trade-offs

- Key/agent management is manual: lost keys, stale `known_hosts`, and agent forwarding all need operational care.
- `scp`'s legacy protocol quirks push modern use toward `sftp` or rsync-over-ssh for bulk transfers.
- sshd is a high-value network service: patch promptly and harden config before enabling it.

## Security and trust

- Prefer Ed25519 keys with passphrases in an agent; disable password authentication on servers.
- Verify host keys out-of-band on first connect; treat `known_hosts` warnings as stop signs, not prompts to click through.
- Never forward an agent to an untrusted hop, and scope `authorized_keys` entries with `restrict`/`command=` where possible.

## Version notes

- Exact latest stable release was not pinned for this record; releases are published at openssh.com (mixed BSD/ISC-style component licences).
- Distro OpenSSH versions lag upstream unevenly; check `ssh -V` before relying on newer key or cipher options.

## Sources and unknowns

| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Portable OpenSSH LICENCE mixes BSD-style and ISC-style components | github.com | 2026-12-11 |
| `ev-002` | Official OpenSSH manuals | openssh.com | 2026-12-11 |

**Unknowns:** Exact latest stable OpenSSH release was not pinned for this record on 2026-12-11; check openssh.com releases before citing one. No single SPDX identifier is claimed: components carry BSD-style and ISC-style licences per the portable LICENCE file.
