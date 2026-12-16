---
schema_version: 2.0.0
id: tech:opentelemetry-instrumentation-http
record_revision: 4
kind: library
name: '@opentelemetry/instrumentation-http'
aliases: []
summary: OpenTelemetry instrumentation for `node:http` and `node:https` http client and server modules.
primary_category: infrastructure-ops
subcategory: observability-telemetry
tags:
  - open-source
external_ids:
  npm_package: '@opentelemetry/instrumentation-http'
  github_repo: open-telemetry/opentelemetry-js
links:
  official_site: null
  documentation: https://github.com/open-telemetry/opentelemetry-js/tree/main/experimental/packages/opentelemetry-instrumentation-http
  repository: https://github.com/open-telemetry/opentelemetry-js
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: open_source_free
  summary: Apache-2.0 licensed open-source package.
  status: verified
  evidence_ids:
    - ev-001
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: Listed on the npm registry at version 0.302.0 (accessed 2026-12-12); maintenance cadence not independently verified.
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: 0.302.0
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: '2020-12-17'
fit:
  use_when:
    - statement: 'You are working on a npm project and need: OpenTelemetry instrumentation for `node:http` and `node:https` http client and server modules.'
      evidence_ids:
        - ev-002
  avoid_when:
    - statement: Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.
      evidence_ids:
        - ev-001
  tradeoffs:
    - statement: High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
      evidence_ids:
        - ev-002
relationships:
  - target_id: tech:opentelemetry
    relation: integrates_with
    source_version_range: null
    target_version_range: null
    conditions: The package provides OpenTelemetry HTTP and HTTPS instrumentation for Node.js applications.
    status: verified
    evidence_ids:
      - ev-003
  - target_id: tech:nodejs
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: The HTTP instrumentation filters tracing of incoming and outgoing Node.js HTTP requests through its hooks.
    status: verified
    evidence_ids:
      - ev-003
  - target_id: tech:opentelemetry-api
    relation: requires
    source_version_range: null
    target_version_range: null
    conditions: The HTTP instrumentation package depends on @opentelemetry/api for its tracing APIs.
    status: verified
    evidence_ids:
      - ev-007
security:
  execution_model: local_code
  osv_ecosystem: npm
  openssf_scorecard: null
  permissions_required: []
  trust_notes: 'Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.'
evidence:
  - id: ev-001
    claim: Official open-telemetry/opentelemetry-js LICENSE file contains Apache License Version 2.0 terms.
    source_url: https://github.com/open-telemetry/opentelemetry-js/blob/main/LICENSE
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-15'
  - id: ev-002
    claim: Official instrumentation-http package documentation describes OpenTelemetry instrumentation for node:http and node:https.
    source_url: https://github.com/open-telemetry/opentelemetry-js/tree/main/experimental/packages/opentelemetry-instrumentation-http
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-15'
  - id: ev-003
    claim: 'integrates_with tie to tech:opentelemetry documented: The package provides OpenTelemetry HTTP and HTTPS instrumentation for Node.js applications.'
    source_url: https://www.npmjs.com/package/@opentelemetry/instrumentation-http
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-004
    claim: Official open-telemetry/opentelemetry-js experimental release v0.302.0 confirms instrumentation-http version 0.302.0.
    source_url: https://github.com/open-telemetry/opentelemetry-js/releases/tag/experimental/v0.302.0
    source_tier: tier1_official_primary
    version_scope: 0.302.0
    observed_at: '2026-12-15'
  - id: ev-005
    claim: Official open-telemetry/opentelemetry-js repository contains OpenTelemetry JavaScript instrumentation packages.
    source_url: https://github.com/open-telemetry/opentelemetry-js
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-15'
  - id: ev-006
    claim: Official instrumentation-http package lives in the open-telemetry/opentelemetry-js experimental packages.
    source_url: https://github.com/open-telemetry/opentelemetry-js/tree/main/experimental/packages/opentelemetry-instrumentation-http
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-15'
  - id: ev-007
    claim: Official @opentelemetry/api package documentation describes the public OpenTelemetry API for JavaScript.
    source_url: https://github.com/open-telemetry/opentelemetry-js/tree/main/api/README.md
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-15'
unknowns:
  - Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
spec:
  package_ecosystem: npm
  package_name: '@opentelemetry/instrumentation-http'
  install_command: npm install @opentelemetry/instrumentation-http
  module_formats:
    - esm
    - cjs
maintainer:
  name: dyladan
  type: unknown
---

# @opentelemetry/instrumentation-http

## Overview
OpenTelemetry instrumentation for `node:http` and `node:https` http client and server modules.

## When to use
- You are working on a npm project and need: OpenTelemetry instrumentation for `node:http` and `node:https` http client and server modules.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @opentelemetry/instrumentation-http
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
- Latest stable recorded at creation: 0.302.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @opentelemetry/instrumentation-http version 0.302.0 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/@opentelemetry%2finstrumentation-http | 2026-12-12 |
| `ev-002` | Demand evidence: 39,223,845 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@opentelemetry%2Finstrumentation-http | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
