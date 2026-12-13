---
schema_version: "2.0.0"
id: "tech:astropy"
record_revision: 2
kind: "library"
name: "astropy"
aliases: []
summary: "Astronomy and astrophysics core library."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "astropy", github_repo: "astropy/astropy"}
links:
  official_site: "https://docs.astropy.org"
  documentation: https://www.astropy.org
  repository: "https://github.com/astropy/astropy"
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
  note: "Listed on the PyPI registry at version 8.0.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "8.0.3", lts: null, tracked_majors: [{"major": "8", "status": "current", "released_at": "2026-06-16"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Astronomy and astrophysics core library."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:pyyaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:scipy
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:matplotlib
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:narwhals
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:ipython
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:dask
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:h5py
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:arrow
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:beautifulsoup4
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:bleach
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:sortedcontainers
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:pytz
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:fsspec
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:s3fs
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:coverage
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:hypothesis
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-025"]
  - target_id: tech:pytest-cov
    relation: requires
    status: unknown
    evidence_ids: ["ev-026"]
  - target_id: tech:pytest-xdist
    relation: requires
    status: unknown
    evidence_ids: ["ev-027"]
  - target_id: tech:threadpoolctl
    relation: requires
    status: unknown
    evidence_ids: ["ev-028"]
  - target_id: tech:sphinx
    relation: requires
    status: unknown
    evidence_ids: ["ev-029"]
  - target_id: tech:jinja2
    relation: requires
    status: unknown
    evidence_ids: ["ev-030"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists astropy version 8.0.3 under license BSD-3-Clause (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/astropy/json", "source_tier": "tier2_registry_advisory", "version_scope": "8.0.3", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 4,673,013 PyPI downloads last month (pypistats.org); named in 2026 quant-finance library roundups (dataloopr.com).", "source_url": "https://pypistats.org/packages/astropy", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "Tracked majors (8) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/astropy/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-004","claim":"PyPI registry confirms astropy module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/astropy/json","source_tier":"tier2_registry_advisory","version_scope":"8.0.3","observed_at":"2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:astropy: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/astropy/astropy).'
    source_url: https://github.com/astropy/astropy
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:astropy: PyPI requires_dist of astropy@8.0.3: numpy>=2.0 (source: https://pypi.org/pypi/astropy/json).'
    source_url: https://pypi.org/pypi/astropy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:packaging for tech:astropy: PyPI requires_dist of astropy@8.0.3: packaging>=25.0 (source: https://pypi.org/pypi/astropy/json).'
    source_url: https://pypi.org/pypi/astropy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:pyyaml for tech:astropy: PyPI requires_dist of astropy@8.0.3: PyYAML>=6.0.0 (source: https://pypi.org/pypi/astropy/json).'
    source_url: https://pypi.org/pypi/astropy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:scipy for tech:astropy: PyPI requires_dist of astropy@8.0.3: scipy>=1.13; extra == "recommended" (source: https://pypi.org/pypi/astropy/json).'
    source_url: https://pypi.org/pypi/astropy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:matplotlib for tech:astropy: PyPI requires_dist of astropy@8.0.3: matplotlib>=3.8.4; extra == "recommended" (source: https://pypi.org/pypi/astropy/json).'
    source_url: https://pypi.org/pypi/astropy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:narwhals for tech:astropy: PyPI requires_dist of astropy@8.0.3: narwhals>=1.42.0; extra == "recommended" (source: https://pypi.org/pypi/astropy/json).'
    source_url: https://pypi.org/pypi/astropy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:ipython for tech:astropy: PyPI requires_dist of astropy@8.0.3: ipython>=8.0.0; extra == "ipython" (source: https://pypi.org/pypi/astropy/json).'
    source_url: https://pypi.org/pypi/astropy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:pandas for tech:astropy: PyPI requires_dist of astropy@8.0.3: pandas>=2.2.2; extra == "jupyter" (source: https://pypi.org/pypi/astropy/json).'
    source_url: https://pypi.org/pypi/astropy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:dask for tech:astropy: PyPI requires_dist of astropy@8.0.3: dask[dataframe]>=2024.8.0; extra == "all" (source: https://pypi.org/pypi/astropy/json).'
    source_url: https://pypi.org/pypi/astropy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:h5py for tech:astropy: PyPI requires_dist of astropy@8.0.3: h5py>=3.11.0; extra == "all" (source: https://pypi.org/pypi/astropy/json).'
    source_url: https://pypi.org/pypi/astropy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:arrow for tech:astropy: PyPI requires_dist of astropy@8.0.3: pyarrow>=16.0; extra == "all" (source: https://pypi.org/pypi/astropy/json).'
    source_url: https://pypi.org/pypi/astropy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:beautifulsoup4 for tech:astropy: PyPI requires_dist of astropy@8.0.3: beautifulsoup4>=4.11.2; extra == "all" (source: https://pypi.org/pypi/astropy/json).'
    source_url: https://pypi.org/pypi/astropy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:bleach for tech:astropy: PyPI requires_dist of astropy@8.0.3: bleach>=3.2.1; extra == "all" (source: https://pypi.org/pypi/astropy/json).'
    source_url: https://pypi.org/pypi/astropy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:sortedcontainers for tech:astropy: PyPI requires_dist of astropy@8.0.3: sortedcontainers>=2.1.0; extra == "all" (source: https://pypi.org/pypi/astropy/json).'
    source_url: https://pypi.org/pypi/astropy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: relationship requires tech:pytz for tech:astropy: PyPI requires_dist of astropy@8.0.3: pytz>=2016.10; extra == "all" (source: https://pypi.org/pypi/astropy/json).'
    source_url: https://pypi.org/pypi/astropy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: 'Staging draft evidence: relationship requires tech:fsspec for tech:astropy: PyPI requires_dist of astropy@8.0.3: fsspec[http,s3]>=2023.4.0; extra == "all" (source: https://pypi.org/pypi/astropy/json).'
    source_url: https://pypi.org/pypi/astropy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-022
    claim: 'Staging draft evidence: relationship requires tech:s3fs for tech:astropy: PyPI requires_dist of astropy@8.0.3: s3fs>=2023.4.0; extra == "all" (source: https://pypi.org/pypi/astropy/json).'
    source_url: https://pypi.org/pypi/astropy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-023
    claim: 'Staging draft evidence: relationship requires tech:coverage for tech:astropy: PyPI requires_dist of astropy@8.0.3: coverage>=7.2.0; extra == "test" (source: https://pypi.org/pypi/astropy/json).'
    source_url: https://pypi.org/pypi/astropy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-024
    claim: 'Staging draft evidence: relationship requires tech:hypothesis for tech:astropy: PyPI requires_dist of astropy@8.0.3: hypothesis>=6.84.0; extra == "test" (source: https://pypi.org/pypi/astropy/json).'
    source_url: https://pypi.org/pypi/astropy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-025
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:astropy: PyPI requires_dist of astropy@8.0.3: pytest>=8.0.1; extra == "test" (source: https://pypi.org/pypi/astropy/json).'
    source_url: https://pypi.org/pypi/astropy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-026
    claim: 'Staging draft evidence: relationship requires tech:pytest-cov for tech:astropy: PyPI requires_dist of astropy@8.0.3: pytest-cov>=2.3.1; extra == "test" (source: https://pypi.org/pypi/astropy/json).'
    source_url: https://pypi.org/pypi/astropy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-027
    claim: 'Staging draft evidence: relationship requires tech:pytest-xdist for tech:astropy: PyPI requires_dist of astropy@8.0.3: pytest-xdist>=3.6.0; extra == "test" (source: https://pypi.org/pypi/astropy/json).'
    source_url: https://pypi.org/pypi/astropy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-028
    claim: 'Staging draft evidence: relationship requires tech:threadpoolctl for tech:astropy: PyPI requires_dist of astropy@8.0.3: threadpoolctl>=3.0.0; extra == "test" (source: https://pypi.org/pypi/astropy/json).'
    source_url: https://pypi.org/pypi/astropy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-029
    claim: 'Staging draft evidence: relationship requires tech:sphinx for tech:astropy: PyPI requires_dist of astropy@8.0.3: sphinx<9,>=8.2.0; extra == "docs" (source: https://pypi.org/pypi/astropy/json).'
    source_url: https://pypi.org/pypi/astropy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-030
    claim: 'Staging draft evidence: relationship requires tech:jinja2 for tech:astropy: PyPI requires_dist of astropy@8.0.3: Jinja2>=3.1.3; extra == "docs" (source: https://pypi.org/pypi/astropy/json).'
    source_url: https://pypi.org/pypi/astropy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "astropy"
  install_command: "pip install astropy"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: astropy
  type: company
  url: https://github.com/astropy
---

# astropy

## Overview
Astronomy and astrophysics core library.

## When to use
- You are working on a pypi project and need: Astronomy and astrophysics core library.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install astropy
```

## Configuration and usage
See the upstream documentation at https://docs.astropy.org; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 8.0.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists astropy version 8.0.3 under license BSD-3-Clause (accessed 2026-12-12). | pypi.org/pypi/astropy/json | 2026-12-12 |
| `ev-002` | Demand evidence: 4,673,013 PyPI downloads last month (pypistats.org); named in 2026 quant-finance library roundups (dataloopr.com). | pypistats.org/packages/astropy | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
