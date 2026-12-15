---
schema_version: "2.0.0"
id: "tech:subfinder"
record_revision: 2
kind: "developer_tool"
name: "subfinder"
aliases: ["subfinder-recon"]
summary: "Subfinder is ProjectDiscovery's passive subdomain discovery tool that enumerates subdomains from many sources and optional API keys for authorised recon and asset inventories."
primary_category: "quality-security"
subcategory: "appsec-scanning"
tags: ["open-source", "security", "cli-first", "local-first"]
maintainer: {"name": "ProjectDiscovery", "type": "company", "url": "https://projectdiscovery.io"}
external_ids:
  github_repo: "projectdiscovery/subfinder"
links:
  official_site: null
  documentation: "https://docs.projectdiscovery.io/tools/subfinder"
  repository: "https://github.com/projectdiscovery/subfinder"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/projectdiscovery/subfinder/security/advisories"
license: {"spdx": "MIT", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "MIT-licensed open-source ProjectDiscovery recon tool distributed via Go/releases/Docker.", "status": "verified", "evidence_ids": ["ev-001", "ev-002"]}
platforms: ["linux", "macos", "windows"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Passive-source aggregation (certificate transparency, search/DNS datasets, optional provider API keys) with output dedup for inventories."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.17.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2018-04-30'
    - major: '1'
      status: eol
      released_at: '2018-06-26'
      snapshot_path: "knowledge/versions/tech-subfinder/1.md"
      migration_url: "https://api.github.com/repos/projectdiscovery/subfinder/releases?per_page=100&page=1"
    - major: '2'
      status: current
      released_at: '2019-12-05'
fit:
  use_when:
    - statement: "Authorised recon and continuous asset inventory: enumerating subdomains of owned domains before probing/scanning stages."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Discovering hosts you do not own or lack written authorisation to assess; aggregated recon still profiles third-party infrastructure."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Fast, wide passive coverage without touching targets directly, at the cost of stale/incomplete source data and API-key management for full sources."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:nuclei", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Feed authorised subfinder inventories into scoped Nuclei template scans for owned estates.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:nmap", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Use Nmap after subfinder enumeration to verify live hosts/ports within the authorised scope.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - target_id: "tech:go"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "subfinder requires Go to install with go install per its README, which states subfinder requires go1.26.10."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "Go"
  openssf_scorecard: null
  permissions_required: ["outbound_network", "scan_target_access"]
  trust_notes: "AUTHORIZED USE ONLY: enumerate only domains you own or are contracted to assess; protect provider API keys and treat resulting host lists as sensitive recon data."
evidence:
  - {"id": "ev-001", "claim": "subfinder is released on GitHub under the MIT license.", "source_url": "https://github.com/projectdiscovery/subfinder", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official ProjectDiscovery documentation describes subfinder sources, provider keys, and usage.", "source_url": "https://docs.projectdiscovery.io/tools/subfinder", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official projectdiscovery/subfinder GitHub release v2.17.0 confirms latest stable version 2.17.0.", source_url: "https://github.com/projectdiscovery/subfinder/releases/tag/v2.17.0", source_tier: "tier1_official_primary", version_scope: "2.17.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official projectdiscovery/subfinder GitHub releases page publishes the 2.x release history used for tracked majors."
    source_url: "https://github.com/projectdiscovery/subfinder/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official projectdiscovery/subfinder GitHub tags page lists released subfinder version tags."
    source_url: "https://github.com/projectdiscovery/subfinder/tags"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official subfinder repository README states subfinder requires go1.26.10 to install successfully and gives the go install command."
    source_url: "https://github.com/projectdiscovery/subfinder"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable subfinder version was not pinned in this entry; check GitHub releases before pinning."
  - "Passive sources and required API keys change; verify the pinned version's source list before promising coverage."
spec:
  interface: "cli"
  install_methods: ["go_install", "binary_release", "docker"]
  primary_workflows: ["subdomain_enumeration", "asset_discovery"]
  ci_integration: false
  offline_capable: false
  lsp_or_ide_support: false
---

# subfinder

## Overview
Subfinder is ProjectDiscovery's passive subdomain enumerator. Given a domain, it queries many passive sources (certificate-transparency logs, search engines, DNS datasets, and optional API-key providers) without brute-forcing the target, merges and deduplicates results, and outputs clean hostnames for downstream probing tools.

## When to use
- Authorised recon and continuous asset inventory: enumerating subdomains of owned domains before probing/scanning stages.
- Building attack-surface inventories for owned domains and feeding scoped httpx/Nuclei stages in authorised assessments.

## When to avoid
- Discovering hosts you do not own or lack written authorisation to assess; aggregated recon still profiles third-party infrastructure.
- Unauthorised reconnaissance and completeness claims; passive sources miss unlogged hosts and can include stale/decommissioned names.

## Installation and setup
Install subfinder pinned and verify the CLI:

```bash
go install github.com/projectdiscovery/subfinder/v2/cmd/subfinder@latest
subfinder -version
```

Add provider API keys only through the tool's provider-config file with restricted keys, never committed to shared repos.

## Configuration and usage
Enumerate an owned domain and write a deduplicated inventory:

```text
# AUTHORIZED domain only (scope recorded with the engagement)
subfinder -d example.com -all -o subdomains.txt
# provider-config.yaml holds per-source API keys for your pinned version
```

Validate live hosts with a probing stage (httpx/Nmap) inside scope before scanning; passive lists contain dead and third-party CNAME targets.

## Limitations and trade-offs
- Fast, wide passive coverage without touching targets directly, at the cost of stale/incomplete source data and API-key management for full sources.
- Coverage is exactly as good as passive sources and keys configured; free/no-key runs miss sources that behind paywalled datasets.

## Security and trust
- AUTHORIZED USE ONLY: enumerate only domains you own or are contracted to assess; protect provider API keys and treat resulting host lists as sensitive recon data.
- AUTHORIZED USE ONLY: recon output reveals your full hostname surface; store inventories encrypted and share on a need-to-know basis.

## Version notes
- Sources and key requirements churn frequently; pin subfinder and provider config per engagement and note source dates beside inventories.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | subfinder is released on GitHub under the MIT license. | https://github.com/projectdiscovery/subfinder | 2026-12-11 |
| `ev-002` | Official ProjectDiscovery documentation describes subfinder sources, provider keys, and usage. | https://docs.projectdiscovery.io/tools/subfinder | 2026-12-11 |

**Unknowns:** Exact latest stable subfinder version was not pinned in this entry; check GitHub releases before pinning. Passive sources and required API keys change; verify the pinned version's source list before promising coverage.
