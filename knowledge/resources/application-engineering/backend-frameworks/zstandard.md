---
schema_version: "2.0.0"
id: "tech:zstandard"
record_revision: 2
kind: "library"
name: "zstandard"
aliases: []
summary: python-zstandard provides Python bindings for the Zstandard compression library, with a C extension and CFFI interface exposing a rich, Pythonic interface to the underlying C API.
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "zstandard", github_repo: "indygreg/python-zstandard"}
links:
  official_site: "https://python-zstandard.readthedocs.io/en/latest/"
  documentation: null
  repository: "https://github.com/indygreg/python-zstandard"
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
  note: "Listed on the PyPI registry at version 0.26.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.26.0", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2016-09-03"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Zstandard bindings for Python."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:python
    relation: works_with
    status: conditional
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists zstandard version 0.26.0 under license BSD-3-Clause (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/zstandard/json", "source_tier": "tier2_registry_advisory", "version_scope": "0.26.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 202,795,407 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/zstandard", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms zstandard module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/zstandard/json","source_tier":"tier2_registry_advisory","version_scope":"0.26.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:zstandard: versions.tracked_majors (source: https://pypi.org/pypi/zstandard/json).'
    source_url: https://pypi.org/pypi/zstandard/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:zstandard: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/indygreg/python-zstandard).'
    source_url: https://github.com/indygreg/python-zstandard
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:python for tech:zstandard: README heading ''python-zstandard'' + ''This project provides Python bindings for interfacing with the `Zstandard <http://www.zstd.net>`_ compression library.'' (source:…'
    source_url: https://raw.githubusercontent.com/indygreg/python-zstandard/HEAD/README.rst
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/indygreg/python-zstandard). README.rst: ''This project provides Python bindings for interfacing with the Zstandard compression library. A C extension and CFFI interface a…'
    source_url: https://github.com/indygreg/python-zstandard
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "zstandard"
  install_command: "pip install zstandard"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: indygreg
  type: unknown
  url: https://github.com/indygreg
---

# zstandard

## Overview
Zstandard bindings for Python.

## When to use
- You are working on a pypi project and need: Zstandard bindings for Python.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install zstandard
```

## Configuration and usage
See the upstream documentation at https://python-zstandard.readthedocs.io/en/latest/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 0.26.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists zstandard version 0.26.0 under license BSD-3-Clause (accessed 2026-12-12). | pypi.org/pypi/zstandard/json | 2026-12-12 |
| `ev-002` | Demand evidence: 202,795,407 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/zstandard | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
