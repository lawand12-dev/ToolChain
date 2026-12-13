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
versions: {scheme: "semver", latest_stable: "2.16.2", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2016-05-24"}, {major: "1", status: "unknown", released_at: "2019-04-02"}, {major: "2", status: "current", released_at: "2023-01-24"}]}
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
