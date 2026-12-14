---
schema_version: "2.0.0"
id: "tech:nessus"
record_revision: 1
kind: "developer_tool"
name: "Nessus"
aliases: ["tenable-nessus"]
summary: "Nessus by Tenable is a vulnerability-assessment scanner that audits hosts, networks, and cloud workloads for vulnerabilities, misconfigurations, and compliance issues."
primary_category: "quality-security"
subcategory: "appsec-scanning"
tags: ["security", "vulnerability-scanning", "managed-saas", "local-first", "cross-platform"]
maintainer:
  name: "Tenable"
  type: "company"
  url: "https://www.tenable.com"
links:
  official_site: "https://www.tenable.com/products/nessus"
  documentation: "https://docs.tenable.com/nessus/latest/Content/Home.htm"
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "paid"
  summary: "Proprietary commercial product with a limited Nessus Essentials free tier; exact licence/size terms are Tenable's."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Tenable One Foundation
      price_usd_month: null
      summary: Request a quote; no fixed monthly price, billing basis, or limits shown. Unified visibility across the attack surface.
    - name: Tenable One Advanced
      price_usd_month: null
      summary: Request a quote; no fixed monthly price, billing basis, or limits shown. Builds on unified visibility with business context and attack path analysis.
platforms: ["linux", "macos", "windows"]
languages: []
software_status:
  state: "active"
  replaced_by: null
  note: "Credentialed/uncredentialed scans with plugin feed; Tenable.io hosts managed scanning, Nessus Agent/scanner runs on-prem."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: 10.12.7
  lts: null
  tracked_majors: []
fit:
  use_when:
    - statement: "A security team needs scheduled credentialed vulnerability and compliance audits across authorised internal/external assets."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Unauthorised scanning, web-app-only manual pentesting (Burp/ZAP fits better), or source/dependency scanning."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Deep audited plugin/feed coverage and compliance templates, balanced against proprietary licensing and scan-window operations."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:nmap"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare Nessus credentialed vulnerability auditing with Nmap discovery/NSE checks."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:owasp-zap"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare Nessus infrastructure/host auditing with ZAP web-application DAST."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["outbound_network", "credentialed_scan_access", "scan_target_access"]
  trust_notes: "Authorised-use only: credentialed scans hold powerful secrets; scan only owned/contracted scope and protect scan credentials/feed access."
evidence:
  - id: "ev-001"
    claim: "Nessus is a proprietary commercial product of Tenable; no SPDX licence applies."
    source_url: "https://www.tenable.com/products/nessus"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Tenable Nessus documentation describes vulnerability/compliance scans, credentials, and plugin feeds."
    source_url: "https://docs.tenable.com/nessus/latest/Content/Home.htm"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:nessus: license.spdx (source: https://www.tenable.com/products/nessus).'
    source_url: https://www.tenable.com/products/nessus
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:nessus: pricing.tiers (source: https://www.tenable.com/products/tenable-one/pricing).'
    source_url: https://www.tenable.com/products/tenable-one/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:nessus: versions.latest_stable (source: https://docs.tenable.com/release-notes/Content/nessus/2026.htm).'
    source_url: https://docs.tenable.com/release-notes/Content/nessus/2026.htm
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact current Nessus edition pricing and IP-size limits were not pinned here; confirm with Tenable."
  - "Scan credentials and policy templates must be reviewed per environment; not pinned here."
spec:
  interface: "browser"
  install_methods: ["binary_release", "docker"]
  primary_workflows: ["vulnerability_scanning", "compliance_audit", "credentialed_scanning"]
  config_files: ["scan policies", "credentials"]
  ci_integration: false
  offline_capable: false
  lsp_or_ide_support: false
---

# Nessus

## Overview
Nessus is Tenable's vulnerability-assessment scanner. It audits authorised hosts and networks using a large plugin feed, supporting unauthenticated and credentialed scans for vulnerabilities, patch/misconfiguration issues, and compliance benchmarks, delivered as on-premises Nessus scanners/agents or the hosted Tenable.io service.

## When to use
- Scheduled internal/external vulnerability management with credentialed Windows/Linux/cloud-host audits.
- Compliance auditing against CIS/DISAs-style benchmark policies in regulated estates.

## When to avoid
- Targets without written authorisation or an agreed scan window.
- Manual web-application exploitation testing; use Burp/ZAP for that craft.

## Installation and setup
Install a licensed Nessus scanner (or agent) from Tenable and activate the plugin feed:

```bash
# Download from https://www.tenable.com/downloads/nessus
# Then register licence/feed and create scan policies in the web UI/API
```

## Configuration and usage
Create a credentialed scan policy scoped to authorised assets:

```
# Policy: Basic Network Scan / Advanced Scan
# Credentials: scoped service accounts per OS family
# Schedule within agreed window; export results to ticketing
```

Tune plugin families and compliance templates per asset criticality; validate credential success in scan results.

## Limitations and trade-offs
- Credentialed scans are powerful and intrusive; bad scope/credentials can lock accounts or miss assets silently.
- Results need ownership/triage SLAs or findings rot between scan cycles.

## Security and trust
- Authorised-use only within agreed scope and window.
- Protect scan service accounts and feed licences; rotate credentials and scope them to scanning hosts.

## Version notes
- Plugin feed and product versions update continuously; re-baseline after major scanner upgrades and review policy templates.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Nessus is a proprietary commercial product of Tenable; no SPDX licence applies. | https://www.tenable.com/products/nessus | 2026-12-11 |
| `ev-002` | Official Tenable Nessus documentation describes vulnerability/compliance scans, credentials, and plugin feeds. | https://docs.tenable.com/nessus/latest/Content/Home.htm | 2026-12-11 |

**Unknowns:** Exact current Nessus edition pricing and IP-size limits were not pinned here; confirm with Tenable. Scan credentials and policy templates must be reviewed per environment; not pinned here.
