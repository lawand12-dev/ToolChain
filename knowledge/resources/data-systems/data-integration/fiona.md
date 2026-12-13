---
schema_version: "2.0.0"
id: "tech:fiona"
record_revision: 2
kind: "library"
name: "fiona"
aliases: []
summary: "Fiona reads and writes spatial data files."
primary_category: "data-systems"
subcategory: "data-integration"
tags: ["open-source"]
external_ids: {pypi_package: "fiona", github_repo: "Toblerity/Fiona"}
links:
  official_site: "https://fiona.readthedocs.io/"
  documentation: null
  repository: "https://github.com/Toblerity/Fiona"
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
  note: "Listed on the PyPI registry at version 1.10.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.10.1", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2011-12-21"}, {major: "1", status: "current", released_at: "2013-07-30"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Fiona reads and writes spatial data files."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:attrs
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:click
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:click-plugins
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:importlib-metadata
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:pyparsing
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:shapely
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:boto3
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:aiohttp
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:fsspec
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:pytest-cov
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:pytz
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists fiona version 1.10.1 under license BSD License (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/fiona/json", "source_tier": "tier2_registry_advisory", "version_scope": "1.10.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 3,564,885 PyPI downloads last month (pypistats.org); named in 2026 geospatial library roundups (docodehere.com, geoapify.com).", "source_url": "https://pypistats.org/packages/fiona", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms fiona module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/fiona/json","source_tier":"tier2_registry_advisory","version_scope":"1.10.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:fiona: maintainer.name, maintainer.type (source: https://pypi.org/pypi/fiona/json).'
    source_url: https://pypi.org/pypi/fiona/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:attrs for tech:fiona: PyPI requires_dist of fiona@1.10.1: attrs>=19.2.0 (source: https://pypi.org/pypi/fiona/json).'
    source_url: https://pypi.org/pypi/fiona/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:click for tech:fiona: PyPI requires_dist of fiona@1.10.1: click~=8.0 (source: https://pypi.org/pypi/fiona/json).'
    source_url: https://pypi.org/pypi/fiona/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:click-plugins for tech:fiona: PyPI requires_dist of fiona@1.10.1: click-plugins>=1.0 (source: https://pypi.org/pypi/fiona/json).'
    source_url: https://pypi.org/pypi/fiona/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:importlib-metadata for tech:fiona: PyPI requires_dist of fiona@1.10.1: importlib-metadata; python_version < "3.10" (source: https://pypi.org/pypi/fiona/json).'
    source_url: https://pypi.org/pypi/fiona/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:pyparsing for tech:fiona: PyPI requires_dist of fiona@1.10.1: pyparsing; extra == "calc" (source: https://pypi.org/pypi/fiona/json).'
    source_url: https://pypi.org/pypi/fiona/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:shapely for tech:fiona: PyPI requires_dist of fiona@1.10.1: shapely; extra == "calc" (source: https://pypi.org/pypi/fiona/json).'
    source_url: https://pypi.org/pypi/fiona/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:boto3 for tech:fiona: PyPI requires_dist of fiona@1.10.1: boto3>=1.3.1; extra == "s3" (source: https://pypi.org/pypi/fiona/json).'
    source_url: https://pypi.org/pypi/fiona/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:aiohttp for tech:fiona: PyPI requires_dist of fiona@1.10.1: aiohttp; extra == "test" (source: https://pypi.org/pypi/fiona/json).'
    source_url: https://pypi.org/pypi/fiona/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:fsspec for tech:fiona: PyPI requires_dist of fiona@1.10.1: fsspec; extra == "test" (source: https://pypi.org/pypi/fiona/json).'
    source_url: https://pypi.org/pypi/fiona/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:fiona: PyPI requires_dist of fiona@1.10.1: pytest>=7; extra == "test" (source: https://pypi.org/pypi/fiona/json).'
    source_url: https://pypi.org/pypi/fiona/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:pytest-cov for tech:fiona: PyPI requires_dist of fiona@1.10.1: pytest-cov; extra == "test" (source: https://pypi.org/pypi/fiona/json).'
    source_url: https://pypi.org/pypi/fiona/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:pytz for tech:fiona: PyPI requires_dist of fiona@1.10.1: pytz; extra == "test" (source: https://pypi.org/pypi/fiona/json).'
    source_url: https://pypi.org/pypi/fiona/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "fiona"
  install_command: "pip install fiona"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Sean Gillies
  type: unknown
---

# fiona

## Overview
Fiona reads and writes spatial data files.

## When to use
- You are working on a pypi project and need: Fiona reads and writes spatial data files.

## When to avoid
- Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install fiona
```

## Configuration and usage
See the upstream documentation at https://fiona.readthedocs.io/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.10.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists fiona version 1.10.1 under license BSD License (accessed 2026-12-12). | pypi.org/pypi/fiona/json | 2026-12-12 |
| `ev-002` | Demand evidence: 3,564,885 PyPI downloads last month (pypistats.org); named in 2026 geospatial library roundups (docodehere.com, geoapify.com). | pypistats.org/packages/fiona | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
