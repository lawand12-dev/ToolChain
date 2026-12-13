---
schema_version: "2.0.0"
id: "tech:daft"
record_revision: 2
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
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
  - {"id": "ev-001", "claim": "PyPI registry lists daft version 0.7.26 (accessed 2026-12-12); license terms were not captured as SPDX in this record.", "source_url": "https://pypi.org/pypi/daft/json", "source_tier": "tier2_registry_advisory", "version_scope": "0.7.26", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 469,489 PyPI downloads last month (pypistats.org); named in agent-framework provider lists (docs.composio.dev).", "source_url": "https://pypistats.org/packages/daft", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "LICENSE file text in the project repository identifies Apache-2.0 terms (accessed 2026-12-12).", "source_url": "https://raw.githubusercontent.com/Eventual-Inc/Daft/HEAD/LICENSE", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "Official pricing page states: README License section: 'Daft has an Apache 2.0 license'; no price stated. (accessed 2026-12-12).", "source_url": "https://github.com/Eventual-Inc/Daft", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-005","claim":"PyPI registry confirms daft module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/daft/json","source_tier":"tier2_registry_advisory","version_scope":"0.7.26","observed_at":"2026-12-12"}
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:daft: versions.tracked_majors (source: https://pypi.org/pypi/daft/json).'
    source_url: https://pypi.org/pypi/daft/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: registry draft applied to tech:daft: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/Eventual-Inc/Daft).'
    source_url: https://github.com/Eventual-Inc/Daft
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:arrow for tech:daft: PyPI requires_dist of daft@0.7.26: pyarrow<26.0.0,>=16.0.0 (source: https://pypi.org/pypi/daft/json).'
    source_url: https://pypi.org/pypi/daft/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:tqdm for tech:daft: PyPI requires_dist of daft@0.7.26: tqdm<4.68.0 (source: https://pypi.org/pypi/daft/json).'
    source_url: https://pypi.org/pypi/daft/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:packaging for tech:daft: PyPI requires_dist of daft@0.7.26: packaging (source: https://pypi.org/pypi/daft/json).'
    source_url: https://pypi.org/pypi/daft/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:librosa for tech:daft: PyPI requires_dist of daft@0.7.26: librosa<0.12.0,>=0.11.0; extra == "audio" (source: https://pypi.org/pypi/daft/json).'
    source_url: https://pypi.org/pypi/daft/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:boto3 for tech:daft: PyPI requires_dist of daft@0.7.26: boto3<1.44.0; extra == "aws" (source: https://pypi.org/pypi/daft/json).'
    source_url: https://pypi.org/pypi/daft/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:fsspec for tech:daft: PyPI requires_dist of daft@0.7.26: fsspec<2026.8.0; extra == "azure" (source: https://pypi.org/pypi/daft/json).'
    source_url: https://pypi.org/pypi/daft/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:clickhouse-connect for tech:daft: PyPI requires_dist of daft@0.7.26: clickhouse-connect<1.1.0; extra == "clickhouse" (source: https://pypi.org/pypi/daft/json).'
    source_url: https://pypi.org/pypi/daft/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:deltalake for tech:daft: PyPI requires_dist of daft@0.7.26: deltalake<1.7.0,>=1.6.0; extra == "deltalake" (source: https://pypi.org/pypi/daft/json).'
    source_url: https://pypi.org/pypi/daft/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:gemini-api for tech:daft: PyPI requires_dist of daft@0.7.26: google-genai<2.7.0; extra == "google" (source: https://pypi.org/pypi/daft/json).'
    source_url: https://pypi.org/pypi/daft/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:daft: PyPI requires_dist of daft@0.7.26: numpy<2.4.0; extra == "google" (source: https://pypi.org/pypi/daft/json).'
    source_url: https://pypi.org/pypi/daft/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:pillow for tech:daft: PyPI requires_dist of daft@0.7.26: pillow==12.2.0; extra == "google" (source: https://pypi.org/pypi/daft/json).'
    source_url: https://pypi.org/pypi/daft/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:requests for tech:daft: PyPI requires_dist of daft@0.7.26: requests<3.0.0,>=2.28.0; extra == "gravitino" (source: https://pypi.org/pypi/daft/json).'
    source_url: https://pypi.org/pypi/daft/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: relationship requires tech:h5py for tech:daft: PyPI requires_dist of daft@0.7.26: h5py<4.0.0,>=3.16.0; extra == "hdf5" (source: https://pypi.org/pypi/daft/json).'
    source_url: https://pypi.org/pypi/daft/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: 'Staging draft evidence: relationship requires tech:huggingface-hub for tech:daft: PyPI requires_dist of daft@0.7.26: huggingface-hub<1.17.0; extra == "huggingface" (source: https://pypi.org/pypi/daft/json).'
    source_url: https://pypi.org/pypi/daft/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-022
    claim: 'Staging draft evidence: relationship requires tech:datasets for tech:daft: PyPI requires_dist of daft@0.7.26: datasets<4.9.0; extra == "huggingface" (source: https://pypi.org/pypi/daft/json).'
    source_url: https://pypi.org/pypi/daft/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-023
    claim: 'Staging draft evidence: relationship requires tech:pyiceberg for tech:daft: PyPI requires_dist of daft@0.7.26: pyiceberg!=0.10.0,!=0.9.1,<=0.11.1,>=0.7.0; extra == "iceberg" (source: https://pypi.org/pypi/daft/json).'
    source_url: https://pypi.org/pypi/daft/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-024
    claim: 'Staging draft evidence: relationship requires tech:confluent-kafka for tech:daft: PyPI requires_dist of daft@0.7.26: confluent-kafka; extra == "kafka" (source: https://pypi.org/pypi/daft/json).'
    source_url: https://pypi.org/pypi/daft/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-025
    claim: 'Staging draft evidence: relationship requires tech:openai-api for tech:daft: PyPI requires_dist of daft@0.7.26: openai<2.39.0; extra == "openai" (source: https://pypi.org/pypi/daft/json).'
    source_url: https://pypi.org/pypi/daft/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-026
    claim: 'Staging draft evidence: relationship requires tech:pandas for tech:daft: PyPI requires_dist of daft@0.7.26: pandas<2.4.0; extra == "pandas" (source: https://pypi.org/pypi/daft/json).'
    source_url: https://pypi.org/pypi/daft/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-027
    claim: 'Staging draft evidence: relationship requires tech:psycopg for tech:daft: PyPI requires_dist of daft@0.7.26: psycopg[binary]<3.4.0; extra == "postgres" (source: https://pypi.org/pypi/daft/json).'
    source_url: https://pypi.org/pypi/daft/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-028
    claim: 'Staging draft evidence: relationship requires tech:sqlglot for tech:daft: PyPI requires_dist of daft@0.7.26: sqlglot<30.9.0; extra == "postgres" (source: https://pypi.org/pypi/daft/json).'
    source_url: https://pypi.org/pypi/daft/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-029
    claim: 'Staging draft evidence: relationship requires tech:ray for tech:daft: PyPI requires_dist of daft@0.7.26: ray[client,data]<2.60.0,>=2.11.0; extra == "ray" (source: https://pypi.org/pypi/daft/json).'
    source_url: https://pypi.org/pypi/daft/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-030
    claim: 'Staging draft evidence: relationship requires tech:sqlalchemy for tech:daft: PyPI requires_dist of daft@0.7.26: sqlalchemy<2.1.0; extra == "sql" (source: https://pypi.org/pypi/daft/json).'
    source_url: https://pypi.org/pypi/daft/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-031
    claim: 'Staging draft evidence: relationship requires tech:transformers for tech:daft: PyPI requires_dist of daft@0.7.26: transformers<5.10.0; extra == "transformers" (source: https://pypi.org/pypi/daft/json).'
    source_url: https://pypi.org/pypi/daft/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-032
    claim: 'Staging draft evidence: relationship requires tech:sentence-transformers for tech:daft: PyPI requires_dist of daft@0.7.26: sentence-transformers<5.6.0; extra == "transformers" (source: https://pypi.org/pypi/daft/json).'
    source_url: https://pypi.org/pypi/daft/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-033
    claim: 'Staging draft evidence: relationship requires tech:pytorch for tech:daft: PyPI requires_dist of daft@0.7.26: torch<2.13.0; extra == "transformers" (source: https://pypi.org/pypi/daft/json).'
    source_url: https://pypi.org/pypi/daft/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-034
    claim: 'Staging draft evidence: relationship requires tech:httpx for tech:daft: PyPI requires_dist of daft@0.7.26: httpx<=0.28.1; extra == "unity" (source: https://pypi.org/pypi/daft/json).'
    source_url: https://pypi.org/pypi/daft/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-035
    claim: 'Staging draft evidence: relationship requires tech:av for tech:daft: PyPI requires_dist of daft@0.7.26: av<17.1.0,>=15.0.0; extra == "video" (source: https://pypi.org/pypi/daft/json).'
    source_url: https://pypi.org/pypi/daft/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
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
