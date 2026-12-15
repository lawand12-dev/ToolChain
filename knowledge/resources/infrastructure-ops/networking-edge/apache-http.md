---
schema_version: "2.0.0"
id: "tech:apache-http"
record_revision: 2
kind: "developer_tool"
name: "Apache HTTP Server"
aliases: ["httpd", "Apache httpd"]
summary: "Apache-2.0 HTTP server daemon that serves static content and proxies or hosts dynamic applications behind a modular configuration and .htaccess-capable deployment model."
primary_category: "infrastructure-ops"
subcategory: "networking-edge"
tags: ["open-source", "reverse-proxy", "self-hosted", "performance", "security"]
maintainer: {name: "Apache Software Foundation", type: "foundation", url: "https://www.apache.org"}
external_ids: {github_repo: "apache/httpd"}
links: {official_site: "https://httpd.apache.org/", documentation: "https://httpd.apache.org/docs/current/", repository: "https://github.com/apache/httpd", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source server free to run; hosting infrastructure and support contracts are separate costs."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["C"]
software_status:
  state: "active"
  replaced_by: null
  note: "Apache HTTP Server 2.4 line remains the reference here; exact latest stable patch release is not pinned."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.4.72"
  lts: null
  tracked_majors:
    - major: "2"
      status: current
      released_at: null
fit:
  use_when:
    - {statement: "A long-lived web estate needs a mature HTTP daemon for static serving, TLS termination, virtual hosts, and reverse proxying to application backends.", evidence_ids: ["ev-002"]}
    - {statement: "Existing Apache configuration, modules, or .htaccess-based hosting must keep working while you modernise the backends behind it.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need automatic HTTPS issuance and JSON-admin simplicity as the default, or a purpose-built programmable cache/API gateway in front instead.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Deep module and configuration compatibility, traded against verbose Apache configuration and per-deployment module choices to audit.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:nginx", relation: "alternative_to", conditions: "Both are general HTTP servers and reverse proxies; httpd leans on Apache modules/.htaccess hosting while nginx leans on event-driven proxying and simpler static serving.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:caddy", relation: "alternative_to", conditions: "Both front web backends over HTTPS; httpd is the mature module-hosting server while Caddy centres automatic HTTPS and a concise Caddyfile/JSON admin model.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:openssl", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "Apache httpd mod_ssl provides an interface to the OpenSSL library for SSL/TLS encryption.", status: "verified", evidence_ids: ["ev-004"]}
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_service", "web_root_access", "tls_private_key_access", "config_deployment_rights"]
  trust_notes: "Treat httpd.conf and enabled modules as production code: config-test before reload, run the daemon least-privilege, and keep TLS keys and log/management paths restricted."
evidence:
  - {id: "ev-001", claim: "The apache/httpd repository LICENSE is the Apache License, Version 2.0 text.", source_url: "https://github.com/apache/httpd/blob/trunk/LICENSE", source_tier: tier1_official_primary, version_scope: "trunk", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Apache HTTP Server documentation covers configuration, virtual hosts, modules, proxying, security, and platform handling for the server.", source_url: "https://httpd.apache.org/docs/current/", source_tier: tier1_official_primary, version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 2.4.72 confirmed via Official Apache HTTP Server download page: 'Stable Release - Latest Version: 2.4.72 (released 2026-12-09)'. (accessed 2026-12-12).", "source_url": "https://httpd.apache.org/download.cgi", "source_tier": "tier1_official_primary", "version_scope": "2.4.72", "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official Apache HTTP Server mod_ssl documentation states the Apache HTTP Server module mod_ssl provides an interface to the OpenSSL library.", source_url: "https://httpd.apache.org/docs/2.4/ssl/", source_tier: "tier1_official_primary", version_scope: "2.4", observed_at: "2026-12-15"}
unknowns:
  - "Exact latest stable httpd patch release is not pinned here; check official downloads and distribution packages before upgrading."
  - "Distribution-specific module packaging and defaults vary by OS; verify the adopted package's module set in its own documentation."
spec:
  interface: "daemon"
  install_methods: ["OS packages (deb/rpm)", "Apache httpd source builds", "Docker images", "bundled OS web servers"]
  primary_workflows: ["serve static content by virtual host", "terminate TLS and reverse-proxy to backends", "apply module-based authentication, rewriting, and header/logging rules"]
  config_files: ["conf/httpd.conf", "conf/extra/httpd-vhosts.conf", ".htaccess (per-directory, if enabled)"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# Apache HTTP Server

## Overview
Apache HTTP Server (httpd) is the Apache-2.0 HTTP daemon behind a large share of long-lived web hosting. It serves static content and dynamic handlers, terminates TLS, and reverse-proxies to application backends, with behaviour assembled from core directives plus loadable modules and optional per-directory `.htaccess` files.

## When to use
- A long-lived web estate needs a mature HTTP daemon for static serving, TLS termination, virtual hosts, and reverse proxying to application backends.
- Existing Apache configuration, modules, or .htaccess-based hosting must keep working while you modernise the backends behind it.

## When to avoid
- You need automatic HTTPS issuance and JSON-admin simplicity as the default, or a purpose-built programmable cache/API gateway in front instead.

## Installation and setup
Install httpd from your distribution packages (names/layouts vary), config-test, then start it:

```bash
sudo apt-get install apache2 # Debian/Ubuntu example; verify package name in official docs
sudo apachectl configtest
sudo systemctl restart apache2
```

## Configuration and usage
A minimal TLS virtual host proxying to an application backend on localhost:

```apache
<VirtualHost *:443>
    ServerName example.org
    SSLEngine on
    SSLCertificateFile /etc/ssl/example.org.crt
    SSLCertificateKeyFile /etc/ssl/example.org.key
    ProxyPass "/" "http://127.0.0.1:8080/"
    ProxyPassReverse "/" "http://127.0.0.1:8080/"
</VirtualHost>
```

## Limitations and trade-offs
- Capability lives in module selection and directive layering; auditing which modules are enabled is part of operating httpd.
- `.htaccess` flexibility helps shared hosting but scatters configuration outside reviewed central files if allowed carelessly.

## Security and trust
- Treat httpd.conf and enabled modules as production code: config-test before reload, run the daemon least-privilege, and restrict TLS keys and log paths.
- Keep modules and packages patched, disable unused handlers/modules, and never expose server-status or management endpoints publicly.

## Version notes
- The exact latest stable httpd patch release is not pinned (`versions.latest_stable: null`); pin httpd plus module versions per environment from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The apache/httpd repository LICENSE is the Apache License, Version 2.0 text. | github.com | 2026-12-11 |
| `ev-002` | Official documentation covers configuration, virtual hosts, modules, proxying, security, and platform handling. | httpd.apache.org | 2026-12-11 |

**Unknowns:** Exact latest stable httpd patch release is not pinned here; check official downloads and distribution packages before upgrading. Distribution-specific module packaging and defaults vary by OS; verify the adopted package's module set in its own documentation.
