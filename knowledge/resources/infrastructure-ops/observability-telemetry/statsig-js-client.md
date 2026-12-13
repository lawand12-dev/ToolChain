---
schema_version: "2.0.0"
id: "tech:statsig-js-client"
record_revision: 3
kind: "library"
name: "@statsig/js-client"
aliases: []
summary: "Statsig helps you move faster with feature gates (feature flags), and/or dynamic configs."
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["open-source"]
external_ids: {npm_package: "@statsig/js-client", github_repo: "statsig-io/js-client-monorepo"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/statsig-io/js-client-monorepo"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "ISC", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "ISC licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 3.33.9 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "3.33.9", lts: null, tracked_majors: [{major: "1", status: "unknown", released_at: "2024-05-24"}, {major: "2", status: "unknown", released_at: "2024-08-23"}, {major: "3", status: "current", released_at: "2024-09-06"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Statsig helps you move faster with feature gates (feature flags), and/or dynamic configs."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept ISC terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:statsig"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Statsig JS client connects to the Statsig feature-flag platform to evaluate feature gates and dynamic configs."
    status: "conditional"
    evidence_ids: ["ev-001"]
  - target_id: "tech:launchdarkly-js-client-sdk"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are JavaScript client SDKs for evaluating feature flags in the browser."
    status: "conditional"
    evidence_ids: ["ev-001"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @statsig/js-client version 3.33.9 under license ISC (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@statsig%2fjs-client", "source_tier": "tier2_registry_advisory", "version_scope": "3.33.9", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 5,824,231 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@statsig%2Fjs-client", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms @statsig/js-client module formats cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40statsig%2Fjs-client","source_tier":"tier2_registry_advisory","version_scope":"3.33.9","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:statsig-js-client: maintainer.name, maintainer.type (source: https://registry.npmjs.org/%40statsig%2Fjs-client).'
    source_url: https://registry.npmjs.org/%40statsig%2Fjs-client
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@statsig/js-client"
  install_command: "npm install @statsig/js-client"
  module_formats: ["cjs"]
maintainer:
  name: sdk.dev
  type: unknown
---

# @statsig/js-client

## Overview
Statsig helps you move faster with feature gates (feature flags), and/or dynamic configs.

## When to use
- You are working on a npm project and need: Statsig helps you move faster with feature gates (feature flags), and/or dynamic configs.

## When to avoid
- Your license policy cannot accept ISC terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @statsig/js-client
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
- Latest stable recorded at creation: 3.33.9 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @statsig/js-client version 3.33.9 under license ISC (accessed 2026-12-12). | registry.npmjs.org/@statsig%2fjs-client | 2026-12-12 |
| `ev-002` | Demand evidence: 5,824,231 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@statsig%2Fjs-client | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
