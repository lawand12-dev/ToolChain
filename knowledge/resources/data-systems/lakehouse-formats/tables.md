---
schema_version: "2.0.0"
id: "tech:tables"
record_revision: 3
kind: "library"
name: "tables"
aliases: []
summary: PyTables is a package for managing hierarchical datasets, designed to efficiently cope with extremely large amounts of data, built on the HDF5 library and the NumPy package.
primary_category: "data-systems"
subcategory: "lakehouse-formats"
tags: ["open-source"]
external_ids: {pypi_package: "tables", github_repo: "PyTables/PyTables"}
links:
  official_site: null
  documentation: "https://github.com/PyTables/PyTables/blob/HEAD/README.rst"
  repository: "https://github.com/PyTables/PyTables"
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
  note: "Listed on the PyPI registry at version 3.11.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "3.11.1", lts: null, tracked_majors: [{major: "1", status: "unknown", released_at: null}, {major: "2", status: "unknown", released_at: "2011-09-22"}, {major: "3", status: "current", released_at: "2013-06-01"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Hierarchical datasets for Python."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:numpy
    relation: requires
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: "tech:h5py"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "PyTables and h5py both provide Python access to HDF5 datasets, PyTables with a tabular model emphasis."
    status: "conditional"
    evidence_ids: ["ev-007"]
  - target_id: tech:packaging
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official PyTables/PyTables LICENSE.txt contains the license text for tables.", source_url: "https://raw.githubusercontent.com/PyTables/PyTables/HEAD/LICENSE.txt", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official PyTables/PyTables release v3.11.1 confirms latest stable tables version 3.11.1.", source_url: "https://github.com/PyTables/PyTables/releases/tag/v3.11.1", source_tier: "tier1_official_primary", version_scope: "3.11.1", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official PyTables/PyTables pyproject.toml declares the package name tables.", source_url: "https://raw.githubusercontent.com/PyTables/PyTables/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official PyTables/PyTables release v3.11.1 is a 3.x release of tables used for tracked majors."
    source_url: "https://github.com/PyTables/PyTables/releases/tag/v3.11.1"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official PyTables/PyTables pyproject.toml declares a dependency on numpy for tables."
    source_url: "https://raw.githubusercontent.com/PyTables/PyTables/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official PyTables/PyTables pyproject.toml declares a dependency on packaging for tables."
    source_url: "https://raw.githubusercontent.com/PyTables/PyTables/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/PyTables/PyTables). README.rst title ''PyTables: hierarchical datasets in Python'' and ''PyTables is a package for managing hierarchical datasets, designed to efficiently c…'
    source_url: https://github.com/PyTables/PyTables
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "tables"
  install_command: "pip install tables"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Francesc Alted, Ivan Vilata, Antonio Valentino, Anthony Scopatz, et al.
  type: unknown
---

# tables

## Overview
Hierarchical datasets for Python.

## When to use
- You are working on a pypi project and need: Hierarchical datasets for Python.

## When to avoid
- Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install tables
```

## Configuration and usage
See the upstream documentation at http://www.pytables.org; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.11.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists tables version 3.11.1 under license BSD License (accessed 2026-12-12). | pypi.org/pypi/tables/json | 2026-12-12 |
| `ev-002` | Demand evidence: 2,290,156 PyPI downloads last month (pypistats.org); named in 2026 quant-finance library roundups (dataloopr.com). | pypistats.org/packages/tables | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
