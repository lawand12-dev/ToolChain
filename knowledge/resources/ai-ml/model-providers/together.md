---
schema_version: "2.0.0"
id: "tech:together"
record_revision: 3
kind: "library"
name: "together"
aliases: []
summary: "The official Python library for the together API."
primary_category: "ai-ml"
subcategory: "model-providers"
tags: ["open-source"]
external_ids: {pypi_package: "together", github_repo: "togethercomputer/together-py"}
links:
  official_site: "https://docs.together.ai/"
  documentation: "https://docs.together.ai/docs/quickstart"
  repository: "https://github.com/togethercomputer/together-py"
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
  note: "Listed on the PyPI registry at version 3.7.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "3.7.0", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2023-04-05"}, {major: "1", status: "unknown", released_at: "2024-04-05"}, {major: "2", status: "unknown", released_at: "2026-02-04"}, {major: "3", status: "current", released_at: "2026-10-22"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: The official Python library for the together API."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:anyio
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:cyclopts
    relation: requires
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: tech:distro
    relation: requires
    status: verified
    evidence_ids: ["ev-008"]
  - target_id: tech:filelock
    relation: requires
    status: verified
    evidence_ids: ["ev-009"]
  - target_id: tech:httpx
    relation: requires
    status: verified
    evidence_ids: ["ev-010"]
  - target_id: tech:pydantic
    relation: requires
    status: verified
    evidence_ids: ["ev-011"]
  - target_id: tech:rich
    relation: requires
    status: verified
    evidence_ids: ["ev-012"]
  - target_id: tech:tomli
    relation: requires
    status: verified
    evidence_ids: ["ev-013"]
  - target_id: tech:aiofiles
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-014"]
  - target_id: tech:aiohttp
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-015"]
  - target_id: tech:pyyaml
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-016"]
  - target_id: tech:questionary
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-017"]
  - target_id: tech:arrow
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-018"]
  - target_id: tech:websockets
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-019"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official togethercomputer/together-py LICENSE file sets out the license terms for together.", source_url: "https://github.com/togethercomputer/together-py/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official togethercomputer/together-py repository contains the together source code and README documentation.", source_url: "https://github.com/togethercomputer/together-py", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official togethercomputer/together-py pyproject.toml describes the together package configuration.", source_url: "https://github.com/togethercomputer/together-py/blob/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official togethercomputer/together-py releases page publishes the together release history, including the 3.x line."
    source_url: "https://github.com/togethercomputer/together-py/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official togethercomputer/together-py pyproject.toml defines the together package configuration."
    source_url: "https://github.com/togethercomputer/together-py/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official togethercomputer/together-py pyproject.toml lists anyio in its dependency declarations for together."
    source_url: "https://github.com/togethercomputer/together-py/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official togethercomputer/together-py pyproject.toml lists cyclopts in its dependency declarations for together."
    source_url: "https://github.com/togethercomputer/together-py/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official togethercomputer/together-py pyproject.toml lists distro in its dependency declarations for together."
    source_url: "https://github.com/togethercomputer/together-py/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official togethercomputer/together-py pyproject.toml lists filelock in its dependency declarations for together."
    source_url: "https://github.com/togethercomputer/together-py/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official togethercomputer/together-py pyproject.toml lists httpx in its dependency declarations for together."
    source_url: "https://github.com/togethercomputer/together-py/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official togethercomputer/together-py pyproject.toml lists pydantic in its dependency declarations for together."
    source_url: "https://github.com/togethercomputer/together-py/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official togethercomputer/together-py pyproject.toml lists rich in its dependency declarations for together."
    source_url: "https://github.com/togethercomputer/together-py/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official togethercomputer/together-py pyproject.toml lists tomli in its dependency declarations for together."
    source_url: "https://github.com/togethercomputer/together-py/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official togethercomputer/together-py pyproject.toml lists aiofiles in its dependency declarations for together."
    source_url: "https://github.com/togethercomputer/together-py/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official togethercomputer/together-py pyproject.toml lists aiohttp in its dependency declarations for together."
    source_url: "https://github.com/togethercomputer/together-py/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official togethercomputer/together-py pyproject.toml lists pyyaml in its dependency declarations for together."
    source_url: "https://github.com/togethercomputer/together-py/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official togethercomputer/together-py pyproject.toml lists questionary in its dependency declarations for together."
    source_url: "https://github.com/togethercomputer/together-py/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official togethercomputer/together-py pyproject.toml lists pyarrow in its dependency declarations for together."
    source_url: "https://github.com/togethercomputer/together-py/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-019"
    claim: "Official togethercomputer/together-py pyproject.toml lists websockets in its dependency declarations for together."
    source_url: "https://github.com/togethercomputer/together-py/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "together"
  install_command: "pip install together"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: togethercomputer
  type: company
  url: https://github.com/togethercomputer
---

# together

## Overview
The official Python library for the together API.

## When to use
- You are working on a pypi project and need: The official Python library for the together API.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install together
```

## Configuration and usage
See the upstream documentation at https://docs.together.ai/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.7.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists together version 3.7.0 under license Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/together/json | 2026-12-12 |
| `ev-002` | Demand evidence: 1,895,026 PyPI downloads last month (pypistats.org); named in agent-framework provider lists (docs.composio.dev). | pypistats.org/packages/together | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
