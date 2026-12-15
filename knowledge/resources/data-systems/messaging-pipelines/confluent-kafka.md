---
schema_version: "2.0.0"
id: "tech:confluent-kafka"
record_revision: 3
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
  documentation: "https://docs.confluent.io/kafka-clients/python/current/overview.html"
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
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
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
  - {id: "ev-001", claim: "Official LICENSE file in the confluentinc/confluent-kafka-python repository states the license terms governing confluent-kafka.", source_url: "https://github.com/confluentinc/confluent-kafka-python/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "2.16.2", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official confluentinc/confluent-kafka-python README documents confluent-kafka installation, usage, and project features.", source_url: "https://github.com/confluentinc/confluent-kafka-python/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "integrates_with tie to tech:kafka documented: confluent-kafka-python provides Producer, Consumer, and AdminClient compatible with all Apache Kafka brokers >= 0.8.", "source_url": "https://github.com/confluentinc/confluent-kafka-python", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official pyproject.toml manifest in the confluentinc/confluent-kafka-python repository defines the confluent-kafka package build and metadata for version 2.16.2.", source_url: "https://github.com/confluentinc/confluent-kafka-python/blob/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: "2.16.2", observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official confluentinc/confluent-kafka-python releases page publishes the 2.x release history used for tracked majors of confluent-kafka."
    source_url: "https://github.com/confluentinc/confluent-kafka-python/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official confluentinc/confluent-kafka-python repository presents the confluent-kafka source code, documentation, and project history."
    source_url: "https://github.com/confluentinc/confluent-kafka-python"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official requirements/requirements-schemaregistry.txt in the confluentinc/confluent-kafka-python repository lists attrs as a confluent-kafka dependency."
    source_url: "https://github.com/confluentinc/confluent-kafka-python/blob/HEAD/requirements/requirements-schemaregistry.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official requirements/requirements-schemaregistry.txt in the confluentinc/confluent-kafka-python repository lists cachetools as a confluent-kafka dependency."
    source_url: "https://github.com/confluentinc/confluent-kafka-python/blob/HEAD/requirements/requirements-schemaregistry.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official requirements/requirements-schemaregistry.txt in the confluentinc/confluent-kafka-python repository lists httpx as a confluent-kafka dependency."
    source_url: "https://github.com/confluentinc/confluent-kafka-python/blob/HEAD/requirements/requirements-schemaregistry.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official requirements/requirements-schemaregistry.txt in the confluentinc/confluent-kafka-python repository lists authlib as a confluent-kafka dependency."
    source_url: "https://github.com/confluentinc/confluent-kafka-python/blob/HEAD/requirements/requirements-schemaregistry.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official requirements/requirements-rules.txt in the confluentinc/confluent-kafka-python repository lists boto3 as a confluent-kafka dependency."
    source_url: "https://github.com/confluentinc/confluent-kafka-python/blob/HEAD/requirements/requirements-rules.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official requirements/requirements-rules.txt in the confluentinc/confluent-kafka-python repository lists google-auth as a confluent-kafka dependency."
    source_url: "https://github.com/confluentinc/confluent-kafka-python/blob/HEAD/requirements/requirements-rules.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official requirements/requirements-rules.txt in the confluentinc/confluent-kafka-python repository lists pyyaml as a confluent-kafka dependency."
    source_url: "https://github.com/confluentinc/confluent-kafka-python/blob/HEAD/requirements/requirements-rules.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official requirements/requirements-avro.txt in the confluentinc/confluent-kafka-python repository lists requests as a confluent-kafka dependency."
    source_url: "https://github.com/confluentinc/confluent-kafka-python/blob/HEAD/requirements/requirements-avro.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official requirements/requirements-json.txt in the confluentinc/confluent-kafka-python repository lists jsonschema as a confluent-kafka dependency."
    source_url: "https://github.com/confluentinc/confluent-kafka-python/blob/HEAD/requirements/requirements-json.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official requirements/requirements-json-fast.txt in the confluentinc/confluent-kafka-python repository lists orjson as a confluent-kafka dependency."
    source_url: "https://github.com/confluentinc/confluent-kafka-python/blob/HEAD/requirements/requirements-json-fast.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official requirements/requirements-protobuf.txt in the confluentinc/confluent-kafka-python repository lists protobuf as a confluent-kafka dependency."
    source_url: "https://github.com/confluentinc/confluent-kafka-python/blob/HEAD/requirements/requirements-protobuf.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official requirements/requirements-docs.txt in the confluentinc/confluent-kafka-python repository lists sphinx as a confluent-kafka dependency."
    source_url: "https://github.com/confluentinc/confluent-kafka-python/blob/HEAD/requirements/requirements-docs.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-019"
    claim: "Official requirements/requirements-docs.txt in the confluentinc/confluent-kafka-python repository lists tomli as a confluent-kafka dependency."
    source_url: "https://github.com/confluentinc/confluent-kafka-python/blob/HEAD/requirements/requirements-docs.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-020"
    claim: "Official requirements/requirements-examples.txt in the confluentinc/confluent-kafka-python repository lists fastapi as a confluent-kafka dependency."
    source_url: "https://github.com/confluentinc/confluent-kafka-python/blob/HEAD/requirements/requirements-examples.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-021"
    claim: "Official requirements/requirements-examples.txt in the confluentinc/confluent-kafka-python repository lists pydantic as a confluent-kafka dependency."
    source_url: "https://github.com/confluentinc/confluent-kafka-python/blob/HEAD/requirements/requirements-examples.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-022"
    claim: "Official requirements/requirements-examples.txt in the confluentinc/confluent-kafka-python repository lists uvicorn as a confluent-kafka dependency."
    source_url: "https://github.com/confluentinc/confluent-kafka-python/blob/HEAD/requirements/requirements-examples.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-023"
    claim: "Official requirements/requirements-tests.txt in the confluentinc/confluent-kafka-python repository lists urllib3 as a confluent-kafka dependency."
    source_url: "https://github.com/confluentinc/confluent-kafka-python/blob/HEAD/requirements/requirements-tests.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-024"
    claim: "Official requirements/requirements-tests.txt in the confluentinc/confluent-kafka-python repository lists mypy as a confluent-kafka dependency."
    source_url: "https://github.com/confluentinc/confluent-kafka-python/blob/HEAD/requirements/requirements-tests.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-025"
    claim: "Official requirements/requirements-tests.txt in the confluentinc/confluent-kafka-python repository lists pytest as a confluent-kafka dependency."
    source_url: "https://github.com/confluentinc/confluent-kafka-python/blob/HEAD/requirements/requirements-tests.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-026"
    claim: "Official requirements/requirements-tests.txt in the confluentinc/confluent-kafka-python repository lists pytest-timeout as a confluent-kafka dependency."
    source_url: "https://github.com/confluentinc/confluent-kafka-python/blob/HEAD/requirements/requirements-tests.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-027"
    claim: "Official requirements/requirements-tests.txt in the confluentinc/confluent-kafka-python repository lists pytest-cov as a confluent-kafka dependency."
    source_url: "https://github.com/confluentinc/confluent-kafka-python/blob/HEAD/requirements/requirements-tests.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-028"
    claim: "Official requirements/requirements-tests.txt in the confluentinc/confluent-kafka-python repository lists pytest-asyncio as a confluent-kafka dependency."
    source_url: "https://github.com/confluentinc/confluent-kafka-python/blob/HEAD/requirements/requirements-tests.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-029"
    claim: "Official requirements/requirements-tests.txt in the confluentinc/confluent-kafka-python repository lists async-timeout as a confluent-kafka dependency."
    source_url: "https://github.com/confluentinc/confluent-kafka-python/blob/HEAD/requirements/requirements-tests.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-030"
    claim: "Official requirements/requirements-soaktest.txt in the confluentinc/confluent-kafka-python repository lists psutil as a confluent-kafka dependency."
    source_url: "https://github.com/confluentinc/confluent-kafka-python/blob/HEAD/requirements/requirements-soaktest.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-031"
    claim: "Official confluentinc/confluent-kafka-python releases page publishes the 2.x release history used for tracked majors of confluent-kafka."
    source_url: "https://github.com/confluentinc/confluent-kafka-python/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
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
