---
schema_version: "2.0.0"
id: "tech:databricks-sdk"
record_revision: 2
kind: "library"
name: "databricks-sdk"
aliases: []
summary: The Databricks SDK for Python includes functionality to accelerate development with Python for the Databricks Lakehouse and covers all public Databricks REST API operations.
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["open-source"]
external_ids: {pypi_package: "databricks-sdk"}
links:
  official_site: "https://databricks-sdk-py.readthedocs.io"
  documentation: null
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "Apache-2.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "Apache-2.0 licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 0.175.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.175.0", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2023-03-24"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Databricks SDK for Python (Beta)."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:google-auth
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:urllib3
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:pytest-cov
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:pytest-xdist
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:pytest-mock
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:ruff
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:wheel
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:ipython
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:openai-api
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:httpx
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:grpc
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:build
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists databricks-sdk version 0.175.0 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/databricks-sdk/json", "source_tier": "tier2_registry_advisory", "version_scope": "0.175.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 87,499,200 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/databricks-sdk", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms databricks-sdk module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/databricks-sdk/json","source_tier":"tier2_registry_advisory","version_scope":"0.175.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:databricks-sdk: versions.tracked_majors (source: https://pypi.org/pypi/databricks-sdk/json).'
    source_url: https://pypi.org/pypi/databricks-sdk/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:requests for tech:databricks-sdk: PyPI requires_dist of databricks-sdk@0.175.0: requests<3,>=2.28.1 (source: https://pypi.org/pypi/databricks-sdk/json).'
    source_url: https://pypi.org/pypi/databricks-sdk/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:google-auth for tech:databricks-sdk: PyPI requires_dist of databricks-sdk@0.175.0: google-auth~=2.0 (source: https://pypi.org/pypi/databricks-sdk/json).'
    source_url: https://pypi.org/pypi/databricks-sdk/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:urllib3 for tech:databricks-sdk: PyPI requires_dist of databricks-sdk@0.175.0: urllib3<3,>=1.26 (source: https://pypi.org/pypi/databricks-sdk/json).'
    source_url: https://pypi.org/pypi/databricks-sdk/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:databricks-sdk: PyPI requires_dist of databricks-sdk@0.175.0: pytest; extra == "dev" (source: https://pypi.org/pypi/databricks-sdk/json).'
    source_url: https://pypi.org/pypi/databricks-sdk/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:pytest-cov for tech:databricks-sdk: PyPI requires_dist of databricks-sdk@0.175.0: pytest-cov; extra == "dev" (source: https://pypi.org/pypi/databricks-sdk/json).'
    source_url: https://pypi.org/pypi/databricks-sdk/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:pytest-xdist for tech:databricks-sdk: PyPI requires_dist of databricks-sdk@0.175.0: pytest-xdist<4.0,>=3.6.1; extra == "dev" (source: https://pypi.org/pypi/databricks-sdk/json).'
    source_url: https://pypi.org/pypi/databricks-sdk/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:pytest-mock for tech:databricks-sdk: PyPI requires_dist of databricks-sdk@0.175.0: pytest-mock; extra == "dev" (source: https://pypi.org/pypi/databricks-sdk/json).'
    source_url: https://pypi.org/pypi/databricks-sdk/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:ruff for tech:databricks-sdk: PyPI requires_dist of databricks-sdk@0.175.0: ruff==0.5.6; extra == "dev" (source: https://pypi.org/pypi/databricks-sdk/json).'
    source_url: https://pypi.org/pypi/databricks-sdk/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:wheel for tech:databricks-sdk: PyPI requires_dist of databricks-sdk@0.175.0: wheel; extra == "dev" (source: https://pypi.org/pypi/databricks-sdk/json).'
    source_url: https://pypi.org/pypi/databricks-sdk/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:ipython for tech:databricks-sdk: PyPI requires_dist of databricks-sdk@0.175.0: ipython; extra == "dev" (source: https://pypi.org/pypi/databricks-sdk/json).'
    source_url: https://pypi.org/pypi/databricks-sdk/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:openai-api for tech:databricks-sdk: PyPI requires_dist of databricks-sdk@0.175.0: openai; extra == "dev" (source: https://pypi.org/pypi/databricks-sdk/json).'
    source_url: https://pypi.org/pypi/databricks-sdk/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:httpx for tech:databricks-sdk: PyPI requires_dist of databricks-sdk@0.175.0: httpx; extra == "dev" (source: https://pypi.org/pypi/databricks-sdk/json).'
    source_url: https://pypi.org/pypi/databricks-sdk/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:grpc for tech:databricks-sdk: PyPI requires_dist of databricks-sdk@0.175.0: grpcio<2,>=1.81.1; extra == "dev" (source: https://pypi.org/pypi/databricks-sdk/json).'
    source_url: https://pypi.org/pypi/databricks-sdk/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:build for tech:databricks-sdk: PyPI requires_dist of databricks-sdk@0.175.0: build; extra == "dev" (source: https://pypi.org/pypi/databricks-sdk/json).'
    source_url: https://pypi.org/pypi/databricks-sdk/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: registry draft applied to tech:databricks-sdk: maintainer.name, maintainer.type, maintainer.url (source: https://databricks-sdk-py.readthedocs.io/en/latest/).'
    source_url: https://databricks-sdk-py.readthedocs.io/en/latest/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-020
    claim: 'Staging draft evidence: summary enriched from official page (source: https://databricks-sdk-py.readthedocs.io/en/latest/). Official docs: ''The Databricks SDK for Python includes functionality to accelerate development with Python for the Databricks Lakehous…'
    source_url: https://databricks-sdk-py.readthedocs.io/en/latest/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "databricks-sdk"
  install_command: "pip install databricks-sdk"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Databricks
  type: company
  url: https://github.com/databricks
---

# databricks-sdk

## Overview
Databricks SDK for Python (Beta).

## When to use
- You are working on a pypi project and need: Databricks SDK for Python (Beta).

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install databricks-sdk
```

## Configuration and usage
See the upstream documentation at https://databricks-sdk-py.readthedocs.io; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 0.175.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists databricks-sdk version 0.175.0 under license Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/databricks-sdk/json | 2026-12-12 |
| `ev-002` | Demand evidence: 87,499,200 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/databricks-sdk | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
