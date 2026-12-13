---
schema_version: "2.0.0"
id: "tech:huggingface-hub"
record_revision: 2
kind: "library"
name: "huggingface-hub"
aliases: []
summary: "Client library to download and publish models, datasets and other repos on the huggingface.co hub."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "huggingface-hub", github_repo: "huggingface/huggingface_hub"}
links:
  official_site: null
  documentation: https://huggingface.co/docs/huggingface_hub
  repository: "https://github.com/huggingface/huggingface_hub"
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
  note: "Listed on the PyPI registry at version 2.7.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "2.7.0", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2020-12-23"}, {major: "1", status: "unknown", released_at: "2025-10-27"}, {major: "2", status: "current", released_at: "2026-09-24"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Client library to download and publish models, datasets and other repos on the huggingface.co hub."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:click
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:filelock
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:fsspec
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:pyyaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:tomli
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:tqdm
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:authlib
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:fastapi
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:itsdangerous
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:pytorch
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:safetensors
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:mcp
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:jedi
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:jinja2
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:pytest-cov
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:pytest-xdist
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:pytest-asyncio
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
  - target_id: tech:pytest-mock
    relation: requires
    status: unknown
    evidence_ids: ["ev-025"]
  - target_id: tech:pillow
    relation: requires
    status: unknown
    evidence_ids: ["ev-026"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-027"]
  - target_id: tech:duckdb
    relation: requires
    status: unknown
    evidence_ids: ["ev-028"]
  - target_id: tech:gradio
    relation: requires
    status: unknown
    evidence_ids: ["ev-029"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-030"]
  - target_id: tech:ruff
    relation: requires
    status: unknown
    evidence_ids: ["ev-031"]
  - target_id: tech:mypy
    relation: requires
    status: unknown
    evidence_ids: ["ev-032"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists huggingface-hub version 2.7.0 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/huggingface-hub/json", "source_tier": "tier2_registry_advisory", "version_scope": "2.7.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 316,310,085 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/huggingface-hub", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms huggingface-hub module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/huggingface-hub/json","source_tier":"tier2_registry_advisory","version_scope":"2.7.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:huggingface-hub: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/huggingface-hub/json).'
    source_url: https://pypi.org/pypi/huggingface-hub/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:huggingface-hub: links.documentation (source: https://github.com/huggingface/huggingface_hub).'
    source_url: https://github.com/huggingface/huggingface_hub
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:click for tech:huggingface-hub: PyPI requires_dist of huggingface-hub@2.7.0: click<9.0.0,>=8.4.2 (source: https://pypi.org/pypi/huggingface-hub/json).'
    source_url: https://pypi.org/pypi/huggingface-hub/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:filelock for tech:huggingface-hub: PyPI requires_dist of huggingface-hub@2.7.0: filelock>=3.10.0 (source: https://pypi.org/pypi/huggingface-hub/json).'
    source_url: https://pypi.org/pypi/huggingface-hub/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:fsspec for tech:huggingface-hub: PyPI requires_dist of huggingface-hub@2.7.0: fsspec>=2023.5.0 (source: https://pypi.org/pypi/huggingface-hub/json).'
    source_url: https://pypi.org/pypi/huggingface-hub/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:packaging for tech:huggingface-hub: PyPI requires_dist of huggingface-hub@2.7.0: packaging>=20.9 (source: https://pypi.org/pypi/huggingface-hub/json).'
    source_url: https://pypi.org/pypi/huggingface-hub/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:pyyaml for tech:huggingface-hub: PyPI requires_dist of huggingface-hub@2.7.0: pyyaml>=5.1 (source: https://pypi.org/pypi/huggingface-hub/json).'
    source_url: https://pypi.org/pypi/huggingface-hub/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:tomli for tech:huggingface-hub: PyPI requires_dist of huggingface-hub@2.7.0: tomli>=1.1.0; python_version < "3.11" (source: https://pypi.org/pypi/huggingface-hub/json).'
    source_url: https://pypi.org/pypi/huggingface-hub/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:tqdm for tech:huggingface-hub: PyPI requires_dist of huggingface-hub@2.7.0: tqdm>=4.42.1 (source: https://pypi.org/pypi/huggingface-hub/json).'
    source_url: https://pypi.org/pypi/huggingface-hub/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:authlib for tech:huggingface-hub: PyPI requires_dist of huggingface-hub@2.7.0: authlib>=1.8.0; extra == "oauth" (source: https://pypi.org/pypi/huggingface-hub/json).'
    source_url: https://pypi.org/pypi/huggingface-hub/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:fastapi for tech:huggingface-hub: PyPI requires_dist of huggingface-hub@2.7.0: fastapi; extra == "oauth" (source: https://pypi.org/pypi/huggingface-hub/json).'
    source_url: https://pypi.org/pypi/huggingface-hub/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:itsdangerous for tech:huggingface-hub: PyPI requires_dist of huggingface-hub@2.7.0: itsdangerous; extra == "oauth" (source: https://pypi.org/pypi/huggingface-hub/json).'
    source_url: https://pypi.org/pypi/huggingface-hub/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:pytorch for tech:huggingface-hub: PyPI requires_dist of huggingface-hub@2.7.0: torch; extra == "torch" (source: https://pypi.org/pypi/huggingface-hub/json).'
    source_url: https://pypi.org/pypi/huggingface-hub/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:safetensors for tech:huggingface-hub: PyPI requires_dist of huggingface-hub@2.7.0: safetensors[torch]; extra == "torch" (source: https://pypi.org/pypi/huggingface-hub/json).'
    source_url: https://pypi.org/pypi/huggingface-hub/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:mcp for tech:huggingface-hub: PyPI requires_dist of huggingface-hub@2.7.0: mcp<2.0.0,>=1.9.4; extra == "mcp" (source: https://pypi.org/pypi/huggingface-hub/json).'
    source_url: https://pypi.org/pypi/huggingface-hub/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:jedi for tech:huggingface-hub: PyPI requires_dist of huggingface-hub@2.7.0: jedi; extra == "testing" (source: https://pypi.org/pypi/huggingface-hub/json).'
    source_url: https://pypi.org/pypi/huggingface-hub/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: relationship requires tech:jinja2 for tech:huggingface-hub: PyPI requires_dist of huggingface-hub@2.7.0: Jinja2; extra == "testing" (source: https://pypi.org/pypi/huggingface-hub/json).'
    source_url: https://pypi.org/pypi/huggingface-hub/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:huggingface-hub: PyPI requires_dist of huggingface-hub@2.7.0: pytest>=8.4.2; extra == "testing" (source: https://pypi.org/pypi/huggingface-hub/json).'
    source_url: https://pypi.org/pypi/huggingface-hub/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-022
    claim: 'Staging draft evidence: relationship requires tech:pytest-cov for tech:huggingface-hub: PyPI requires_dist of huggingface-hub@2.7.0: pytest-cov; extra == "testing" (source: https://pypi.org/pypi/huggingface-hub/json).'
    source_url: https://pypi.org/pypi/huggingface-hub/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-023
    claim: 'Staging draft evidence: relationship requires tech:pytest-xdist for tech:huggingface-hub: PyPI requires_dist of huggingface-hub@2.7.0: pytest-xdist; extra == "testing" (source: https://pypi.org/pypi/huggingface-hub/json).'
    source_url: https://pypi.org/pypi/huggingface-hub/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-024
    claim: 'Staging draft evidence: relationship requires tech:pytest-asyncio for tech:huggingface-hub: PyPI requires_dist of huggingface-hub@2.7.0: pytest-asyncio; extra == "testing" (source: https://pypi.org/pypi/huggingface-hub/json).'
    source_url: https://pypi.org/pypi/huggingface-hub/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-025
    claim: 'Staging draft evidence: relationship requires tech:pytest-mock for tech:huggingface-hub: PyPI requires_dist of huggingface-hub@2.7.0: pytest-mock; extra == "testing" (source: https://pypi.org/pypi/huggingface-hub/json).'
    source_url: https://pypi.org/pypi/huggingface-hub/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-026
    claim: 'Staging draft evidence: relationship requires tech:pillow for tech:huggingface-hub: PyPI requires_dist of huggingface-hub@2.7.0: Pillow; extra == "testing" (source: https://pypi.org/pypi/huggingface-hub/json).'
    source_url: https://pypi.org/pypi/huggingface-hub/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-027
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:huggingface-hub: PyPI requires_dist of huggingface-hub@2.7.0: numpy; extra == "testing" (source: https://pypi.org/pypi/huggingface-hub/json).'
    source_url: https://pypi.org/pypi/huggingface-hub/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-028
    claim: 'Staging draft evidence: relationship requires tech:duckdb for tech:huggingface-hub: PyPI requires_dist of huggingface-hub@2.7.0: duckdb; python_version < "3.15" and extra == "testing" (source: https://pypi.org/pypi/huggingface-hub/json).'
    source_url: https://pypi.org/pypi/huggingface-hub/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-029
    claim: 'Staging draft evidence: relationship requires tech:gradio for tech:huggingface-hub: PyPI requires_dist of huggingface-hub@2.7.0: gradio>=5.0.0; extra == "gradio" (source: https://pypi.org/pypi/huggingface-hub/json).'
    source_url: https://pypi.org/pypi/huggingface-hub/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-030
    claim: 'Staging draft evidence: relationship requires tech:requests for tech:huggingface-hub: PyPI requires_dist of huggingface-hub@2.7.0: requests; extra == "gradio" (source: https://pypi.org/pypi/huggingface-hub/json).'
    source_url: https://pypi.org/pypi/huggingface-hub/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-031
    claim: 'Staging draft evidence: relationship requires tech:ruff for tech:huggingface-hub: PyPI requires_dist of huggingface-hub@2.7.0: ruff>=0.9.0; extra == "quality" (source: https://pypi.org/pypi/huggingface-hub/json).'
    source_url: https://pypi.org/pypi/huggingface-hub/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-032
    claim: 'Staging draft evidence: relationship requires tech:mypy for tech:huggingface-hub: PyPI requires_dist of huggingface-hub@2.7.0: mypy==1.15.0; extra == "quality" (source: https://pypi.org/pypi/huggingface-hub/json).'
    source_url: https://pypi.org/pypi/huggingface-hub/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "huggingface-hub"
  install_command: "pip install huggingface-hub"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Hugging Face, Inc.
  type: unknown
---

# huggingface-hub

## Overview
Client library to download and publish models, datasets and other repos on the huggingface.co hub.

## When to use
- You are working on a pypi project and need: Client library to download and publish models, datasets and other repos on the huggingface.co hub.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install huggingface-hub
```

## Configuration and usage
See the upstream documentation; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 2.7.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists huggingface-hub version 2.7.0 under license Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/huggingface-hub/json | 2026-12-12 |
| `ev-002` | Demand evidence: 316,310,085 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/huggingface-hub | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
