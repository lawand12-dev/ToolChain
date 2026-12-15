---
schema_version: "2.0.0"
id: "tech:lighttpd"
record_revision: 2
kind: "developer_tool"
name: "lighttpd"
aliases: ["lighty"]
summary: "Lightweight BSD-licensed web server daemon optimised for high-performance environments, serving static content and FastCGI/CGI backends with auth, compression, and URL rewriting at low memory and CPU cost."
primary_category: "infrastructure-ops"
subcategory: "networking-edge"
tags: ["open-source", "self-hosted", "performance", "reverse-proxy"]
maintainer: {name: "lighttpd contributors", type: "community", url: "https://www.lighttpd.net/"}
links: {official_site: "https://www.lighttpd.net/", documentation: "https://redmine.lighttpd.net/projects/lighttpd/wiki", repository: "https://git.lighttpd.net/lighttpd/lighttpd1.4", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "BSD-3-Clause"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "BSD-licensed open-source web server, free to run; hosting and hardware are separate costs."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos"]
languages: ["C"]
software_status:
  state: "active"
  replaced_by: null
  note: "Active 1.4.x release line per official news; pin the exact release from official downloads."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "major_minor"
  latest_stable: "1.4.85"
  lts: null
  tracked_majors: [{"major": "1", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You need a lightweight self-hosted web server or reverse proxy that serves static content and FastCGI/CGI backends with low memory and CPU use.", evidence_ids: ["ev-001", "ev-002"]}
    - {statement: "You want modular auth, output compression, and URL rewriting in a single small daemon instead of a full application server.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need an in-process embedded server inside a C/C++ application; use an embeddable library instead of a separate daemon.", evidence_ids: ["ev-002"]}
    - {statement: "Your platform or distro build lacks a lighttpd module you planned to use; module sets vary by build and packaging.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Low resource use and a modular daemon, traded against lighttpd-specific configuration and module availability per build.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:nginx", relation: "alternative_to", status: "conditional", conditions: "Both are self-hosted web servers/reverse proxies; lighttpd favours a small-footprint daemon while nginx covers broader gateway and ecosystem roles.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:varnish", relation: "alternative_to", status: "conditional", conditions: "Varnish is a dedicated HTTP cache in front of origins; lighttpd is a general web server that can serve and proxy content directly.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:apache-http", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "Both are established web servers serving HTTP content, with lighttpd favouring a small-footprint daemon and Apache HTTP Server providing a modular general server.", status: "conditional", evidence_ids: ["ev-001", "ev-002"]}
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_service", "web_root_read_access", "backend_access"]
  trust_notes: "Run as an unprivileged user, review module config in version control, keep TLS and modules patched, and never expose admin or CGI surface beyond need."
evidence:
  - {id: "ev-001", claim: "Official lighttpd site describes lighttpd as a secure, fast, compliant, very flexible web server optimised for high-performance environments, released under the Open Source revised BSD license.", source_url: "https://www.lighttpd.net/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official site lists FastCGI, CGI, Auth, Output-Compression, and URL-Rewriting features and links the project wiki as documentation, issue tracker, and forum.", source_url: "https://www.lighttpd.net/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 1.4.85 confirmed via Official lighttpd.net news/download: '1.4.85' release (2026-07-08), tarball lighttpd-1.4.85.tar.gz. (accessed 2026-12-12).", "source_url": "https://www.lighttpd.net/", "source_tier": "tier1_official_primary", "version_scope": "1.4.85", "observed_at": "2026-12-12"}
unknowns:
  - "Latest stable lighttpd release is not pinned in this record (versions.latest_stable is null); check official downloads/releases before upgrading."
  - "Which modules (for example TLS, FastCGI, or Lua magnet) are compiled into a given distro package was not verified in this record."
spec:
  interface: "daemon"
  install_methods: ["OS packages (deb/rpm)", "source tarball builds from official downloads"]
  primary_workflows: ["serve static content", "serve FastCGI/CGI backends", "reverse-proxy and URL rewriting", "auth and output compression"]
  config_files: ["lighttpd.conf", "/etc/lighttpd/lighttpd.conf"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# lighttpd
## Overview
lighttpd ("lighty") is a BSD-licensed web server daemon optimised for high-performance environments, using memory and CPU efficiently. Its module set covers FastCGI and CGI backends, authentication, output compression, and URL rewriting, making it a small-footprint alternative when a full application server is more than you need.
## When to use
- A lightweight self-hosted web server or reverse proxy serving static content and FastCGI/CGI backends with low resource use.
- Modular auth, compression, and URL rewriting in one small daemon.
## When to avoid
- An in-process embedded server inside a C/C++ app; use an embeddable library instead of a separate daemon.
- A distro build missing a module you planned to use; check the compiled module set first.
## Installation and setup
Install lighttpd from your OS package manager or an official source tarball, then start the service:
```bash
sudo apt-get install lighttpd # Debian/Ubuntu example; verify package source in official docs
sudo systemctl restart lighttpd
```
## Configuration and usage
A minimal static-site configuration; add modules (FastCGI, auth, TLS) per the wiki for your build:
```conf
server.document-root = "/var/www/html"
server.port = 80
server.bind = "0.0.0.0"
index-file.names = ("index.html")
mimetype.assign = (".html" => "text/html", ".css" => "text/css")
```
Validate the config and reload only after checking the pinned version's flags in the wiki.
## Limitations and trade-offs
- Module availability and defaults vary by distro build; a feature in the wiki may not be compiled into your package.
- lighttpd-specific configuration must be learned and reviewed like any other edge daemon.
## Security and trust
- Run lighttpd as an unprivileged user and keep the web root and CGI/FastCGI surface minimal.
- Review module configuration in version control, keep TLS and modules patched, and follow official security fixes.
- License claim is evidenced by ev-001; feature claims are evidenced by ev-002 (official site).
## Version notes
- lighttpd follows a 1.4.x release line; the exact latest stable release is not pinned here (null per policy).
- Pin lighttpd and module versions together per environment from official downloads.
## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Secure/fast flexible web server under revised BSD license | https://www.lighttpd.net/ | 2026-12-11 |
| `ev-002` | FastCGI/CGI/Auth/compression/rewriting features; wiki is docs | https://www.lighttpd.net/ | 2026-12-11 |

**Unknowns:** Latest stable lighttpd release is not pinned in this record (versions.latest_stable is null); check official downloads/releases before upgrading. Which modules are compiled into a given distro package was not verified in this record.
