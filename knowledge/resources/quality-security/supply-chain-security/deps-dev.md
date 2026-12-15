---
schema_version: "2.0.0"
id: "tech:deps-dev"
record_revision: 2
kind: "cloud_service"
name: "Deps.dev"
aliases: ["open-source-insights"]
summary: "Deps.dev is Google's free Open Source Insights service and API that shows dependency graphs, advisories, licences, and risk signals for packages across major ecosystems."
primary_category: "quality-security"
subcategory: "supply-chain-security"
tags: ["api-first", "security", "vulnerability-scanning", "free-tier", "read-only"]
maintainer: {"name": "Google", "type": "company", "url": "https://deps.dev"}
links:
  official_site: "https://deps.dev"
  documentation: "https://docs.deps.dev/api/"
  repository: "https://github.com/google/deps.dev"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "Apache-2.0", "status": "unknown", "evidence_ids": ["ev-001"]}
pricing: {"model": "free", "summary": "Free public Open Source Insights service/API from Google; exact terms are Google's and not pinned here.", "status": "unknown", "evidence_ids": ["ev-001", "ev-002"]}
platforms: ["cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Web UI and versioned REST API over package metadata (deps.dev API v3 and alphas) built on OSV and ecosystem registry data."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors:
    - major: "0"
      status: "current"
      released_at: null
fit:
  use_when:
    - statement: "Supply-chain research and CI enrichment: dependency graphs, advisory status, and licence signals for public packages by ecosystem/version."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Source-code scanning and private-package analysis; deps.dev indexes public packages and sending private coordinates needs data review."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Free, broad ecosystem intelligence in one API, at the cost of public-data coverage limits and no local/offline deployment."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:dep-scan", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Complement local dep-scan SBOM/vulnerability gates with deps.dev graph and advisory enrichment for public packages.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:snyk-cli", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Compare deps.dev's free public package intelligence with Snyk CLI's hosted scanning platform and fix workflows.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:osv-scanner", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "deps.dev package intelligence complements OSV-Scanner vulnerability scanning in supply-chain gates.", "status": "conditional", "evidence_ids": ["ev-002"]}
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["outbound_network"]
  trust_notes: "Queries send package names/versions (not source) to Google's service; review data-sharing terms for private components and cache/pin API responses for reproducible gates."
evidence:
  - {"id": "ev-001", "claim": "Deps.dev is Google's Open Source Insights service/API for package dependency and advisory data; no SPDX licence is pinned here.", "source_url": "https://deps.dev", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official deps.dev API documentation describes API versions and endpoints for package/version queries.", "source_url": "https://docs.deps.dev/api/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "The LICENSE file in the official google/deps.dev repository states the Apache License 2.0 terms for deps.dev."
    source_url: "https://raw.githubusercontent.com/google/deps.dev/HEAD/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: versions.scheme set to unversioned; no product version numbering found (source: https://deps.dev/). Google-operated live service; GitHub repo has no releases (''There aren’t any releases here'') and homepage announces features without a…'
    source_url: https://deps.dev/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact API authentication, rate limits, and terms for the pinned API version were not pinned here; check deps.dev API docs."
  - "Index freshness by ecosystem/version varies; verify a package/version is indexed before relying on absence of advisories."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["rest"]
  auth_methods: ["none"]
---

# Deps.dev

## Overview
Deps.dev (Open Source Insights) is Google's free service for understanding open-source packages. For a package system/name/version it assembles the dependency graph, linked vulnerabilities (via OSV), licences, and risk signals such as source provenance, and serves them through a web UI and versioned APIs used by researchers, scanners, and CI enrichment jobs.

## When to use
- Supply-chain research and CI enrichment: dependency graphs, advisory status, and licence signals for public packages by ecosystem/version.
- Dependency investigations, ecosystem comparisons, and enriching SBOMs with advisory/licence context for public packages.

## When to avoid
- Source-code scanning and private-package analysis; deps.dev indexes public packages and sending private coordinates needs data review.
- Private/internal packages not indexed by deps.dev and offline/air-gapped pipelines that cannot call a public API.

## Installation and setup
No install: query the web UI or API for a public package coordinate:

```bash
# API pattern per pinned deps.dev API version docs (see documentation link)
# GET https://api.deps.dev/v3/systems/<SYSTEM>/packages/<name>/versions/<version>
# Substitute your ecosystem, package, and version; cache responses in CI
```

Pin and cache API responses for gate reproducibility; live indexes change as advisories and dependencies are discovered.

## Configuration and usage
Integrate as enrichment, not as the only scanner:

```text
input: SBOM/lockfile package coordinates (public packages only)
enrich: deps.dev version -> advisories, licences, dependency graph
decision: keep local scanner (dep-scan/Grype) as the gate of record
```

Record query timestamp and API version with findings; absence from deps.dev means not indexed, never proof a package is clean.

## Limitations and trade-offs
- Free, broad ecosystem intelligence in one API, at the cost of public-data coverage limits and no local/offline deployment.
- Coverage and freshness differ by ecosystem and by pre-release/private packages; experimental API alphas can break without stability guarantees.

## Security and trust
- Queries send package names/versions (not source) to Google's service; review data-sharing terms for private components and cache/pin API responses for reproducible gates.
- Only package coordinates leave your environment, but those lists still reveal your stack; avoid querying sensitive internal names and follow Google's service terms.

## Version notes
- deps.dev APIs are versioned (v3 stable line versus alphas); pin the API version you integrate with and handle deprecation notices as breaking changes.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Deps.dev is Google's Open Source Insights service/API for package dependency and advisory data; no SPDX licence is pinned here. | https://deps.dev | 2026-12-11 |
| `ev-002` | Official deps.dev API documentation describes API versions and endpoints for package/version queries. | https://docs.deps.dev/api/ | 2026-12-11 |

**Unknowns:** Exact API authentication, rate limits, and terms for the pinned API version were not pinned here; check deps.dev API docs. Index freshness by ecosystem/version varies; verify a package/version is indexed before relying on absence of advisories.
