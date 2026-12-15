---
schema_version: "2.0.0"
id: "tech:openssl"
record_revision: 2
kind: "library"
name: "OpenSSL"
aliases: ["libssl", "libcrypto"]
summary: "OpenSSL 3.x cryptography library and openssl CLI providing TLS, X.509 certificates, hashing, and signing primitives for applications and operators."
primary_category: "quality-security"
subcategory: "appsec-scanning"
tags: ["open-source", "security", "secrets", "cli-first", "cross-platform"]
maintainer:
  name: "OpenSSL Project"
  type: "community"
  url: "https://www.openssl.org"
external_ids:
  github_repo: "openssl/openssl"
links:
  official_site: "https://www.openssl.org"
  documentation: "https://docs.openssl.org/"
  repository: "https://github.com/openssl/openssl"
  changelog: "https://github.com/openssl/openssl/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source library and tool (OpenSSL 3.x); support contracts are separate."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["C"]
software_status:
  state: "active"
  replaced_by: null
  note: "Default TLS/crypto provider for nginx, curl, Python, Node, and most server stacks; 3.x is the current major line."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: 4.1.1
  lts: null
  tracked_majors: [{"major": "4", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You need TLS configuration, X.509 certificate inspection/issuance, or hashing/signing from C code or the openssl CLI.", evidence_ids: ["ev-002"]}
    - {statement: "You are debugging certificate chains, expiry, or handshake failures on a server during an incident.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You want a managed certificate lifecycle (issuance, renewal, distribution); use cert-manager or a cloud ACM instead.", evidence_ids: ["ev-002"]}
    - {statement: "Your platform mandates a FIPS-validated or formally verified crypto module with specific certification scope.", evidence_ids: ["ev-001"]}
  tradeoffs:
    - {statement: "Ubiquitous, battle-tested TLS/crypto primitives, traded against a large C API surface and sharp CLI edges.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:nginx", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "nginx terminates TLS using OpenSSL (or a compatible fork) for certificate and cipher handling.", status: "conditional", evidence_ids: ["ev-002"]}
  - target_id: "tech:curl"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "curl can use OpenSSL as its TLS backend for HTTPS transfers."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:python"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Python's ssl module builds on OpenSSL for TLS support."
    status: "verified"
    evidence_ids: ["ev-004"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_read_write", "network_access"]
  trust_notes: "Private keys are crown-jewel secrets: generate with openssl genpkey, restrict key file permissions, never echo keys into logs, and track OpenSSL security advisories on openssl.org for CVE-driven upgrades."
evidence:
  - {id: "ev-001", claim: "The openssl/openssl repository publishes OpenSSL 3.x under the Apache-2.0 licence.", source_url: "https://github.com/openssl/openssl", source_tier: "tier1_official_primary", version_scope: "3.x", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official OpenSSL documentation covers the libssl/libcrypto APIs and the openssl command-line tool for certificates and TLS.", source_url: "https://docs.openssl.org/", source_tier: "tier1_official_primary", version_scope: "3.x", observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official openssl/openssl release openssl-4.1.1 confirms latest stable version 4.1.1 published 2026-12-01."
    source_url: "https://github.com/openssl/openssl/releases/tag/openssl-4.1.1"
    source_tier: "tier1_official_primary"
    version_scope: "4.1.1"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official Python documentation states the ssl module uses OpenSSL for TLS and certificate handling."
    source_url: "https://docs.python.org/3/library/ssl.html"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable OpenSSL release was not pinned for this record on 2026-12-11; check openssl.org releases before citing one."
  - "Distro builds differ in providers, FIPS modules, and default policies; verify with openssl list on the target host."
spec:
  package_ecosystem: "c"
  package_name: "openssl"
  install_command: "brew install openssl / apt install libssl-dev (platform-dependent)"
  module_formats: ["shared-library", "static-library"]
  runtime_requirements: "C toolchain for source builds; distro packages provide libssl3/libcrypto3 runtime libraries"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# OpenSSL

## Overview

OpenSSL provides the `libssl` TLS implementation and `libcrypto` cryptography primitives that most server stacks (nginx, curl, Python, Node, Git) link against, plus the `openssl` command-line tool operators use to inspect and issue X.509 certificates, generate keys, and debug handshakes. Version 3.x is licensed under Apache-2.0 and is the current major line shipped by every major distribution.

## When to use

- You need TLS configuration, X.509 certificate inspection/issuance, or hashing/signing from C code or the openssl CLI.
- You are debugging certificate chains, expiry, or handshake failures on a server during an incident.

## When to avoid

- You want a managed certificate lifecycle (issuance, renewal, distribution); use cert-manager or a cloud ACM instead.
- Your platform mandates a FIPS-validated or formally verified crypto module with specific certification scope.

## Installation and setup

Platform-dependent — development headers/CLI on Linux, Homebrew keg on macOS:

```bash
apt install libssl-dev   # or: brew install openssl
openssl version
openssl list -providers
```

## Configuration and usage

Inspect a live server certificate and generate a key plus CSR:

```bash
openssl s_client -connect example.com:443 -servername example.com </dev/null 2>/dev/null | openssl x509 -noout -subject -issuer -dates
openssl genpkey -algorithm ED25519 -out server.key && chmod 600 server.key
openssl req -new -key server.key -out server.csr
openssl x509 -in cert.pem -noout -text | head -40
```

## Limitations and trade-offs

- The C API is large and unforgiving; prefer maintained bindings (Python ssl, Node crypto) over hand-rolled C where possible.
- The CLI is a debugging/inspection tool, not a certificate-management system — renewal automation belongs elsewhere.
- Distro provider/FIPS builds vary, so behaviour verified on one host does not automatically transfer.

## Security and trust

- Treat private keys as secrets: `chmod 600`, never commit them, never print them into CI logs, rotate on exposure.
- Follow OpenSSL security advisories promptly; libssl is on the critical path of nearly every TLS service you run.
- Prefer modern protocols/ciphers from current docs over memorised flag recipes copied from old blog posts.

## Version notes

- Exact latest stable release was not pinned for this record; 3.x releases are published on openssl.org and GitHub (Apache-2.0).
- OpenSSL 1.1.x is end-of-life; standardise new work on a distribution-supported 3.x build.

## Sources and unknowns

| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | openssl/openssl repository; OpenSSL 3.x under Apache-2.0 | github.com | 2026-12-11 |
| `ev-002` | Official OpenSSL documentation | docs.openssl.org | 2026-12-11 |

**Unknowns:** Exact latest stable OpenSSL release was not pinned for this record on 2026-12-11; check openssl.org releases before citing one. Distro builds differ in providers, FIPS modules, and default policies; verify with openssl list on the target host.
