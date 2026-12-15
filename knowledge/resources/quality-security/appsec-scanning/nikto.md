---
schema_version: "2.0.0"
id: "tech:nikto"
record_revision: 2
kind: "developer_tool"
name: "Nikto"
aliases: ["nikto2"]
summary: "Nikto is an open-source web server scanner that checks for dangerous files, outdated software, server misconfigurations, and other security issues on web servers."
primary_category: "quality-security"
subcategory: "appsec-scanning"
tags: ["open-source", "security", "vulnerability-scanning", "cli-first", "gpl", "local-first"]
maintainer:
  name: "Nikto Contributors"
  type: "community"
external_ids:
  github_repo: "sullo/nikto"
links:
  official_site: null
  documentation: "https://github.com/sullo/nikto/blob/master/README.md"
  repository: "https://github.com/sullo/nikto"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/sullo/nikto/security/advisories"
license:
  spdx: "GPL-2.0-only"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "GPL-2.0 open-source web server scanner."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Perl"]
software_status:
  state: "active"
  replaced_by: null
  note: "Thousands of checks against a server's web root and configuration, with tuning/outfile options for assessments."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.6.1"
  lts: null
  tracked_majors:
    - major: '2'
      status: current
      released_at: "2023-12-03"
fit:
  use_when:
    - statement: "An authorised assessor needs a quick web-server misconfiguration sweep (dangerous files, outdated components) on staging or owned hosts."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Unauthorised scanning of third-party sites, or modern appsec programmes needing authenticated DAST/SAST depth."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Fast, broad server-side checks from one Perl script, balanced against noisy legacy checks and false positives to triage."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:nuclei"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare Nikto web-server checks with Nuclei template-based vulnerability scanning."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:owasp-zap"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Nikto and ZAP both scan web servers for security issues; ZAP adds an intercepting proxy and interactive testing."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-005"]
  - target_id: "tech:burp"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Burp Suite and ZAP are both web security testing proxies with scanning capabilities."
    status: "conditional"
    evidence_ids: ["ev-005", "ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["outbound_network"]
  trust_notes: "Authorized-use only: use Nikto only against systems you own or have written permission to test; probing can look like an attack and may violate law/policy."
evidence:
  - id: "ev-001"
    claim: "Nikto is released on GitHub under the GPL-2.0 license."
    source_url: "https://github.com/sullo/nikto"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "The Nikto repository documentation describes running Nikto against web servers to check for dangerous files and misconfigurations."
    source_url: "https://github.com/sullo/nikto/blob/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official sullo/nikto release 2.6.1 confirms latest stable version 2.6.1 published 2026-07-31."
    source_url: https://github.com/sullo/nikto/releases/tag/2.6.1
    source_tier: "tier1_official_primary"
    version_scope: "2.6.1"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official sullo/nikto releases publish the 2.x release history used for tracked majors."
    source_url: https://github.com/sullo/nikto/releases
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official OWASP ZAP documentation describes ZAP as a web application security scanner and proxy."
    source_url: https://www.zaproxy.org/docs/
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official PortSwigger Burp documentation describes Burp Suite as a web security testing toolkit."
    source_url: https://portswigger.net/burp/documentation
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-15"
unknowns:
  - "Nikto's check database updates over time; pin versions for comparable assessment results."
spec:
  interface: "cli"
  install_methods: ["git_clone", "apt"]
  primary_workflows: ["web_server_scanning", "vulnerability_checks", "misconfiguration_detection"]
  config_files: []
  ci_integration: false
  offline_capable: false
  lsp_or_ide_support: false
---

# Nikto

## Overview
Nikto is a web server scanner written in Perl that performs thousands of checks: dangerous files and CGIs, outdated server/application versions, misconfigurations, and header issues. It produces a report of potential problems for manual follow-up rather than a proof of exploitability.

## When to use
- Quick authorised sweeps of staging/lab web servers before deeper DAST or penetration testing.
- Verifying basic server hygiene (sample files, directory listing, version banners) after hardening.

## When to avoid
- Any host without written authorisation, or fragile production systems sensitive to request volume.
- Replacing modern DAST/SAST: validate Nikto findings manually before acting.

## Installation and setup
Install Nikto from its official repository (or your distro package):

```bash
git clone https://github.com/sullo/nikto.git
perl nikto/program/nikto.pl -Version
```

## Configuration and usage
Scan an authorised host and save results for follow-up:

```
perl nikto/program/nikto.pl -h https://<authorized-host> -o nikto-report.html -Format html
```

Tune with `-useragent`, `-evasion`, or host exclusions per your authorised rules of engagement.

## Limitations and trade-offs
- Legacy checks generate false positives on modern stacks; triage before creating tickets.
- High request counts can look like an attack; agree scope/rate limits with the system owner first.

## Security and trust
- Authorized-use only: scan only web servers you own or have written permission to test, at agreed rates.
- Reports list exposures in detail; store them as sensitive assessment artifacts, not public issues.

## Version notes
- Nikto releases/check databases evolve slowly; pin the clone revision used for an assessment and record it in the report.
- `latest_stable` is pinned to 2.6.1 from the official sullo/nikto release tag.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Nikto is released on GitHub under the GPL-2.0 license. | https://github.com/sullo/nikto | 2026-12-11 |
| `ev-002` | The Nikto repository documentation describes running Nikto against web servers to check for dangerous files and misconfigurations. | https://github.com/sullo/nikto/blob/master/README.md | 2026-12-11 |

**Unknowns:** Nikto's check database updates over time; pin versions for comparable assessment results.
