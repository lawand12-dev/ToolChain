---
schema_version: "2.0.0"
id: "tech:launchdarkly-node-server-sdk"
record_revision: 4
kind: "library"
name: "LaunchDarkly Node Server SDK"
aliases: []
summary: "LaunchDarkly Node.js server SDK for server-side feature flags."
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["open-source"]
external_ids: {npm_package: "@launchdarkly/node-server-sdk", github_repo: "launchdarkly/js-core"}
links:
  official_site: "https://github.com/launchdarkly/js-core/tree/main/packages/sdk/server-node"
  documentation: "https://github.com/launchdarkly/js-core/blob/HEAD/packages/sdk/server-node/README.md"
  repository: "https://github.com/launchdarkly/js-core"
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
  note: "Listed on the npm registry at version 9.17.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "9.17.3", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2023-03-15"}, {major: "8", status: "unknown", released_at: "2023-06-26"}, {major: "9", status: "current", released_at: "2023-10-16"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: LaunchDarkly Node.js server SDK for server-side feature flags."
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
    conditions: "LaunchDarkly Node server SDK connects to the LaunchDarkly platform to evaluate server-side feature flags."
    status: "conditional"
    evidence_ids: ["ev-001"]
  - target_id: "tech:unleash-client"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are Node.js client SDKs for evaluating feature flags in server applications."
    status: "conditional"
    evidence_ids: ["ev-001"]
  - target_id: "tech:statsig"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are feature flag platforms with client SDKs; the LaunchDarkly Node server SDK evaluates flags from LaunchDarkly while Statsig combines flags with experimentation."
    status: "conditional"
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "Official launchdarkly/js-core LICENSE file states Apache License Version 2.0 terms for the LaunchDarkly Node.js server SDK.", "source_url": "https://raw.githubusercontent.com/launchdarkly/js-core/HEAD/LICENSE", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-15"}
  - {"id": "ev-002", "claim": "Official launchdarkly/js-core packages/sdk/server-node README presents the LaunchDarkly Server-Side SDK for Node.js for multi-user systems such as web servers and applications.", "source_url": "https://github.com/launchdarkly/js-core/tree/main/packages/sdk/server-node", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-15"}
  - {"id": "ev-003", "claim": "Official launchdarkly/js-core packages/sdk/server-node/package.json declares @launchdarkly/node-server-sdk version 9.17.3 as a CommonJS package with main ./dist/src/index.js.", "source_url": "https://raw.githubusercontent.com/launchdarkly/js-core/HEAD/packages/sdk/server-node/package.json", "source_tier": "tier1_official_primary", "version_scope": "9.17.3", "observed_at": "2026-12-15"}
  - id: "ev-004"
    claim: "Official launchdarkly/js-core releases page publishes the 9.x release history used for tracked majors."
    source_url: "https://github.com/launchdarkly/js-core/releases"
    source_tier: "tier1_official_primary"
    version_scope: "9.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Statsig site presents Statsig as a modern product development platform."
    source_url: "https://statsig.com"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@launchdarkly/node-server-sdk"
  install_command: "npm install @launchdarkly/node-server-sdk"
  module_formats: ["cjs"]
maintainer:
  name: launchdarkly
  type: unknown
---

# LaunchDarkly Node Server SDK

## Overview
LaunchDarkly Node.js server SDK for server-side feature flags.

## When to use
- You are working on a npm project and need: LaunchDarkly Node.js server SDK for server-side feature flags.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @launchdarkly/node-server-sdk
```

## Configuration and usage
See the upstream documentation at https://github.com/launchdarkly/js-core/tree/main/packages/sdk/server-node; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 9.17.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @launchdarkly/node-server-sdk version 9.17.3 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/@launchdarkly%2fnode-server-sdk | 2026-12-12 |
| `ev-002` | Demand evidence: 4,586,646 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@launchdarkly/node-server-sdk | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
