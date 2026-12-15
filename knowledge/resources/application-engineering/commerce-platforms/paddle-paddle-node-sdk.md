---
schema_version: "2.0.0"
id: "tech:paddle-paddle-node-sdk"
record_revision: 3
kind: "library"
name: "@paddle/paddle-node-sdk"
aliases: []
summary: "A Node.js SDK that you can use to integrate Paddle Billing with applications written in server-side JavaScript."
primary_category: "application-engineering"
subcategory: "commerce-platforms"
tags: ["open-source"]
external_ids: {npm_package: "@paddle/paddle-node-sdk", github_repo: "PaddleHQ/paddle-node-sdk"}
links:
  official_site: "https://developer.paddle.com/api-reference/overview"
  documentation: "https://github.com/PaddleHQ/paddle-node-sdk/blob/HEAD/README.md"
  repository: "https://github.com/PaddleHQ/paddle-node-sdk"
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
  note: "Listed on the npm registry at version 3.13.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "3.13.0", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2023-11-02"}, {major: "1", status: "unknown", released_at: "2024-02-20"}, {major: "2", status: "unknown", released_at: "2024-11-20"}, {major: "3", status: "current", released_at: "2025-07-03"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: A Node.js SDK that you can use to integrate Paddle Billing with applications written in server-side JavaScript."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:paddle-paddle-js", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "The SDK README states that for working with Paddle in the frontend you use Paddle.js while this package works with Paddle Billing on the server side.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:paypal-paypal-server-sdk", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both are server-side SDKs for payment platform APIs, with this package integrating Paddle Billing in server-side JavaScript per the evidence and the PayPal server SDK catalog record describing a SDK for interacting with the PayPal REST…", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "@paddle/paddle-node-sdk is a Node.js SDK for integrating Paddle Billing in server-side JavaScript.", "status": "verified", "evidence_ids": ["ev-002"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE file in PaddleHQ/paddle-node-sdk at HEAD contains the Apache License 2.0 terms for @paddle/paddle-node-sdk.", source_url: "https://github.com/PaddleHQ/paddle-node-sdk/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "3.13.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official README in PaddleHQ/paddle-node-sdk is titled Paddle Node.js SDK and documents the server-side SDK.", source_url: "https://github.com/PaddleHQ/paddle-node-sdk/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "works_with tie to tech:paddle-paddle-js documented: The SDK README states that for working with Paddle in the frontend you use Paddle.js while this package works with Paddle Billing on the server side.", "source_url": "https://github.com/PaddleHQ/paddle-node-sdk", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official package.json in PaddleHQ/paddle-node-sdk at HEAD declares CommonJS main dist/cjs/index.cjs.node.js and ESM module dist/esm/index.esm.node.js entries.", source_url: "https://github.com/PaddleHQ/paddle-node-sdk/blob/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: "3.13.0", observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official PaddleHQ/paddle-node-sdk release v3.13.0 is published upstream for the @paddle/paddle-node-sdk package."
    source_url: "https://github.com/PaddleHQ/paddle-node-sdk/releases/tag/v3.13.0"
    source_tier: "tier1_official_primary"
    version_scope: "3.13.0"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@paddle/paddle-node-sdk"
  install_command: "npm install @paddle/paddle-node-sdk"
  module_formats: ["esm", "cjs"]
maintainer:
  name: paddle.com
  type: unknown
---

# @paddle/paddle-node-sdk

## Overview
A Node.js SDK that you can use to integrate Paddle Billing with applications written in server-side JavaScript.

## When to use
- You are working on a npm project and need: A Node.js SDK that you can use to integrate Paddle Billing with applications written in server-side JavaScript.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @paddle/paddle-node-sdk
```

## Configuration and usage
See the upstream documentation at https://developer.paddle.com/api-reference/overview; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.13.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @paddle/paddle-node-sdk version 3.13.0 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/@paddle%2fpaddle-node-sdk | 2026-12-12 |
| `ev-002` | Demand evidence: 309,020 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@paddle%2Fpaddle-node-sdk | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
