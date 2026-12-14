---
schema_version: "2.0.0"
id: "tech:pino"
record_revision: 1
kind: "library"
name: "Pino"
aliases: ["pino"]
summary: "Very fast JSON logger for Node.js writing structured logs as JSON lines with child loggers, redaction, pretty printing via transports, and low overhead."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "javascript", "nodejs", "observability", "performance"]
maintainer: {name: "Pino contributors (Matteo Collina)", type: "community", url: "https://github.com/pinojs/pino"}
external_ids: {npm_package: "pino", purl: "pkg:npm/pino", github_repo: "pinojs/pino"}
links: {official_site: "https://getpino.io", documentation: null, repository: "https://github.com/pinojs/pino", changelog: null, pricing: null, security_advisories: null}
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
  latest_stable: "10.4.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2016-02-21'
    - major: '1'
      status: eol
      released_at: '2016-03-17'
      snapshot_path: "knowledge/versions/tech-pino/1.md"
      migration_url: "https://registry.npmjs.org/pino"
    - major: '2'
      status: eol
      released_at: '2016-04-01'
      snapshot_path: "knowledge/versions/tech-pino/2.md"
      migration_url: "https://registry.npmjs.org/pino"
    - major: '3'
      status: eol
      released_at: '2016-11-15'
      snapshot_path: "knowledge/versions/tech-pino/3.md"
      migration_url: "https://registry.npmjs.org/pino"
    - major: '4'
      status: eol
      released_at: '2017-02-15'
      snapshot_path: "knowledge/versions/tech-pino/4.md"
      migration_url: "https://registry.npmjs.org/pino"
    - major: '5'
      status: eol
      released_at: '2018-08-07'
      snapshot_path: "knowledge/versions/tech-pino/5.md"
      migration_url: "https://registry.npmjs.org/pino"
    - major: '6'
      status: eol
      released_at: '2020-03-27'
      snapshot_path: "knowledge/versions/tech-pino/6.md"
      migration_url: "https://registry.npmjs.org/pino"
    - major: '7'
      status: eol
      released_at: '2021-10-14'
      snapshot_path: "knowledge/versions/tech-pino/7.md"
      migration_url: "https://registry.npmjs.org/pino"
    - major: '8'
      status: unknown
      released_at: '2022-06-01'
    - major: '9'
      status: unknown
      released_at: '2024-04-24'
    - major: '10'
      status: current
      released_at: '2025-10-03'
fit:
  use_when:
    - {statement: "You need fast structured JSON logging in Node.js services with child loggers, redaction, and serialisers for errors and requests.", evidence_ids: ["ev-002"]}
    - {statement: "You run a high-throughput HTTP service (for example Fastify) where per-request logging overhead matters.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need Winston-style pluggable transports and formats as the core abstraction rather than JSON lines to a destination stream.", evidence_ids: ["ev-002"]}
    - {statement: "Your runtime is a browser-only application, where Node.js destination streams and worker transports do not apply.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Pino minimises logging overhead by writing JSON lines to a destination, traded against pretty output and transports living in separate packages or processes.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:nodejs", relation: "works_with", status: "verified", conditions: "Pino is a Node.js logging library emitting JSON lines to destination streams.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:fastify", relation: "works_with", status: "conditional", conditions: "Fastify uses Pino as its bundled logger, so Fastify services typically configure Pino options and destinations.", evidence_ids: ["ev-002"]}
  - target_id: tech:safe-stable-stringify
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["filesystem_write"]
  trust_notes: "Pino runs in-process and writes JSON lines to destinations; configure redaction for secrets and tokens, never log credentials, and route destinations to your log pipeline with rotation."
evidence:
  - {id: "ev-001", claim: "Pino is distributed under the MIT License in the pinojs/pino repository LICENSE file on GitHub.", source_url: "https://github.com/pinojs/pino/blob/main/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official pinojs/pino README describes Pino as a very fast JSON logger for Node.js with child loggers, redaction, and destination streams.", source_url: "https://github.com/pinojs/pino#readme", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"npm registry confirms pino latest stable version 10.4.0 (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/pino","source_tier":"tier2_registry_advisory","version_scope":"10.4.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:pino: versions.tracked_majors (source: https://registry.npmjs.org/pino).'
    source_url: https://registry.npmjs.org/pino
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:safe-stable-stringify for tech:pino: npm registry dependencies of pino@10.4.0: ^2.3.1 (source: https://registry.npmjs.org/pino).'
    source_url: https://registry.npmjs.org/pino
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/pino). npm time: major 0 last published 2016-03-16; major 5 first published 2018-04-28; zero publishes since || npm time: major 1 last published…'
    source_url: https://registry.npmjs.org/pino
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official Pino releases."
spec:
  package_ecosystem: "npm"
  package_name: "pino"
  install_command: "npm install pino"
  module_formats: ["cjs", "esm"]
  typescript_types: "bundled"
---

# Pino

## Overview
Pino is a very fast JSON logger for Node.js. It writes structured log lines as JSON to destination streams with minimal overhead, supports levels, child loggers with bindings, redaction paths, and serialisers for errors, requests, and responses, and powers Fastify's bundled logging.

## When to use
- Node.js services needing fast structured JSON logs with child loggers and redaction.
- High-throughput HTTP services where logging overhead per request matters.

## When to avoid
- Workflows centred on in-process pluggable transports and format pipelines (Winston).
- Browser-only applications without Node.js destination streams.

## Installation and setup
```bash
npm install pino
```

## Configuration and usage
```javascript
const pino = require("pino");

const logger = pino({
  level: "info",
  redact: ["req.headers.authorization", "password"],
});

const requestLogger = logger.child({ requestId: "req-1" });
requestLogger.info({ userId: 42 }, "user created");
```

Send destinations to stdout in containers, or pipe through a transport such as `pino-pretty` in development only.

## Limitations and trade-offs
- Pino minimises overhead by writing JSON lines, traded against separate packages for pretty printing and transports.
- Worker-based transports add process and pipeline complexity at scale.
- Raw JSON lines need a collector or query tool to be pleasant to read.

## Security and trust
- Pino runs in-process and writes JSON lines to destinations; configure redaction for secrets and tokens.
- Never log credentials or raw request bodies by default; bound destinations with rotation in your pipeline.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Pino 9.x is the current major line; check release notes for destination and transport changes.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Pino is distributed under the MIT License in the pinojs/pino repository LICENSE file on GitHub. | https://github.com/pinojs/pino/blob/main/LICENSE | 2026-12-11 |
| `ev-002` | Official pinojs/pino README describes Pino as a very fast JSON logger for Node.js with child loggers, redaction, and destination streams. | https://github.com/pinojs/pino#readme | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Pino releases.
