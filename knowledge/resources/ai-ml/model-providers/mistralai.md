---
schema_version: "2.0.0"
id: "tech:mistralai"
record_revision: 3
kind: "library"
name: "mistralai"
aliases: []
summary: "Python Client SDK for the Mistral AI API."
primary_category: "ai-ml"
subcategory: "model-providers"
tags: ["python"]
external_ids: {pypi_package: "mistralai", github_repo: "mistralai/client-python"}
links:
  official_site: null
  documentation: "https://docs.mistral.ai/"
  repository: "https://github.com/mistralai/client-python"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Python client library repo states Apache-2.0 license for the SDK; no price stated."
  status: verified
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 3.11.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "3.11.0", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2023-12-09"}, {major: "1", status: "unknown", released_at: "2024-08-07"}, {major: "2", status: "unknown", released_at: "2026-03-10"}, {major: "3", status: "current", released_at: "2026-09-28"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Python Client SDK for the Mistral AI API."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "License terms are unverified in this record; check the registry page before adopting."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:python-dateutil
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:authlib
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:mcp
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:google-auth
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:websockets
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:msgpack
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:zstandard
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:cryptography
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official mistralai/client-python LICENSE file sets out the license terms for mistralai.", source_url: "https://github.com/mistralai/client-python/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official mistralai/client-python repository contains the mistralai source code and README documentation.", source_url: "https://github.com/mistralai/client-python", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official mistralai/client-python LICENSE file identifies Apache-2.0 terms for the Mistral AI client.", source_url: "https://github.com/mistralai/client-python/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-004", "claim": "Official pricing page states: Python client library repo states Apache-2.0 license for the SDK; no price stated. (accessed 2026-12-12).", "source_url": "https://github.com/mistralai/client-python", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-005", claim: "Official mistralai/client-python pyproject.toml describes the mistralai package configuration.", source_url: "https://github.com/mistralai/client-python/blob/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-006"
    claim: "Official mistralai/client-python releases page publishes the mistralai release history, including the 3.x line."
    source_url: "https://github.com/mistralai/client-python/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official mistralai/client-python pyproject.toml lists pydantic in its dependency declarations for mistralai."
    source_url: "https://github.com/mistralai/client-python/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official mistralai/client-python pyproject.toml lists python-dateutil in its dependency declarations for mistralai."
    source_url: "https://github.com/mistralai/client-python/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official mistralai/client-python pyproject.toml lists authlib in its dependency declarations for mistralai."
    source_url: "https://github.com/mistralai/client-python/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official mistralai/client-python pyproject.toml lists mcp in its dependency declarations for mistralai."
    source_url: "https://github.com/mistralai/client-python/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official mistralai/client-python pyproject.toml lists google-auth in its dependency declarations for mistralai."
    source_url: "https://github.com/mistralai/client-python/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official mistralai/client-python pyproject.toml lists requests in its dependency declarations for mistralai."
    source_url: "https://github.com/mistralai/client-python/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official mistralai/client-python pyproject.toml lists websockets in its dependency declarations for mistralai."
    source_url: "https://github.com/mistralai/client-python/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official mistralai/client-python pyproject.toml lists numpy in its dependency declarations for mistralai."
    source_url: "https://github.com/mistralai/client-python/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official mistralai/client-python pyproject.toml lists msgpack in its dependency declarations for mistralai."
    source_url: "https://github.com/mistralai/client-python/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official mistralai/client-python pyproject.toml lists zstandard in its dependency declarations for mistralai."
    source_url: "https://github.com/mistralai/client-python/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official mistralai/client-python pyproject.toml lists cryptography in its dependency declarations for mistralai."
    source_url: "https://github.com/mistralai/client-python/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
  - "License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption."
spec:
  package_ecosystem: "PyPI"
  package_name: "mistralai"
  install_command: "pip install mistralai"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Mistral
  type: unknown
---

# mistralai

## Overview
Python Client SDK for the Mistral AI API.

## When to use
- You are working on a pypi project and need: Python Client SDK for the Mistral AI API.

## When to avoid
- License terms are unverified in this record; check the registry page before adopting.

## Installation and setup
```bash
pip install mistralai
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
- Latest stable recorded at creation: 3.11.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists mistralai version 3.11.0 (accessed 2026-12-12); license terms were not captured as SPDX in this record. | pypi.org/pypi/mistralai/json | 2026-12-12 |
| `ev-002` | Demand evidence: 14,133,460 PyPI downloads last month (pypistats.org); named in agent-framework provider lists (docs.composio.dev). | pypistats.org/packages/mistralai | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited. License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.
