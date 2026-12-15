---
schema_version: "2.0.0"
id: "tech:msgpack"
record_revision: 3
kind: "library"
name: "msgpack"
aliases: []
summary: msgpack for Python implements MessagePack, an efficient format for inter-language data exchange.
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {pypi_package: "msgpack", github_repo: "msgpack/msgpack-python"}
links:
  official_site: "https://msgpack-python.readthedocs.io/"
  documentation: https://msgpack.org/
  repository: "https://github.com/msgpack/msgpack-python"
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
  note: "Listed on the PyPI registry at version 1.2.4 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.2.4", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2018-01-06"}, {major: "1", status: "current", released_at: "2020-02-18"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: MessagePack serializer."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:python
    relation: works_with
    status: conditional
    evidence_ids: ["ev-006"]
  - target_id: tech:ormsgpack
    relation: alternative_to
    conditions: "Both are Python MessagePack libraries for serializing data; msgpack provides CPython bindings while ormsgpack focuses on fast, correct serialization including dataclasses and datetimes."
    status: conditional
    evidence_ids: ["ev-003", "ev-008"]
  - target_id: tech:protobuf
    relation: alternative_to
    conditions: "Both are binary serialization formats for structured data; MessagePack is schemaless while Protocol Buffers uses .proto schema definitions."
    status: conditional
    evidence_ids: ["ev-003", "ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official msgpack/msgpack-python COPYING file states the Apache-2.0 license terms for the project.", source_url: "https://raw.githubusercontent.com/msgpack/msgpack-python/HEAD/COPYING", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official msgpack/msgpack-python release v1.2.4 confirms version 1.2.4 of msgpack is published.", source_url: "https://github.com/msgpack/msgpack-python/releases/tag/v1.2.4", source_tier: "tier1_official_primary", version_scope: "1.2.4", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official msgpack/msgpack-python README presents MessagePack for Python, providing CPython bindings for reading and writing MessagePack data.", source_url: "https://raw.githubusercontent.com/msgpack/msgpack-python/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official msgpack-python documentation presents MessagePack for Python as an efficient format for data exchange between languages."
    source_url: "https://msgpack-python.readthedocs.io/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official msgpack/msgpack-python releases page publishes the 1.x release history for msgpack."
    source_url: "https://github.com/msgpack/msgpack-python/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official msgpack/msgpack-python tags page lists the v1.2.4 tag for msgpack."
    source_url: "https://github.com/msgpack/msgpack-python/tags"
    source_tier: "tier1_official_primary"
    version_scope: "1.2.4"
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://msgpack-python.readthedocs.io/). Official msgpack-python docs: ''MessagePack is a efficient format for inter language data exchange.'''
    source_url: https://msgpack-python.readthedocs.io/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-008"
    claim: "Official ormsgpack/ormsgpack repository presents ormsgpack as a fast Python MessagePack library."
    source_url: "https://github.com/ormsgpack/ormsgpack"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official protocolbuffers/protobuf repository presents Protocol Buffers as a language-neutral data serialization mechanism for structured data."
    source_url: "https://github.com/protocolbuffers/protobuf"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "msgpack"
  install_command: "pip install msgpack"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: msgpack
  type: company
  url: https://github.com/msgpack
---

# msgpack

## Overview
MessagePack serializer.

## When to use
- You are working on a pypi project and need: MessagePack serializer.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install msgpack
```

## Configuration and usage
See the upstream documentation at https://msgpack-python.readthedocs.io/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.2.4 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists msgpack version 1.2.4 under license Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/msgpack/json | 2026-12-12 |
| `ev-002` | Demand evidence: 242,156,664 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/msgpack | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
