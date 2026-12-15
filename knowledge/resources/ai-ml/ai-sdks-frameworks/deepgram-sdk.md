---
schema_version: "2.0.0"
id: "tech:deepgram-sdk"
record_revision: 4
kind: "library"
name: "Deepgram SDK"
aliases: []
summary: "Deepgram TypeScript SDK for speech-to-text APIs."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "@deepgram/sdk", github_repo: "deepgram/deepgram-js-sdk"}
links:
  official_site: null
  documentation: "https://github.com/deepgram/deepgram-js-sdk/blob/HEAD/README.md"
  repository: "https://github.com/deepgram/deepgram-js-sdk"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "MIT", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "MIT licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 5.23.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"5.23.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2021-05-04"},{"major":"1","status":"eol","released_at":"2021-07-08","snapshot_path":"knowledge/versions/tech-deepgram-sdk/1.md","migration_url":"https://registry.npmjs.org/%40deepgram%2Fsdk"},{"major":"2","status":"eol","released_at":"2023-05-15","snapshot_path":"knowledge/versions/tech-deepgram-sdk/2.md","migration_url":"https://registry.npmjs.org/%40deepgram%2Fsdk"},{"major":"3","status":"unknown","released_at":"2023-11-29"},{"major":"4","status":"unknown","released_at":"2025-05-05"},{"major":"5","status":"current","released_at":"2026-03-04"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Deepgram TypeScript SDK for speech-to-text APIs."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: "tech:groq-sdk", relation: "alternative_to", status: "conditional", conditions: "Deepgram SDK is the TypeScript SDK for Deepgram speech-to-text APIs, while Groq SDK is the official TypeScript library for the Groq API.", evidence_ids: ["ev-001"]}
  - target_id: tech:ws
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "@deepgram/sdk is the TypeScript SDK for Deepgram speech APIs in Node.js applications."
    status: "verified"
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official deepgram-js-sdk LICENSE file states MIT License terms for the SDK.", source_url: "https://raw.githubusercontent.com/deepgram/deepgram-js-sdk/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official deepgram/deepgram-js-sdk release v5.23.0 confirms @deepgram/sdk version 5.23.0.", source_url: "https://github.com/deepgram/deepgram-js-sdk/releases/tag/v5.23.0", source_tier: "tier1_official_primary", version_scope: "5.23.0", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official @deepgram/sdk package.json at HEAD declares the @deepgram/sdk package.", source_url: "https://raw.githubusercontent.com/deepgram/deepgram-js-sdk/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official deepgram/deepgram-js-sdk repository publishes the Deepgram JavaScript SDK source code."
    source_url: "https://github.com/deepgram/deepgram-js-sdk"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official @deepgram/sdk package.json at HEAD lists ws among its dependencies."
    source_url: "https://raw.githubusercontent.com/deepgram/deepgram-js-sdk/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official deepgram/deepgram-js-sdk releases page publishes the 5.x release history used for tracked majors."
    source_url: "https://github.com/deepgram/deepgram-js-sdk/releases"
    source_tier: "tier1_official_primary"
    version_scope: "5.x"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Node.js repository describes Node.js as a cross-platform JavaScript runtime built on V8 and libuv."
    source_url: "https://github.com/nodejs/node"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@deepgram/sdk"
  install_command: "npm install @deepgram/sdk"
  module_formats: ["esm", "cjs"]
maintainer:
  name: deepgramai
  type: unknown
---

# Deepgram SDK

## Overview
Deepgram TypeScript SDK for speech-to-text APIs.

## When to use
- You are working on a npm project and need: Deepgram TypeScript SDK for speech-to-text APIs.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @deepgram/sdk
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
- Latest stable recorded at creation: 5.23.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @deepgram/sdk version 5.23.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@deepgram%2fsdk | 2026-12-12 |
| `ev-002` | Demand evidence: 1,358,984 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@deepgram%2Fsdk | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
