---
schema_version: "2.0.0"
id: "tech:metasploit"
record_revision: 2
kind: "developer_tool"
name: "Metasploit Framework"
aliases: ["msf", "msfconsole"]
summary: "Metasploit Framework is Rapid7's exploitation and post-exploitation framework providing msfconsole, exploit/auxiliary modules, payloads, and encoders for authorised penetration testing."
primary_category: "quality-security"
subcategory: "appsec-scanning"
tags: ["open-source", "security", "vulnerability-scanning", "cli-first", "local-first"]
maintainer:
  name: "Rapid7"
  type: "company"
  url: "https://www.metasploit.com"
external_ids:
  github_repo: "rapid7/metasploit-framework"
links:
  official_site: "https://www.metasploit.com"
  documentation: "https://docs.metasploit.com/"
  repository: "https://github.com/rapid7/metasploit-framework"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/rapid7/metasploit-framework/security/advisories"
license:
  spdx: "BSD-3-Clause"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "free"
  summary: "Free to download and use; commercial Metasploit Pro and Rapid7 InsightVM offerings are separate and not pinned here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Ruby", "Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "msfconsole drives modules (exploit, auxiliary, post, payload, encoder); Meterpreter is the flagship post-exploitation payload/session handler."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: 6.5.14
  lts: null
  tracked_majors: [{"major": "6", "status": "current", "released_at": null}]
fit:
  use_when:
    - statement: "An authorised penetration test needs exploit development, module execution, and post-exploitation sessions against in-scope targets."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Unauthorised targets, pure vulnerability scanning without exploitation scope, or CI DAST gates (use Burp/ZAP/Nuclei)."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Deepest open exploitation/module library, balanced against expert operation, noise, and strict authorisation/scope control."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:nmap"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Feed scoped Nmap discovery results into authorised Metasploit auxiliary/exploit modules."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:ruby"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "The Metasploit Framework runs on Ruby."
    status: "verified"
    evidence_ids: ["ev-005"]
  - target_id: "tech:burp"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Pair Burp web-app findings with Metasploit exploitation only within written test scope."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["outbound_network", "target_system_access", "local_code_execution"]
  trust_notes: "AUTHORIZED USE ONLY: use Metasploit only against systems you own or are contracted to test, within written scope and rules of engagement."
evidence:
  - id: "ev-001"
    claim: "Metasploit Framework is Rapid7's open-source framework published on GitHub; no SPDX licence is pinned for it here."
    source_url: "https://github.com/rapid7/metasploit-framework"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Metasploit documentation describes msfconsole, modules, payloads, and penetration-testing workflows."
    source_url: "https://docs.metasploit.com/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official COPYING file in rapid7/metasploit-framework states BSD-3-Clause terms."
    source_url: "https://raw.githubusercontent.com/rapid7/metasploit-framework/HEAD/COPYING"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official rapid7/metasploit-framework release 6.5.14 confirms latest stable version 6.5.14."
    source_url: "https://github.com/rapid7/metasploit-framework/releases/tag/6.5.14"
    source_tier: "tier1_official_primary"
    version_scope: "6.5.14"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Ruby site describes Ruby as a dynamic programming language."
    source_url: "https://www.ruby-lang.org/en/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Module licences/contributions vary per module; verify per-module terms before redistribution."
spec:
  interface: "cli"
  install_methods: ["package_installer", "git"]
  primary_workflows: ["exploitation", "post_exploitation", "credential_testing", "pentest"]
  config_files: ["msfconsole.rc", "~/.msf4/config"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# Metasploit Framework

## Overview
Metasploit Framework is an exploitation/post-exploitation platform centred on `msfconsole`. Testers search and configure modules — exploits, auxiliary scanners, post-exploitation, payloads, encoders, and nops — set target/RHOSTS options, check/run modules, and interact with sessions such as Meterpreter, all within an authorised engagement scope.

## When to use
- Authorised pentests requiring exploit execution and post-exploitation against in-scope hosts.
- Validating scanner findings by controlled exploitation in a lab/staging scope.

## When to avoid
- Any target without written authorisation, or production systems outside agreed rules of engagement.
- Automated CI vulnerability gates; use scanners (Nmap/Nuclei/Burp/ZAP) for detection without exploitation.

## Installation and setup
Install via the official installer/package for your OS, then launch the console:

```bash
# Download from https://www.metasploit.com/download (adjust to your OS)
msfconsole --version
```

Verify the installer source and checksum per Rapid7's download page before installing.

## Configuration and usage
A lab-only module workflow pattern:

```
msfconsole
use auxiliary/scanner/portscan/tcp
set RHOSTS 192.0.2.10   # in-scope lab/staging target only
set THREADS 10
run
```

Authorisation and scope checks happen before any `run`; record module options and outputs as engagement evidence.

## Limitations and trade-offs
- Exploitation is noisy and can crash fragile targets; rules of engagement must allow it explicitly.
- Module quality/maintenance varies; validate modules in a lab before client-scope use.

## Security and trust
- AUTHORIZED USE ONLY, within written scope; exploitation tooling must never be pointed at unauthorised systems.
- Metasploit hosts powerful payloads locally; protect the operator workstation like a privileged pentest rig.

## Version notes
- Framework and module updates are frequent; pin versions per engagement and re-validate modules after upgrades.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Metasploit Framework is Rapid7's open-source framework published on GitHub; no SPDX licence is pinned for it here. | https://github.com/rapid7/metasploit-framework | 2026-12-11 |
| `ev-002` | Official Metasploit documentation describes msfconsole, modules, payloads, and penetration-testing workflows. | https://docs.metasploit.com/ | 2026-12-11 |

**Unknowns:** Module licences/contributions vary per module; verify per-module terms before redistribution.
