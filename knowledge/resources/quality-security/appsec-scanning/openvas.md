---
schema_version: "2.0.0"
id: "tech:openvas"
record_revision: 2
kind: "developer_tool"
name: "OpenVAS (Greenbone)"
aliases: ["greenbone-openvas"]
summary: "OpenVAS is Greenbone's open-source vulnerability scanner (Greenbone Vulnerability Manager) that runs authenticated/unauthenticated network scans against NVT feeds from a web UI."
primary_category: "quality-security"
subcategory: "appsec-scanning"
tags: ["open-source", "security", "vulnerability-scanning", "self-hosted", "local-first", "containers"]
maintainer:
  name: "Greenbone"
  type: "company"
  url: "https://www.greenbone.net"
external_ids:
  github_repo: "greenbone/openvas-scanner"
links:
  official_site: "https://www.openvas.org"
  documentation: "https://greenbone.github.io/docs/latest/background.html"
  repository: "https://github.com/greenbone/openvas-scanner"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/greenbone/openvas-scanner/security/advisories"
license:
  spdx: "GPL-2.0"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "free"
  summary: "Open-source community scanner from Greenbone; enterprise feeds/appliances are separate, and no SPDX licence is pinned here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["C", "Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "GVM stack: openvas-scanner + manager + web interface (GSA); scans run against Network Vulnerability Tests (NVT) feeds, self-hosted by the operator."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "23.53.1"
  lts: null
  tracked_majors:
    - major: '5'
      status: eol
      released_at: '2018-03-07'
    - major: '6'
      status: eol
      released_at: '2019-04-05'
      snapshot_path: "knowledge/versions/tech-openvas/6.md"
      migration_url: "https://api.github.com/repos/greenbone/openvas-scanner/releases?per_page=100&page=1"
    - major: '7'
      status: eol
      released_at: '2019-10-11'
      snapshot_path: "knowledge/versions/tech-openvas/7.md"
      migration_url: "https://api.github.com/repos/greenbone/openvas-scanner/releases?per_page=100&page=1"
    - major: '20'
      status: eol
      released_at: '2020-08-11'
      snapshot_path: "knowledge/versions/tech-openvas/20.md"
      migration_url: "https://api.github.com/repos/greenbone/openvas-scanner/releases?per_page=100&page=1"
    - major: '21'
      status: eol
      released_at: '2021-04-15'
      snapshot_path: "knowledge/versions/tech-openvas/21.md"
      migration_url: "https://api.github.com/repos/greenbone/openvas-scanner/releases?per_page=100&page=1"
    - major: '22'
      status: unknown
      released_at: '2022-07-18'
    - major: '23'
      status: current
      released_at: '2024-03-13'
fit:
  use_when:
    - statement: "Self-hosted vulnerability assessment of owned estates where a commercial scanner's cost/model does not fit."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Any target without written authorisation; active scanning is intrusive and can crash fragile services."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Coverage depends on NVT feed freshness/tier; community feeds can lag enterprise signature depth."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:nessus"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare OpenVAS/GVM self-hosted scanning with Tenable Nessus agent/feed models for vulnerability assessment."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:nmap"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Use Nmap for scoped discovery/service enumeration feeding authorised OpenVAS scan targets."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:owasp-zap"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "OpenVAS scans hosts and services for vulnerabilities while OWASP ZAP focuses on finding web application attacks."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["outbound_network", "scan_target_access", "local_code_execution"]
  trust_notes: "AUTHORIZED USE ONLY: run OpenVAS only against systems you own or are contracted to assess, within written scope; active scans can disrupt fragile targets."
