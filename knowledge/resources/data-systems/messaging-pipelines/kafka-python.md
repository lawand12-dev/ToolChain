---
schema_version: "2.0.0"
id: "tech:kafka-python"
record_revision: 2
kind: "library"
name: "kafka-python"
aliases: []
summary: kafka-python is a pure-python client library for Apache Kafka, the distributed stream processing engine, with no external dependencies and high-level consumer, producer, and admin components.
primary_category: "data-systems"
subcategory: "messaging-pipelines"
tags: ["open-source"]
external_ids: {pypi_package: "kafka-python", github_repo: "dpkp/kafka-python"}
links:
  official_site: "https://kafka-python.readthedocs.io"
  documentation: null
  repository: "https://github.com/dpkp/kafka-python"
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
  note: "Listed on the PyPI registry at version 3.0.13 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.0.13","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2014-03-26"},{"major":"1","status":"eol","released_at":"2016-02-16","snapshot_path":"knowledge/versions/tech-kafka-python/1.md","migration_url":"https://pypi.org/pypi/kafka-python/json"},{"major":"2","status":"unknown","released_at":"2020-02-11"},{"major":"3","status":"current","released_at":"2026-06-11"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Pure Python client for Apache Kafka."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:lz4
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:zstandard
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:pytest-mock
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:pytest-timeout
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists kafka-python version 3.0.13 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/kafka-python/json", "source_tier": "tier2_registry_advisory", "version_scope": "3.0.13", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 17,901,404 PyPI downloads last month (pypistats.org); ORM/driver territory surfaced via Context.dev web-search (pythondataengineering.net ORM roundup).", "source_url": "https://pypistats.org/packages/kafka-python", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms kafka-python module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/kafka-python/json","source_tier":"tier2_registry_advisory","version_scope":"3.0.13","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:kafka-python: versions.tracked_majors (source: https://pypi.org/pypi/kafka-python/json).'
    source_url: https://pypi.org/pypi/kafka-python/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:kafka-python: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/dpkp/kafka-python).'
    source_url: https://github.com/dpkp/kafka-python
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:lz4 for tech:kafka-python: PyPI requires_dist of kafka-python@3.0.13: lz4; extra == "lz4" (source: https://pypi.org/pypi/kafka-python/json).'
    source_url: https://pypi.org/pypi/kafka-python/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:zstandard for tech:kafka-python: PyPI requires_dist of kafka-python@3.0.13: zstandard; extra == "zstd" (source: https://pypi.org/pypi/kafka-python/json).'
    source_url: https://pypi.org/pypi/kafka-python/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:kafka-python: PyPI requires_dist of kafka-python@3.0.13: pytest; extra == "testing" (source: https://pypi.org/pypi/kafka-python/json).'
    source_url: https://pypi.org/pypi/kafka-python/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:pytest-mock for tech:kafka-python: PyPI requires_dist of kafka-python@3.0.13: pytest-mock; extra == "testing" (source: https://pypi.org/pypi/kafka-python/json).'
    source_url: https://pypi.org/pypi/kafka-python/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:pytest-timeout for tech:kafka-python: PyPI requires_dist of kafka-python@3.0.13: pytest-timeout; extra == "testing" (source: https://pypi.org/pypi/kafka-python/json).'
    source_url: https://pypi.org/pypi/kafka-python/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/kafka-python/json). pypi releases: major 0 last published 2015-12-07; major 2 first published 2020-02-11; zero publishes since || pypi releases: major…'
    source_url: https://pypi.org/pypi/kafka-python/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-012
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/dpkp/kafka-python). README.rst: ''kafka-python is a pure-python client library for Apache Kafka, the distributed stream processing engine. It has no external dependencies…'
    source_url: https://github.com/dpkp/kafka-python
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "kafka-python"
  install_command: "pip install kafka-python"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: dpkp
  type: unknown
  url: https://github.com/dpkp
---

# kafka-python

## Overview
Pure Python client for Apache Kafka.

## When to use
- You are working on a pypi project and need: Pure Python client for Apache Kafka.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install kafka-python
```

## Configuration and usage
See the upstream documentation at https://kafka-python.readthedocs.io; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.0.13 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists kafka-python version 3.0.13 under license Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/kafka-python/json | 2026-12-12 |
| `ev-002` | Demand evidence: 17,901,404 PyPI downloads last month (pypistats.org); ORM/driver territory surfaced via Context.dev web-search (pythondataengineering.net ORM roundup). | pypistats.org/packages/kafka-python | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
