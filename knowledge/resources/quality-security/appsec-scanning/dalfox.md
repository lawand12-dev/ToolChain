---
schema_version: "2.0.0"
id: "tech:dalfox"
record_revision: 2
kind: "developer_tool"
name: "Dalfox"
aliases: ["dalfox-xss"]
summary: "Dalfox is an open-source XSS vulnerability scanner and analyser for web applications that crawls parameters, injects payloads, and reports reflected/stored/DOM XSS candidates."
primary_category: "quality-security"
subcategory: "appsec-scanning"
tags: ["open-source", "security", "vulnerability-scanning", "cli-first", "local-first"]
maintainer: {"name": "Dalfox contributors", "type": "community", "url": "https://github.com/hahwul/dalfox"}
external_ids:
  github_repo: "hahwul/dalfox"
links:
  official_site: null
  documentation: "https://github.com/hahwul/dalfox/blob/HEAD/README.md"
  repository: "https://github.com/hahwul/dalfox"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/hahwul/dalfox/security/advisories"
license: {"spdx": "MIT", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "MIT-licensed open-source XSS scanner distributed as binaries and via Go module tooling.", "status": "verified", "evidence_ids": ["ev-001", "ev-002"]}
platforms: ["linux", "macos", "windows"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Parameter analysis, payload generation/custom payloads, DOM-XSS and stored-XSS modes, and headless verification options in the pinned version."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.3.0"
  lts: null
  tracked_majors:
    - major: '1'
      status: eol
      released_at: '2020-05-03'
    - major: '2'
      status: current
      released_at: '2020-08-09'
    - major: '3'
      status: current
      released_at: '2026-05-25'
fit:
  use_when:
    - statement: "Authorised DAST/XSS testing of staging web apps where reflected parameter handling needs systematic payload testing."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Any target without written authorisation; injection scanners actively attack the application and can corrupt data or trigger defences."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Deep XSS-focused analysis beyond generic scanners, at the cost of noisy active traffic that production/WAF owners must pre-approve."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:owasp-zap", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Compare Dalfox's XSS-specialised scanning with OWASP ZAP's broader proxy/DAST platform for web testing.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:nmap", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Use Nmap for scoped discovery of authorised hosts/ports before pointing Dalfox at in-scope web endpoints.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:nuclei", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both are automated security scanners; Dalfox focuses on XSS detection and parameter analysis while Nuclei runs template-based checks for many vulnerability types.", "status": "conditional", "evidence_ids": ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "Go"
  openssf_scorecard: null
  permissions_required: ["outbound_network", "scan_target_access"]
  trust_notes: "AUTHORIZED USE ONLY: run Dalfox only against systems you own or are contracted to assess, within written scope, against staging data wherever possible."
evidence:
  - {"id": "ev-001", "claim": "Dalfox is released on GitHub under the MIT license.", "source_url": "https://github.com/hahwul/dalfox", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official Dalfox documentation/repository describes XSS scanning modes, parameters analysis, and usage.", "source_url": "https://github.com/hahwul/dalfox", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Official hahwul/dalfox release v3.3.0 confirms Dalfox version 3.3.0.", "source_url": "https://github.com/hahwul/dalfox/releases/tag/v3.3.0", "source_tier": "tier1_official_primary", "version_scope": "3.3.0", "observed_at": "2026-12-15"}
  - id: "ev-004"
    claim: "Official hahwul/dalfox releases page publishes the 3.x release history used for tracked majors."
    source_url: "https://github.com/hahwul/dalfox/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official hahwul/dalfox LICENSE.txt file states MIT License terms for Dalfox."
    source_url: "https://raw.githubusercontent.com/hahwul/dalfox/HEAD/LICENSE.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official hahwul/dalfox README describes Dalfox as an open-source tool focused on automation for scanning for XSS flaws and analysing parameters."
    source_url: "https://raw.githubusercontent.com/hahwul/dalfox/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable Dalfox version was not pinned in this entry; check GitHub releases before pinning."
  - "Payload sets, DOM-XSS coverage, and flags vary by major; verify modes for the pinned version."
spec:
  interface: "cli"
  install_methods: ["go_install", "binary_release", "docker"]
  primary_workflows: ["xss_scanning", "web_app_scanning"]
  ci_integration: false
  offline_capable: false
  lsp_or_ide_support: false
---

# Dalfox

## Overview
Dalfox is a Go-based XSS scanner/analyser. It crawls or accepts URLs and parameters, analyses reflection contexts, generates and injects payloads (including custom payload lists and DOM/stored-XSS flows per version), and reports candidate XSS issues with request evidence for manual confirmation in a browser.

## When to use
- Authorised DAST/XSS testing of staging web apps where reflected parameter handling needs systematic payload testing.
- Authorised penetration-test/CI DAST runs focused on XSS in search, profile, comment, and parameterised endpoints.

## When to avoid
- Any target without written authorisation; injection scanners actively attack the application and can corrupt data or trigger defences.
- Unauthorised targets, production data stores where injected payloads would persist, and code-level SAST questions (use a code scanner).

## Installation and setup
Install Dalfox pinned and verify it before any authorised run:

```bash
go install github.com/hahwul/dalfox/v2@latest
dalfox version
```

Use a pinned release in engagements (replace latest), scan from an identified host with a contacts/abuse note in scope, and rate-limit output.

## Configuration and usage
Run against an in-scope staging endpoint (flags per pinned version docs):

```text
# AUTHORIZED staging target only, scope document referenced in the ticket
dalfox url https://staging.example.test/search?q=dalfox-probe
# Add custom payloads/headers/cookies only from authorised test accounts
```

Confirm every candidate manually in a browser with a throwaway account; Dalfox reports candidates, not proven exploitable vulnerabilities.

## Limitations and trade-offs
- Deep XSS-focused analysis beyond generic scanners, at the cost of noisy active traffic that production/WAF owners must pre-approve.
- Active payload traffic can pollute analytics, trigger WAF blocks, and store payloads in staging databases that must be cleaned afterwards.

## Security and trust
- AUTHORIZED USE ONLY: run Dalfox only against systems you own or are contracted to assess, within written scope, against staging data wherever possible.
- AUTHORIZED USE ONLY, within written scope: injected payloads are attacks by design and must never be sent to unauthorised systems.

## Version notes
- Dalfox payloads and modes evolve between releases; pin the version per engagement and re-check flag names before each authorised run.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Dalfox is released on GitHub under the MIT license. | https://github.com/hahwul/dalfox | 2026-12-11 |
| `ev-002` | Official Dalfox documentation/repository describes XSS scanning modes, parameters analysis, and usage. | https://github.com/hahwul/dalfox | 2026-12-11 |

**Unknowns:** Exact latest stable Dalfox version was not pinned in this entry; check GitHub releases before pinning. Payload sets, DOM-XSS coverage, and flags vary by major; verify modes for the pinned version.
