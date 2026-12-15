---
schema_version: "2.0.0"
id: "tech:stunnel"
record_revision: 2
kind: "developer_tool"
name: "stunnel"
aliases: []
summary: "TLS encryption wrapper proxying arbitrary TCP connections: adds TLS (with optional client certificates/authentication) to existing local or remote services without changing their code."
primary_category: "infrastructure-ops"
subcategory: "networking-edge"
tags: ["open-source", "gpl", "security", "cli-first", "cross-platform", "self-hosted"]
maintainer:
  name: "Michał Trojnara (stunnel project)"
  type: "individual"
  url: "https://www.stunnel.org/"
links:
  official_site: "https://www.stunnel.org/"
  documentation: "https://www.stunnel.org/manual.html"
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "GPL-2.0-or-later"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "GNU GPL free software; commercial support and non-GPL licences are offered separately per the official site (terms not pinned here)."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["C"]
software_status:
  state: "active"
  replaced_by: null
  note: "Long-lived single-maintainer upstream (Michał Trojnara); latest release not pinned — check official stunnel downloads for your platform."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "5.82"
  lts: null
  tracked_majors:
    - major: "5"
      status: "current"
      released_at: null
fit:
  use_when:
    - statement: "A plain-text TCP service (internal admin UI, syslog, database admin port) needs TLS encryption and/or client authentication without code changes or a full reverse proxy."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need HTTP-aware routing, path/host rules, load balancing, or a managed ingress/API gateway (Envoy/HAProxy/Traefik class) rather than a plain TLS wrapper."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Tiny, config-file TLS wrapper for arbitrary TCP with OpenSSL algorithms/ciphers, traded against hand-managed certificates and no HTTP routing/admin plane."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:socat"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Purpose-built TLS tunnel config (stunnel.conf services) instead of ad-hoc socat OPENSSL relays, for persistent client/server TLS wrapping."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:haproxy"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Minimal TLS termination wrapper for a single plain TCP service, where HAProxy instead provides full proxying, routing, and load balancing."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:traefik"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both terminate TLS for services, stunnel as a minimal wrapper for arbitrary TCP and Traefik as an HTTP-aware reverse proxy and ingress."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["private_keys_access", "tls_certificates", "network_listen", "outbound_network"]
  trust_notes: "stunnel holds your TLS private keys and bridges plain services to networks: restrict key file permissions, set certificate verification correctly, and never expose unauthenticated plain backends beyond localhost."
evidence:
  - id: "ev-001"
    claim: "Official stunnel site: a proxy adding TLS encryption to existing clients/servers without changing their code, using OpenSSL; distributed under GNU GPL version 2 or later with an OpenSSL exception."
    source_url: "https://www.stunnel.org/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official stunnel manual describes the program as a TLS encryption wrapper between remote clients and local (inetd-startable) or remote servers, configured via stunnel.conf services."
    source_url: "https://www.stunnel.org/manual.html"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "Latest stable version 5.82 confirmed via Official stunnel downloads page Latest Version table lists stunnel-5.82-* files dated 17 September 2026; 5.83b1/b2 sit under Beta Versions and were excluded. (accessed 2026-12-12)."
    source_url: https://www.stunnel.org/downloads.html
    source_tier: tier1_official_primary
    version_scope: "5.82"
    observed_at: '2026-12-12'
unknowns:
  - "Exact SPDX expression including the OpenSSL exception, latest stable release, and Windows installer details are not pinned here; check official stunnel downloads/COPYING."
spec:
  interface: "cli"
  install_methods: ["OS packages per official docs", "source builds / Windows installer per official site"]
  primary_workflows: ["server mode: terminate TLS in front of a local plain service", "client mode: forward a local port to a remote TLS/plain service", "require client certificates for mutual TLS"]
  config_files: ["stunnel.conf service sections", "PEM certificate/key files referenced from the config"]
  ci_integration: null
  offline_capable: true
  lsp_or_ide_support: false
---

# stunnel

## Overview
stunnel is the long-lived GPL proxy that adds TLS encryption to arbitrary TCP connections without changing client or server code: in server mode it terminates TLS in front of a local plain service, in client mode it forwards a local port onward, and both sides are declared as named services in `stunnel.conf` backed by PEM certificates/keys via OpenSSL. It is the sharp tool for putting TLS (and optionally client-certificate authentication) around a legacy/internal TCP service — not an HTTP-aware reverse proxy.

## When to use
- A plain-text TCP service (internal admin UI, syslog, database admin port) needs TLS encryption and/or client authentication without code changes or a full reverse proxy.

## When to avoid
- You need HTTP-aware routing, path/host rules, load balancing, or a managed ingress/API gateway (Envoy/HAProxy/Traefik class) rather than a plain TLS wrapper.

## Installation and setup
Install stunnel from your OS packages (or the official Windows installer/source build), create a certificate/key pair, then define a service and start it:

```bash
stunnel -version # after installing per official docs; verify flags in the official manual
# Generate/obtain PEM cert+key per official HOWTO for your platform, then:
stunnel /etc/stunnel/stunnel.conf # example config path; verify in official manual
```

## Configuration and usage
Each named service declares where stunnel listens (`accept`), what it connects to (`connect`), and its certificate/key; add `verifyPeer`/`CAfile` style options when requiring client certificates:

```ini
; Example shape only; verify every key in the official stunnel manual
[myservice]
accept = 8443              ; TLS port clients connect to
connect = 127.0.0.1:8080   ; plain local service behind stunnel
cert = /etc/stunnel/server.pem
key = /etc/stunnel/server.pem
```

## Limitations and trade-offs
- TLS-only, TCP-level wrapper: no HTTP routing, rewrites, retries, or health-aware load balancing — those belong to a real proxy (HAProxy/Envoy class).
- Certificate lifecycle is entirely yours (issuance, renewal, chain/peer verification settings), and mis-set verification silently downgrades the security you meant to add.

## Security and trust
- stunnel reads your private keys: keep key files readable only by the stunnel user, rotate certificates deliberately, and bind listeners/backends to localhost unless remote exposure is intended.
- Prefer requiring/verifying client certificates for internal services, and remember the plain side behind stunnel must never be reachable directly.

## Version notes
- stunnel releases follow its own major.minor cadence on a slow upstream; the exact latest stable and the SPDX expression for the OpenSSL exception are not pinned — check official downloads/COPYING for your build.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official stunnel site: a proxy adding TLS encryption to existing clients/servers without changing their code, using OpenSSL; distributed under GNU GPL version 2 or later with an OpenSSL exception. | stunnel.org | 2026-12-11 |
| `ev-002` | Official stunnel manual describes the program as a TLS encryption wrapper between remote clients and local (inetd-startable) or remote servers, configured via stunnel.conf services. | stunnel.org | 2026-12-11 |

**Unknowns:** Exact SPDX expression including the OpenSSL exception, latest stable release, and Windows installer details are not pinned here; check official stunnel downloads/COPYING.
