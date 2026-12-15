---
schema_version: "2.0.0"
id: "tech:dd-trace"
record_revision: 3
kind: "library"
name: "Dd Trace"
aliases: []
summary: "Datadog tracing client for Node.js distributed traces."
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["open-source"]
external_ids: {npm_package: "dd-trace", github_repo: "DataDog/dd-trace-js"}
links:
  official_site: null
  documentation: https://docs.datadoghq.com/tracing/
  repository: "https://github.com/DataDog/dd-trace-js"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "(Apache-2.0 OR BSD-3-Clause)", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "(Apache-2.0 OR BSD-3-Clause) licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 6.28.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"6.28.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2018-02-28"},{"major":"1","status":"eol","released_at":"2021-07-13","snapshot_path":"knowledge/versions/tech-dd-trace/1.md","migration_url":"https://registry.npmjs.org/dd-trace"},{"major":"2","status":"unknown","released_at":"2022-01-28"},{"major":"3","status":"unknown","released_at":"2022-08-15"},{"major":"4","status":"unknown","released_at":"2023-05-12"},{"major":"5","status":"unknown","released_at":"2024-01-11"},{"major":"6","status":"current","released_at":"2026-07-02"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Datadog tracing client for Node.js distributed traces."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept (Apache-2.0 OR BSD-3-Clause) terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:opentelemetry-api
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: "tech:nodejs"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "dd-trace is Datadog's tracing client for Node.js distributed traces."
    status: "verified"
    evidence_ids: ["ev-008"]
  - target_id: "tech:opentelemetry"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "dd-trace is Datadog's Node.js tracing client, while OpenTelemetry provides vendor-neutral tracing instrumentation and APIs."
    status: "conditional"
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official DataDog/dd-trace-js LICENSE file states the Apache-2.0 OR BSD-3-Clause license terms for Dd Trace.", source_url: "https://raw.githubusercontent.com/DataDog/dd-trace-js/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official DataDog/dd-trace-js README presents the Dd Trace project.", source_url: "https://raw.githubusercontent.com/DataDog/dd-trace-js/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official DataDog/dd-trace-js release v6.28.0 confirms Dd Trace version 6.28.0.", source_url: "https://github.com/DataDog/dd-trace-js/releases/tag/v6.28.0", source_tier: "tier1_official_primary", version_scope: "6.28.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official DataDog/dd-trace-js repository contains the Dd Trace source code and project files."
    source_url: "https://github.com/DataDog/dd-trace-js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "The official Dd Trace documentation site presents Dd Trace."
    source_url: "https://docs.datadoghq.com/tracing/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official DataDog/dd-trace-js package.json lists @opentelemetry/api among its optional dependencies."
    source_url: "https://raw.githubusercontent.com/DataDog/dd-trace-js/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official DataDog/dd-trace-js releases page lists versioned releases of Dd Trace."
    source_url: "https://github.com/DataDog/dd-trace-js/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official nodejs/node repository presents Node.js."
    source_url: "https://github.com/nodejs/node"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official open-telemetry/opentelemetry-specification repository presents OpenTelemetry."
    source_url: "https://github.com/open-telemetry/opentelemetry-specification"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "dd-trace"
  install_command: "npm install dd-trace"
  module_formats: ["cjs"]
maintainer:
  name: datadog
  type: unknown
---

# Dd Trace

## Overview
Datadog tracing client for Node.js distributed traces.

## When to use
- You are working on a npm project and need: Datadog tracing client for Node.js distributed traces.

## When to avoid
- Your license policy cannot accept (Apache-2.0 OR BSD-3-Clause) terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install dd-trace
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
- Latest stable recorded at creation: 6.28.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists dd-trace version 6.28.0 under license (Apache-2.0 OR BSD-3-Clause) (accessed 2026-12-12). | registry.npmjs.org/dd-trace | 2026-12-12 |
| `ev-002` | Demand evidence: 16,697,144 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/dd-trace | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
