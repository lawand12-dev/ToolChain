---
schema_version: "2.0.0"
id: "tech:hydra"
record_revision: 2
kind: "developer_tool"
name: "Hydra"
aliases: ["thc-hydra"]
summary: "THC-Hydra is a fast parallel login tester that runs dictionary and brute-force credential attacks against dozens of network service protocols for authorised assessments."
primary_category: "quality-security"
subcategory: "appsec-scanning"
tags: ["open-source", "security", "cli-first", "local-first"]
maintainer:
  name: "THC"
  type: "community"
  url: "https://github.com/vanhauser-thc/thc-hydra"
external_ids:
  github_repo: "vanhauser-thc/thc-hydra"
links:
  official_site: null
  documentation: "https://github.com/vanhauser-thc/thc-hydra/blob/master/README.md"
  repository: "https://github.com/vanhauser-thc/thc-hydra"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "AGPL-3.0"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "free"
  summary: "Free to download and use; exact Hydra licence terms are not pinned here (see unknowns)."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["C"]
software_status:
  state: "active"
  replaced_by: null
  note: "Supports many protocols (ssh, ftp, http-post-form, smb, redis, etc.) with per-protocol modules, threading, and stop-on-success options."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "9.9"
  lts: null
  tracked_majors:
    - major: '8'
      status: eol
      released_at: '2016-06-17'
    - major: '9'
      status: current
      released_at: '2019-05-17'
fit:
  use_when:
    - statement: "An authorised assessment explicitly includes credential-strength testing of in-scope services with controlled wordlists."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Unauthorised targets, production auth systems without lockout/impact agreement, or MFA-protected services Hydra cannot meaningfully test."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Very broad protocol coverage and parallel speed, balanced against lockout/DoS risk and narrow single-purpose scope."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:metasploit"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Use Hydra credential tests only where Metasploit/assessment scope explicitly includes them."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:nmap"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Pair Nmap service discovery with Hydra protocol-specific credential tests in scope."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:openssh"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Hydra lists SSH (v1 and v2) among its supported attack protocols; this applies to SSH services such as OpenSSH when in scope."
    status: "conditional"
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["outbound_network", "target_system_access"]
  trust_notes: "AUTHORIZED USE ONLY: run Hydra only against your own systems or contracted targets, with lockout monitoring and rate limits agreed."
evidence:
  - id: "ev-001"
    claim: "THC-Hydra is published on GitHub by THC as free penetration-testing software; no SPDX licence is pinned for it here."
    source_url: "https://github.com/vanhauser-thc/thc-hydra"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official THC-Hydra documentation describes supported protocols, parallel credential attacks, and command-line usage."
    source_url: "https://github.com/vanhauser-thc/thc-hydra/blob/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official vanhauser-thc/thc-hydra release v9.9 confirms latest stable version 9.9."
    source_url: "https://github.com/vanhauser-thc/thc-hydra/releases/tag/v9.9"
    source_tier: "tier1_official_primary"
    version_scope: "9.9"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official vanhauser-thc/thc-hydra releases page publishes the 9.x release history used for tracked majors."
    source_url: "https://github.com/vanhauser-thc/thc-hydra/releases"
    source_tier: "tier1_official_primary"
    version_scope: "9.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official vanhauser-thc/thc-hydra tags page lists tagged releases used for tracked-major lifecycle classification."
    source_url: "https://github.com/vanhauser-thc/thc-hydra/tags"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official THC-Hydra README lists SSH (v1 and v2) among the protocols currently supported for attacks."
    source_url: "https://github.com/vanhauser-thc/thc-hydra/blob/master/README"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable Hydra release and licence terms were not pinned here; check the GitHub repository before pinning/distributing."
  - "Per-protocol module support/options vary by build; verify the pinned build's module list."
spec:
  interface: "cli"
  install_methods: ["package_manager", "git"]
  primary_workflows: ["credential_testing", "dictionary_attack", "brute_force"]
  config_files: []
  ci_integration: false
  offline_capable: false
  lsp_or_ide_support: false
---

# Hydra

## Overview
THC-Hydra is a credential-testing tool that tries username/password combinations against network services in parallel. It supports dozens of protocols through per-service modules (including SSH, FTP, HTTP forms, SMB, and databases), user/password lists, threading controls, and stop-on-first-success behaviour, for measuring password strength within an authorised assessment.

## When to use
- Authorised credential-strength audits of in-scope services with agreed lockout safeguards.
- Lab validation that default/weak credentials are absent on staging systems.

## When to avoid
- Production authentication without explicit agreement on lockouts, alerting, and impact.
- MFA/SSO-protected services where password guessing does not measure the real control.

## Installation and setup
Install Hydra from your OS package manager or build a pinned source checkout:

```bash
# Debian/Ubuntu example (adjust to your OS):
apt-get install hydra
hydra -h
```

Pin the installed version per engagement; protocol modules depend on linked libraries.

## Configuration and usage
Controlled lab/staging example with a tiny supplied wordlist:

```bash
hydra -l tester -P passwords.lab.txt ssh://192.0.2.10 -t 4 -f
```

`-f` stops at first success; keep threads low, monitor lockouts/alerts, and stop immediately on unexpected impact.

## Limitations and trade-offs
- Aggressive parallel guessing can lock accounts or trigger incident response; throttling and scope discipline are mandatory.
- Coverage ends at password authentication; it does not test MFA, token theft, or application authorisation.

## Security and trust
- AUTHORIZED USE ONLY, within written scope; credential attacks are intrusive by definition.
- Wordlists and hit outputs may contain sensitive credentials; store and destroy them per engagement policy.

## Version notes
- Hydra releases add/retire protocol modules and library dependencies; re-check module builds after OS/package upgrades.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | THC-Hydra is published on GitHub by THC as free penetration-testing software; no SPDX licence is pinned for it here. | https://github.com/vanhauser-thc/thc-hydra | 2026-12-11 |
| `ev-002` | Official THC-Hydra documentation describes supported protocols, parallel credential attacks, and command-line usage. | https://github.com/vanhauser-thc/thc-hydra/blob/master/README.md | 2026-12-11 |

**Unknowns:** Exact latest stable Hydra release and licence terms were not pinned here; check the GitHub repository before pinning/distributing. Per-protocol module support/options vary by build; verify the pinned build's module list.
