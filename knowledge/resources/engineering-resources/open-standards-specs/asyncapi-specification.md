---
schema_version: "2.0.0"
id: "resource:asyncapi-specification"
record_revision: 2
kind: "engineering_resource"
name: "AsyncAPI specification"
aliases: ["AsyncAPI", "AsyncAPI spec"]
summary: "Protocol-agnostic, machine-readable specification for describing asynchronous, message-driven APIs such as event streams over Kafka, MQTT, WebSockets, and AMQP."
primary_category: "engineering-resources"
subcategory: "open-standards-specs"
tags: ["open-standard", "reference", "api-first", "messaging", "documentation"]
maintainer:
  name: "AsyncAPI Initiative"
  type: "foundation"
  url: "https://www.asyncapi.com/"
external_ids:
  github_repo: "asyncapi/spec"
links:
  official_site: "https://www.asyncapi.com/"
  documentation: "https://www.asyncapi.com/docs/reference/specification/v3.0.0"
  repository: "https://github.com/asyncapi/spec"
  changelog: "https://github.com/asyncapi/spec/releases"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 licensed open specification from the AsyncAPI Initiative."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["cross-platform"]
languages: ["YAML", "JSON"]
software_status:
  state: "active"
  note: "Machine-readable specification for asynchronous APIs; protocol-agnostic across brokers and transports via bindings."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.1.0"
  tracked_majors:
    - major: '2'
      status: unknown
      released_at: "2019-09-11"
    - major: '3'
      status: current
      released_at: "2023-12-05"
fit:
  use_when:
    - {statement: "You design event-driven systems and need a machine-readable contract for channels, messages, and operations.", evidence_ids: ["ev-002"]}
    - {statement: "You generate documentation, stubs, or tooling from async API definitions independently of the transport protocol.", evidence_ids: ["ev-001", "ev-002"]}
  avoid_when:
    - {statement: "Your API is synchronous request-response HTTP; an HTTP description such as OpenAPI fits that contract better.", evidence_ids: ["ev-002"]}
    - {statement: "You need a prescribed broker topology or deployment architecture; AsyncAPI assumes no software topology and leaves that to bindings/design.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Protocol-agnostic async contracts with generated docs/code leverage, traded against binding/tooling variation across protocols and versions.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "resource:openapi-specification", relation: "alternative_to", conditions: "AsyncAPI describes asynchronous, message-driven APIs; OpenAPI describes HTTP APIs. Use the contract matching the interaction style.", status: "verified", evidence_ids: ["ev-002"]}
  - target_id: "tech:kafka"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "AsyncAPI documents can describe Kafka-protocol servers via protocol bindings."
    status: "verified"
    evidence_ids: ["ev-005"]
  - target_id: "tech:amqp"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "AsyncAPI documents can describe AMQP-protocol servers, as in the specification server examples."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "static_reference"
  permissions_required: []
  trust_notes: "Published AsyncAPI documents disclose channels, topics, and message schemas; scrub internal broker addresses, credentials, and payload examples before publishing."
evidence:
  - {id: "ev-001", claim: "The official asyncapi/spec repository publishes the Apache-2.0 AsyncAPI specification allowing machine-readable definitions of asynchronous APIs.", source_url: "https://github.com/asyncapi/spec", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official AsyncAPI 3.0.0 specification reference describes message-driven APIs in a protocol-agnostic, machine-readable format with bindings.", source_url: "https://www.asyncapi.com/docs/reference/specification/v3.0.0", source_tier: "tier1_official_primary", version_scope: "3.0.0", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official asyncapi/spec release v3.1.0 confirms latest stable AsyncAPI specification version 3.1.0.", source_url: "https://github.com/asyncapi/spec/releases/tag/v3.1.0", source_tier: "tier1_official_primary", version_scope: "3.1.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official asyncapi/spec releases page publishes versioned AsyncAPI specification releases."
    source_url: "https://github.com/asyncapi/spec/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official AsyncAPI 3.0.0 specification describes message-driven APIs over any protocol, listing Kafka among example protocols and defining Kafka bindings."
    source_url: "https://www.asyncapi.com/docs/reference/specification/v3.0.0"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official AsyncAPI specification lists AMQP among its supported example protocols and uses AMQP RabbitMQ broker server examples."
    source_url: "https://www.asyncapi.com/docs/reference/specification/v3.0.0"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable specification version was not pinned for this record; declare the AsyncAPI version your producers, consumers, and parsers implement."
  - "Parser/generator and protocol-binding support varies by tool and version; pin tool versions and validate documents against your declared spec version."
spec:
  resource_subtype: "open_standard"
  format: "Machine-readable YAML/JSON specification documents for asynchronous APIs (channels, messages, operations, bindings)"
  intended_audience: "API designers, event-driven architects, platform and tooling engineers"
  standard_body: "AsyncAPI Initiative"
  spec_version: null
  last_major_update: null
---

# AsyncAPI specification
## Overview
The AsyncAPI Specification allows you to create machine-readable definitions of asynchronous APIs. It is protocol-agnostic, so the same document model can describe APIs over AMQP, MQTT, WebSockets, Kafka, STOMP, HTTP, or other protocols, with protocol-specific details expressed through bindings. The specification defines fields for an AsyncAPI document describing channels, messages, and operations, and supports generating documentation and code from those definitions.

## When to use
- You design event-driven systems and need a machine-readable contract for channels, messages, and operations.
- You generate documentation, stubs, or tooling from async API definitions independently of the transport protocol.

## When to avoid
- Your API is synchronous request-response HTTP; an HTTP description such as OpenAPI fits that contract better.
- You need a prescribed broker topology or deployment architecture; AsyncAPI assumes no software topology and leaves that to bindings/design.

## Installation and setup
Nothing to install for the specification itself; start from the official specification reference and validate your documents with a pinned parser/generator against the declared version. To study or contribute to the spec text, clone the repository:

```bash
git clone https://github.com/asyncapi/spec.git
cd spec
ls
```

## Configuration and usage
Model the async surface schematically — channels/addresses, messages with payload schemas, and operations — then pin per-protocol bindings for transport specifics:

```text
asyncapi: <declared-version>
channels: <channel-address -> messages with payload schemas>
operations/bindings: <receive/send operations + protocol-specific details>
```

Keep the declared AsyncAPI version consistent across producers, consumers, docs generators, and contract tests; version skew produces documents some tools silently misread.

## Limitations and trade-offs
- A contract describes messages and channels, not delivery guarantees, ordering, or broker behaviour — those remain binding/runtime concerns to test.
- Tooling and binding support lags across protocols and spec versions; pin parser/generator versions per project.
- Large event estates need document splitting/reuse conventions or the primary document becomes unwieldy.

## Security and trust
- Treat published AsyncAPI documents as public attack-surface documentation: remove internal broker hostnames, credentials, and sensitive payload examples.
- Declare security schemes/bindings accurately in design, but never embed real secrets in examples or documents.
- Validate generated producers/consumers against the same pinned spec version used in contract tests.

## Version notes
- No numbered latest_stable spec version is recorded; declare the AsyncAPI version your producers and consumers implement.
- Specification and schemas in the official repository are Apache-2.0 licensed.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official AsyncAPI spec repository and Apache-2.0 licence | github.com | 2026-12-11 |
| `ev-002` | Official AsyncAPI 3.0.0 specification reference | asyncapi.com | 2026-12-11 |

**Unknowns:** Latest stable specification version was not pinned for this record; declare the AsyncAPI version your producers, consumers, and parsers implement. Parser/generator and protocol-binding support varies by tool and version; pin tool versions and validate documents against your declared spec version.
