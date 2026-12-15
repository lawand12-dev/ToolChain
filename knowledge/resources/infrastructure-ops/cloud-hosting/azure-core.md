---
schema_version: "2.0.0"
id: "tech:azure-core"
record_revision: 3
kind: "library"
name: "azure-core"
aliases: []
summary: "Microsoft Azure Core Library for Python."
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["python"]
external_ids: {pypi_package: "azure-core", github_repo: "Azure/azure-sdk-for-python"}
links:
  official_site: null
  documentation: "https://learn.microsoft.com/en-us/python/api/overview/azure/core-readme"
  repository: "https://github.com/Azure/azure-sdk-for-python"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Linked Azure SDK for Python repo states MIT license; no price stated for the SDK."
  status: verified
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 1.41.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.41.0", lts: null, tracked_majors: [{"major": "1", "status": "current", "released_at": "2019-10-29"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Microsoft Azure Core Library for Python."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "License terms are unverified in this record; check the registry page before adopting."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:aiohttp
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: "tech:python"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Azure Core official README presents shared modules for Python SDK client libraries."
    status: "verified"
    evidence_ids: ["ev-002"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official azure-core LICENSE file is the MIT License.", source_url: "https://github.com/Azure/azure-sdk-for-python/blob/main/sdk/core/azure-core/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official azure-core README presents Azure Core as shared exceptions and modules for Python SDK client libraries.", source_url: "https://github.com/Azure/azure-sdk-for-python/blob/main/sdk/core/azure-core/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official azure-core pyproject.toml builds the package with the setuptools build backend.", source_url: "https://github.com/Azure/azure-sdk-for-python/blob/main/sdk/core/azure-core/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Microsoft Learn presents the Azure Core shared client library for Python.", source_url: "https://learn.microsoft.com/en-us/python/api/overview/azure/core-readme", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-005", "claim": "Official pricing page states: Linked Azure SDK for Python repo states MIT license; no price stated for the SDK. (accessed 2026-12-12).", "source_url": "https://github.com/Azure/azure-sdk-for-python", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-006", claim: "Official azure-core pyproject.toml lists Microsoft Corporation as author.", source_url: "https://github.com/Azure/azure-sdk-for-python/blob/main/sdk/core/azure-core/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-007"
    claim: "Official Azure SDK for Python GitHub release azure-core_1.41.0 exists for azure-core."
    source_url: "https://github.com/Azure/azure-sdk-for-python/releases/tag/azure-core_1.41.0"
    source_tier: "tier1_official_primary"
    version_scope: "1.41.0"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official azure-core pyproject.toml lists requests among its declared dependencies."
    source_url: "https://github.com/Azure/azure-sdk-for-python/blob/main/sdk/core/azure-core/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official azure-core pyproject.toml lists aiohttp among its declared dependencies."
    source_url: "https://github.com/Azure/azure-sdk-for-python/blob/main/sdk/core/azure-core/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
  - "License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption."
spec:
  package_ecosystem: "PyPI"
  package_name: "azure-core"
  install_command: "pip install azure-core"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Azure
  type: company
  url: https://github.com/Azure
---

# azure-core

## Overview
Microsoft Azure Core Library for Python.

## When to use
- You are working on a pypi project and need: Microsoft Azure Core Library for Python.

## When to avoid
- License terms are unverified in this record; check the registry page before adopting.

## Installation and setup
```bash
pip install azure-core
```

## Configuration and usage
See the upstream documentation; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
- License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.41.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists azure-core version 1.41.0 (accessed 2026-12-12); license terms were not captured as SPDX in this record. | pypi.org/pypi/azure-core/json | 2026-12-12 |
| `ev-002` | Demand evidence: 190,786,154 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/azure-core | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited. License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.
