---
schema_version: "2.0.0"
id: "tech:launchdarkly-js-client-sdk"
record_revision: 4
kind: "library"
name: "LaunchDarkly JS Client SDK"
aliases: []
summary: "LaunchDarkly JavaScript client SDK for browser feature flags."
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["open-source"]
external_ids: {npm_package: "@launchdarkly/js-client-sdk", github_repo: "launchdarkly/js-core"}
links:
  official_site: "https://github.com/launchdarkly/js-core/tree/main/packages/sdk/browser"
  documentation: "https://launchdarkly.com/docs/sdk/client-side/javascript"
  repository: https://github.com/launchdarkly/js-core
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
  note: "Listed on the npm registry at version 4.14.7 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "4.14.7", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2024-10-10"}, {major: "4", status: "current", released_at: "2026-02-04"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: LaunchDarkly JavaScript client SDK for browser feature flags."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:launchdarkly"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "LaunchDarkly JS client SDK connects to the LaunchDarkly platform to evaluate browser feature flags."
    status: "conditional"
    evidence_ids: ["ev-001"]
  - target_id: "tech:statsig-js-client"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are JavaScript client SDKs for evaluating feature flags in the browser."
    status: "conditional"
    evidence_ids: ["ev-001"]
  - target_id: "tech:openfeature"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both evaluate feature flags for JavaScript applications, with the LaunchDarkly SDK connecting to the LaunchDarkly platform."
    status: "verified"
    evidence_ids: ["ev-001"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official launchdarkly/js-core LICENSE file is the Apache License 2.0 text for the repository containing the browser SDK.", source_url: "https://github.com/launchdarkly/js-core/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official launchdarkly/js-core release tag js-client-sdk-v4.14.7 confirms version 4.14.7 of @launchdarkly/js-client-sdk.", source_url: "https://github.com/launchdarkly/js-core/releases/tag/js-client-sdk-v4.14.7", source_tier: "tier1_official_primary", version_scope: "4.14.7", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official package manifest at tag js-client-sdk-v4.14.7 declares type module with main ./dist/index.cjs, module ./dist/index.js and types ./dist/index.d.ts.", source_url: "https://github.com/launchdarkly/js-core/blob/js-client-sdk-v4.14.7/packages/sdk/browser/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official package manifest at tag js-client-sdk-v4.14.7 declares @launchdarkly/js-client-sdk version 4.14.7 under the Apache-2.0 license."
    source_url: "https://github.com/launchdarkly/js-core/blob/js-client-sdk-v4.14.7/packages/sdk/browser/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.14.7"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official browser SDK README is titled LaunchDarkly JavaScript SDK for Browsers and documents getting started with the client SDK."
    source_url: "https://github.com/launchdarkly/js-core/blob/HEAD/packages/sdk/browser/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@launchdarkly/js-client-sdk"
  install_command: "npm install @launchdarkly/js-client-sdk"
  module_formats: ["esm", "cjs"]
maintainer:
  name: launchdarkly
  type: unknown
---

# LaunchDarkly JS Client SDK

## Overview
LaunchDarkly JavaScript client SDK for browser feature flags.

## When to use
- You are working on a npm project and need: LaunchDarkly JavaScript client SDK for browser feature flags.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @launchdarkly/js-client-sdk
```

## Configuration and usage
See the upstream documentation at https://github.com/launchdarkly/js-core/tree/main/packages/sdk/browser; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 4.14.7 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @launchdarkly/js-client-sdk version 4.14.7 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/@launchdarkly%2fjs-client-sdk | 2026-12-12 |
| `ev-002` | Demand evidence: 976,735 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@launchdarkly/js-client-sdk | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