evidence:
  - id: "ev-001"
    claim: "OpenVAS is Greenbone's open-source vulnerability scanner published on GitHub; no SPDX licence is pinned for it here."
    source_url: "https://github.com/greenbone/openvas-scanner"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official OpenVAS/Greenbone pages describe the scanner, GVM components, NVT feeds, and community/enterprise offerings."
    source_url: "https://www.openvas.org"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official greenbone/openvas-scanner release v23.53.1 confirms OpenVAS version 23.53.1."
    source_url: "https://github.com/greenbone/openvas-scanner/releases/tag/v23.53.1"
    source_tier: "tier1_official_primary"
    version_scope: "23.53.1"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official greenbone/openvas-scanner releases page publishes the 23.x release history used for tracked majors."
    source_url: "https://github.com/greenbone/openvas-scanner/releases"
    source_tier: "tier1_official_primary"
    version_scope: "23.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official greenbone/openvas-scanner releases page lists versioned OpenVAS releases."
    source_url: "https://github.com/greenbone/openvas-scanner/releases"
    source_tier: "tier1_official_primary"
    version_scope: "23.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable OpenVAS/GVM component versions were not pinned in this entry; check Greenbone releases before pinning."
  - "Licence terms vary across GVM components/feeds and were not pinned here; verify per component."
  - "Feed freshness/licence tier (community vs enterprise) affects coverage; confirm before relying on scan depth."
spec:
  interface: "daemon"
  install_methods: ["package_installer", "docker", "source_build"]
  primary_workflows: ["vulnerability_scanning", "network_vulnerability_assessment", "compliance_scan_reporting"]
  config_files: ["/etc/greenbone", "GVM configuration"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# OpenVAS (Greenbone)

## Overview
OpenVAS (now within Greenbone Vulnerability Manager, GVM) is a self-hosted vulnerability scanner. The scanner component executes Network Vulnerability Tests (NVTs) against target hosts — unauthenticated network probes and authenticated checks where credentials are supplied — while the manager/web UI schedules scans, stores reports, and tracks remediation, all operated by the owner inside their own estate.

## When to use
- Self-hosted vulnerability assessment of owned estates where a commercial scanner's cost/model does not fit.
- Compliance-driven recurring network scans with report archiving in a controlled GVM deployment.

## When to avoid
- Any target without written authorisation; active scanning is intrusive and can crash fragile services.
- SAST/DAST code questions or container-image gates; use code/image scanners for those layers.

## Installation and setup
Deploy the pinned GVM/OpenVAS stack (container or package route) and feed it before first scan:

```bash
# Container route (pin the exact GVM image tags for your deployment)
docker compose up -d
# Verify scanner/manager/web components are healthy before creating targets
```

Never expose the GVM web UI publicly; restrict it to management networks/VPN.

Greenbone's documentation for the pinned GVM release is authoritative for component ordering and port requirements.

## Configuration and usage
Create a target and scan task only for in-scope assets:

```text
Target: staging network segment (authorised scope document #123)
Scan config: Full and fast (tuned per GVM docs for the pinned version)
Credentials: none (unauthenticated) or vault-stored scoped accounts
Schedule: maintenance window, rate-limited, abort owner assigned
```

Triage reports by CVSS/reachability, validate criticals manually in a lab, and record scan configs/feed versions with each report for reproducibility.

## Limitations and trade-offs
- Coverage depends on NVT feed freshness/tier; community feeds can lag enterprise signature depth.
- Authenticated scans require privileged credentials whose compromise would be critical; vault and rotate them.

## Security and trust
- AUTHORIZED USE ONLY, within written scope: OpenVAS actively probes targets and must never be pointed at unauthorised systems.
- Protect the GVM host, feeds, credentials, and reports like a privileged security operations system.

## Version notes
- Scanner, manager, and feed versions move independently; pin all three per deployment and re-validate scan configs after upgrades.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | OpenVAS is Greenbone's open-source vulnerability scanner published on GitHub; no SPDX licence is pinned for it here. | https://github.com/greenbone/openvas-scanner | 2026-12-11 |
| `ev-002` | Official OpenVAS/Greenbone pages describe the scanner, GVM components, NVT feeds, and community/enterprise offerings. | https://www.openvas.org | 2026-12-11 |

**Unknowns:** Exact latest stable OpenVAS/GVM component versions were not pinned in this entry; check Greenbone releases before pinning. Licence terms vary across GVM components/feeds and were not pinned here; verify per component. Feed freshness/licence tier (community vs enterprise) affects coverage; confirm before relying on scan depth.
