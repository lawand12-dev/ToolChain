---
schema_version: "2.0.0"
id: "tech:osv"
record_revision: 2
kind: "cloud_service"
name: "OSV.dev"
aliases: ["open-source-vulnerabilities"]
summary: "OSV.dev is Google's open-source vulnerability database and API that serves OSV-schema records by package/version or commit across ecosystems for scanners and triage tools."
primary_category: "quality-security"
subcategory: "supply-chain-security"
tags: ["api-first", "security", "vulnerability-scanning", "open-source", "free-tier", "read-only"]
maintainer: {"name": "Google", "type": "company", "url": "https://osv.dev"}
external_ids:
  github_repo: "google/osv.dev"
links:
  official_site: "https://osv.dev"
  documentation: "https://google.github.io/osv.dev/api/"
  repository: "https://github.com/google/osv.dev"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "Apache-2.0", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "free", "summary": "Free public vulnerability database/API service from Google; exact terms are Google's and not pinned here.", "status": "unknown", "evidence_ids": ["ev-001", "ev-002"]}
platforms: ["cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Distributed OSV-schema database with live REST API (query by version/package or commit, batch queries) plus downloadable ecosystem data."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.1.3"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2021-09-08"
fit:
  use_when:
    - statement: "Scanners and CI jobs needing authoritative per-package vulnerability records in a common schema by ecosystem and version/commit."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Dependency discovery itself; OSV matches known packages/versions to advisories and does not inventory your codebase or containers."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Free, ecosystem-wide advisory ground truth in one schema/API, at the cost of network dependence and record/import quality variance by source."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:grype", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Grype-style scanners match discovered packages against vulnerability sources such as OSV records for gating.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:dep-scan", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "dep-scan and similar local scanners complement OSV lookups when building SBOM vulnerability reports in CI.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - target_id: "tech:osv-scanner"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "OSV-Scanner finds vulnerabilities in project dependencies against OSV records."
    status: "verified"
    evidence_ids: ["ev-002", "ev-006"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["outbound_network"]
  trust_notes: "API queries send package/version or commit identifiers to Google's service; review terms for sensitive coordinates and pin/cache responses plus database snapshot dates for reproducible gates."
evidence:
  - {"id": "ev-001", "claim": "OSV.dev is published by Google as an open-source vulnerability database/service; no SPDX licence is pinned for it here.", "source_url": "https://github.com/google/osv.dev", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official OSV API documentation describes query endpoints by package version and commit in the OSV schema.", "source_url": "https://google.github.io/osv.dev/api/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official google/osv.dev release v0.1.3 confirms latest stable version 0.1.3.", source_url: "https://github.com/google/osv.dev/releases/tag/v0.1.3", source_tier: "tier1_official_primary", version_scope: "0.1.3", observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official google/osv.dev repository publishes the OSV.dev service under the Apache-2.0 license.", source_url: "https://github.com/google/osv.dev", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official google/osv.dev releases page publishes the release history used for tracked majors."
    source_url: "https://github.com/google/osv.dev/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official OSV-Scanner site describes using OSV-Scanner to find existing vulnerabilities affecting a project's dependencies."
    source_url: "https://google.github.io/osv-scanner/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact API rate limits and terms for production workloads were not pinned here; check official OSV API docs."
  - "Record coverage and import quality vary by ecosystem/source; verify critical ecosystems against the pinned data snapshot."
spec:
  service_model: "saas_api"
  self_hostable: true
  api_styles: ["rest"]
  auth_methods: ["none"]
---

# OSV.dev

## Overview
OSV.dev is Google's open-source vulnerability database. Data from many sources is normalised into the OSV schema — precise affected ranges by ecosystem package version or commit hash — and served via a live API and downloadable datasets, so scanners, SBOM tools, and triage systems can ask one consistent question: is this exact package version affected?

## When to use
- Scanners and CI jobs needing authoritative per-package vulnerability records in a common schema by ecosystem and version/commit.
- CI/scanner backends matching lockfile/SBOM coordinates to advisories without running their own advisory database.

## When to avoid
- Dependency discovery itself; OSV matches known packages/versions to advisories and does not inventory your codebase or containers.
- Expectations of exploitability analysis; OSV records affected ranges and references, while reachability/severity judgement stays with your scanner and reviewers.

## Installation and setup
Query the live API (no key/install needed for basic use per docs):

```bash
curl -d '{"version": "<version>", "package": {"name": "<your-package>", "ecosystem": "PyPI"}}' \
  https://api.osv.dev/v1/query
```

Commit-hash queries suit Go/C/C++ style pinning; batch endpoints suit lockfile-scale jobs. Stamp query date and OSV schema expectations in CI logs.

## Configuration and usage
Wire OSV behind your inventory scanner, with caching:

```text
inventory: lockfile/SBOM coordinates (ecosystem + name + version)
match: OSV query/batch by version or commit
gate: scanner policy on returned OSV records (severity, fixes, reachability)
```

Self-hosters can import OSV ecosystem dumps instead of live queries; either way, pin a data snapshot date so gates are reproducible.

## Limitations and trade-offs
- Free, ecosystem-wide advisory ground truth in one schema/API, at the cost of network dependence and record/import quality variance by source.
- Import lag and disputed ranges happen upstream; a clean OSV result means no matching record in indexed sources at query time, not guaranteed safety.

## Security and trust
- API queries send package/version or commit identifiers to Google's service; review terms for sensitive coordinates and pin/cache responses plus database snapshot dates for reproducible gates.
- Queries disclose package/version lists to a public service; for sensitive stacks self-host data or query through an approved proxy/cache.

## Version notes
- The OSV schema and API evolve/models add fields; pin client expectations, watch schema versioning, and re-baseline findings after large data imports.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | OSV.dev is published by Google as an open-source vulnerability database/service; no SPDX licence is pinned for it here. | https://github.com/google/osv.dev | 2026-12-11 |
| `ev-002` | Official OSV API documentation describes query endpoints by package version and commit in the OSV schema. | https://google.github.io/osv.dev/api/ | 2026-12-11 |

**Unknowns:** Exact API rate limits and terms for production workloads were not pinned here; check official OSV API docs. Record coverage and import quality vary by ecosystem/source; verify critical ecosystems against the pinned data snapshot.
