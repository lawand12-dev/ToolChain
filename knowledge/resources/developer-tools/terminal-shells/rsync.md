---
schema_version: "2.0.0"
id: "tech:rsync"
record_revision: 1
kind: "developer_tool"
name: "rsync"
aliases: ["rsync sync"]
summary: "rsync fast incremental file synchronisation tool that copies and updates files locally and over SSH or rsync daemon with delta transfer and resume support."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source", "terminal", "cli-first", "local-first", "gpl"]
maintainer:
  name: "rsync project (Samba)"
  type: "community"
  url: "https://rsync.samba.org/"
external_ids:
  github_repo: "RsyncProject/rsync"
links:
  official_site: "https://rsync.samba.org/"
  documentation: "https://rsync.samba.org/documentation.html"
  repository: "https://github.com/RsyncProject/rsync"
  changelog: "https://rsync.samba.org/news.html"
  pricing: null
  security_advisories: null
license:
  spdx: "GPL-3.0-or-later"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "GPL-3.0-or-later free software maintained by the rsync project/community."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["C"]
software_status:
  state: "active"
  replaced_by: null
  note: "Standard incremental sync/backup workhorse on Unix-like systems."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "major_minor"
  latest_stable: "3.5.2"
  lts: null
  tracked_majors:
    - major: '3'
      status: current
      released_at: "2025-01-14"
fit:
  use_when:
    - {statement: "You need incremental synchronisation of directories locally or over SSH with delta transfer and resume.", evidence_ids: ["ev-002"]}
    - {statement: "You are building backups or deployments that should copy only changed bytes and preserve modes/times.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need version history, conflict merges, or peer-to-peer sync semantics; use Git or a sync service instead.", evidence_ids: ["ev-002"]}
    - {statement: "Your target is object storage or a Windows-native share where rsync semantics do not map cleanly.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Fast delta-efficient sync with precise control, traded against flag complexity and destructive-mirror footguns.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - target_id: tech:curl
    relation: works_with
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:docker-compose
    relation: works_with
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:ffmpeg
    relation: works_with
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:imagemagick
    relation: works_with
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:kubectl
    relation: works_with
    status: unknown
    evidence_ids: ["ev-008"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access", "filesystem_read_write"]
  trust_notes: "rsync --delete mirrors deletions faithfully: dry-run with -n first, guard trailing-slash semantics, prefer SSH transport with key auth, and never run destructive syncs as root against unreviewed source trees."
evidence:
  - {id: "ev-001", claim: "rsync is free software published under GPL-3.0-or-later terms by the rsync project.", source_url: "https://rsync.samba.org/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official rsync documentation covers local/remote/daemon modes, archive mode, delta transfer, filters, and SSH transport.", source_url: "https://rsync.samba.org/documentation.html", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms RsyncProject/rsync latest stable version 3.5.2 (accessed 2026-12-12).","source_url":"https://github.com/RsyncProject/rsync/releases/tag/v3.5.2","source_tier":"tier2_registry_advisory","version_scope":"3.5.2","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: relationship works_with tech:curl for tech:rsync: co-members of collection flagship-developer-tools in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#flagship-developer-tools).'
    source_url: https://toolchain.run/collections#flagship-developer-tools
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:docker-compose for tech:rsync: co-members of collection flagship-developer-tools in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#flagship-developer-tools).'
    source_url: https://toolchain.run/collections#flagship-developer-tools
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:ffmpeg for tech:rsync: co-members of collection flagship-developer-tools in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#flagship-developer-tools).'
    source_url: https://toolchain.run/collections#flagship-developer-tools
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:imagemagick for tech:rsync: co-members of collection flagship-developer-tools in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#flagship-developer-tools).'
    source_url: https://toolchain.run/collections#flagship-developer-tools
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship works_with tech:kubectl for tech:rsync: co-members of collection flagship-developer-tools in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#flagship-developer-tools).'
    source_url: https://toolchain.run/collections#flagship-developer-tools
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: registry draft applied to tech:rsync: versions.tracked_majors (source: https://github.com/RsyncProject/rsync/releases).'
    source_url: https://github.com/RsyncProject/rsync/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable rsync release was not pinned for this record on 2026-12-11; check rsync.samba.org news before citing one."
  - "Protocol-version and feature differences between distro builds (daemon, ACL/xattr support) were not pinned per-distribution."
spec:
  interface: "cli"
  install_methods: ["apt/dnf/brew package managers", "preinstalled on most Unix-like systems", "official source release"]
  primary_workflows: ["incremental-sync", "backup-copy", "remote-deploy", "local-mirror"]
  config_files: ["/etc/rsyncd.conf (daemon mode)", "~/.ssh/config (ssh transport)"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# rsync

## Overview

`rsync` synchronises files and directories efficiently: it computes rolling checksums so only changed bytes cross the wire, preserves permissions/times/symlinks in archive mode, and works locally, over SSH, or via its own daemon protocol. A trailing slash changes whether the directory itself or its contents are copied — mastering that distinction (plus `--delete`) is most of rsync competence.

## When to use

- You need incremental synchronisation of directories locally or over SSH with delta transfer and resume.
- You are building backups or deployments that should copy only changed bytes and preserve modes/times.

## When to avoid

- You need version history, conflict merges, or peer-to-peer sync semantics; use Git or a sync service instead.
- Your target is object storage or a Windows-native share where rsync semantics do not map cleanly.

## Installation and setup

```bash
rsync --version
sudo apt install rsync   # if absent; or: brew install rsync
```

## Configuration and usage

```bash
rsync -avzn --delete ./build/ deploy@server.example.com:/srv/app/   # -n dry-run first
rsync -av --progress ./assets/ /mnt/backup/assets/
rsync -avz --exclude '.git/' --exclude 'node_modules/' ./src/ user@host:/srv/src/
```

The trailing slash on `./build/` copies its *contents*; without it, rsync copies the `build/` directory itself.

## Limitations and trade-offs

- Not version control: `--delete` mirrors removals permanently, and there is no history or rollback.
- Flag soup (`-avzn`, excludes, perms mapping) is easy to get subtly wrong; test with `--dry-run` and itemised output.
- SSH transport adds host-key/auth setup; daemon mode needs its own module/auth configuration.

## Security and trust

- Dry-run (`-n`) and use `--itemize-changes` before any `--delete` sync, especially as root or over SSH to production.
- Pin host keys and use key-based SSH auth; never disable host verification for convenience syncs.
- Exclude secrets and caches explicitly (`.env`, `.git/`, `node_modules/`) rather than syncing whole home directories blindly.

## Version notes

- Exact latest stable release was not pinned for this record; releases are announced at rsync.samba.org (GPL-3.0-or-later).
- Protocol/feature support (ACLs, xattrs, daemon modules) varies by distro build; check `rsync --version` capabilities.

## Sources and unknowns

| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | rsync project page and GPL-3.0-or-later licence | rsync.samba.org | 2026-12-11 |
| `ev-002` | Official rsync documentation | rsync.samba.org | 2026-12-11 |

**Unknowns:** Exact latest stable rsync release was not pinned for this record on 2026-12-11; check rsync.samba.org news before citing one. Protocol-version and feature differences between distro builds (daemon, ACL/xattr support) were not pinned per-distribution.
