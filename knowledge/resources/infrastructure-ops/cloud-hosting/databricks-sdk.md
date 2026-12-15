---
schema_version: "2.0.0"
id: "tech:databricks-sdk"
record_revision: 3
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
  documentation: "https://databricks-sdk-py.readthedocs.io/en/latest/getting-started.html"
  repository: "https://github.com/databricks/databricks-sdk-py"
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
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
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
  - {id: "ev-001", claim: "Official databricks/databricks-sdk-py release v0.175.0 confirms databricks-sdk version 0.175.0.", source_url: "https://github.com/databricks/databricks-sdk-py/releases/tag/v0.175.0", source_tier: "tier1_official_primary", version_scope: "0.175.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official databricks-sdk-py LICENSE file states the Apache License 2.0 terms for the repository.", source_url: "https://raw.githubusercontent.com/databricks/databricks-sdk-py/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official databricks-sdk pyproject.toml at v0.175.0 declares the databricks-sdk package and its runtime dependencies.", source_url: "https://raw.githubusercontent.com/databricks/databricks-sdk-py/v0.175.0/pyproject.toml", source_tier: "tier1_official_primary", version_scope: "0.175.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official databricks/databricks-sdk-py releases page publishes the databricks-sdk release history used for tracked majors."
    source_url: "https://github.com/databricks/databricks-sdk-py/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official databricks-sdk pyproject.toml at HEAD lists requests>=2.28.1,<3 among runtime dependencies."
    source_url: "https://raw.githubusercontent.com/databricks/databricks-sdk-py/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official databricks-sdk pyproject.toml at HEAD lists google-auth~=2.0 among runtime dependencies."
    source_url: "https://raw.githubusercontent.com/databricks/databricks-sdk-py/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official databricks-sdk pyproject.toml at HEAD lists urllib3>=1.26,<3 among runtime dependencies."
    source_url: "https://raw.githubusercontent.com/databricks/databricks-sdk-py/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official databricks-sdk pyproject.toml at HEAD declares pytest in its dev extra."
    source_url: "https://raw.githubusercontent.com/databricks/databricks-sdk-py/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official databricks-sdk pyproject.toml at HEAD declares pytest-cov in its dev extra."
    source_url: "https://raw.githubusercontent.com/databricks/databricks-sdk-py/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official databricks-sdk pyproject.toml at HEAD declares pytest-xdist>=3.6.1,<4.0 in its dev extra."
    source_url: "https://raw.githubusercontent.com/databricks/databricks-sdk-py/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official databricks-sdk pyproject.toml at HEAD declares pytest-mock in its dev extra."
    source_url: "https://raw.githubusercontent.com/databricks/databricks-sdk-py/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official databricks-sdk pyproject.toml at HEAD declares ruff==0.5.6 in its dev extra."
    source_url: "https://raw.githubusercontent.com/databricks/databricks-sdk-py/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official databricks-sdk pyproject.toml at HEAD declares wheel in its dev extra."
    source_url: "https://raw.githubusercontent.com/databricks/databricks-sdk-py/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official databricks-sdk pyproject.toml at HEAD declares ipython in its dev extra."
    source_url: "https://raw.githubusercontent.com/databricks/databricks-sdk-py/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official databricks-sdk pyproject.toml at HEAD declares openai in its dev extra."
    source_url: "https://raw.githubusercontent.com/databricks/databricks-sdk-py/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official databricks-sdk pyproject.toml at HEAD declares httpx in its dev extra."
    source_url: "https://raw.githubusercontent.com/databricks/databricks-sdk-py/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official databricks-sdk pyproject.toml at HEAD declares grpcio>=1.81.1,<2 in its dev extra."
    source_url: "https://raw.githubusercontent.com/databricks/databricks-sdk-py/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official databricks-sdk pyproject.toml at HEAD declares build in its dev extra."
    source_url: "https://raw.githubusercontent.com/databricks/databricks-sdk-py/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-019"
    claim: "Official databricks/databricks-sdk-py repository is the canonical source repository for the Databricks SDK for Python."
    source_url: "https://github.com/databricks/databricks-sdk-py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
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
