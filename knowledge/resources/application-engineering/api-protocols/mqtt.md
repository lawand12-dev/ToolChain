---
schema_version: "2.0.0"
id: "tech:mqtt"
record_revision: 2
kind: "engineering_resource"
name: "MQTT"
aliases: ["MQTT protocol"]
summary: "Lightweight publish-subscribe messaging protocol for telemetry and commands between constrained devices, brokers, and applications."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-standard", "messaging", "api-first", "edge-compatible"]
maintainer: {name: "OASIS Open", type: "foundation", url: "https://www.oasis-open.org"}
links:
  official_site: "https://mqtt.org"
  documentation: "https://mqtt.org/getting-started/"
license:
  spdx: LicenseRef-OASIS-Document-License
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "free"
  summary: "Published open protocol specification; broker/client implementations vary and are often open source."
  status: "unknown"
  evidence_ids: ["ev-001"]
platforms: ["cross-platform", "cloud", "edge"]
software_status:
  state: "active"
  note: "MQTT 5.0 is the current OASIS standard edition; MQTT 3.1.1 remains widely deployed."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "major_minor"
  latest_stable: "5.0"
  tracked_majors: [{"major": "5", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You publish telemetry or commands between constrained IoT devices/services through a broker using topic-based pub/sub.", evidence_ids: ["ev-002"]}
    - {statement: "You need small wire overhead, last-will/retained messages, and broker-mediated fan-out to many subscribers.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your clients are browsers needing bidirectional app events from your server; Socket.IO/WebSockets fit that directly.", evidence_ids: ["ev-002"]}
    - {statement: "You need request/response RPC semantics rather than brokered publish-subscribe topics.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "MQTT's brokered pub/sub is efficient for telemetry, but topic design, QoS choices, and broker operations become your systems responsibility.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:redis", relation: "alternative_to", conditions: "Redis pub/sub is an in-datacenter messaging option; MQTT is a brokered device/IoT protocol standard.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:kafka", relation: "alternative_to", conditions: "Kafka provides durable log streaming, while MQTT provides lightweight brokered telemetry pub/sub to constrained devices.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:nats", relation: "alternative_to", conditions: "NATS is a general pub/sub messaging system, while MQTT is a brokered device protocol standard for telemetry and commands.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "static_reference"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Require TLS and per-client credentials/ACLs on topics at the broker; never expose an anonymous broker to untrusted networks."
evidence:
  - id: "ev-001"
    claim: "MQTT.org presents MQTT as a lightweight publish-subscribe messaging protocol for small networking and messaging systems."
    source_url: "https://mqtt.org/"
    source_tier: "tier1_official_primary"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "MQTT getting-started material at mqtt.org introduces brokers, clients, topics, and publish/subscribe messaging."
    source_url: "https://mqtt.org/getting-started/"
    source_tier: "tier1_official_primary"
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "Latest stable version 5.0 confirmed via Official MQTT specification page: 'MQTT 5 Specification is an OASIS Standard' (MQTT 3.1.1 described as older). (accessed 2026-12-12)."
    source_url: https://mqtt.org/mqtt-specification/
    source_tier: tier1_official_primary
    version_scope: "5.0"
    observed_at: '2026-12-12'
  - id: "ev-004"
    claim: "The OASIS MQTT 5.0 specification defines publish-subscribe messaging for constrained devices and brokers."
    source_url: "https://docs.oasis-open.org/mqtt/mqtt/v5.0/mqtt-v5.0.html"
    source_tier: "tier1_official_primary"
    version_scope: "5.0"
    observed_at: "2026-12-15"
unknowns: []
spec:
  resource_subtype: "open_standard"
  format: "Publish-subscribe messaging protocol specification"
  intended_audience: "IoT and messaging implementers and operators"
  spec_version: "5.0"
  standard_body: "OASIS Open"
---

# MQTT

## Overview
MQTT is a lightweight publish-subscribe protocol standardized by OASIS. Clients publish messages to topics on a broker, subscribers receive matching topic messages, and features such as quality-of-service levels, retained messages, and last-will notifications suit telemetry and constrained-device messaging.

## When to use
- Sensor telemetry, device commands, and edge-to-cloud event streams through a broker.
- Constrained devices on unreliable networks that benefit from small packets and persistent sessions.

## When to avoid
- Browser chat/realtime UI events handled better by WebSocket-based Socket.IO.
- Transactional request/response or durable queue workloads needing broker queue semantics.

## Installation and setup
MQTT itself is a protocol — run a broker (for example Mosquitto) and use a client library in your language. A JavaScript client example:

```bash
npm install mqtt  # client library; run any MQTT broker separately, e.g. mosquitto on port 1883
```

## Configuration and usage
Subscribe and publish with the `mqtt` client:

```javascript
import mqtt from "mqtt";

const client = mqtt.connect("mqtt://localhost:1883");
client.subscribe("sensors/temperature");
client.publish("sensors/temperature", "21.5");
```

## Limitations and trade-offs
- You operate or procure a broker and design topic ACLs, retained messages, and QoS per topic.
- Not all brokers/clients implement every MQTT 5.0 feature identically.

## Security and trust
- Always use TLS (`mqtts://`) with authentication and topic-level ACLs outside local development.
- Treat retained messages and last-will payloads as untrusted input on subscribers.

## Version notes
- MQTT 5.0 (OASIS standard) adds features such as reason codes and user properties over 3.1.1.
- Check broker and client versions for 5.0 support before relying on new features.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MQTT.org protocol introduction | https://mqtt.org/ | 2026-12-11 |
| `ev-002` | MQTT getting-started material | https://mqtt.org/getting-started/ | 2026-12-11 |

**Unknowns:** Exact latest stable version was not verified in this revision; check official releases. This entry records the MQTT protocol, not a specific broker; exact 5.0 vs 3.1.1 implementation support must be checked per broker/client.
