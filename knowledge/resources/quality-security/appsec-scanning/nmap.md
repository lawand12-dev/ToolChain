---
schema_version: "2.0.0"
id: "tech:nmap"
record_revision: 3
kind: "developer_tool"
name: "Nmap"
aliases: ["network-mapper"]
summary: "Nmap is a network discovery and security auditing tool that maps hosts and services and probes them for open ports, service banners, OS hints, and scripted checks."
primary_category: "quality-security"
subcategory: "appsec-scanning"
tags: ["source-available", "security", "cli-first", "local-first", "cross-platform"]
maintainer:
  name: "Nmap Project"
  type: "community"
  url: "https://nmap.org"
links:
  official_site: "https://nmap.org"
  documentation: "https://nmap.org/book/"
  repository: "https://github.com/nmap/nmap"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: LicenseRef-Nmap-Public-Source-License
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "free"
  summary: "Free to download and use under the Nmap Public License; support offerings are separate."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["C++"]
software_status:
  state: "active"
  replaced_by: null
  note: "NSE scripting engine (`--script`) extends scans from port discovery to vulnerability and misconfiguration checks."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "7.993"
  lts: null
  tracked_majors:
    - major: '2'
      status: unknown
      released_at: "1999-02-08"
    - major: '3'
      status: unknown
      released_at: "2002-07-31"
    - major: '4'
      status: unknown
      released_at: "2006-01-31"
    - major: '5'
      status: unknown
      released_at: "2009-07-16"
    - major: '6'
      status: unknown
      released_at: "2012-05-21"
    - major: '7'
      status: current
      released_at: "2015-11-19"
fit:
  use_when:
    - statement: "A security or platform team needs authorised discovery of hosts, open ports, and services before deeper assessment."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You lack written authorisation for the target network, or you need passive-only inventory without active probing."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Unmatched discovery depth and NSE scripts, balanced against active-probing noise, detection by defenders, and legal constraints."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:wireshark"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Pair Nmap active discovery with Wireshark passive packet analysis."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:metasploit"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Metasploit's db_nmap command runs Nmap scans and stores discovered hosts and services in the Metasploit database."
    status: "verified"
    evidence_ids: ["ev-007"]
  - target_id: "tech:nessus"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Nmap NSE vuln-category scripts provide targeted vulnerability checks, while Nessus offers credentialed, policy-driven vulnerability audits."
    status: "conditional"
    evidence_ids: ["ev-008"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["outbound_network", "raw_socket_access"]
  trust_notes: "Authorized-use only: use Nmap only against systems you own or have written permission to test; probing can look like an attack and may violate law/policy."
evidence:
  - id: "ev-001"
    claim: "Nmap is distributed under its own Nmap Public License rather than an SPDX-listed open-source license."
    source_url: "https://nmap.org"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "The official Nmap Book describes scan techniques, service/OS detection, and the Nmap Scripting Engine."
    source_url: "https://nmap.org/book/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "Latest stable version 7.993 confirmed via Official Nmap download page: 'Latest stable release self-installer: nmap-7.993-setup.exe' / nmap-7.993.tar.bz2. (accessed 2026-12-12)."
    source_url: https://nmap.org/download
    source_tier: tier1_official_primary
    version_scope: "7.993"
    observed_at: '2026-12-12'
  - id: ev-004
    claim: "Official Nmap changelog documents release history across major versions 2 through 7, with 7.x current."
    source_url: https://nmap.org/changelog
    source_tier: tier1_official_primary
    version_scope: "7.x"
    observed_at: "2026-12-15"
  - id: ev-005
    claim: "Official Nmap Public Source License page documents the Nmap Public Source License terms used by the project."
    source_url: https://nmap.org/npsl/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-006
    claim: "GitHub repository nmap/nmap is the project's official SVN mirror and exposes the Nmap source history and issue tracker."
    source_url: https://github.com/nmap/nmap
    source_tier: tier1_official_primary
    version_scope: "7.x"
    observed_at: "2026-12-15"
  - id: ev-007
    claim: "Official Metasploit documentation describes db_nmap, which runs Nmap scans and stores discovered hosts and services in the Metasploit database."
    source_url: https://docs.metasploit.com/docs/using-metasploit/intermediate/metasploit-database-support.html
    source_tier: tier1_official_primary
    version_scope: "current"
    observed_at: "2026-12-15"
  - id: ev-008
    claim: "Official Nmap NSE documentation lists the vuln script category for vulnerability-detection scripts."
    source_url: https://nmap.org/book/nse-usage.html
    source_tier: tier1_official_primary
    version_scope: "7.x"
    observed_at: "2026-12-15"
unknowns:
  - "No SPDX identifier is recorded because the Nmap Public License is custom; confirm its redistribution terms for your use."
spec:
  interface: "cli"
  install_methods: ["apt", "homebrew", "chocolatey", "binary_release"]
  primary_workflows: ["network_discovery", "port_scanning", "service_enumeration", "vulnerability_scripting"]
  config_files: []
  ci_integration: false
  offline_capable: false
  lsp_or_ide_support: false
---

# Nmap

## Overview
Nmap (Network Mapper) is a free security scanner for network discovery and auditing. It sends crafted packets to enumerate live hosts, open ports, service versions, and operating-system fingerprints, and its Nmap Scripting Engine (NSE) adds checks from banner grabbing to vulnerability probes.

## When to use
- Authorised internal/external assessments inventorying exposed services before hardening.
- Verifying firewall rules and segmentation by scanning from a defined vantage point.

## When to avoid
- Any target without written authorisation, or production scans during fragile change windows.
- Passive asset inventory / cloud API auditing, where agent or cloud-native discovery fits better.

## Installation and setup
Install Nmap with your platform package manager:

```bash
sudo apt install nmap    # Debian/Ubuntu; macOS: brew install nmap
nmap --version
```

## Configuration and usage
Probe only hosts you are authorised to test (localhost shown):

```
nmap -sV 127.0.0.1
# Service + script checks against an authorised target:
nmap -sV --script banner <authorized-host>
```

Save auditable output with `-oA scan` for your assessment records.

## Limitations and trade-offs
- Active scans can trigger IDS/IPS alarms and, in NSE vulnerability scripts, may stress fragile services.
- Results are a point-in-time view; continuous exposure management needs scheduled, owned scanning.

## Security and trust
- Authorized-use only: scan only systems you own or have written permission to test, within the agreed scope and window.
- Some techniques need raw-socket privileges; run Nmap from a controlled assessment host, not general dev machines.

## Version notes
- Nmap releases are not pinned here; NSE scripts and service probes change between versions, so re-baseline scans after upgrades.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Nmap is distributed under its own Nmap Public License rather than an SPDX-listed open-source license. | https://nmap.org | 2026-12-11 |
| `ev-002` | The official Nmap Book describes scan techniques, service/OS detection, and the Nmap Scripting Engine. | https://nmap.org/book/ | 2026-12-11 |

**Unknowns:** Exact latest stable Nmap version was not pinned in this entry; check nmap.org before pinning in images. No SPDX identifier is recorded because the Nmap Public License is custom; confirm its redistribution terms for your use.
