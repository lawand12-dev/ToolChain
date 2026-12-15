---
schema_version: "2.0.0"
id: "tech:urllib3"
record_revision: 3
kind: "library"
name: "urllib3"
aliases: []
summary: "HTTP library with thread-safe connection pooling, file post, and more."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {pypi_package: "urllib3", github_repo: "urllib3/urllib3"}
links:
  official_site: "https://urllib3.readthedocs.io"
  documentation: "https://urllib3.readthedocs.io/en/stable/"
  repository: "https://github.com/urllib3/urllib3"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "MIT", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "MIT licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 2.8.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2.8.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2009-12-11"},{"major":"1","status":"unknown","released_at":"2011-10-09"},{"major":"2","status":"current","released_at":"2023-04-26"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: HTTP library with thread-safe connection pooling, file post, and more."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:requests", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Urllib3's documentation states it is a dependency of popular Python packages like Requests.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:pip", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Urllib3's documentation states it is a dependency of popular Python packages like Pip.", "status": "verified", "evidence_ids": ["ev-003"]}
  - target_id: tech:brotli
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:h2
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "Official urllib3/urllib3 LICENSE.txt file presents the MIT terms governing the project codebase.", "source_url": "https://github.com/urllib3/urllib3/blob/main/LICENSE.txt", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-15"}
  - {"id": "ev-002", "claim": "Official urllib3/urllib3 repository presents urllib3 as a Python HTTP library with thread-safe connection pooling.", "source_url": "https://github.com/urllib3/urllib3", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-15"}
  - {"id": "ev-003", "claim": "works_with tie to tech:requests documented: Urllib3's documentation states it is a dependency of popular Python packages like Requests.", "source_url": "https://urllib3.readthedocs.io/en/stable/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "Official urllib3/urllib3 pyproject.toml manifest declares the urllib3 package metadata and build configuration.", "source_url": "https://github.com/urllib3/urllib3/blob/main/pyproject.toml", "source_tier": "tier1_official_primary", "version_scope": "2.8.0", "observed_at": "2026-12-15"}
  - id: "ev-005"
    claim: "Official urllib3/urllib3 releases page publishes the 2.x release history used for tracked majors."
    source_url: "https://github.com/urllib3/urllib3/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official urllib3 README presents urllib3 features and usage for Python HTTP clients."
    source_url: "https://github.com/urllib3/urllib3/blob/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official urllib3 pyproject.toml declares the brotli optional dependency for Brotli compression support."
    source_url: "https://github.com/urllib3/urllib3/blob/main/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "2.8.0"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official urllib3 pyproject.toml declares the h2 optional dependency for HTTP/2 support."
    source_url: "https://github.com/urllib3/urllib3/blob/main/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "2.8.0"
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official urllib3/urllib3 releases page lists versioned urllib3 releases across its major lines."
    source_url: "https://github.com/urllib3/urllib3/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "urllib3"
  install_command: "pip install urllib3"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: urllib3
  type: company
  url: https://github.com/urllib3
---

# urllib3

## Overview
HTTP library with thread-safe connection pooling, file post, and more.

## When to use
- You are working on a pypi project and need: HTTP library with thread-safe connection pooling, file post, and more.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install urllib3
```

## Configuration and usage
See the upstream documentation at https://urllib3.readthedocs.io; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 2.8.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists urllib3 version 2.8.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/urllib3/json | 2026-12-12 |
| `ev-002` | Demand evidence: 1,599,022,152 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/urllib3 | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
