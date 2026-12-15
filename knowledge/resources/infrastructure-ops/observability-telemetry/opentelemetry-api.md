---
schema_version: "2.0.0"
id: "tech:opentelemetry-api"
record_revision: 3
kind: "library"
name: "OpenTelemetry API"
aliases: []
summary: The OpenTelemetry API for JavaScript package provides everything needed to interact with the OpenTelemetry API, including TypeScript interfaces, enums, and no-op implementations.
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["open-source"]
external_ids: {npm_package: "@opentelemetry/api", github_repo: "open-telemetry/opentelemetry-js"}
links:
  official_site: null
  documentation: https://github.com/open-telemetry/opentelemetry-js/tree/main/api
  repository: "https://github.com/open-telemetry/opentelemetry-js"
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
  note: "Listed on the npm registry at version 1.10.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.10.0", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2020-02-05"}, {major: "1", status: "current", released_at: "2021-06-10"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Public API for OpenTelemetry."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:opentelemetry
    relation: works_with
    conditions: "The @opentelemetry/api package provides the public API for OpenTelemetry in JavaScript."
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: "tech:opentelemetry-instrumentation-http"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "OpenTelemetry HTTP instrumentation packages build on the tracing interfaces from @opentelemetry/api."
    status: "verified"
    evidence_ids: ["ev-002", "ev-007"]
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "@opentelemetry/api is the JavaScript API package used in Node.js applications."
    status: "verified"
    evidence_ids: ["ev-001"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official @opentelemetry/api package.json declares version 1.10.0 under the Apache-2.0 license.", source_url: "https://github.com/open-telemetry/opentelemetry-js/blob/main/api/package.json", source_tier: "tier1_official_primary", version_scope: "1.10.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official @opentelemetry/api package page describes everything needed to interact with the OpenTelemetry API.", source_url: "https://github.com/open-telemetry/opentelemetry-js/tree/main/api", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official @opentelemetry/api README documents the public API package for OpenTelemetry in JavaScript.", source_url: "https://github.com/open-telemetry/opentelemetry-js/tree/main/api/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official open-telemetry/opentelemetry-js repository contains the OpenTelemetry JavaScript API packages."
    source_url: "https://github.com/open-telemetry/opentelemetry-js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official api package in open-telemetry/opentelemetry-js provides the public OpenTelemetry API for JavaScript."
    source_url: "https://github.com/open-telemetry/opentelemetry-js/tree/main/api"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/open-telemetry/opentelemetry-js). README at api/README.md: ''This package provides everything needed to interact with the OpenTelemetry API, including all TypeScript inte…'
    source_url: https://github.com/open-telemetry/opentelemetry-js
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-007"
    claim: "Official instrumentation-http package provides OpenTelemetry HTTP instrumentation for Node.js applications."
    source_url: "https://github.com/open-telemetry/opentelemetry-js/tree/main/experimental/packages/opentelemetry-instrumentation-http"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@opentelemetry/api"
  install_command: "npm install @opentelemetry/api"
  module_formats: ["esm", "cjs"]
maintainer:
  name: dyladan
  type: unknown
---

# OpenTelemetry API

## Overview
Public API for OpenTelemetry.

## When to use
- You are working on a npm project and need: Public API for OpenTelemetry.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @opentelemetry/api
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
- Latest stable recorded at creation: 1.10.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @opentelemetry/api version 1.10.0 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/@opentelemetry%2fapi | 2026-12-12 |
| `ev-002` | Demand evidence: 173,412,280 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@opentelemetry%2Fapi | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
