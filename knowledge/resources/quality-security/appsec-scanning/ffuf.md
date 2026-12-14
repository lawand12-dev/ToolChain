---
schema_version: "2.0.0"
id: "tech:ffuf"
record_revision: 1
kind: "developer_tool"
name: "ffuf"
aliases: ["ffuf-fuzzer"]
summary: "ffuf is a fast Go web fuzzer that discovers content, directories, parameters, subdomains, and vulnerabilities by sending crafted HTTP requests and filtering responses."
primary_category: "quality-security"
subcategory: "appsec-scanning"
tags: ["open-source", "security", "cli-first", "go", "local-first", "vulnerability-scanning"]
maintainer:
  name: "ffuf contributors"
  type: "community"
  url: "https://github.com/ffuf/ffuf"
external_ids:
  github_repo: "ffuf/ffuf"
links:
  official_site: null
  documentation: "https://github.com/ffuf/ffuf/blob/master/README.md"
  repository: "https://github.com/ffuf/ffuf"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/ffuf/ffuf/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source web fuzzer written in Go."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "FUZZ keyword substitution with wordlists, matchers/filters (status, size, words, lines, regex), and recursive discovery modes."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.3.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2018-11-08'
    - major: '1'
      status: unknown
      released_at: '2020-01-29'
    - major: '2'
      status: current
      released_at: '2023-02-06'
fit:
  use_when:
    - statement: "An authorised web assessment needs fast content/parameter/subdomain discovery against staging targets with response filtering."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Unauthorised targets, authenticated workflow automation (Burp/ZAP), or source-level SAST questions."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Very fast single-binary fuzzing with rich filters, balanced against high request volume that can disturb targets if unthrottled."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:burp"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Use Burp to scope/manual-test requests, then ffuf for controlled high-volume discovery in scope."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:nuclei"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare ffuf wordlist fuzzing/discovery with Nuclei template-based vulnerability scanning."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: "Go"
  openssf_scorecard: null
  permissions_required: ["outbound_network", "target_system_access"]
  trust_notes: "AUTHORIZED USE ONLY: fuzz only systems you own or are contracted to test; throttle threads/rate and watch for target impact."
evidence:
  - id: "ev-001"
    claim: "ffuf is released on GitHub under the MIT license."
    source_url: "https://github.com/ffuf/ffuf"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "The official ffuf repository documentation describes FUZZ wordlist fuzzing, matchers/filters, recursion, and usage modes."
    source_url: "https://github.com/ffuf/ffuf/blob/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "GitHub latest release confirms ffuf/ffuf latest stable version 2.3.0 (accessed 2026-12-12)."
    source_url: https://github.com/ffuf/ffuf/releases/tag/v2.3.0
    source_tier: tier2_registry_advisory
    version_scope: "2.3.0"
    observed_at: '2026-12-12'
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:ffuf: versions.tracked_majors (source: https://github.com/ffuf/ffuf/releases).'
    source_url: https://github.com/ffuf/ffuf/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://api.github.com/repos/ffuf/ffuf/releases?per_page=100&page=1). github releases ffuf/ffuf: major 0 last tag v0.12 published 2019-11-16; major 2 first tag v2.0.0 publi…'
    source_url: https://api.github.com/repos/ffuf/ffuf/releases?per_page=100&page=1
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable ffuf version was not pinned in this entry; check GitHub releases before pinning."
  - "Wordlist quality/coverage is project-supplied (e.g. SecLists) and was not pinned here."
spec:
  interface: "cli"
  install_methods: ["binary_release", "go_install", "package_manager"]
  primary_workflows: ["web_fuzzing", "content_discovery", "parameter_discovery", "subdomain_enumeration"]
  config_files: ["ffufrc"]
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: false
---

# ffuf

## Overview
ffuf is a fast HTTP fuzzer written in Go. It substitutes the `FUZZ` keyword in a URL/header/body/data template with each wordlist entry, sends requests concurrently, and keeps or drops responses via matchers/filters on status, size, words, lines, and regex — covering directory/content discovery, parameter and subdomain fuzzing, and vulnerability-oriented probing.

## When to use
- Authorised staging assessments needing rapid content/parameter/subdomain discovery.
- CI-adjacent smoke fuzzing of own staging apps with throttled, scoped wordlists.

## When to avoid
- Any target without written authorisation and agreed request-rate limits.
- Authenticated, stateful workflow testing better done manually in Burp/ZAP.

## Installation and setup
Install a pinned ffuf binary release or build with Go:

```bash
go install github.com/ffuf/ffuf/v2@latest
ffuf -V
```

Pin a specific release tag in automation rather than `@latest`.

## Configuration and usage
Scoped directory discovery against a staging target:

```bash
ffuf -u https://staging.example.test/FUZZ -w wordlist.txt \
  -t 20 -mc 200,301,302,401,403 -o ffuf.json -of json
```

Start with low threads, respect scope/rate limits, and stop if the target degrades; review hits manually before acting.

## Limitations and trade-offs
- High request volume can trigger WAF bans or overwhelm fragile staging apps.
- Results are only as good as the wordlist and filters; false surfaces need manual validation.

## Security and trust
- AUTHORIZED USE ONLY, within written scope and rate limits.
- Treat wordlists and request templates as engagement tooling; keep outputs (may contain URLs/secrets) protected.

## Version notes
- ffuf flags/config change between majors (v2 reworked options); pin the binary and re-check flag names on upgrade.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | ffuf is released on GitHub under the MIT license. | https://github.com/ffuf/ffuf | 2026-12-11 |
| `ev-002` | The official ffuf repository documentation describes FUZZ wordlist fuzzing, matchers/filters, recursion, and usage modes. | https://github.com/ffuf/ffuf/blob/master/README.md | 2026-12-11 |

**Unknowns:** Exact latest stable ffuf version was not pinned in this entry; check GitHub releases before pinning. Wordlist quality/coverage is project-supplied (e.g. SecLists) and was not pinned here.
