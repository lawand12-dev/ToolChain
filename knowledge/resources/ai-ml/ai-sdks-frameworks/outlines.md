---
schema_version: "2.0.0"
id: "tech:outlines"
record_revision: 2
kind: "library"
name: "outlines"
aliases: []
summary: "Probabilistic Generative Model Programming."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["python"]
external_ids: {pypi_package: "outlines", github_repo: "dottxt-ai/outlines"}
links:
  official_site: "https://dottxt-ai.github.io/outlines/"
  documentation: null
  repository: "https://github.com/dottxt-ai/outlines"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Repo About/Resources states Apache-2.0 license; About also mentions enterprise-grade libraries can be licensed (no price in highlights)."
  status: verified
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 1.3.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.3.3", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2023-05-25"}, {major: "1", status: "current", released_at: "2025-06-18"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Probabilistic Generative Model Programming."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "License terms are unverified in this record; check the registry page before adopting."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:jinja2
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:cloudpickle
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:jsonschema
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:pillow
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:anthropic-api
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:gemini-api
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:huggingface-hub
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:numba
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:datasets
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:mlx
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:openai-api
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:mistralai
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:accelerate
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:transformers
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:setuptools
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:pytest-cov
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
  - target_id: tech:pytest-mock
    relation: requires
    status: unknown
    evidence_ids: ["ev-025"]
  - target_id: tech:pytest-asyncio
    relation: requires
    status: unknown
    evidence_ids: ["ev-026"]
  - target_id: tech:coverage
    relation: requires
    status: unknown
    evidence_ids: ["ev-027"]
  - target_id: tech:beartype
    relation: requires
    status: unknown
    evidence_ids: ["ev-028"]
  - target_id: tech:responses
    relation: requires
    status: unknown
    evidence_ids: ["ev-029"]
  - target_id: tech:jax
    relation: requires
    status: unknown
    evidence_ids: ["ev-030"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-031"]
  - target_id: tech:pytorch
    relation: requires
    status: unknown
    evidence_ids: ["ev-032"]
  - target_id: tech:tensorflow
    relation: requires
    status: unknown
    evidence_ids: ["ev-033"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-034"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists outlines version 1.3.3 (accessed 2026-12-12); license terms were not captured as SPDX in this record.", "source_url": "https://pypi.org/pypi/outlines/json", "source_tier": "tier2_registry_advisory", "version_scope": "1.3.3", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 1,256,445 PyPI downloads last month (pypistats.org); named in agent-framework provider lists (docs.composio.dev).", "source_url": "https://pypistats.org/packages/outlines", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "LICENSE file text in the project repository identifies Apache-2.0 terms (accessed 2026-12-12).", "source_url": "https://raw.githubusercontent.com/dottxt-ai/outlines/HEAD/LICENSE", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "Official pricing page states: Repo About/Resources states Apache-2.0 license; About also mentions enterprise-grade libraries can be licensed (no price in highlights). (accessed 2026-12-12).", "source_url": "https://github.com/dottxt-ai/outlines", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-005","claim":"PyPI registry confirms outlines module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/outlines/json","source_tier":"tier2_registry_advisory","version_scope":"1.3.3","observed_at":"2026-12-12"}
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:outlines: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/outlines/json).'
    source_url: https://pypi.org/pypi/outlines/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:jinja2 for tech:outlines: PyPI requires_dist of outlines@1.3.3: jinja2 (source: https://pypi.org/pypi/outlines/json).'
    source_url: https://pypi.org/pypi/outlines/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:cloudpickle for tech:outlines: PyPI requires_dist of outlines@1.3.3: cloudpickle (source: https://pypi.org/pypi/outlines/json).'
    source_url: https://pypi.org/pypi/outlines/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:pydantic for tech:outlines: PyPI requires_dist of outlines@1.3.3: pydantic>=2.0 (source: https://pypi.org/pypi/outlines/json).'
    source_url: https://pypi.org/pypi/outlines/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:jsonschema for tech:outlines: PyPI requires_dist of outlines@1.3.3: jsonschema (source: https://pypi.org/pypi/outlines/json).'
    source_url: https://pypi.org/pypi/outlines/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:pillow for tech:outlines: PyPI requires_dist of outlines@1.3.3: pillow (source: https://pypi.org/pypi/outlines/json).'
    source_url: https://pypi.org/pypi/outlines/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:anthropic-api for tech:outlines: PyPI requires_dist of outlines@1.3.3: anthropic; extra == "anthropic" (source: https://pypi.org/pypi/outlines/json).'
    source_url: https://pypi.org/pypi/outlines/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:gemini-api for tech:outlines: PyPI requires_dist of outlines@1.3.3: google-genai; extra == "gemini" (source: https://pypi.org/pypi/outlines/json).'
    source_url: https://pypi.org/pypi/outlines/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:huggingface-hub for tech:outlines: PyPI requires_dist of outlines@1.3.3: huggingface-hub; extra == "llamacpp" (source: https://pypi.org/pypi/outlines/json).'
    source_url: https://pypi.org/pypi/outlines/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:numba for tech:outlines: PyPI requires_dist of outlines@1.3.3: numba; extra == "llamacpp" (source: https://pypi.org/pypi/outlines/json).'
    source_url: https://pypi.org/pypi/outlines/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:datasets for tech:outlines: PyPI requires_dist of outlines@1.3.3: datasets; extra == "mlxlm" (source: https://pypi.org/pypi/outlines/json).'
    source_url: https://pypi.org/pypi/outlines/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:mlx for tech:outlines: PyPI requires_dist of outlines@1.3.3: mlx; extra == "mlxlm" (source: https://pypi.org/pypi/outlines/json).'
    source_url: https://pypi.org/pypi/outlines/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:openai-api for tech:outlines: PyPI requires_dist of outlines@1.3.3: openai; extra == "openai" (source: https://pypi.org/pypi/outlines/json).'
    source_url: https://pypi.org/pypi/outlines/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:mistralai for tech:outlines: PyPI requires_dist of outlines@1.3.3: mistralai; extra == "mistral" (source: https://pypi.org/pypi/outlines/json).'
    source_url: https://pypi.org/pypi/outlines/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: relationship requires tech:accelerate for tech:outlines: PyPI requires_dist of outlines@1.3.3: accelerate; extra == "transformers" (source: https://pypi.org/pypi/outlines/json).'
    source_url: https://pypi.org/pypi/outlines/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: 'Staging draft evidence: relationship requires tech:transformers for tech:outlines: PyPI requires_dist of outlines@1.3.3: transformers; extra == "transformers" (source: https://pypi.org/pypi/outlines/json).'
    source_url: https://pypi.org/pypi/outlines/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-022
    claim: 'Staging draft evidence: relationship requires tech:setuptools for tech:outlines: PyPI requires_dist of outlines@1.3.3: setuptools; extra == "transformers" (source: https://pypi.org/pypi/outlines/json).'
    source_url: https://pypi.org/pypi/outlines/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-023
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:outlines: PyPI requires_dist of outlines@1.3.3: pytest; extra == "test" (source: https://pypi.org/pypi/outlines/json).'
    source_url: https://pypi.org/pypi/outlines/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-024
    claim: 'Staging draft evidence: relationship requires tech:pytest-cov for tech:outlines: PyPI requires_dist of outlines@1.3.3: pytest-cov; extra == "test" (source: https://pypi.org/pypi/outlines/json).'
    source_url: https://pypi.org/pypi/outlines/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-025
    claim: 'Staging draft evidence: relationship requires tech:pytest-mock for tech:outlines: PyPI requires_dist of outlines@1.3.3: pytest-mock; extra == "test" (source: https://pypi.org/pypi/outlines/json).'
    source_url: https://pypi.org/pypi/outlines/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-026
    claim: 'Staging draft evidence: relationship requires tech:pytest-asyncio for tech:outlines: PyPI requires_dist of outlines@1.3.3: pytest-asyncio; extra == "test" (source: https://pypi.org/pypi/outlines/json).'
    source_url: https://pypi.org/pypi/outlines/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-027
    claim: 'Staging draft evidence: relationship requires tech:coverage for tech:outlines: PyPI requires_dist of outlines@1.3.3: coverage[toml]>=5.1; extra == "test" (source: https://pypi.org/pypi/outlines/json).'
    source_url: https://pypi.org/pypi/outlines/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-028
    claim: 'Staging draft evidence: relationship requires tech:beartype for tech:outlines: PyPI requires_dist of outlines@1.3.3: beartype<0.16.0; extra == "test" (source: https://pypi.org/pypi/outlines/json).'
    source_url: https://pypi.org/pypi/outlines/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-029
    claim: 'Staging draft evidence: relationship requires tech:responses for tech:outlines: PyPI requires_dist of outlines@1.3.3: responses; extra == "test" (source: https://pypi.org/pypi/outlines/json).'
    source_url: https://pypi.org/pypi/outlines/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-030
    claim: 'Staging draft evidence: relationship requires tech:jax for tech:outlines: PyPI requires_dist of outlines@1.3.3: jax; extra == "test" (source: https://pypi.org/pypi/outlines/json).'
    source_url: https://pypi.org/pypi/outlines/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-031
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:outlines: PyPI requires_dist of outlines@1.3.3: numpy<2.2.0,>=2.0.0; extra == "test" (source: https://pypi.org/pypi/outlines/json).'
    source_url: https://pypi.org/pypi/outlines/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-032
    claim: 'Staging draft evidence: relationship requires tech:pytorch for tech:outlines: PyPI requires_dist of outlines@1.3.3: torch>2.3.0; extra == "test" (source: https://pypi.org/pypi/outlines/json).'
    source_url: https://pypi.org/pypi/outlines/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-033
    claim: 'Staging draft evidence: relationship requires tech:tensorflow for tech:outlines: PyPI requires_dist of outlines@1.3.3: tensorflow; extra == "test" (source: https://pypi.org/pypi/outlines/json).'
    source_url: https://pypi.org/pypi/outlines/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-034
    claim: 'Staging draft evidence: relationship requires tech:requests for tech:outlines: PyPI requires_dist of outlines@1.3.3: requests; extra == "test" (source: https://pypi.org/pypi/outlines/json).'
    source_url: https://pypi.org/pypi/outlines/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
  - "License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption."
spec:
  package_ecosystem: "PyPI"
  package_name: "outlines"
  install_command: "pip install outlines"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Outlines Developers
  type: unknown
---

# outlines

## Overview
Probabilistic Generative Model Programming.

## When to use
- You are working on a pypi project and need: Probabilistic Generative Model Programming.

## When to avoid
- License terms are unverified in this record; check the registry page before adopting.

## Installation and setup
```bash
pip install outlines
```

## Configuration and usage
See the upstream documentation at https://dottxt-ai.github.io/outlines/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
- License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.3.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists outlines version 1.3.3 (accessed 2026-12-12); license terms were not captured as SPDX in this record. | pypi.org/pypi/outlines/json | 2026-12-12 |
| `ev-002` | Demand evidence: 1,256,445 PyPI downloads last month (pypistats.org); named in agent-framework provider lists (docs.composio.dev). | pypistats.org/packages/outlines | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited. License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.
