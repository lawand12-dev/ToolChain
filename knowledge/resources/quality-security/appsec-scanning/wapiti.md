---
schema_version: "2.0.0"
id: "tech:wapiti"
record_revision: 2
kind: "developer_tool"
name: "Wapiti"
aliases: []
summary: "Wapiti is an open-source Python DAST scanner that audits web applications for vulnerabilities such as XSS, SQL and XPath injection, file inclusion, command execution, and XXE."
primary_category: "quality-security"
subcategory: "appsec-scanning"
tags: ["open-source", "python", "security", "vulnerability-scanning", "cli-first", "local-first", "gpl"]
maintainer: {name: "Wapiti contributors", type: "community", url: "https://github.com/wapiti-scanner/wapiti"}
external_ids:
  github_repo: "wapiti-scanner/wapiti"
links:
  official_site: "https://wapiti-scanner.github.io/"
  documentation: "https://github.com/wapiti-scanner/wapiti/wiki/Basic-usage"
  repository: "https://github.com/wapiti-scanner/wapiti"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/wapiti-scanner/wapiti/security/advisories"
license: {spdx: "GPL-2.0-only", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "GPL-2.0 open-source Python DAST scanner distributed via PyPI, pipx, and Docker.", status: "verified", evidence_ids: ["ev-001", "ev-002"]}
platforms: ["linux", "macos", "windows"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Black-box web audit scanner: crawls the target application and fires attack payloads at discovered pages, parameters, and forms, reporting candidate vulnerabilities."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.3.7"
  lts: null
  tracked_majors:
    - major: '3'
      status: current
      released_at: "2022-02-06"
fit:
  use_when:
    - statement: "Authorised DAST audits of web applications you own or are contracted to assess, including staging environments, looking for injection and file-inclusion flaws."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Any target without written authorisation, and source-level questions: Wapiti tests the running application and says nothing about code it cannot reach through the UI."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Free black-box coverage of classic web flaws without instrumenting the app, at the cost of crawl-bound coverage and noisy, slow scans that need manual triage."
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: "tech:owasp-zap", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "Compare Wapiti's scripted black-box DAST scans with OWASP ZAP's proxy-based active scanning for authorised assessments.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:nuclei", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "Results are complementary: Wapiti probes application inputs while template-based checks such as Nuclei probe known exposure patterns, only within the same written scope.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:sqlmap", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "Wapiti audits web applications for injection flaws while SQLMap automates SQL injection checks within an authorised assessment scope.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["outbound_network", "scan_target_access"]
  trust_notes: "AUTHORIZED USE ONLY: scan only systems you own or are contracted to assess, within written scope; Wapiti sends real attack payloads, so agree the target, accounts, and stop conditions before running it."
evidence:
  - {id: "ev-001", claim: "Wapiti is released under the GNU General Public License version 2 (official site and LICENSE file in the official repository).", source_url: "https://wapiti-scanner.github.io/", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Wapiti documentation describes it as a free and open-source web application vulnerability scanner (DAST) auditing for flaws including XSS, SQL/XPath injection, file inclusion, command execution, and XXE.", source_url: "https://wapiti-scanner.github.io/", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"Official wapiti-scanner/wapiti release 3.3.7 confirms latest stable version 3.3.7.","source_url":"https://github.com/wapiti-scanner/wapiti/releases/tag/3.3.7","source_tier":"tier1_official_primary","version_scope":"3.3.7","observed_at":"2026-12-15"}
  - id: ev-004
    claim: 'Official wapiti-scanner/wapiti releases page publishes the 3.x release history used for tracked majors.'
    source_url: https://github.com/wapiti-scanner/wapiti/releases
    source_tier: tier1_official_primary
    version_scope: 3.x
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable Wapiti version was not pinned in this entry; check PyPI/GitHub releases before pinning."
  - "Attack-module coverage, crawl behaviour, and CLI flags change between releases; verify options for the pinned version before an engagement."
spec:
  interface: "cli"
  install_methods: ["pip", "pipx", "docker"]
  primary_workflows: ["web_vulnerability_scanning", "dast_audit"]
  ci_integration: null
  offline_capable: false
  lsp_or_ide_support: false
---

# Wapiti

## Overview
Wapiti is a free and open-source web application vulnerability scanner (DAST) written in Python. It crawls a running web application, discovers pages, parameters, and forms, then sends attack payloads to test for vulnerabilities such as cross-site scripting, SQL and XPath injection, file inclusion, command execution, and XML external entity injection, reporting candidate findings for manual confirmation.

## When to use
- Authorised DAST audits of web applications you own or are contracted to assess, including staging environments, looking for injection and file-inclusion flaws.
- Pre-deployment and periodic black-box checks of staging/production-like applications where source instrumentation is unavailable.

## When to avoid
- Any target without written authorisation, and source-level questions: Wapiti tests the running application and says nothing about code it cannot reach through the UI.
- Unauthorised targets of any kind, and production systems where aggressive payloads could corrupt data or trigger lockouts without agreed test accounts and stop conditions.

## Installation and setup
Install Wapiti pinned and verify before any authorised run:

```bash
pipx install wapiti
wapiti --version
```

Agree scope, test accounts, data handling, and stop conditions with the system owner before scanning anything.

## Configuration and usage
Basic authorised audit of one in-scope staging application (flags per pinned version):

```text
# AUTHORIZED target only, scope document referenced in the ticket
wapiti https://staging.example.test
```

Triage every reported finding manually against the target application; scanner output is a candidate list, not proof of exploitable vulnerabilities.

## Limitations and trade-offs
- Free black-box coverage of classic web flaws without instrumenting the app, at the cost of crawl-bound coverage and noisy, slow scans that need manual triage.
- Coverage depends on what the crawl can reach (authenticated flows, JavaScript-heavy apps, and API-only surfaces need extra setup), and payloads can be disruptive, so scheduling and test data matter.

## Security and trust
- AUTHORIZED USE ONLY: scan only systems you own or are contracted to assess, within written scope; Wapiti sends real attack payloads, so agree the target, accounts, and stop conditions before running it.
- Keep scan reports, session cookies, and target credentials out of public tickets; they describe live vulnerabilities in a real system and are sensitive assessment evidence.

## Version notes
- Attack modules and crawl behaviour are updated between releases; pin the version per engagement and record it with the report so findings are reproducible.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Wapiti is released under the GNU General Public License version 2 (official site and LICENSE file in the official repository). | https://wapiti-scanner.github.io/ | 2026-12-11 |
| `ev-002` | Official Wapiti documentation describes it as a free and open-source web application vulnerability scanner (DAST) auditing for flaws including XSS, SQL/XPath injection, file inclusion, command execution, and XXE. | https://wapiti-scanner.github.io/ | 2026-12-11 |

**Unknowns:** Exact latest stable Wapiti version was not pinned in this entry; check PyPI/GitHub releases before pinning. Attack-module coverage, crawl behaviour, and CLI flags change between releases; verify options for the pinned version before an engagement.
