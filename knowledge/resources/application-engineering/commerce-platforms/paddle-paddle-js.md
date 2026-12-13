---
schema_version: "2.0.0"
id: "tech:paddle-paddle-js"
record_revision: 2
kind: "library"
name: "@paddle/paddle-js"
aliases: []
summary: "Wrapper to load Paddle.js as a module and use TypeScript definitions when working with methods."
primary_category: "application-engineering"
subcategory: "commerce-platforms"
tags: ["open-source"]
external_ids: {npm_package: "@paddle/paddle-js"}
links:
  official_site: "https://developer.paddle.com/paddlejs/overview"
  documentation: null
  repository: null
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
  note: "Listed on the npm registry at version 1.6.6 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.6.6", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2023-08-18"}, {major: "1", status: "current", released_at: "2024-02-20"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Wrapper to load Paddle.js as a module and use TypeScript definitions when working with methods."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:braintree-web", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both are client-side payment checkout integrations, with Paddle.js exposing Checkout.open() to open a Paddle checkout per the evidence and the Braintree Web catalog record describing a library for client-side payment processing.", "status": "verified", "evidence_ids": ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @paddle/paddle-js version 1.6.6 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@paddle%2fpaddle-js", "source_tier": "tier2_registry_advisory", "version_scope": "1.6.6", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 308,332 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@paddle%2Fpaddle-js", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "alternative_to tie to tech:braintree-web documented: Both are client-side payment checkout integrations, with Paddle.js exposing Checkout.open() to open a Paddle checkout per the evidence and the Braintree Web catalog record describing a library for…", "source_url": "https://developer.paddle.com/paddlejs/overview", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-004","claim":"npm registry confirms @paddle/paddle-js module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40paddle%2Fpaddle-js","source_tier":"tier2_registry_advisory","version_scope":"1.6.6","observed_at":"2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:paddle-paddle-js: maintainer.name, maintainer.type (source: https://registry.npmjs.org/%40paddle%2Fpaddle-js).'
    source_url: https://registry.npmjs.org/%40paddle%2Fpaddle-js
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@paddle/paddle-js"
  install_command: "npm install @paddle/paddle-js"
  module_formats: ["esm", "cjs"]
maintainer:
  name: paddle.com
  type: unknown
---

# @paddle/paddle-js

## Overview
Wrapper to load Paddle.js as a module and use TypeScript definitions when working with methods.

## When to use
- You are working on a npm project and need: Wrapper to load Paddle.js as a module and use TypeScript definitions when working with methods.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @paddle/paddle-js
```

## Configuration and usage
See the upstream documentation at https://developer.paddle.com/paddlejs/overview; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.6.6 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @paddle/paddle-js version 1.6.6 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/@paddle%2fpaddle-js | 2026-12-12 |
| `ev-002` | Demand evidence: 308,332 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@paddle%2Fpaddle-js | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
