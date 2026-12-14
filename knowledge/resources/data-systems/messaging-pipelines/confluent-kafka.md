---
schema_version: "2.0.0"
id: "tech:confluent-kafka"
record_revision: 2
kind: "library"
name: "confluent-kafka"
aliases: []
summary: "Confluent's Python client for Apache Kafka based on librdkafka."
primary_category: "data-systems"
subcategory: "messaging-pipelines"
tags: [open-source]
external_ids: {pypi_package: "confluent-kafka", github_repo: "confluentinc/confluent-kafka-python"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/confluentinc/confluent-kafka-python"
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
  note: "Listed on the PyPI registry at version 2.16.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2.16.2","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2016-05-24"},{"major":"1","status":"eol","released_at":"2019-04-02","snapshot_path":"knowledge/versions/tech-confluent-kafka/1.md","migration_url":"https://pypi.org/pypi/confluent-kafka/json"},{"major":"2","status":"current","released_at":"2023-01-24"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Confluent's Python client for Apache Kafka based on librdkafka."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:kafka", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "confluent-kafka-python provides Producer, Consumer, and AdminClient compatible with all Apache Kafka brokers >= 0.8.", "status": "verified", "evidence_ids": ["ev-003"]}
  - target_id: tech:attrs
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:cachetools
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:httpx
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:authlib
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:boto3
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:google-auth
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:pyyaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:jsonschema
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:orjson
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:protobuf
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:sphinx
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:tomli
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:fastapi
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:uvicorn
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:urllib3
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:mypy
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-025"]
  - target_id: tech:pytest-timeout
    relation: requires
    status: unknown
    evidence_ids: ["ev-026"]
  - target_id: tech:pytest-cov
    relation: requires
    status: unknown
    evidence_ids: ["ev-027"]
  - target_id: tech:pytest-asyncio
    relation: requires
    status: unknown
    evidence_ids: ["ev-028"]
  - target_id: tech:async-timeout
    relation: requires
    status: unknown
    evidence_ids: ["ev-029"]
  - target_id: tech:psutil
    relation: requires
    status: unknown
    evidence_ids: ["ev-030"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists confluent-kafka version 2.16.2 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/confluent-kafka/json", "source_tier": "tier2_registry_advisory", "version_scope": "2.16.2", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 47,738,432 PyPI downloads last month (pypistats.org).", "source_url": "https://pypistats.org/packages/confluent-kafka", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "integrates_with tie to tech:kafka documented: confluent-kafka-python provides Producer, Consumer, and AdminClient compatible with all Apache Kafka brokers >= 0.8.", "source_url": "https://github.com/confluentinc/confluent-kafka-python", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-004","claim":"PyPI registry confirms confluent-kafka module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/confluent-kafka/json","source_tier":"tier2_registry_advisory","version_scope":"2.16.2","observed_at":"2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:confluent-kafka: versions.tracked_majors (source: https://pypi.org/pypi/confluent-kafka/json).'
    source_url: https://pypi.org/pypi/confluent-kafka/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:confluent-kafka: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/confluentinc/confluent-kafka-python).'
    source_url: https://github.com/confluentinc/confluent-kafka-python
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:attrs for tech:confluent-kafka: PyPI requires_dist of confluent-kafka@2.16.2: attrs>=21.2.0; extra == "schemaregistry" (source: https://pypi.org/pypi/confluent-kafka/json).'
    source_url: https://pypi.org/pypi/confluent-kafka/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:cachetools for tech:confluent-kafka: PyPI requires_dist of confluent-kafka@2.16.2: cachetools>=5.5.0; extra == "schemaregistry" (source: https://pypi.org/pypi/confluent-kafka/json).'
    source_url: https://pypi.org/pypi/confluent-kafka/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:httpx for tech:confluent-kafka: PyPI requires_dist of confluent-kafka@2.16.2: httpx>=0.26; python_version < "3.10" and extra == "schemaregistry" (source: https://pypi.org/pypi/confluent-kafka/json).'
    source_url: https://pypi.org/pypi/confluent-kafka/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:authlib for tech:confluent-kafka: PyPI requires_dist of confluent-kafka@2.16.2: authlib>=1.0.0; python_version < "3.10" and extra == "schemaregistry" (source: https://pypi.org/pypi/confluent-kafka/json).'
    source_url: https://pypi.org/pypi/confluent-kafka/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:boto3 for tech:confluent-kafka: PyPI requires_dist of confluent-kafka@2.16.2: boto3>=1.35; extra == "rules" (source: https://pypi.org/pypi/confluent-kafka/json).'
    source_url: https://pypi.org/pypi/confluent-kafka/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:google-auth for tech:confluent-kafka: PyPI requires_dist of confluent-kafka@2.16.2: google-auth; extra == "rules" (source: https://pypi.org/pypi/confluent-kafka/json).'
    source_url: https://pypi.org/pypi/confluent-kafka/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:pyyaml for tech:confluent-kafka: PyPI requires_dist of confluent-kafka@2.16.2: pyyaml>=6.0.0; extra == "rules" (source: https://pypi.org/pypi/confluent-kafka/json).'
    source_url: https://pypi.org/pypi/confluent-kafka/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:requests for tech:confluent-kafka: PyPI requires_dist of confluent-kafka@2.16.2: requests; extra == "avro" (source: https://pypi.org/pypi/confluent-kafka/json).'
    source_url: https://pypi.org/pypi/confluent-kafka/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:jsonschema for tech:confluent-kafka: PyPI requires_dist of confluent-kafka@2.16.2: jsonschema>=4.18.0; extra == "json" (source: https://pypi.org/pypi/confluent-kafka/json).'
    source_url: https://pypi.org/pypi/confluent-kafka/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:orjson for tech:confluent-kafka: PyPI requires_dist of confluent-kafka@2.16.2: orjson>=3.10; extra == "json-fast" (source: https://pypi.org/pypi/confluent-kafka/json).'
    source_url: https://pypi.org/pypi/confluent-kafka/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:protobuf for tech:confluent-kafka: PyPI requires_dist of confluent-kafka@2.16.2: protobuf; extra == "protobuf" (source: https://pypi.org/pypi/confluent-kafka/json).'
    source_url: https://pypi.org/pypi/confluent-kafka/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:sphinx for tech:confluent-kafka: PyPI requires_dist of confluent-kafka@2.16.2: sphinx; extra == "dev" (source: https://pypi.org/pypi/confluent-kafka/json).'
    source_url: https://pypi.org/pypi/confluent-kafka/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:tomli for tech:confluent-kafka: PyPI requires_dist of confluent-kafka@2.16.2: tomli; python_version < "3.11" and extra == "dev" (source: https://pypi.org/pypi/confluent-kafka/json).'
    source_url: https://pypi.org/pypi/confluent-kafka/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: relationship requires tech:fastapi for tech:confluent-kafka: PyPI requires_dist of confluent-kafka@2.16.2: fastapi; extra == "dev" (source: https://pypi.org/pypi/confluent-kafka/json).'
    source_url: https://pypi.org/pypi/confluent-kafka/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: 'Staging draft evidence: relationship requires tech:pydantic for tech:confluent-kafka: PyPI requires_dist of confluent-kafka@2.16.2: pydantic; extra == "dev" (source: https://pypi.org/pypi/confluent-kafka/json).'
    source_url: https://pypi.org/pypi/confluent-kafka/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-022
    claim: 'Staging draft evidence: relationship requires tech:uvicorn for tech:confluent-kafka: PyPI requires_dist of confluent-kafka@2.16.2: uvicorn; extra == "dev" (source: https://pypi.org/pypi/confluent-kafka/json).'
    source_url: https://pypi.org/pypi/confluent-kafka/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-023
    claim: 'Staging draft evidence: relationship requires tech:urllib3 for tech:confluent-kafka: PyPI requires_dist of confluent-kafka@2.16.2: urllib3<3; extra == "dev" (source: https://pypi.org/pypi/confluent-kafka/json).'
    source_url: https://pypi.org/pypi/confluent-kafka/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-024
    claim: 'Staging draft evidence: relationship requires tech:mypy for tech:confluent-kafka: PyPI requires_dist of confluent-kafka@2.16.2: mypy; extra == "dev" (source: https://pypi.org/pypi/confluent-kafka/json).'
    source_url: https://pypi.org/pypi/confluent-kafka/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-025
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:confluent-kafka: PyPI requires_dist of confluent-kafka@2.16.2: pytest; extra == "dev" (source: https://pypi.org/pypi/confluent-kafka/json).'
    source_url: https://pypi.org/pypi/confluent-kafka/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-026
    claim: 'Staging draft evidence: relationship requires tech:pytest-timeout for tech:confluent-kafka: PyPI requires_dist of confluent-kafka@2.16.2: pytest-timeout; extra == "dev" (source: https://pypi.org/pypi/confluent-kafka/json).'
    source_url: https://pypi.org/pypi/confluent-kafka/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-027
    claim: 'Staging draft evidence: relationship requires tech:pytest-cov for tech:confluent-kafka: PyPI requires_dist of confluent-kafka@2.16.2: pytest_cov; extra == "dev" (source: https://pypi.org/pypi/confluent-kafka/json).'
    source_url: https://pypi.org/pypi/confluent-kafka/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-028
    claim: 'Staging draft evidence: relationship requires tech:pytest-asyncio for tech:confluent-kafka: PyPI requires_dist of confluent-kafka@2.16.2: pytest-asyncio; extra == "dev" (source: https://pypi.org/pypi/confluent-kafka/json).'
    source_url: https://pypi.org/pypi/confluent-kafka/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-029
    claim: 'Staging draft evidence: relationship requires tech:async-timeout for tech:confluent-kafka: PyPI requires_dist of confluent-kafka@2.16.2: async-timeout; extra == "dev" (source: https://pypi.org/pypi/confluent-kafka/json).'
    source_url: https://pypi.org/pypi/confluent-kafka/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-030
    claim: 'Staging draft evidence: relationship requires tech:psutil for tech:confluent-kafka: PyPI requires_dist of confluent-kafka@2.16.2: psutil; extra == "soaktest" (source: https://pypi.org/pypi/confluent-kafka/json).'
    source_url: https://pypi.org/pypi/confluent-kafka/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-031
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/confluent-kafka/json). pypi releases: major 0 last published 2018-11-09; major 2 first published 2023-01-24; zero publishes since || pypi releases: ma…'
    source_url: https://pypi.org/pypi/confluent-kafka/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "confluent-kafka"
  install_command: "pip install confluent-kafka"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: confluentinc
  type: company
  url: https://github.com/confluentinc
---

# confluent-kafka

## Overview
Confluent's Python client for Apache Kafka based on librdkafka.

## When to use
- You are working on a pypi project and need: Confluent's Python client for Apache Kafka based on librdkafka.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install confluent-kafka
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
- Latest stable recorded at creation: 2.16.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists confluent-kafka version 2.16.2 under license Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/confluent-kafka/json | 2026-12-12 |
| `ev-002` | Demand evidence: 47,738,432 PyPI downloads last month (pypistats.org). | pypistats.org/packages/confluent-kafka | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
