---
schema_version: "2.0.0"
id: "tech:commix"
record_revision: 2
kind: "developer_tool"
name: "Commix"
aliases: []
summary: "Commix is an open-source automated tester that audits web application parameters for OS command injection vulnerabilities in authorised security assessments."
primary_category: "quality-security"
subcategory: "appsec-scanning"
tags: ["open-source", "python", "security", "vulnerability-scanning", "cli-first", "local-first", "gpl"]
maintainer: {name: "Commix contributors", type: "community", url: "https://github.com/commixproject/commix"}
external_ids:
  github_repo: "commixproject/commix"
links:
  official_site: null
  documentation: "https://github.com/commixproject/commix/blob/HEAD/README.md"
  repository: "https://github.com/commixproject/commix"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/commixproject/commix/security/advisories"
license: {spdx: "GPL-3.0-only", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "GPL-3.0 open-source Python command-injection tester distributed via PyPI/pipx and source.", status: "verified", evidence_ids: ["ev-001", "ev-002"]}
platforms: ["linux", "macos", "windows"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Automated OS command-injection tester: sends targeted payloads to in-scope parameters, detects execution via time/response and out-of-band behaviours, and reports exploitable parameters."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "4.1"
  lts: null
  tracked_majors:
    - major: '3'
      status: unknown
      released_at: "2020-06-26"
    - major: '4'
      status: current
      released_at: "2024-12-20"
fit:
  use_when:
    - statement: "Authorised assessments and regression checks needing to confirm whether specific web parameters allow operating-system command injection on systems you own or are contracted to assess."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Any target without written authorisation, and broad web scanning; Commix answers one question class (command injection) and its payloads can alter host state if a flaw exists."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Focused, automatable command-injection detection with exploitation hints, at the cost of intrusive payloads that need scoped, snapshotted targets and manual confirmation."
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: "tech:sqlmap", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "Compare Commix's OS command-injection testing with SQLMap's SQL-injection testing for authorised assessments; they target different injection classes.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:owasp-zap", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "Use proxy/DAST discovery such as OWASP ZAP to map in-scope parameters, then Commix for focused authorised command-injection confirmation.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:nmap", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "Nmap host and port discovery can scope targets before authorised Commix command-injection testing.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["outbound_network", "scan_target_access"]
  trust_notes: "AUTHORIZED USE ONLY: test only systems you own or are contracted to assess, within written scope; Commix payloads attempt real command execution, so agree targets, test data, and stop conditions before running it."
evidence:
  - {id: "ev-001", claim: "Commix is released on GitHub under the GNU General Public License version 3 (LICENSE file in the official repository).", source_url: "https://github.com/commixproject/commix", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official Commix repository describes an automated command-injection tester for web applications with CLI usage for testing in-scope parameters.", source_url: "https://github.com/commixproject/commix", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official commixproject/commix release v4.1 publishes Commix version 4.1.", "source_url": "https://github.com/commixproject/commix/releases/tag/v4.1", "source_tier": "tier1_official_primary", "version_scope": "4.1", "observed_at": "2026-12-15"}
  - id: "ev-004"
    claim: "Official commixproject/commix releases page publishes the Commix release history used for tracked majors."
    source_url: "https://github.com/commixproject/commix/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable Commix version was not pinned in this entry; check PyPI/GitHub releases before pinning."
  - "Technique coverage (blind/time/out-of-band options) and flags change between releases; verify CLI options for the pinned version before an engagement."
spec:
  interface: "cli"
  install_methods: ["pip", "pipx"]
  primary_workflows: ["command_injection_testing"]
  ci_integration: false
  offline_capable: false
  lsp_or_ide_support: false
---

# Commix

## Overview
Commix is an automated tester for operating-system command injection in web applications. Given an in-scope URL and parameter, it sends crafted payloads designed to break out of the intended command and checks timing, response-content, and out-of-band signals for evidence of execution, then reports the vulnerable parameter and technique. It answers one narrow question very directly: can attacker-controlled input reach a shell?

## When to use
- Authorised assessments and regression checks needing to confirm whether specific web parameters allow operating-system command injection on systems you own or are contracted to assess.
- Focused confirmation after code review or DAST triage flags a suspicious parameter that reaches system calls, file handling, or admin tooling.

## When to avoid
- Any target without written authorisation, and broad web scanning; Commix answers one question class (command injection) and its payloads can alter host state if a flaw exists.
- Unauthorised targets of any kind, and production hosts without snapshots/backups and an agreed abort path, because successful payloads execute commands.

## Installation and setup
Install Commix pinned and verify before any authorised run:

```bash
pipx install commix
commix --version
```

Agree scope, the exact in-scope URLs/parameters, test accounts, and stop conditions with the system owner before testing anything.

## Configuration and usage
Focused authorised test of one in-scope parameter (flags per pinned version):

```text
# AUTHORIZED target only, scope document referenced in the ticket
commix --url="https://staging.example.test/item?id=1" --batch
```

Confirm any reported execution manually with harmless proof in staging, and record the exact request, timestamp, and version with the assessment evidence.

## Limitations and trade-offs
- Focused, automatable command-injection detection with exploitation hints, at the cost of intrusive payloads that need scoped, snapshotted targets and manual confirmation.
- Detection depends on reachable parameters and observable side channels; filtered, blind-only, or non-web flows need manual testing beyond what Commix can conclude.

## Security and trust
- AUTHORIZED USE ONLY: test only systems you own or are contracted to assess, within written scope; Commix payloads attempt real command execution, so agree targets, test data, and stop conditions before running it.
- Keep reports and authenticated session material out of public tickets; they demonstrate command execution against a real system and are sensitive assessment evidence.

## Version notes
- Payload techniques and CLI flags are updated between releases; pin the version per engagement and note it with every reported finding.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Commix is released on GitHub under the GNU General Public License version 3 (LICENSE file in the official repository). | https://github.com/commixproject/commix | 2026-12-11 |
| `ev-002` | The official Commix repository describes an automated command-injection tester for web applications with CLI usage for testing in-scope parameters. | https://github.com/commixproject/commix | 2026-12-11 |

**Unknowns:** Exact latest stable Commix version was not pinned in this entry; check PyPI/GitHub releases before pinning. Technique coverage (blind/time/out-of-band options) and flags change between releases; verify CLI options for the pinned version before an engagement.
