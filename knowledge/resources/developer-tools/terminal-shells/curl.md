---
schema_version: "2.0.0"
id: "tech:curl"
record_revision: 2
kind: "developer_tool"
name: "curl"
aliases: ["curl transfer tool", "libcurl"]
summary: "curl command-line URL transfer tool for HTTP and other protocols, used to probe APIs, download files, and script web requests from shell pipelines."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source", "terminal", "cli-first", "api-client", "local-first"]
maintainer:
  name: "curl project (Daniel Stenberg and contributors)"
  type: "community"
  url: "https://curl.se"
external_ids:
  github_repo: "curl/curl"
links:
  official_site: "https://curl.se"
  documentation: "https://curl.se/docs/manpage.html"
  repository: "https://github.com/curl/curl"
  changelog: "https://curl.se/changes.html"
  pricing: null
  security_advisories: null
license:
  spdx: "ISC"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Free open-source tool under its own MIT/X-inspired licence; commercial support is optional."
  status: "unknown"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["C"]
software_status:
  state: "active"
  replaced_by: null
  note: "Preinstalled on nearly every Unix-like system and container image; libcurl underpins most HTTP clients."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "8.24.0"
  lts: null
  tracked_majors: [{"major": "8", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You need to probe an API, inspect response headers/status, or download a file from a shell script or CI step.", evidence_ids: ["ev-002"]}
    - {statement: "You want scriptable HTTP behaviour (auth headers, POST bodies, retries) without writing a client program.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need recursive site mirroring or resumable bulk downloads as the primary job; Wget fits better.", evidence_ids: ["ev-002"]}
    - {statement: "You need typed, exploratory API workflows with saved collections/environments; use an API client instead.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Universal, scriptable protocol coverage, traded against terse flags and easy-to-leak credentials in shell history.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:jq", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "curl fetches JSON APIs and jq reshapes the responses inside shell pipelines.", status: "conditional", evidence_ids: ["ev-002"]}
  - target_id: "tech:openssl"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "curl can use OpenSSL as its TLS backend for HTTPS transfers."
    status: "verified"
    evidence_ids: ["ev-004"]
  - target_id: "tech:wget"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "curl and Wget both download over HTTP and FTP; curl is a library and CLI while Wget focuses on recursive retrieval."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access", "filesystem_read_write"]
  trust_notes: "Never pass tokens on the command line where shell history/logs capture them: use config files/environment variables, prefer --fail-with-body in scripts, and verify TLS by default (-k only for local debugging)."
evidence:
  - {id: "ev-001", claim: "curl is licensed under its own licence text inspired by MIT/X but not identical to MIT, per the curl copyright page.", source_url: "https://curl.se/docs/copyright.html", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official curl manual documents transfer options, HTTP behaviour, protocols, authentication, and TLS-related flags.", source_url: "https://curl.se/docs/manpage.html", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official curl/curl COPYING file states the curl license, an MIT/X-inspired license.", source_url: "https://raw.githubusercontent.com/curl/curl/HEAD/COPYING", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official OpenSSL documentation covers the libssl and libcrypto libraries used as a curl TLS backend.", source_url: "https://docs.openssl.org/", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-005", claim: "Official GNU Wget site describes Wget as a non-interactive network downloader.", source_url: "https://www.gnu.org/software/wget/", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-004", "claim": "Latest stable version 8.24.0 confirmed via Official curl download page: 'Version: curl 8.24.0, Release date: 2026-12-09'; GitHub latest release tag curl-8_24_0 agrees. (accessed 2026-12-12).", "source_url": "https://curl.se/download.html", "source_tier": "tier1_official_primary", "version_scope": "8.24.0", "observed_at": "2026-12-12"}
unknowns:
  - "Exact latest stable curl release was not pinned for this record on 2026-12-11; check curl.se/changes.html before citing one."
  - "No single SPDX identifier is claimed: the curl licence is MIT/X-inspired but not identical to MIT; see curl.se/docs/copyright.html."
spec:
  interface: "cli"
  install_methods: ["preinstalled on most systems", "apt/dnf/brew/winget package managers", "official source release"]
  primary_workflows: ["api-probing", "file-download", "http-debugging", "pipeline-fetching"]
  config_files: ["~/.curlrc"]
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: false
---

# curl

## Overview

`curl` transfers data to and from URLs across HTTP/HTTPS, FTP, SCP/SFTP, WebSocket, and many other protocols, with redirects, cookies, auth, proxying, resuming, and TLS options. It is the default way to probe an endpoint from a terminal: show headers with `curl -I`, fail loudly in scripts with `--fail-with-body`, and pipe JSON straight into `jq`.

## When to use

- You need to probe an API, inspect response headers/status, or download a file from a shell script or CI step.
- You want scriptable HTTP behaviour (auth headers, POST bodies, retries) without writing a client program.

## When to avoid

- You need recursive site mirroring or resumable bulk downloads as the primary job; Wget fits better.
- You need typed, exploratory API workflows with saved collections/environments; use an API client instead.

## Installation and setup

```bash
curl --version
sudo apt install curl   # if absent; or: brew install curl
```

## Configuration and usage

```bash
curl -I https://example.com
curl -fsSL https://api.example.com/v1/status | jq .
curl -X POST https://api.example.com/v1/items -H 'Content-Type: application/json' -d '{"name":"demo"}'
curl -fSL -o artifact.tar.gz https://example.com/artifact.tar.gz
```

## Limitations and trade-offs

- Flag-heavy: complex calls belong in scripts or `~/.curlrc`, not long copy-pasted shell lines.
- Command-line arguments leak into process lists and shell history; pass secrets via environment/config instead.
- Single-transfer focus: mirroring whole sites or retry/resume policies need Wget or a script around curl.

## Security and trust

- Keep TLS verification on; reserve `-k/--insecure` for local debugging only.
- Supply tokens via environment variables or config files, never inline in CI logs or `set -x` traces.
- Treat downloaded scripts/pipes (`curl ... | sh`) as unreviewed code execution — inspect before piping to a shell.

## Version notes

- Exact latest stable release was not pinned for this record; releases are published on curl.se (custom MIT/X-inspired licence).
- Distro curl ages independently of libcurl consumers; check `curl --version` features before using newer flags in scripts.

## Sources and unknowns

| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | curl licence is MIT/X-inspired, not identical to MIT | curl.se | 2026-12-11 |
| `ev-002` | Official curl manual | curl.se | 2026-12-11 |

**Unknowns:** Exact latest stable curl release was not pinned for this record on 2026-12-11; check curl.se/changes.html before citing one. No single SPDX identifier is claimed: the curl licence is MIT/X-inspired but not identical to MIT; see curl.se/docs/copyright.html.
