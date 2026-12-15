---
schema_version: "2.0.0"
id: "tech:avro"
record_revision: 2
kind: "library"
name: "Apache Avro"
aliases: ["Avro"]
summary: "Open-source row-oriented data serialization and RPC framework using JSON-based schemas for compact binary encoding and schema evolution."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source", "open-standard", "api-first", "typed"]
maintainer: {name: "Apache Software Foundation", type: "foundation", url: "https://avro.apache.org/"}
external_ids: {github_repo: "apache/avro"}
links: {official_site: "https://avro.apache.org/", documentation: "https://avro.apache.org/documentation/", repository: "https://github.com/apache/avro", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source framework across supported language implementations."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Java", "Python", "C", "C++", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.12.2"
  lts: null
  tracked_majors: [{"major": "1", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "Streaming or RPC payloads need compact row-oriented binary encoding with explicit JSON schemas and evolution rules.", evidence_ids: ["ev-002"]}
    - {statement: "Producers and consumers in different languages must agree on schemas while tolerating compatible schema changes.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need self-describing JSON payloads, dynamic schemaless documents, or columnar analytics storage instead.", evidence_ids: ["ev-002"]}
    - {statement: "Your contracts are service RPC definitions where gRPC/Thrift IDLs or REST/OpenAPI fit the workflow better.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Avro gives compact encoding and strong schema evolution, but payloads are opaque without schemas and tooling.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:grpc", relation: "alternative_to", status: "conditional", conditions: "gRPC defines RPC services in Protocol Buffers; Avro defines data schemas for serialization and RPC with JSON schema files.", evidence_ids: ["ev-002"]}
  - target_id: "tech:protobuf"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Avro defines JSON-described schemas with binary encoding while Protocol Buffers defines .proto message schemas."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:parquet"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Avro is a row-oriented serialization format for data pipelines while Parquet is a columnar file format for analytics."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: "pypi"
  openssf_scorecard: null
  permissions_required: ["persistent_storage"]
  trust_notes: "Avro schemas are contracts: validate payloads against expected schemas, govern schema-registry subjects, and never deserialize untrusted bytes blindly."
evidence:
  - {id: "ev-001", claim: "Apache Avro is distributed under the Apache License 2.0 in the apache/avro repository on GitHub.", source_url: "https://github.com/apache/avro", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Apache Avro documentation covers JSON schemas, binary and JSON encodings, code generation, and schema resolution rules.", source_url: "https://avro.apache.org/documentation/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 1.12.2 confirmed via Official apache/avro GitHub latest release tag release-1.12.2; Maven Central org.apache.avro:avro release 1.12.2 and dlcdn.apache.org/avro/avro-1.12.2/ agree. (accessed 2026-12-12).", "source_url": "https://github.com/apache/avro/releases/tag/release-1.12.2", "source_tier": "tier1_official_primary", "version_scope": "1.12.2", "observed_at": "2026-12-12"}
unknowns:
  - "Exact latest stable Avro version per language implementation was not verified in this revision; check the official Avro releases."
  - "Schema-registry product features are separate from core Avro and were not pinned in this revision."
spec:
  package_ecosystem: "multi-language"
  package_name: "avro"
  install_command: "pip install avro"
  module_formats: ["json_schema", "binary_data"]
  runtime_requirements: "Language runtime per implementation"
  typescript_types: null
---

# Apache Avro

## Overview
Apache Avro is a row-oriented serialization and RPC framework. Schemas are defined in JSON, data is encoded compactly in binary form without field names on the wire, and readers resolve compatible writer schemas so producers and consumers can evolve independently under governed rules.

## When to use
- Event streams and RPC payloads needing compact encoding with explicit schemas.
- Polyglot pipelines where schema resolution and compatibility checks matter.

## When to avoid
- Human-readable, schemaless JSON documents or self-describing payloads.
- Columnar analytical storage, which needs a table/columnar format instead.

## Installation and setup
Install a language implementation (Python shown):

```bash
pip install avro
```

## Configuration and usage
Define a record schema in JSON, then validate and dump a datum with the Python API:

```json
{
  "type": "record",
  "name": "User",
  "fields": [
    {"name": "name", "type": "string"},
    {"name": "favorite_number", "type": ["int", "null"]}
  ]
}
```
```python
import avro.schema, avro.io, io
schema = avro.schema.parse(open("user.avsc").read())
writer = avro.io.DatumWriter(schema)
buf = io.BytesIO(); writer.write({"name": "Alyssa", "favorite_number": 256}, buf)
```

## Limitations and trade-offs
- Binary payloads require schemas and tooling to inspect or debug.
- Schema evolution is governed but still a compatibility discipline across producers and consumers.
- Row orientation suits records and events, not analytical column scans.

## Security and trust
- Avro schemas are contracts: validate payloads against expected schemas, govern schema-registry subjects, and never deserialize untrusted bytes blindly.
- Keep language implementations patched and pin compatible encoder/decoder versions.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Schema files are durable contracts; version them in source control, test resolution in CI, and see Unknowns for exact patches.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Apache Avro is distributed under the Apache License 2.0 in the apache/avro repository on GitHub. | https://github.com/apache/avro | 2026-12-11 |
| `ev-002` | Official Apache Avro documentation covers JSON schemas, binary and JSON encodings, code generation, and schema resolution rules. | https://avro.apache.org/documentation/ | 2026-12-11 |

**Unknowns:** Exact latest stable Avro version per language implementation was not verified in this revision; check the official Avro releases. Schema-registry product features are separate from core Avro and were not pinned in this revision.
