---
schema_version: "2.0.0"
id: "tech:networkx"
record_revision: 4
kind: "library"
name: "networkx"
aliases: []
summary: "Python package for creating and manipulating graphs and networks."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "networkx", github_repo: "networkx/networkx"}
links:
  official_site: "https://networkx.org/documentation/stable/"
  documentation: https://networkx.org
  repository: "https://github.com/networkx/networkx"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-3-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-3-Clause licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 3.7 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.7","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2007-04-13"},{"major":"1","status":"eol","released_at":"2010-01-11","snapshot_path":"knowledge/versions/tech-networkx/1.md","migration_url":"https://pypi.org/pypi/networkx/json"},{"major":"2","status":"unknown","released_at":"2017-09-20"},{"major":"3","status":"current","released_at":"2023-01-08"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Python package for creating and manipulating graphs and networks."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:virtualenv
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:scipy
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:matplotlib
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:mypy
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:sphinx
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:pillow
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:contextily
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:scikit-learn
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:lxml
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:sympy
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:build
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:wheel
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:pytest-cov
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:pytest-xdist
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official networkx/networkx LICENSE.txt states NetworkX is distributed with the 3-clause BSD license.", source_url: "https://raw.githubusercontent.com/networkx/networkx/HEAD/LICENSE.txt", source_tier: "tier1_official_primary", version_scope: "3.7", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official networkx/networkx README presents NetworkX as a Python package for the creation, manipulation, and study of complex networks.", source_url: "https://github.com/networkx/networkx/blob/main/README.rst", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official networkx/networkx release networkx-3.7 confirms version 3.7.", source_url: "https://github.com/networkx/networkx/releases/tag/networkx-3.7", source_tier: "tier1_official_primary", version_scope: "3.7", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official networkx/networkx releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/networkx/networkx/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official networkx/networkx repository is maintained by networkx."
    source_url: "https://github.com/networkx/networkx"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official networkx package manifest lists virtualenv as a dependency."
    source_url: "https://raw.githubusercontent.com/networkx/networkx/networkx-3.7/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.7"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official networkx package manifest lists numpy>=2.2 as a dependency."
    source_url: "https://raw.githubusercontent.com/networkx/networkx/networkx-3.7/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.7"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official networkx package manifest lists scipy>=1.15 as a dependency."
    source_url: "https://raw.githubusercontent.com/networkx/networkx/networkx-3.7/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.7"
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official networkx package manifest lists matplotlib>=3.10 as a dependency."
    source_url: "https://raw.githubusercontent.com/networkx/networkx/networkx-3.7/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.7"
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official networkx package manifest lists pandas>=2.3 as a dependency."
    source_url: "https://raw.githubusercontent.com/networkx/networkx/networkx-3.7/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.7"
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official networkx package manifest lists mypy>=1.15 as a dependency."
    source_url: "https://raw.githubusercontent.com/networkx/networkx/networkx-3.7/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.7"
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official networkx package manifest lists sphinx>=8.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/networkx/networkx/networkx-3.7/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.7"
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official networkx package manifest lists pillow>=10 as a dependency."
    source_url: "https://raw.githubusercontent.com/networkx/networkx/networkx-3.7/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.7"
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official networkx package manifest lists contextily>=1.6 as a dependency."
    source_url: "https://raw.githubusercontent.com/networkx/networkx/networkx-3.7/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.7"
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official networkx package manifest lists scikit-learn>=1.6 as a dependency."
    source_url: "https://raw.githubusercontent.com/networkx/networkx/networkx-3.7/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.7"
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official networkx package manifest lists lxml>=4.6 as a dependency."
    source_url: "https://raw.githubusercontent.com/networkx/networkx/networkx-3.7/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.7"
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official networkx package manifest lists sympy>=1.10 as a dependency."
    source_url: "https://raw.githubusercontent.com/networkx/networkx/networkx-3.7/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.7"
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official networkx package manifest lists build>=0.10 as a dependency."
    source_url: "https://raw.githubusercontent.com/networkx/networkx/networkx-3.7/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.7"
    observed_at: "2026-12-15"
  - id: "ev-019"
    claim: "Official networkx package manifest lists wheel>=0.40 as a dependency."
    source_url: "https://raw.githubusercontent.com/networkx/networkx/networkx-3.7/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.7"
    observed_at: "2026-12-15"
  - id: "ev-020"
    claim: "Official networkx package manifest lists pytest>=7.2 as a dependency."
    source_url: "https://raw.githubusercontent.com/networkx/networkx/networkx-3.7/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.7"
    observed_at: "2026-12-15"
  - id: "ev-021"
    claim: "Official networkx package manifest lists pytest-cov>=4.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/networkx/networkx/networkx-3.7/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.7"
    observed_at: "2026-12-15"
  - id: "ev-022"
    claim: "Official networkx package manifest lists pytest-xdist>=3.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/networkx/networkx/networkx-3.7/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.7"
    observed_at: "2026-12-15"
  - id: "ev-023"
    claim: "Official networkx/networkx releases page lists networkx releases with their publication dates."
    source_url: "https://github.com/networkx/networkx/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "networkx"
  install_command: "pip install networkx"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: networkx
  type: company
  url: https://github.com/networkx
---

# networkx

## Overview
Python package for creating and manipulating graphs and networks.

## When to use
- You are working on a pypi project and need: Python package for creating and manipulating graphs and networks.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install networkx
```

## Configuration and usage
See the upstream documentation at https://networkx.org/documentation/stable/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.7 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists networkx version 3.7 under license BSD-3-Clause (accessed 2026-12-12). | pypi.org/pypi/networkx/json | 2026-12-12 |
| `ev-002` | Demand evidence: 309,907,225 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/networkx | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
