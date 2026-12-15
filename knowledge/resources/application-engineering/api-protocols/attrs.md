---
schema_version: "2.0.0"
id: "tech:attrs"
record_revision: 3
kind: "library"
name: "attrs"
aliases: []
summary: attrs is the Python package that brings back the joy of writing classes by relieving you from implementing object protocols, helping you write concise and correct software.
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {pypi_package: "attrs", github_repo: "sponsors/hynek"}
links:
  official_site: "https://www.attrs.org/"
  documentation: "https://www.attrs.org/en/stable/"
  repository: "https://github.com/sponsors/hynek"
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
  note: "Listed on the PyPI registry at version 26.1.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "26.1.0", lts: null, tracked_majors: [{"major": "26", "status": "current", "released_at": "2026-03-19"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Classes Without Boilerplate."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:python", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Attrs describes itself as a Python-only package hosted on PyPI for classes without boilerplate.", "status": "verified", "evidence_ids": ["ev-004"]}
  - {"target_id": "tech:cattrs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Attrs provides classes without boilerplate in Python, and cattrs builds converters for attrs classes.", "status": "verified", "evidence_ids": ["ev-004"]}
  - {"target_id": "tech:pydantic", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Attrs relieves implementing object protocols for Python classes, while Pydantic defines models for data validation and parsing.", "status": "verified", "evidence_ids": ["ev-004"]}
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official python-attrs/attrs LICENSE file is the MIT license text for attrs.", source_url: "https://github.com/python-attrs/attrs/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official python-attrs/attrs release tag 26.1.0 confirms version 26.1.0 of attrs.", source_url: "https://github.com/python-attrs/attrs/releases/tag/26.1.0", source_tier: "tier1_official_primary", version_scope: "26.1.0", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official pyproject.toml at tag 26.1.0 declares attrs under the MIT license for Python 3.9 and later, described as Classes Without Boilerplate.", source_url: "https://github.com/python-attrs/attrs/blob/26.1.0/pyproject.toml", source_tier: "tier1_official_primary", version_scope: "26.1.0", observed_at: "2026-12-15"}
  - {"id": "ev-004", "claim": "works_with tie to tech:python documented: Attrs describes itself as a Python-only package hosted on PyPI for classes without boilerplate.", "source_url": "https://www.attrs.org/en/stable/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-005", claim: "Official pyproject.toml at tag 26.1.0 declares the hatchling build backend and requires-python >=3.9.", source_url: "https://github.com/python-attrs/attrs/blob/26.1.0/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-006"
    claim: "Official attrs README presents attrs as the Python package for writing classes without implementing object protocols."
    source_url: "https://github.com/python-attrs/attrs/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://www.attrs.org/en/stable/). Official site: ''attrs is the Python package that will bring back the joy of writing classes by relieving you from the drudgery of implementing object pro…'
    source_url: https://www.attrs.org/en/stable/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "attrs"
  install_command: "pip install attrs"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: python-attrs
  type: company
  url: https://github.com/python-attrs
---

# attrs

## Overview
Classes Without Boilerplate.

## When to use
- You are working on a pypi project and need: Classes Without Boilerplate.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install attrs
```

## Configuration and usage
See the upstream documentation at https://www.attrs.org/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 26.1.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists attrs version 26.1.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/attrs/json | 2026-12-12 |
| `ev-002` | Demand evidence: 983,429,043 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/attrs | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
