---
schema_version: "2.0.0"
id: "tech:winston"
record_revision: 1
kind: "library"
name: "Winston"
aliases: ["winston"]
summary: "Universal logging library for Node.js providing levels, formats, child loggers, and multiple transports including console, file, and HTTP streams."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "javascript", "nodejs", "observability"]
maintainer: {name: "Winston contributors (Charlie Robbins)", type: "community", url: "https://github.com/winstonjs/winston"}
external_ids: {npm_package: "winston", purl: "pkg:npm/winston", github_repo: "winstonjs/winston"}
links: {official_site: null, documentation: null, repository: "https://github.com/winstonjs/winston", changelog: null, pricing: null, security_advisories: null}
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
languages: ["JavaScript"]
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
  latest_stable: "3.19.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2011-05-30'
    - major: '1'
      status: eol
      released_at: '2015-04-07'
      snapshot_path: "knowledge/versions/tech-winston/1.md"
      migration_url: "https://registry.npmjs.org/winston"
    - major: '2'
      status: unknown
      released_at: '2015-10-30'
    - major: '3'
      status: current
      released_at: '2018-06-12'
fit:
  use_when:
    - {statement: "You need a configurable Node.js logger with levels, formats, and transports writing to console, files, or streams.", evidence_ids: ["ev-002"]}
    - {statement: "You maintain services already built around Winston formats and transports and need consistent structured output.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need the lowest-overhead JSON logging per request on a hot Node.js service (Pino territory).", evidence_ids: ["ev-002"]}
    - {statement: "Your platform already ships structured platform logging and a bespoke logger only duplicates it.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Winston is flexible and transport-rich, traded against more moving parts (formats, transports, streams) than a minimal JSON logger.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:nodejs", relation: "works_with", status: "verified", conditions: "Winston is a Node.js logging library; applications create loggers and emit levelled messages through transports.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:typescript", relation: "works_with", status: "conditional", conditions: "TypeScript Node.js projects consume the type definitions Winston ships alongside the JavaScript runtime.", evidence_ids: ["ev-002"]}
  - target_id: tech:safe-stable-stringify
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["filesystem_write"]
  trust_notes: "Winston runs in-process and may write files or streams; never log secrets or tokens, redact sensitive fields in formats, and bound file transports against disk-fill."
evidence:
  - {id: "ev-001", claim: "Winston is distributed under the MIT License in the winstonjs/winston repository LICENSE file on GitHub.", source_url: "https://github.com/winstonjs/winston/blob/master/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official winston README describes Winston as a simple and universal logging library with support for multiple transports.", source_url: "https://github.com/winstonjs/winston#readme", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"npm registry confirms winston latest stable version 3.19.0 (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/winston","source_tier":"tier2_registry_advisory","version_scope":"3.19.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:winston: versions.tracked_majors (source: https://registry.npmjs.org/winston).'
    source_url: https://registry.npmjs.org/winston
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:safe-stable-stringify for tech:winston: npm registry dependencies of winston@3.19.0: ^2.3.1 (source: https://registry.npmjs.org/winston).'
    source_url: https://registry.npmjs.org/winston
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/winston). npm time: major 0 last published 2015-02-03; major 3 first published 2017-10-02; zero publishes since || npm time: major 1 last publish…'
    source_url: https://registry.npmjs.org/winston
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official Winston releases."
  - "Official site is the GitHub repository itself, so official_site and documentation are null to avoid duplicate link labels."
spec:
  package_ecosystem: "npm"
  package_name: "winston"
  install_command: "npm install winston"
  module_formats: ["cjs"]
  typescript_types: "bundled"
---

# Winston

## Overview
Winston is a universal logging library for Node.js. It provides named levels, its own format pipeline (JSON, printf, splat, timestamp, errors), child loggers, and transports that write logs to the console, files, or arbitrary streams, so one logger can fan structured output to several destinations.

## When to use
- Node.js services needing configurable levels, formats, and multiple log transports.
- Existing codebases already built around Winston formats and transports.

## When to avoid
- Hot paths needing minimal-overhead JSON logging per request (Pino).
- Platforms where platform-native structured logging already covers the need.

## Installation and setup
```bash
npm install winston
```

## Configuration and usage
```javascript
const winston = require("winston");

const logger = winston.createLogger({
  level: "info",
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.errors({ stack: true }),
    winston.format.json(),
  ),
  transports: [new winston.transports.Console()],
});

logger.info("user created", { userId: 42 });
```

Add `winston.transports.File` (with rotation handled externally) or custom transports per environment.

## Limitations and trade-offs
- Winston is flexible and transport-rich, traded against more moving parts than a minimal logger.
- File transports need rotation and retention controls outside the library.
- Per-call overhead exceeds Pino on very hot logging paths.

## Security and trust
- Winston runs in-process and may write files or streams; never log secrets, tokens, or raw credentials.
- Redact sensitive fields in formats before emission, and bound file transports against disk-fill.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Winston 3.x is the current major line; check release notes for transport and format changes.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Winston is distributed under the MIT License in the winstonjs/winston repository LICENSE file on GitHub. | https://github.com/winstonjs/winston/blob/master/LICENSE | 2026-12-11 |
| `ev-002` | Official winston README describes Winston as a simple and universal logging library with support for multiple transports. | https://github.com/winstonjs/winston#readme | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Winston releases. Official site is the GitHub repository itself, so official_site and documentation are null to avoid duplicate link labels.
