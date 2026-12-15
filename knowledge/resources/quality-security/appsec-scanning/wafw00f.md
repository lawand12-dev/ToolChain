---
schema_version: "2.0.0"
id: "tech:wafw00f"
record_revision: 2
kind: "developer_tool"
name: "WAFW00F"
aliases: []
summary: "WAFW00F is a Python web application firewall fingerprinting tool that probes a site's responses to identify which WAF product protects it."
primary_category: "quality-security"
subcategory: "appsec-scanning"
tags: ["open-source", "security", "cli-first", "local-first"]
maintainer: {name: "WAFW00F contributors", type: "community", url: "https://github.com/EnableSecurity/wafw00f"}
external_ids:
  github_repo: "EnableSecurity/wafw00f"
links:
  official_site: null
  documentation: "https://github.com/EnableSecurity/wafw00f/blob/HEAD/README.md"
  repository: "https://github.com/EnableSecurity/wafw00f"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/EnableSecurity/wafw00f/security/advisories"
license: {spdx: "BSD-3-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-3-Clause open-source Python fingerprinting tool distributed via PyPI and Docker.", status: "verified", evidence_ids: ["ev-001", "ev-002"]}
platforms: ["linux", "macos", "windows"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Sends crafted probe requests and matches response headers/behaviour against known WAF signatures; results are fingerprints to confirm, not proof of coverage."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.4.2"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2014-05-15"
    - major: '1'
      status: unknown
      released_at: "2019-05-01"
    - major: '2'
      status: current
      released_at: "2019-12-13"
fit:
  use_when:
    - statement: "Authorised security assessments and architecture reviews needing to identify which WAF product/fronting service protects an in-scope hostname."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Any host without written authorisation, and vulnerability conclusions: identifying a WAF says nothing about whether its ruleset is configured correctly."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Fast, targeted WAF identification from response fingerprints, at the cost of signature-bound coverage and probes that security teams will see and may block."
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: "tech:whatweb", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "Compare WAFW00F's WAF-focused fingerprinting with WhatWeb's broader technology fingerprinting for authorised reconnaissance.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:nuclei", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "After authorised WAF identification, run template-based vulnerability checks (for example Nuclei) only within the same written scope.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:owasp-zap", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "Both support authorised web security assessments; WAFW00F fingerprints WAF products while OWASP ZAP provides proxy-based active scanning.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["outbound_network", "scan_target_access"]
  trust_notes: "AUTHORIZED USE ONLY: fingerprint only systems you own or are contracted to assess, within written scope; probe requests are logged like attacks by many WAFs."
evidence:
  - {id: "ev-001", claim: "WAFW00F is released on GitHub under the BSD 3-clause license (LICENSE file in the official repository).", source_url: "https://github.com/EnableSecurity/wafw00f", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official WAFW00F repository documentation describes WAF fingerprinting probes, supported detections, and CLI usage.", source_url: "https://github.com/EnableSecurity/wafw00f", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"Official EnableSecurity/wafw00f release v2.4.2 confirms latest stable version 2.4.2.","source_url":"https://github.com/EnableSecurity/wafw00f/releases/tag/v2.4.2","source_tier":"tier1_official_primary","version_scope":"2.4.2","observed_at":"2026-12-15"}
  - id: ev-004
    claim: 'Official EnableSecurity/wafw00f releases page publishes the 2.x release history used for tracked majors.'
    source_url: https://github.com/EnableSecurity/wafw00f/releases
    source_tier: tier1_official_primary
    version_scope: 2.x
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable WAFW00F version was not pinned in this entry; check PyPI/GitHub releases before pinning."
  - "Signature coverage varies by WAF/version and changes over time; treat 'not detected' as unknown, never as 'no WAF'."
spec:
  interface: "cli"
  install_methods: ["pip", "pipx", "docker"]
  primary_workflows: ["waf_fingerprinting"]
  ci_integration: false
  offline_capable: false
  lsp_or_ide_support: false
---

# WAFW00F

## Overview
WAFW00F identifies the Web Application Firewall protecting a website. It sends a set of crafted probe requests and compares status codes, headers, cookies, and error-page behaviour against signatures for known WAF products (cloud WAFs, reverse proxies with WAF features, and appliance products), reporting the best-matching firewall or 'no WAF detected' when nothing matches. It is a Python CLI distributed via PyPI and Docker.

## When to use
- Authorised security assessments and architecture reviews needing to identify which WAF product/fronting service protects an in-scope hostname.
- Authorised assessments, vendor/architecture verification (is the claimed WAF actually in front?), and staging-environment checks within scope.

## When to avoid
- Any host without written authorisation, and vulnerability conclusions: identifying a WAF says nothing about whether its ruleset is configured correctly.
- Unauthorised targets of any kind, and inferring protection quality from a fingerprint; a detected WAF can still have permissive rulesets or bypasses.

## Installation and setup
Install WAFW00F pinned and verify before any authorised run:

```bash
pipx install wafw00f
wafw00f --version
```

Run from an identified host in the engagement scope, at low volume, and record timestamps/targets with the assessment evidence.

## Configuration and usage
Basic authorised fingerprint of one in-scope host (flags per pinned version):

```text
# AUTHORIZED target only, scope document referenced in the ticket
wafw00f https://staging.example.test
```

Confirm the result manually (DNS/CDN headers, vendor console) before writing it into a report; treat 'generic/no detection' as inconclusive.

## Limitations and trade-offs
- Fast, targeted WAF identification from response fingerprints, at the cost of signature-bound coverage and probes that security teams will see and may block.
- Detection is signature matching: new WAF versions, custom error pages, and CDN layering cause misses and occasional misidentification that manual confirmation must catch.

## Security and trust
- AUTHORIZED USE ONLY: fingerprint only systems you own or are contracted to assess, within written scope; probe requests are logged like attacks by many WAFs.
- AUTHORIZED USE ONLY: run WAFW00F only against systems you own or are contracted to assess, within written scope; probes resemble attack traffic and are logged as such.

## Version notes
- WAF signatures are updated as products change headers/behaviour; pin the version per engagement and note the signature set when reporting a fingerprint.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | WAFW00F is released on GitHub under the BSD 3-clause license (LICENSE file in the official repository). | https://github.com/EnableSecurity/wafw00f | 2026-12-11 |
| `ev-002` | Official WAFW00F repository documentation describes WAF fingerprinting probes, supported detections, and CLI usage. | https://github.com/EnableSecurity/wafw00f | 2026-12-11 |

**Unknowns:** Exact latest stable WAFW00F version was not pinned in this entry; check PyPI/GitHub releases before pinning. Signature coverage varies by WAF/version and changes over time; treat 'not detected' as unknown, never as 'no WAF'.
