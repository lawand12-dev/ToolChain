---
schema_version: "2.0.0"
id: "tech:wget"
record_revision: 3
kind: "developer_tool"
name: "Wget"
aliases: ["GNU Wget"]
summary: "GNU Wget non-interactive network retriever for downloading web content, mirroring sites, and resuming interrupted transfers with recursive retrieval support."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source", "terminal", "cli-first", "local-first", "gpl"]
maintainer:
  name: "GNU Project"
  type: "foundation"
  url: "https://www.gnu.org/software/wget/"
links:
  official_site: "https://www.gnu.org/software/wget/"
  documentation: "https://www.gnu.org/software/wget/manual/"
  repository: "https://git.savannah.gnu.org/git/wget.git"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "GPL-3.0-or-later"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "GPL-3.0-or-later free software from the GNU Project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["C"]
software_status:
  state: "active"
  replaced_by: null
  note: "Classic GNU Wget 1.x retriever; the separate Wget2 rewrite is tracked in unknowns, not pinned here."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "major_minor"
  latest_stable: "1.25.0"
  lts: null
  tracked_majors: [{"major": "1", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You need non-interactive downloads with resume, retries, and progress in scripts or cron jobs.", evidence_ids: ["ev-002"]}
    - {statement: "You want recursive retrieval or a lightweight mirror of static web content.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need precise HTTP request control (custom methods/headers, API probing); curl fits better.", evidence_ids: ["ev-002"]}
    - {statement: "You need resumable uploads or API automation; Wget is download-focused.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Robust resumable downloading and mirroring, traded against weak request-shaping compared with curl.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:curl", relation: "alternative_to", status: "conditional", conditions: "Wget downloads web content non-interactively, mirrors sites and resumes interrupted transfers, while curl transfers URLs to probe APIs, download files and script web requests from shell pipelines.", evidence_ids: ["ev-001"]}
  - {target_id: "tech:rsync", relation: "alternative_to", status: "conditional", conditions: "Wget retrieves files over HTTP and FTP with resume and mirroring, while rsync synchronises files and directories efficiently.", evidence_ids: ["ev-001"]}
  - {target_id: "tech:openssl", relation: "works_with", status: "conditional", conditions: "Wget performs HTTPS downloads through a TLS library such as OpenSSL for encrypted transfers.", evidence_ids: ["ev-001"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access", "filesystem_read_write"]
  trust_notes: "Downloads land on disk as untrusted files: verify checksums/signatures where provided, keep TLS verification on, and avoid --no-check-certificate outside local debugging."
evidence:
  - {id: "ev-001", claim: "GNU Wget is free software published by the GNU Project under GPL-3.0-or-later terms.", source_url: "https://www.gnu.org/software/wget/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official GNU Wget manual documents non-interactive retrieval, resuming, recursive download, and mirroring options.", source_url: "https://www.gnu.org/software/wget/manual/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 1.25.0 confirmed via Official GNU FTP directory for classic Wget: newest wget- tarball is wget-1.25.0.tar.gz (2024-11-10), matching wget-latest.tar.gz; the next wget- version below it is 1.24.5. (accessed 2026-12-12).", "source_url": "https://ftp.gnu.org/gnu/wget/", "source_tier": "tier1_official_primary", "version_scope": "1.25.0", "observed_at": "2026-12-12"}
unknowns:
  - "Exact latest stable Wget release was not pinned for this record on 2026-12-11; check gnu.org/software/wget before citing one."
  - "Whether to adopt the Wget2 rewrite, and distro packaging of wget2 versus classic wget, was not pinned for this record."
  - "No canonical GitHub repository is claimed: upstream development is hosted outside GitHub (GNU project pages)."
spec:
  interface: "cli"
  install_methods: ["apt/dnf/brew package managers", "GNU source release"]
  primary_workflows: ["file-download", "resume-and-retry", "recursive-retrieval", "site-mirroring"]
  config_files: ["~/.wgetrc", "/etc/wgetrc"]
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: false
---

# Wget

## Overview

GNU Wget is the classic non-interactive network retriever: it downloads files and web content over HTTP/HTTPS/FTP, resumes interrupted transfers with `-c`, retries failed fetches, and recursively mirrors static sites. Unlike curl's request-shaping focus, Wget optimises for unattended bulk downloading in scripts, cron jobs, and containers, logging progress while it works.

## When to use

- You need non-interactive downloads with resume, retries, and progress in scripts or cron jobs.
- You want recursive retrieval or a lightweight mirror of static web content.

## When to avoid

- You need precise HTTP request control (custom methods/headers, API probing); curl fits better.
- You need resumable uploads or API automation; Wget is download-focused.

## Installation and setup

```bash
wget --version
sudo apt install wget   # if absent; or: brew install wget
```

## Configuration and usage

```bash
wget -c https://example.com/artifact.tar.gz
wget --tries=3 --timeout=30 https://example.com/release.tar.gz
wget -r --level=1 --no-parent -P mirror/ https://example.com/docs/
wget -O- https://example.com/feed.xml | head
```

## Limitations and trade-offs

- Download-centric: custom HTTP methods, bodies, and API workflows are curl's territory.
- Recursive mirroring easily hammers small servers; bound depth/scope (`--level`, `--span-hosts` off by default).
- HTTPS support depends on the linked TLS library; `--no-check-certificate` disables verification entirely.

## Security and trust

- Keep certificate verification enabled; only bypass it for local/self-signed debugging endpoints.
- Verify checksums or signatures for downloaded artifacts before installing or executing them.
- Scope mirrors deliberately (`--level`, `-A` accept lists) so retrieval cannot wander off-host.

## Version notes

- Exact latest stable release was not pinned for this record; GNU releases are published on gnu.org/software/wget (GPL-3.0-or-later).
- Distro packages may ship classic Wget 1.x or the Wget2 rewrite under the same name; check `wget --version` and `wget2 --version`.

## Sources and unknowns

| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GNU Wget project page and GPL-3.0-or-later licence | gnu.org | 2026-12-11 |
| `ev-002` | Official GNU Wget manual | gnu.org | 2026-12-11 |

**Unknowns:** Exact latest stable Wget release was not pinned for this record on 2026-12-11; check gnu.org/software/wget before citing one. Whether to adopt the Wget2 rewrite, and distro packaging of wget2 versus classic wget, was not pinned for this record. No canonical GitHub repository is claimed: upstream development is hosted outside GitHub (GNU project pages).
