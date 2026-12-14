---
schema_version: "2.0.0"
id: "tech:socat"
record_revision: 1
kind: "developer_tool"
name: "socat"
aliases: []
summary: "Versatile bidirectional byte relay (\"socket cat\") for sockets, pipes, files, and devices with address/option language for forwarding, tunneling, listeners, proxies, and protocol debugging on Unix-like systems."
primary_category: "infrastructure-ops"
subcategory: "networking-edge"
tags: ["open-source", "terminal", "cli-first", "gpl", "cross-platform"]
maintainer:
  name: "Gerhard Rieger (socat project)"
  type: "individual"
  url: "https://www.dest-unreach.org/socat/"
links:
  official_site: "https://www.dest-unreach.org/socat/"
  documentation: "https://www.dest-unreach.org/socat/doc/socat.html"
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: GPL-2.0-only
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "GPL-licensed open-source utility free to run (official site lists GPL2); exact SPDX variant is not pinned here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos"]
languages: ["C"]
software_status:
  state: "active"
  replaced_by: null
  note: "Long-lived upstream by Gerhard Rieger; official site lists GPL2 licensing — exact SPDX variant (e.g. -only vs -or-later) is not pinned here, check the shipped COPYING."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: 1.8.1.1
  lts: null
  tracked_majors: []
fit:
  use_when:
    - statement: "You need a sharp Unix relay/proxy tool: forward/listen on TCP/UDP/Unix sockets, pipe through files/devices, tunnel with TLS (OPENSSL), or test protocol endpoints from the shell."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a managed ingress/API gateway, a config-file daemon with HA (Envoy/HAProxy), or Windows-native networking tooling."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Tiny, composable, scriptable byte-pump with a huge address/option vocabulary, traded against a terse CLI-only interface and hand-rolled production hardening."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:squid"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Ad-hoc socket/TCP forwarding and protocol testing with socat instead of a configured HTTP proxy such as Squid, for one-off shell-level relays."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_access", "network_listen", "outbound_network"]
  trust_notes: "socat listeners/forwards are network services by hand: bind deliberately, authenticate/encrypt (TLS/SSH) paths, never forward to internal services from untrusted networks, and review socat command lines in scripts."
evidence:
  - id: "ev-001"
    claim: "Official socat site describes socat as a GPL2-licensed relay tool for bidirectional data transfer between sockets/files/pipes/devices; exact SPDX variant is not pinned here."
    source_url: "https://www.dest-unreach.org/socat/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official socat HTML documentation/manpage covers address types (TCP, UDP, UNIX, OPENSSL, EXEC, PIPE), options, forwarding/listener patterns, and examples."
    source_url: "https://www.dest-unreach.org/socat/doc/socat.html"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:socat: license.spdx (source: https://repo.or.cz/socat).'
    source_url: https://repo.or.cz/socat
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:socat: versions.latest_stable (source: https://www.dest-unreach.org/socat/).'
    source_url: https://www.dest-unreach.org/socat/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact SPDX variant of socat's GPL2 terms, latest stable release, and platform support matrix are not pinned here; check the official site/distribution COPYING for your version."
spec:
  interface: "cli"
  install_methods: ["OS packages (apt/dnf/brew etc.)", "source builds per official docs"]
  primary_workflows: ["relay/forward between TCP/UDP/Unix sockets", "listen and accept connections as a mini server", "pipe data through files, devices, EXEC/system commands", "test TLS endpoints and protocol behaviour"]
  config_files: ["socat command line (addresses/options)", "shell scripts/systemd units invoking socat"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# socat

## Overview
`socat` — socket cat — is the long-lived GPL2 C utility that copies bytes bidirectionally between almost anything: TCP/UDP/Unix sockets, files, pipes, devices, even executed programs, addressed in a compact `ADDRESS,option` language. Engineers reach for it to forward ports, tunnel through jump hosts, simulate endpoints, and debug protocols from the shell. It is a sharp CLI scalpel, not a managed proxy.

## When to use
- You need a sharp Unix relay/proxy tool: forward/listen on TCP/UDP/Unix sockets, pipe through files/devices, tunnel with TLS (OPENSSL), or test protocol endpoints from the shell.

## When to avoid
- You need a managed ingress/API gateway, a config-file daemon with HA (Envoy/HAProxy), or Windows-native networking tooling.

## Installation and setup
Install socat from your OS package manager per official docs, then verify version and address support:

```bash
socat -V # after installing socat per official docs; verify package name there
socat -hh | head # example help check; verify flags in official docs
```

## Configuration and usage
Compose relays from two addresses; prefer explicit bind addresses, timeouts, and TLS/EXEC only where reviewed:

```
# Example patterns only; verify addresses/options in official socat docs
# Listen locally and forward to a service:  socat TCP-LISTEN:8080,fork TCP:127.0.0.1:80
# TLS client test:                          socat OPENSSL:example.com:443,verify=0 -
```

## Limitations and trade-offs
- CLI-only power tool: production listeners/forwards need your own supervision, TLS, auth, logging, and HA — or a real proxy (Envoy/HAProxy).
- The address/option language is terse and easy to mis-scope (e.g. binding 0.0.0.0, fork bombs); review command lines and test binds.

## Security and trust
- A socat forward can bridge trusted and untrusted networks: default to localhost binds, encrypt legs, and treat EXEC/FORK addresses as code execution.
- Run socat with least-privilege user/permissions and log its invocations; it has no built-in auth/audit/admin plane.

## Version notes
- socat releases follow major.minor versioning on a slow upstream cadence; the exact latest stable and SPDX variant are not pinned — check the official site/COPYING.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official socat site describes socat as a GPL2-licensed relay tool for bidirectional data transfer between sockets/files/pipes/devices; exact SPDX variant is not pinned here. | dest-unreach.org | 2026-12-11 |
| `ev-002` | Official socat HTML documentation/manpage covers address types (TCP, UDP, UNIX, OPENSSL, EXEC, PIPE), options, forwarding/listener patterns, and examples. | dest-unreach.org | 2026-12-11 |

**Unknowns:** Exact SPDX variant of socat's GPL2 terms, latest stable release, and platform support matrix are not pinned here; check the official site/distribution COPYING for your version.
