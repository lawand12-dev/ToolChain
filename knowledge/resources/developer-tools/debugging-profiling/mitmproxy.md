---
schema_version: "2.0.0"
id: "tech:mitmproxy"
record_revision: 2
kind: "developer_tool"
name: "mitmproxy"
aliases: ["mitmproxy proxy"]
summary: "Interactive HTTPS-capable intercepting proxy with a terminal UI, web UI, and dump mode for inspecting, replaying, and modifying HTTP traffic."
primary_category: "developer-tools"
subcategory: "debugging-profiling"
tags: ["open-source", "debugging", "security", "cli-first", "python", "local-first"]
maintainer:
  name: "mitmproxy contributors"
  type: "community"
  url: "https://mitmproxy.org"
external_ids:
  github_repo: "mitmproxy/mitmproxy"
links:
  official_site: "https://mitmproxy.org/"
  documentation: "https://docs.mitmproxy.org/stable/"
  repository: "https://github.com/mitmproxy/mitmproxy"
  changelog: "https://github.com/mitmproxy/mitmproxy/releases"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source intercepting proxy."
  status: "verified"
platforms: ["linux", "macos", "windows"]
languages: ["Python"]
software_status:
  state: "active"
  note: "Ships three front ends over one core: console mitmproxy, web mitmweb, and scriptable mitmdump."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "12.3.1"
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2013-08-24'
    - major: '1'
      status: eol
      released_at: '2016-12-26'
      snapshot_path: "knowledge/versions/tech-mitmproxy/1.md"
      migration_url: "https://api.github.com/repos/mitmproxy/mitmproxy/releases?per_page=100&page=1"
    - major: '2'
      status: eol
      released_at: '2017-02-21'
      snapshot_path: "knowledge/versions/tech-mitmproxy/2.md"
      migration_url: "https://api.github.com/repos/mitmproxy/mitmproxy/releases?per_page=100&page=1"
    - major: '3'
      status: eol
      released_at: '2018-02-22'
      snapshot_path: "knowledge/versions/tech-mitmproxy/3.md"
      migration_url: "https://api.github.com/repos/mitmproxy/mitmproxy/releases?per_page=100&page=1"
    - major: '4'
      status: eol
      released_at: '2018-05-17'
      snapshot_path: "knowledge/versions/tech-mitmproxy/4.md"
      migration_url: "https://api.github.com/repos/mitmproxy/mitmproxy/releases?per_page=100&page=1"
    - major: '5'
      status: eol
      released_at: '2019-12-16'
      snapshot_path: "knowledge/versions/tech-mitmproxy/5.md"
      migration_url: "https://api.github.com/repos/mitmproxy/mitmproxy/releases?per_page=100&page=1"
    - major: '6'
      status: eol
      released_at: '2020-12-13'
      snapshot_path: "knowledge/versions/tech-mitmproxy/6.md"
      migration_url: "https://api.github.com/repos/mitmproxy/mitmproxy/releases?per_page=100&page=1"
    - major: '7'
      status: eol
      released_at: '2021-07-16'
      snapshot_path: "knowledge/versions/tech-mitmproxy/7.md"
      migration_url: "https://api.github.com/repos/mitmproxy/mitmproxy/releases?per_page=100&page=1"
    - major: '8'
      status: eol
      released_at: '2022-03-19'
      snapshot_path: "knowledge/versions/tech-mitmproxy/8.md"
      migration_url: "https://api.github.com/repos/mitmproxy/mitmproxy/releases?per_page=100&page=1"
    - major: '9'
      status: eol
      released_at: '2022-10-28'
      snapshot_path: "knowledge/versions/tech-mitmproxy/9.md"
      migration_url: "https://api.github.com/repos/mitmproxy/mitmproxy/releases?per_page=100&page=1"
    - major: '10'
      status: unknown
      released_at: '2023-08-04'
    - major: '11'
      status: unknown
      released_at: '2024-10-02'
    - major: '12'
      status: current
      released_at: '2025-04-29'
