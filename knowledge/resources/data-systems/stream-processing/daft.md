---
schema_version: "2.0.0"
id: "tech:daft"
record_revision: 3
kind: "library"
name: "daft"
aliases: []
summary: "Distributed Dataframes for Multimodal Data."
primary_category: "data-systems"
subcategory: "stream-processing"
tags: ["python"]
external_ids: {pypi_package: "daft", github_repo: "Eventual-Inc/Daft"}
links:
  official_site: "https://www.daft.ai"
  documentation: https://daft.ai
  repository: "https://github.com/Eventual-Inc/Daft"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "README License section: 'Daft has an Apache 2.0 license'; no price stated."
  status: verified
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 0.7.26 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.7.26", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2012-09-22"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Distributed Dataframes for Multimodal Data."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "License terms are unverified in this record; check the registry page before adopting."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:arrow
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:tqdm
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:librosa
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:boto3
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:fsspec
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:clickhouse-connect
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:deltalake
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:gemini-api
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:pillow
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:h5py
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:huggingface-hub
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:datasets
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:pyiceberg
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:confluent-kafka
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
  - target_id: tech:openai-api
    relation: requires
    status: unknown
    evidence_ids: ["ev-025"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-026"]
  - target_id: tech:psycopg
    relation: requires
    status: unknown
    evidence_ids: ["ev-027"]
  - target_id: tech:sqlglot
    relation: requires
    status: unknown
    evidence_ids: ["ev-028"]
  - target_id: tech:ray
    relation: requires
    status: unknown
    evidence_ids: ["ev-029"]
  - target_id: tech:sqlalchemy
    relation: requires
    status: unknown
    evidence_ids: ["ev-030"]
  - target_id: tech:transformers
    relation: requires
    status: unknown
    evidence_ids: ["ev-031"]
  - target_id: tech:sentence-transformers
    relation: requires
    status: unknown
    evidence_ids: ["ev-032"]
  - target_id: tech:pytorch
    relation: requires
    status: unknown
    evidence_ids: ["ev-033"]
  - target_id: tech:httpx
    relation: requires
    status: unknown
    evidence_ids: ["ev-034"]
  - target_id: tech:av
    relation: requires
    status: unknown
    evidence_ids: ["ev-035"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official Eventual-Inc/Daft release v0.7.26 confirms version 0.7.26.", source_url: "https://github.com/Eventual-Inc/Daft/releases/tag/v0.7.26", source_tier: "tier1_official_primary", version_scope: "0.7.26", observed_at: "2026-12-15"}
  - {"id": "ev-002", "claim": "Demand evidence: 469,489 PyPI downloads last month (pypistats.org); named in agent-framework provider lists (docs.composio.dev).", "source_url": "https://pypistats.org/packages/daft", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {id: "ev-003", claim: "Official Eventual-Inc/Daft LICENSE at v0.7.26 states Apache-2.0 terms.", source_url: "https://github.com/Eventual-Inc/Daft/blob/v0.7.26/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-004", "claim": "Official pricing page states: README License section: 'Daft has an Apache 2.0 license'; no price stated. (accessed 2026-12-12).", "source_url": "https://github.com/Eventual-Inc/Daft", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-005", claim: "Official Eventual-Inc/Daft release v0.7.26 confirms version 0.7.26.", source_url: "https://github.com/Eventual-Inc/Daft/releases/tag/v0.7.26", source_tier: "tier1_official_primary", version_scope: "0.7.26", observed_at: "2026-12-15"}
  - id: "ev-006"
    claim: "Official Eventual-Inc/Daft releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/Eventual-Inc/Daft/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Eventual-Inc/Daft repository is the Daft project repository."
    source_url: "https://github.com/Eventual-Inc/Daft"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Eventual-Inc/Daft pyproject.toml at v0.7.26 declares pyarrow for daft@0.7.26."
    source_url: "https://github.com/Eventual-Inc/Daft/blob/v0.7.26/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official Eventual-Inc/Daft pyproject.toml at v0.7.26 declares tqdm for daft@0.7.26."
    source_url: "https://github.com/Eventual-Inc/Daft/blob/v0.7.26/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official Eventual-Inc/Daft pyproject.toml at v0.7.26 declares packaging for daft@0.7.26."
    source_url: "https://github.com/Eventual-Inc/Daft/blob/v0.7.26/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official Eventual-Inc/Daft pyproject.toml at v0.7.26 declares librosa for daft@0.7.26."
    source_url: "https://github.com/Eventual-Inc/Daft/blob/v0.7.26/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official Eventual-Inc/Daft pyproject.toml at v0.7.26 declares boto3 for daft@0.7.26."
    source_url: "https://github.com/Eventual-Inc/Daft/blob/v0.7.26/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official Eventual-Inc/Daft pyproject.toml at v0.7.26 declares fsspec for daft@0.7.26."
    source_url: "https://github.com/Eventual-Inc/Daft/blob/v0.7.26/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official Eventual-Inc/Daft pyproject.toml at v0.7.26 declares clickhouse-connect for daft@0.7.26."
    source_url: "https://github.com/Eventual-Inc/Daft/blob/v0.7.26/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official Eventual-Inc/Daft pyproject.toml at v0.7.26 declares deltalake for daft@0.7.26."
    source_url: "https://github.com/Eventual-Inc/Daft/blob/v0.7.26/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official Eventual-Inc/Daft pyproject.toml at v0.7.26 declares google-genai for daft@0.7.26."
    source_url: "https://github.com/Eventual-Inc/Daft/blob/v0.7.26/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official Eventual-Inc/Daft pyproject.toml at v0.7.26 declares numpy for daft@0.7.26."
    source_url: "https://github.com/Eventual-Inc/Daft/blob/v0.7.26/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official Eventual-Inc/Daft pyproject.toml at v0.7.26 declares pillow for daft@0.7.26."
    source_url: "https://github.com/Eventual-Inc/Daft/blob/v0.7.26/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-019"
    claim: "Official Eventual-Inc/Daft pyproject.toml at v0.7.26 declares requests for daft@0.7.26."
    source_url: "https://github.com/Eventual-Inc/Daft/blob/v0.7.26/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-020"
    claim: "Official Eventual-Inc/Daft pyproject.toml at v0.7.26 declares h5py for daft@0.7.26."
    source_url: "https://github.com/Eventual-Inc/Daft/blob/v0.7.26/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-021"
    claim: "Official Eventual-Inc/Daft pyproject.toml at v0.7.26 declares huggingface-hub for daft@0.7.26."
    source_url: "https://github.com/Eventual-Inc/Daft/blob/v0.7.26/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-022"
    claim: "Official Eventual-Inc/Daft pyproject.toml at v0.7.26 declares datasets for daft@0.7.26."
    source_url: "https://github.com/Eventual-Inc/Daft/blob/v0.7.26/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-023"
    claim: "Official Eventual-Inc/Daft pyproject.toml at v0.7.26 declares pyiceberg for daft@0.7.26."
    source_url: "https://github.com/Eventual-Inc/Daft/blob/v0.7.26/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-024"
    claim: "Official Eventual-Inc/Daft pyproject.toml at v0.7.26 declares confluent-kafka for daft@0.7.26."
    source_url: "https://github.com/Eventual-Inc/Daft/blob/v0.7.26/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-025"
    claim: "Official Eventual-Inc/Daft pyproject.toml at v0.7.26 declares openai for daft@0.7.26."
    source_url: "https://github.com/Eventual-Inc/Daft/blob/v0.7.26/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-026"
    claim: "Official Eventual-Inc/Daft pyproject.toml at v0.7.26 declares pandas for daft@0.7.26."
    source_url: "https://github.com/Eventual-Inc/Daft/blob/v0.7.26/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-027"
    claim: "Official Eventual-Inc/Daft pyproject.toml at v0.7.26 declares psycopg[binary] for daft@0.7.26."
    source_url: "https://github.com/Eventual-Inc/Daft/blob/v0.7.26/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-028"
    claim: "Official Eventual-Inc/Daft pyproject.toml at v0.7.26 declares sqlglot for daft@0.7.26."
    source_url: "https://github.com/Eventual-Inc/Daft/blob/v0.7.26/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-029"
    claim: "Official Eventual-Inc/Daft pyproject.toml at v0.7.26 declares ray[client,data] for daft@0.7.26."
    source_url: "https://github.com/Eventual-Inc/Daft/blob/v0.7.26/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-030"
    claim: "Official Eventual-Inc/Daft pyproject.toml at v0.7.26 declares sqlalchemy for daft@0.7.26."
    source_url: "https://github.com/Eventual-Inc/Daft/blob/v0.7.26/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-031"
    claim: "Official Eventual-Inc/Daft pyproject.toml at v0.7.26 declares transformers for daft@0.7.26."
    source_url: "https://github.com/Eventual-Inc/Daft/blob/v0.7.26/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-032"
    claim: "Official Eventual-Inc/Daft pyproject.toml at v0.7.26 declares sentence-transformers for daft@0.7.26."
    source_url: "https://github.com/Eventual-Inc/Daft/blob/v0.7.26/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-033"
    claim: "Official Eventual-Inc/Daft pyproject.toml at v0.7.26 declares torch for daft@0.7.26."
    source_url: "https://github.com/Eventual-Inc/Daft/blob/v0.7.26/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-034"
    claim: "Official Eventual-Inc/Daft pyproject.toml at v0.7.26 declares httpx for daft@0.7.26."
    source_url: "https://github.com/Eventual-Inc/Daft/blob/v0.7.26/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-035"
    claim: "Official Eventual-Inc/Daft pyproject.toml at v0.7.26 declares av for daft@0.7.26."
    source_url: "https://github.com/Eventual-Inc/Daft/blob/v0.7.26/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
  - "License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption."
spec:
  package_ecosystem: "PyPI"
  package_name: "daft"
  install_command: "pip install daft"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Eventual-Inc
  type: company
  url: https://github.com/Eventual-Inc
---

# daft

## Overview
Distributed Dataframes for Multimodal Data.

## When to use
- You are working on a pypi project and need: Distributed Dataframes for Multimodal Data.

## When to avoid
- License terms are unverified in this record; check the registry page before adopting.

## Installation and setup
```bash
pip install daft
```

## Configuration and usage
See the upstream documentation at https://www.daft.ai; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
- License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 0.7.26 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists daft version 0.7.26 (accessed 2026-12-12); license terms were not captured as SPDX in this record. | pypi.org/pypi/daft/json | 2026-12-12 |
| `ev-002` | Demand evidence: 469,489 PyPI downloads last month (pypistats.org); named in agent-framework provider lists (docs.composio.dev). | pypistats.org/packages/daft | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited. License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.
