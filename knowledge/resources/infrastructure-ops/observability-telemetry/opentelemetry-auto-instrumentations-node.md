---
schema_version: "2.0.0"
id: "tech:opentelemetry-auto-instrumentations-node"
record_revision: 3
kind: "library"
name: "@opentelemetry/auto-instrumentations-node"
aliases: []
summary: "Metapackage which bundles opentelemetry node core and contrib instrumentations."
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["open-source"]
external_ids: {npm_package: "@opentelemetry/auto-instrumentations-node", github_repo: "open-telemetry/opentelemetry-js-contrib"}
links:
  official_site: null
  documentation: https://github.com/open-telemetry/opentelemetry-js-contrib/tree/main/packages/auto-instrumentations-node#readme
  repository: https://github.com/open-telemetry/opentelemetry-js-contrib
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
  note: "Listed on the npm registry at version 0.84.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.84.1", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2021-04-05"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Metapackage which bundles opentelemetry node core and contrib instrumentations."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:opentelemetry", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "The module auto-instruments Node applications to capture OpenTelemetry telemetry from popular libraries and frameworks without code changes.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Auto instrumentation is enabled for a Node application by requiring @opentelemetry/auto-instrumentations-node/register in NODE_OPTIONS before starting node.", "status": "verified", "evidence_ids": ["ev-003"]}
  - target_id: tech:opentelemetry-instrumentation-express
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:opentelemetry-instrumentation-http
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official open-telemetry/opentelemetry-js-contrib LICENSE at tag auto-instrumentations-node-v0.84.1 states @opentelemetry/auto-instrumentations-node is distributed under the Apache License 2.0 terms.", source_url: "https://github.com/open-telemetry/opentelemetry-js-contrib/blob/auto-instrumentations-node-v0.84.1/LICENSE", source_tier: "tier1_official_primary", version_scope: "0.84.1", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official open-telemetry/opentelemetry-js-contrib repository contains the @opentelemetry/auto-instrumentations-node source under packages/auto-instrumentations-node and its release history.", source_url: "https://github.com/open-telemetry/opentelemetry-js-contrib", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "integrates_with tie to tech:opentelemetry documented: The module auto-instruments Node applications to capture OpenTelemetry telemetry from popular libraries and frameworks without code changes.", "source_url": "https://www.npmjs.com/package/@opentelemetry/auto-instrumentations-node", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official packages/auto-instrumentations-node/package.json in open-telemetry/opentelemetry-js-contrib at tag auto-instrumentations-node-v0.84.1 declares main entry point ./dist/index.cjs for @opentelemetry/auto-instrumentations-node.", source_url: "https://github.com/open-telemetry/opentelemetry-js-contrib/blob/auto-instrumentations-node-v0.84.1/packages/auto-instrumentations-node/package.json", source_tier: "tier1_official_primary", version_scope: "0.84.1", observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official open-telemetry/opentelemetry-js-contrib repository is the OpenTelemetry home of the @opentelemetry/auto-instrumentations-node package."
    source_url: "https://github.com/open-telemetry/opentelemetry-js-contrib"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official open-telemetry/opentelemetry-js-contrib repository contains the @opentelemetry/auto-instrumentations-node package under packages/auto-instrumentations-node/."
    source_url: "https://github.com/open-telemetry/opentelemetry-js-contrib"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official packages/auto-instrumentations-node/package.json in open-telemetry/opentelemetry-js-contrib at tag auto-instrumentations-node-v0.84.1 lists @opentelemetry/instrumentation-express ^0.74.1 as a dependency of @opentelemetry/auto-instrumentations-node."
    source_url: "https://github.com/open-telemetry/opentelemetry-js-contrib/blob/auto-instrumentations-node-v0.84.1/packages/auto-instrumentations-node/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "0.84.1"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official packages/auto-instrumentations-node/package.json in open-telemetry/opentelemetry-js-contrib at tag auto-instrumentations-node-v0.84.1 lists @opentelemetry/instrumentation-http ^0.302.0 as a dependency of @opentelemetry/auto-instrumentations-node."
    source_url: "https://github.com/open-telemetry/opentelemetry-js-contrib/blob/auto-instrumentations-node-v0.84.1/packages/auto-instrumentations-node/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "0.84.1"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@opentelemetry/auto-instrumentations-node"
  install_command: "npm install @opentelemetry/auto-instrumentations-node"
  module_formats: ["esm", "cjs"]
maintainer:
  name: dyladan
  type: unknown
---

# @opentelemetry/auto-instrumentations-node

## Overview
Metapackage which bundles opentelemetry node core and contrib instrumentations.

## When to use
- You are working on a npm project and need: Metapackage which bundles opentelemetry node core and contrib instrumentations.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @opentelemetry/auto-instrumentations-node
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
- Latest stable recorded at creation: 0.84.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @opentelemetry/auto-instrumentations-node version 0.84.1 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/@opentelemetry%2fauto-instrumentations-node | 2026-12-12 |
| `ev-002` | Demand evidence: 14,572,056 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@opentelemetry%2Fauto-instrumentations-node | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
