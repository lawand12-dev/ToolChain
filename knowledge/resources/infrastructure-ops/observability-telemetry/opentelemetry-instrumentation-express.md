---
schema_version: "2.0.0"
id: "tech:opentelemetry-instrumentation-express"
record_revision: 3
kind: "library"
name: "@opentelemetry/instrumentation-express"
aliases: []
summary: "OpenTelemetry instrumentation for `express` http web application framework."
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["open-source"]
external_ids: {npm_package: "@opentelemetry/instrumentation-express", github_repo: "open-telemetry/opentelemetry-js-contrib"}
links:
  official_site: null
  documentation: https://github.com/open-telemetry/opentelemetry-js-contrib/tree/main/packages/instrumentation-express#readme
  repository: "https://github.com/open-telemetry/opentelemetry-js-contrib"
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
  note: "Listed on the npm registry at version 0.74.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.74.1", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2021-03-05"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: OpenTelemetry instrumentation for `express` http web application framework."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:opentelemetry", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "OpenTelemetry Express Instrumentation automatically collects trace data and exports it to a backend of choice for observability.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:express", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "The instrumentation hooks the incoming Express.js request and current Express route handler to create spans.", "status": "verified", "evidence_ids": ["ev-003"]}
  - target_id: "tech:jaeger"
    relation: "integrates_with"
    source_version_range: null
    target_version_range: null
    conditions: "The Express instrumentation exports OpenTelemetry spans to backends such as Jaeger for trace storage and search."
    status: "verified"
    evidence_ids: ["ev-003"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official open-telemetry/opentelemetry-js-contrib LICENSE file contains Apache License Version 2.0 terms.", source_url: "https://raw.githubusercontent.com/open-telemetry/opentelemetry-js-contrib/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official opentelemetry-js-contrib instrumentation-express package directory presents the Express instrumentation source and README.", source_url: "https://github.com/open-telemetry/opentelemetry-js-contrib/tree/main/packages/instrumentation-express", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "integrates_with tie to tech:opentelemetry documented: OpenTelemetry Express Instrumentation automatically collects trace data and exports it to a backend of choice for observability.", "source_url": "https://www.npmjs.com/package/@opentelemetry/instrumentation-express", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official open-telemetry/opentelemetry-js-contrib release instrumentation-express-v0.74.1 confirms instrumentation-express version 0.74.1.", source_url: "https://github.com/open-telemetry/opentelemetry-js-contrib/releases/tag/instrumentation-express-v0.74.1", source_tier: "tier1_official_primary", version_scope: "0.74.1", observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official open-telemetry/opentelemetry-js-contrib releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/open-telemetry/opentelemetry-js-contrib/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@opentelemetry/instrumentation-express"
  install_command: "npm install @opentelemetry/instrumentation-express"
  module_formats: ["esm", "cjs"]
maintainer:
  name: dyladan
  type: unknown
---

# @opentelemetry/instrumentation-express

## Overview
OpenTelemetry instrumentation for `express` http web application framework.

## When to use
- You are working on a npm project and need: OpenTelemetry instrumentation for `express` http web application framework.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @opentelemetry/instrumentation-express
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
- Latest stable recorded at creation: 0.74.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @opentelemetry/instrumentation-express version 0.74.1 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/@opentelemetry%2finstrumentation-express | 2026-12-12 |
| `ev-002` | Demand evidence: 27,634,187 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@opentelemetry%2Finstrumentation-express | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
