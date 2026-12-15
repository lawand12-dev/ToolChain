---
schema_version: "2.0.0"
id: "tech:cssselect2"
record_revision: 3
kind: "library"
name: "cssselect2"
aliases: []
summary: cssselect2 is a straightforward implementation of CSS4 selectors for markup documents that can be read by ElementTree-like parsers including lxml and html5lib.
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {pypi_package: "cssselect2", github_repo: "Kozea/cssselect2"}
links:
  official_site: "https://doc.courtbouillon.org/cssselect2/"
  documentation: "https://github.com/Kozea/cssselect2/blob/main/README.rst"
  repository: "https://github.com/Kozea/cssselect2"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD License", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD License licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 0.10.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.10.1", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2017-07-07"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: CSS selectors for Python ElementTree."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:tinycss2
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:sphinx
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:ruff
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "Official Kozea/cssselect2 LICENSE file presents the BSD-3-Clause terms governing the project codebase.", "source_url": "https://github.com/Kozea/cssselect2/blob/main/LICENSE", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-15"}
  - {"id": "ev-002", "claim": "Official Kozea/cssselect2 repository presents cssselect2 as a CSS selector implementation for markup documents.", "source_url": "https://github.com/Kozea/cssselect2", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-15"}
  - {"id": "ev-003", "claim": "Official Kozea/cssselect2 pyproject.toml manifest declares the cssselect2 package metadata and build configuration.", "source_url": "https://github.com/Kozea/cssselect2/blob/main/pyproject.toml", "source_tier": "tier1_official_primary", "version_scope": "0.10.1", "observed_at": "2026-12-15"}
  - id: "ev-004"
    claim: "Official Kozea/cssselect2 releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/Kozea/cssselect2/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official cssselect2 README.rst presents cssselect2 as a straightforward implementation of CSS selectors for ElementTree-like documents."
    source_url: "https://github.com/Kozea/cssselect2/blob/main/README.rst"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Kozea/cssselect2 pyproject.toml declares the tinycss2 runtime dependency."
    source_url: "https://github.com/Kozea/cssselect2/blob/main/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.10.1"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Kozea/cssselect2 pyproject.toml declares sphinx in its doc optional dependencies."
    source_url: "https://github.com/Kozea/cssselect2/blob/main/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.10.1"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Kozea/cssselect2 pyproject.toml declares pytest in its test optional dependencies."
    source_url: "https://github.com/Kozea/cssselect2/blob/main/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.10.1"
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official Kozea/cssselect2 pyproject.toml declares ruff in its test optional dependencies."
    source_url: "https://github.com/Kozea/cssselect2/blob/main/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.10.1"
    observed_at: "2026-12-15"
  - id: ev-010
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/Kozea/cssselect2). README.rst: ''cssselect2 is a straightforward implementation of CSS4 Selectors for markup documents (HTML, XML, etc.) that can be read by ElementTree-l…'
    source_url: https://github.com/Kozea/cssselect2
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "cssselect2"
  install_command: "pip install cssselect2"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Kozea
  type: company
  url: https://github.com/Kozea
---

# cssselect2

## Overview
CSS selectors for Python ElementTree.

## When to use
- You are working on a pypi project and need: CSS selectors for Python ElementTree.

## When to avoid
- Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install cssselect2
```

## Configuration and usage
See the upstream documentation at https://doc.courtbouillon.org/cssselect2/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 0.10.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists cssselect2 version 0.10.1 under license BSD License (accessed 2026-12-12). | pypi.org/pypi/cssselect2/json | 2026-12-12 |
| `ev-002` | Demand evidence: 63,448,229 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/cssselect2 | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