fit:
  use_when:
    - {statement: "You debug mobile or third-party-app API calls by running them through an inspectable HTTPS proxy.", evidence_ids: ["ev-002"]}
    - {statement: "You replay, modify, or script HTTP flows in Python addons to fuzz or rewrite requests.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You only need packet-level capture, where tcpdump or Wireshark answer better questions.", evidence_ids: ["ev-002"]}
    - {statement: "The target app pins certificates without a debug build, blocking MITM inspection.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Full read/write access to HTTP(S) flows with Python scripting, traded against CA-trust setup and certificate-pinning limits.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:wireshark", relation: "alternative_to", conditions: "Both inspect traffic; mitmproxy intercepts and rewrites HTTP flows through a proxy, Wireshark passively dissects packets.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:owasp-zap", relation: "works_with", conditions: "ZAP performs automated security scanning while mitmproxy is the manual interactive proxy for traffic inspection.", status: "verified", evidence_ids: ["ev-002"]}
  - target_id: "tech:python"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "mitmproxy scripting uses Python per the official documentation homepage."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "network_service"
  permissions_required: ["network_listen", "ca_generation", "proxy_ports"]
  trust_notes: "Install mitmproxy's CA only on your own test devices; recorded flows can contain credentials and tokens."
evidence:
  - {id: "ev-001", claim: "The official mitmproxy/mitmproxy repository publishes mitmproxy under the MIT licence.", source_url: "https://github.com/mitmproxy/mitmproxy", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official mitmproxy documentation covers mitmproxy, mitmweb, and mitmdump modes, addons, and certificates.", source_url: "https://docs.mitmproxy.org/stable/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official mitmproxy/mitmproxy release v12.3.1 confirms latest stable version 12.3.1.", source_url: "https://github.com/mitmproxy/mitmproxy/releases/tag/v12.3.1", source_tier: "tier1_official_primary", version_scope: "12.3.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official mitmproxy/mitmproxy releases page publishes the 12.x release history used for tracked majors."
    source_url: "https://github.com/mitmproxy/mitmproxy/releases"
    source_tier: "tier1_official_primary"
    version_scope: "12.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official mitmproxy/mitmproxy releases page lists 12.x releases with publication dates used for tracked majors."
    source_url: "https://github.com/mitmproxy/mitmproxy/releases"
    source_tier: "tier1_official_primary"
    version_scope: "12.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official mitmproxy documentation says to make scripted changes to HTTP traffic using Python."
    source_url: "https://docs.mitmproxy.org/stable/"
    source_tier: "tier1_official_primary"
    version_scope: "current"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one."
spec:
  interface: "tui"
  install_methods: ["pipx", "homebrew", "winget", "binary_release"]
  primary_workflows: ["https_traffic_inspection", "request_replay_and_modification", "api_debugging"]
  config_files: ["~/.mitmproxy/"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# mitmproxy

## Overview
mitmproxy is an interactive intercepting proxy for HTTP(S): point a browser, phone, or app at it, trust its CA, and every flow becomes inspectable, replayable, and modifiable. It ships a console UI (mitmproxy), a web UI (mitmweb), and a headless scriptable mode (mitmdump) with a Python addon API.

## When to use
- You debug mobile or third-party-app API calls by running them through an inspectable HTTPS proxy.
- You replay, modify, or script HTTP flows in Python addons to fuzz or rewrite requests.

## When to avoid
- You only need packet-level capture, where tcpdump or Wireshark answer better questions.
- The target app pins certificates without a debug build, blocking MITM inspection.

## Installation and setup
Install mitmproxy with pipx:
```bash
pipx install mitmproxy
mitmproxy --version
```

## Configuration and usage
Run the console UI on a local port and point your client and its CA trust at it:
```bash
mitmproxy --listen-port 8080
# headless capture: mitmdump --listen-port 8080 -w flows.mitm
```

## Limitations and trade-offs
- Certificate pinning in production apps blocks interception without a debuggable build.
- Installing a local CA is a sensitive operation that must stay scoped to test devices.
- Non-HTTP protocols are outside its core focus.

## Security and trust
- Never install mitmproxy's generated CA on devices you do not own, and remove it when debugging ends.
- Saved flows contain live requests and tokens; treat `.mitm` files as secrets and delete them after use.

## Version notes
- Exact latest stable release was not pinned for this record; releases are published on GitHub (MIT).
- Addon APIs change between majors; pin the version your Python addons were written against.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | mitmproxy repository and MIT licence | github.com | 2026-12-11 |
| `ev-002` | Official mitmproxy documentation | docs.mitmproxy.org | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one.
