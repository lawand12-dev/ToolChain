---
schema_version: "2.0.0"
id: "tech:rasterio"
record_revision: 2
kind: "library"
name: "rasterio"
aliases: []
summary: "Fast and direct raster I/O for use with NumPy."
primary_category: "data-systems"
subcategory: "data-integration"
tags: ["open-source"]
external_ids: {pypi_package: "rasterio", github_repo: "rasterio/rasterio"}
links:
  official_site: "https://rasterio.readthedocs.io/"
  documentation: null
  repository: "https://github.com/rasterio/rasterio"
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
  note: "Listed on the PyPI registry at version 1.5.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.5.2", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2013-11-19"}, {major: "1", status: "current", released_at: "2018-07-12"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Fast and direct raster I/O for use with NumPy."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:attrs
    relation: requires
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: tech:click
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:numpy
    relation: requires
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: tech:pyparsing
    relation: requires
    status: verified
    evidence_ids: ["ev-008"]
  - target_id: tech:ipython
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-009"]
  - target_id: tech:matplotlib
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-010"]
  - target_id: tech:boto3
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-011"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists rasterio version 1.5.2 under license BSD-3-Clause (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/rasterio/json", "source_tier": "tier2_registry_advisory", "version_scope": "1.5.2", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 8,057,181 PyPI downloads last month (pypistats.org); named in 2026 geospatial library roundups (docodehere.com, geoapify.com).", "source_url": "https://pypistats.org/packages/rasterio", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms rasterio module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/rasterio/json","source_tier":"tier2_registry_advisory","version_scope":"1.5.2","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:rasterio: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/rasterio/json).'
    source_url: https://pypi.org/pypi/rasterio/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:attrs for tech:rasterio: PyPI requires_dist of rasterio@1.5.2: attrs (source: https://pypi.org/pypi/rasterio/json).'
    source_url: https://pypi.org/pypi/rasterio/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:click for tech:rasterio: PyPI requires_dist of rasterio@1.5.2: click!=8.2.*,>=4.0 (source: https://pypi.org/pypi/rasterio/json).'
    source_url: https://pypi.org/pypi/rasterio/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:rasterio: PyPI requires_dist of rasterio@1.5.2: numpy>=2 (source: https://pypi.org/pypi/rasterio/json).'
    source_url: https://pypi.org/pypi/rasterio/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:pyparsing for tech:rasterio: PyPI requires_dist of rasterio@1.5.2: pyparsing>=3.0 (source: https://pypi.org/pypi/rasterio/json).'
    source_url: https://pypi.org/pypi/rasterio/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-009
    claim: 'Staging draft evidence: relationship integrates_with tech:ipython for tech:rasterio: PyPI extra "ipython" of rasterio@1.5.2 optionally pulls in ipython>=2.0 (source: https://pypi.org/pypi/rasterio/json).'
    source_url: https://pypi.org/pypi/rasterio/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-010
    claim: 'Staging draft evidence: relationship integrates_with tech:matplotlib for tech:rasterio: PyPI extra "plot" of rasterio@1.5.2 optionally pulls in matplotlib (source: https://pypi.org/pypi/rasterio/json).'
    source_url: https://pypi.org/pypi/rasterio/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-011
    claim: 'Staging draft evidence: relationship integrates_with tech:boto3 for tech:rasterio: PyPI extra "s3" of rasterio@1.5.2 optionally pulls in boto3>=1.2.4 (source: https://pypi.org/pypi/rasterio/json).'
    source_url: https://pypi.org/pypi/rasterio/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "rasterio"
  install_command: "pip install rasterio"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Rasterio contributors
  type: unknown
---

# rasterio

## Overview
Fast and direct raster I/O for use with NumPy.

## When to use
- You are working on a pypi project and need: Fast and direct raster I/O for use with NumPy.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install rasterio
```

## Configuration and usage
See the upstream documentation at https://rasterio.readthedocs.io/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.5.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists rasterio version 1.5.2 under license BSD-3-Clause (accessed 2026-12-12). | pypi.org/pypi/rasterio/json | 2026-12-12 |
| `ev-002` | Demand evidence: 8,057,181 PyPI downloads last month (pypistats.org); named in 2026 geospatial library roundups (docodehere.com, geoapify.com). | pypistats.org/packages/rasterio | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
