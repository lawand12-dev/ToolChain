---
schema_version: "2.0.0"
id: "tech:httpx-toolkit"
record_revision: 2
kind: "developer_tool"
name: "httpx (ProjectDiscovery)"
aliases: ["projectdiscovery-httpx", "httpx-probing"]
summary: "ProjectDiscovery httpx is a fast Go HTTP probing toolkit that fingerprints live hosts, titles, status codes, technologies, and TLS details for authorised inventories. Not Python httpx."
primary_category: "quality-security"
subcategory: "appsec-scanning"
tags: ["open-source", "security", "cli-first", "local-first", "go"]
maintainer: {"name": "ProjectDiscovery", "type": "company", "url": "https://projectdiscovery.io"}
external_ids:
  github_repo: "projectdiscovery/httpx"
links:
  official_site: null
  documentation: "https://docs.projectdiscovery.io/tools/httpx"
  repository: "https://github.com/projectdiscovery/httpx"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/projectdiscovery/httpx/security/advisories"
license: {"spdx": "MIT", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "free", "summary": "Open-source ProjectDiscovery probing tool; no SPDX licence is pinned for httpx here.", "status": "unknown", "evidence_ids": ["ev-001", "ev-002"]}
platforms: ["linux", "macos", "windows"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Probes URL/host lists with status/title/tech/TLS/cipher/WAF signals and JSON output; distinct from the Python httpx HTTP client library."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.13.1"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2020-05-29"
    - major: '1'
      status: current
      released_at: "2020-08-30"
fit:
  use_when:
    - statement: "Authorised live-host verification and fingerprinting of inventories (from subfinder or scopes) before web scanning stages."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Any host outside written scope, and Python HTTP-client needs; this httpx is a Go probing CLI, not the Python httpx library."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Very fast concurrent HTTP fingerprinting with rich JSON, at the cost of active requests to every probed host that owners must authorise."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:nuclei", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Probe inventories with httpx, then run scoped Nuclei template scans only against confirmed in-scope live hosts.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:nmap", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Compare httpx HTTP-layer probing/fingerprinting with Nmap's port/service scanning when scoping discovery stages.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - target_id: "tech:go"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "httpx requires Go to install/build (go install github.com/projectdiscovery/httpx/cmd/httpx@latest)."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "Go"
  openssf_scorecard: null
  permissions_required: ["outbound_network", "scan_target_access"]
  trust_notes: "AUTHORIZED USE ONLY: probe only systems you own or are contracted to assess, within written scope; protect host lists and rate-limit fragile estates."
evidence:
  - {"id": "ev-001", "claim": "ProjectDiscovery httpx is published on GitHub as an open-source probing tool; no SPDX licence is pinned for it here.", "source_url": "https://github.com/projectdiscovery/httpx", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official ProjectDiscovery documentation describes httpx probing flags, outputs, and usage.", "source_url": "https://docs.projectdiscovery.io/tools/httpx", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official projectdiscovery/httpx release v1.13.1 publishes version 1.13.1.", source_url: "https://github.com/projectdiscovery/httpx/releases/tag/v1.13.1", source_tier: "tier1_official_primary", version_scope: "1.13.1", observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official projectdiscovery/httpx repository states httpx is distributed under the MIT License (LICENSE.md).", source_url: "https://github.com/projectdiscovery/httpx", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official projectdiscovery/httpx releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/projectdiscovery/httpx/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official ProjectDiscovery httpx installation documentation states httpx requires the latest version of Go and installs via go install."
    source_url: "https://docs.projectdiscovery.io/tools/httpx/install"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable httpx version was not pinned in this entry; check GitHub releases before pinning."
  - "Licence terms were not pinned here; verify the licence of the exact distribution you ship."
spec:
  interface: "cli"
  install_methods: ["go_install", "binary_release", "docker"]
  primary_workflows: ["http_probing", "live_host_discovery", "technology_fingerprinting"]
  ci_integration: false
  offline_capable: false
  lsp_or_ide_support: false
---

# httpx (ProjectDiscovery)

## Overview
ProjectDiscovery httpx (not the Python httpx client) is a Go CLI that probes lists of hosts/URLs concurrently and reports which are live, with status code, title, content length, technology/WAF signals, TLS certificate data, and more, in human or JSON lines output suitable for pipelines that feed authorised scanners.

## When to use
- Authorised live-host verification and fingerprinting of inventories (from subfinder or scopes) before web scanning stages.
- Turning passive subdomain lists into verified live inventories and quick technology fingerprints for owned estates.

## When to avoid
- Any host outside written scope, and Python HTTP-client needs; this httpx is a Go probing CLI, not the Python httpx library.
- Unauthorised probing and vulnerability conclusions; httpx fingerprints exposure, it does not prove exploitable flaws.

## Installation and setup
Install ProjectDiscovery httpx pinned and confirm the Go tool (not Python httpx):

```bash
go install github.com/projectdiscovery/httpx/cmd/httpx@latest
httpx -version
```

Pin an exact release per engagement and keep input lists strictly to the authorised scope file.

## Configuration and usage
Probe an authorised inventory with structured output:

```text
# AUTHORIZED hosts only (scope recorded with the engagement)
httpx -l hosts.txt -title -tech-detect -status-code -tls-grab -json -o live.jsonl
```

Tune threads/timeouts/retries for fragile targets and record tool version plus input-list hash beside results for reproducibility.

## Limitations and trade-offs
- Very fast concurrent HTTP fingerprinting with rich JSON, at the cost of active requests to every probed host that owners must authorise.
- Fingerprinting heuristics mislabel custom stacks and CDNs; corroborate critical tech claims with manual requests before reporting.

## Security and trust
- AUTHORIZED USE ONLY: probe only systems you own or are contracted to assess, within written scope; protect host lists and rate-limit fragile estates.
- AUTHORIZED USE ONLY, within written scope: httpx sends real HTTP requests to every input host, so scope and rate limits are mandatory.

## Version notes
- Probing flags and fingerprint data evolve per release; pin version and re-check flag names before each authorised run.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | ProjectDiscovery httpx is published on GitHub as an open-source probing tool; no SPDX licence is pinned for it here. | https://github.com/projectdiscovery/httpx | 2026-12-11 |
| `ev-002` | Official ProjectDiscovery documentation describes httpx probing flags, outputs, and usage. | https://docs.projectdiscovery.io/tools/httpx | 2026-12-11 |

**Unknowns:** Exact latest stable httpx version was not pinned in this entry; check GitHub releases before pinning. Licence terms were not pinned here; verify the licence of the exact distribution you ship.
