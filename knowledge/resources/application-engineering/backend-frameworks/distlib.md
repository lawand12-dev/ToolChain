---
schema_version: "2.0.0"
id: "tech:distlib"
record_revision: 3
kind: "library"
name: "distlib"
aliases: []
summary: distlib is a library implementing low-level functions relating to packaging and distribution of Python software, intended as the basis for third-party packaging tools.
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "distlib", github_repo: "pypa/distlib"}
links:
  official_site: "https://distlib.readthedocs.io/"
  documentation: "https://distlib.readthedocs.io/en/latest/tutorial.html"
  repository: "https://github.com/pypa/distlib"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "PSF-2.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "PSF-2.0 licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 0.4.5 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.4.5", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2013-03-02"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Distribution utilities."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept PSF-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:python
    relation: works_with
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: "tech:virtualenv"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "distlib provides packaging and distribution utilities used by Python environment tooling such as virtualenv."
    status: "conditional"
    evidence_ids: ["ev-005"]
  - target_id: "tech:packaging"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "distlib implements low-level packaging and distribution functions while packaging provides higher-level metadata utilities."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official pypa/distlib LICENSE.txt contains the license text for distlib.", source_url: "https://raw.githubusercontent.com/pypa/distlib/HEAD/LICENSE.txt", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official pypa/distlib release 0.4.5 confirms latest stable distlib version 0.4.5.", source_url: "https://github.com/pypa/distlib/releases/tag/0.4.5", source_tier: "tier1_official_primary", version_scope: "0.4.5", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official pypa/distlib setup.cfg declares distribution name distlib.", source_url: "https://raw.githubusercontent.com/pypa/distlib/HEAD/setup.cfg", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official pypa/distlib repository hosts the distlib source code."
    source_url: "https://github.com/pypa/distlib"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official pypa/distlib README states distlib is a library which implements low-level functions that relate to packaging and distribution of Python software."
    source_url: "https://github.com/pypa/distlib/blob/HEAD/README.rst"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/pypa/distlib). README.rst: ''Distlib is a library which implements low-level functions that relate to packaging and distribution of Python software. It is intended to be…'
    source_url: https://github.com/pypa/distlib
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "distlib"
  install_command: "pip install distlib"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Vinay Sajip
  type: unknown
---

# distlib

## Overview
Distribution utilities.

## When to use
- You are working on a pypi project and need: Distribution utilities.

## When to avoid
- Your license policy cannot accept PSF-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install distlib
```

## Configuration and usage
See the upstream documentation at https://distlib.readthedocs.io/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 0.4.5 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists distlib version 0.4.5 under license PSF-2.0 (accessed 2026-12-12). | pypi.org/pypi/distlib/json | 2026-12-12 |
| `ev-002` | Demand evidence: 241,759,647 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/distlib | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
