---
schema_version: "2.0.0"
id: "tech:moleculer"
record_revision: 1
kind: "framework"
name: "Moleculer"
aliases: []
summary: "JavaScript microservices framework for Node.js providing services, actions, events, circuit breakers, balancing, and transport-based inter-service communication."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["javascript", "typescript", "nodejs", "distributed-systems", "api-first", "extensible", "open-source"]
maintainer: {name: "Moleculer contributors", type: "community", url: "https://moleculer.services"}
external_ids: {npm_package: "moleculer", purl: "pkg:npm/moleculer", github_repo: "moleculerjs/moleculer"}
links: {official_site: "https://moleculer.services", documentation: "https://moleculer.services/docs/", repository: "https://github.com/moleculerjs/moleculer", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["JavaScript", "TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.15.2"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2017-03-31"
fit:
  use_when:
    - {statement: "Building Node.js microservices that need service discovery, action/event calls, load balancing, and resilience patterns over pluggable transporters.", evidence_ids: ["ev-002"]}
    - {statement: "Systems splitting a Node monolith into services while keeping a uniform broker API for local and remote calls.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Single-process REST APIs where Express, Fastify, or NestJS without a service broker is simpler to operate.", evidence_ids: ["ev-002"]}
    - {statement: "Teams unwilling to operate transporter infrastructure (NATS, Redis, Kafka, TCP) for inter-service traffic.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Moleculer standardizes microservice communication, traded against broker/transporter operations and debugging distributed calls.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:nodejs", relation: "works_with", status: "verified", conditions: "Moleculer services run as Node.js processes coordinated through a Moleculer broker.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:nestjs", relation: "alternative_to", status: "conditional", conditions: "NestJS structures a single Node application with DI and modules; Moleculer structures a network of broker-coordinated microservice processes.", evidence_ids: ["ev-002"]}
  - target_id: tech:glob
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:kleur
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:lodash
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:lru-cache
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Moleculer actions cross process and network boundaries: validate action params, secure transporter channels, set timeouts/circuit breakers, and keep moleculer patched."
evidence:
  - {id: "ev-001", claim: "Moleculer is distributed under the MIT License in the moleculerjs/moleculer repository on GitHub.", source_url: "https://github.com/moleculerjs/moleculer/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Moleculer documentation covers the service broker, services, actions, events, transporters, balancing, and fault-tolerance patterns.", source_url: "https://moleculer.services/docs/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"npm registry confirms moleculer latest stable version 0.15.2 (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/moleculer","source_tier":"tier2_registry_advisory","version_scope":"0.15.2","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:glob for tech:moleculer: npm registry dependencies of moleculer@0.15.2: glob ^13.0.6 (source: https://registry.npmjs.org/moleculer).'
    source_url: https://registry.npmjs.org/moleculer
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:kleur for tech:moleculer: npm registry dependencies of moleculer@0.15.2: kleur ^4.1.5 (source: https://registry.npmjs.org/moleculer).'
    source_url: https://registry.npmjs.org/moleculer
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:lodash for tech:moleculer: npm registry dependencies of moleculer@0.15.2: lodash ^4.18.1 (source: https://registry.npmjs.org/moleculer).'
    source_url: https://registry.npmjs.org/moleculer
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:lru-cache for tech:moleculer: npm registry dependencies of moleculer@0.15.2: lru-cache ^11.5.2 (source: https://registry.npmjs.org/moleculer).'
    source_url: https://registry.npmjs.org/moleculer
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: registry draft applied to tech:moleculer: versions.tracked_majors (source: https://github.com/moleculerjs/moleculer/releases).'
    source_url: https://github.com/moleculerjs/moleculer/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check official Moleculer releases."
  - "Moleculer transporter and version-alignment specifics per deployment were not pinned here."
spec:
  domain: "microservices"
  primary_languages: ["JavaScript", "TypeScript"]
  rendering_or_execution_model: "Broker-mediated service actions and events over pluggable transporters"
  install_command: "npm install moleculer"
  routing_model: "service_action_routing"
  deployment_targets: ["linux", "macos", "windows", "docker", "cloud"]
  built_in_capabilities: ["service_registry", "load_balancing", "circuit_breaker", "events"]
  starter_cli: null
---

# Moleculer

## Overview
Moleculer is a Node.js microservices framework built around a service broker. Code is organized as services exposing actions and events; the broker handles local or remote calls over transporters such as TCP, NATS, Redis, or Kafka, with load balancing, circuit breakers, and request tracing built in.

## When to use
- Node microservice systems needing uniform action/event communication.
- Teams decomposing a monolith while keeping one broker programming model.

## When to avoid
- Monoliths or simple APIs that do not need a service network.
- Deployments that cannot operate/secure a transporter between nodes.

## Installation and setup
Install Moleculer from npm:
```bash
npm install moleculer
```

## Configuration and usage
Define a service and call it through the broker:

```javascript
const { ServiceBroker } = require("moleculer");

const broker = new ServiceBroker({ logger: false });
broker.createService({
  name: "greeter",
  actions: { hello() { return "Hello from Moleculer"; } }
});

(async () => { await broker.start(); await broker.call("greeter.hello"); await broker.stop(); })();
```

## Limitations and trade-offs
- Distributed debugging and transporter operations are inherent costs.
- Action contracts are conventions you must version and document across services.
- Broker features overlap with infrastructure choices you may already operate (gateways, queues).

## Security and trust
- Validate every action/event payload; remote actions are network inputs.
- Secure and authenticate transporter connections between nodes.
- License claims are evidenced by ev-001 and product claims are evidenced by ev-002.

## Version notes
- Moleculer versions semantically on a mature major line; pin broker and transporter adapter versions together.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Moleculer is distributed under the MIT License in the moleculerjs/moleculer repository on GitHub. | https://github.com/moleculerjs/moleculer/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Moleculer documentation covers the service broker, services, actions, events, transporters, balancing, and fault-tolerance patterns. | https://moleculer.services/docs/ | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check official Moleculer releases. Moleculer transporter and version-alignment specifics per deployment were not pinned here.
