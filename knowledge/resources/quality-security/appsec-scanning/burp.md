---
schema_version: "2.0.0"
id: "tech:burp"
record_revision: 2
kind: "developer_tool"
name: "Burp Suite"
aliases: ["burp-suite-professional", "burp-suite-community"]
summary: "Burp Suite is PortSwigger's web application security testing platform combining an intercepting proxy with scanner, intruder, repeater, and collaborator tools for authorised assessments."
primary_category: "quality-security"
subcategory: "appsec-scanning"
tags: ["security", "vulnerability-scanning", "browser-automation", "api-first", "ci-cd"]
maintainer:
  name: "PortSwigger"
  type: "company"
  url: "https://portswigger.net"
links:
  official_site: "https://portswigger.net/burp"
  documentation: "https://portswigger.net/burp/documentation"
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
  summary: "Proprietary commercial product (Professional/Enterprise) with a limited free Community edition; exact licence terms are PortSwigger's."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Usage
      price_usd_month: null
      summary: Burp Suite Professional quotation shows $499 per user per year (one user at a time); annual per-user licensing on official PortSwigger pages.
platforms: ["linux", "macos", "windows"]
languages: ["Java"]
software_status:
  state: "active"
  replaced_by: null
  note: "Intercepting proxy + Burp Scanner (Professional); extensions via BApp Store; DAST in CI via Burp Scanner/Enterprise where licensed."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2026.12.2"
  lts: null
  tracked_majors: [{"major": "2026", "status": "current", "released_at": null}]
fit:
  use_when:
    - statement: "An authorised web/API assessment needs manual proxy-driven testing plus automated scanning against staging/test targets."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Unauthorised targets, pure dependency SCA, or code-level SAST (Burp tests running apps, not source)."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Industry-standard manual + automated web testing depth, balanced against proprietary licensing cost and expert operation."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:owasp-zap"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare Burp Suite's commercial proxy/scanner with OWASP ZAP's open-source DAST."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:nmap"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Pair Burp web-app testing with Nmap host-service discovery in an authorised assessment."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:sqlmap"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Burp Suite manual testing can be paired with sqlmap for automated SQL injection detection in authorised assessments."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["outbound_network", "intercepting_proxy", "browser_configuration"]
  trust_notes: "Authorised-use only: use Burp only against systems you own or are contracted to test; its CA/proxy and extensions must be managed carefully."
evidence:
  - id: "ev-001"
    claim: "Burp Suite is a proprietary commercial product of PortSwigger (Community edition is free but limited); no SPDX licence applies."
    source_url: "https://portswigger.net/burp"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Burp documentation describes the intercepting proxy, Scanner, Intruder, Repeater, and extensions for web security testing."
    source_url: "https://portswigger.net/burp/documentation"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "Latest stable version 2026.12.2 confirmed via Official PortSwigger Burp Suite releases page: 2026.12.2 fixes a bug in 2026.12.1, listed after it as newest. (accessed 2026-12-12)."
    source_url: https://portswigger.net/burp/releases
    source_tier: tier1_official_primary
    version_scope: "2026.12.2"
    observed_at: '2026-12-12'
  - id: "ev-004"
    claim: "PortSwigger presents Burp Suite as its web security testing product on its official Burp page."
    source_url: "https://portswigger.net/burp"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:burp: pricing.tiers (source: https://portswigger.net/pricing).'
    source_url: https://portswigger.net/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact current Burp Suite edition pricing/licence terms were not pinned here; confirm with PortSwigger before procurement."
  - "Burp/proxy CA handling and extension trust must be reviewed per engagement."
spec:
  interface: "gui"
  install_methods: ["binary_release", "enterprise_scanner"]
  primary_workflows: ["web_app_scanning", "intercepting_proxy", "manual_pentest", "dast"]
  config_files: ["Burp project/user options"]
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: false
---

# Burp Suite

## Overview
Burp Suite is PortSwigger's integrated platform for web application security testing. Its intercepting proxy lets testers view and modify HTTP requests between browser/clients and servers, while tools such as Scanner, Intruder, Repeater, Sequencer, and Decoder support automated and manual testing of authorised applications.

## When to use
- Professional web/API penetration tests with manual proxy workflows plus automated crawling/scanning.
- CI/staging DAST gates where a licensed Burp Scanner/Enterprise deployment is available.

## When to avoid
- Any target without written authorisation and agreed scope.
- Source-code SAST or dependency-vulnerability scanning; Burp tests running applications.

## Installation and setup
Download the PortSwigger installer for your edition/OS and configure your browser/client proxy:

```bash
# Download from https://portswigger.net/burp/download
# Linux example (adjust to your edition):
./BurpSuiteCommunity --help
```

## Configuration and usage
Typical manual workflow against an authorised staging target:

```
# 1. Set browser/client proxy to Burp listener (127.0.0.1:8080)
# 2. Install Burp CA in the test browser profile only
# 3. Intercept -> Repeater/Intruder -> Scanner review
```

Use Burp's project options to scope target, crawl, and scan policy before active testing.

## Limitations and trade-offs
- Effective use needs trained testers; raw scanner output still requires manual validation.
- Licensing (per-user/professional vs enterprise) materially affects CI automation options.

## Security and trust
- Authorised-use only, within written scope; active scanning can disrupt fragile apps.
- Treat the Burp CA and extensions as powerful trusted code/config; never install its CA in production user browsers.

## Version notes
- Burp editions and Scanner checks update frequently; pin editions in engagements and update extensions deliberately.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Burp Suite is a proprietary commercial product of PortSwigger (Community edition is free but limited); no SPDX licence applies. | https://portswigger.net/burp | 2026-12-11 |
| `ev-002` | Official Burp documentation describes the intercepting proxy, Scanner, Intruder, Repeater, and extensions for web security testing. | https://portswigger.net/burp/documentation | 2026-12-11 |

**Unknowns:** Exact current Burp Suite edition pricing/licence terms were not pinned here; confirm with PortSwigger before procurement. Burp/proxy CA handling and extension trust must be reviewed per engagement.
