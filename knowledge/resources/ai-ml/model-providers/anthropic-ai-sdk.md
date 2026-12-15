---
schema_version: "2.0.0"
id: "tech:anthropic-ai-sdk"
record_revision: 3
kind: "library"
name: "@anthropic-ai/sdk"
aliases: []
summary: "The official TypeScript library for the Anthropic API."
primary_category: "ai-ml"
subcategory: "model-providers"
tags: ["open-source"]
external_ids: {npm_package: "@anthropic-ai/sdk", github_repo: "anthropics/anthropic-sdk-typescript"}
links:
  official_site: null
  documentation: https://www.npmjs.com/package/@anthropic-ai/sdk
  repository: "https://github.com/anthropics/anthropic-sdk-typescript"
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
  note: "Listed on the npm registry at version 1.20.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.20.0", lts: null, tracked_majors: [{"major": "1", "status": "current", "released_at": "2026-10-21"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: The official TypeScript library for the Anthropic API."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:anthropic-api", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "The repository describes access to Anthropic's language model APIs in TypeScript through this official SDK.", "status": "verified", "evidence_ids": ["ev-004"]}
  - {"target_id": "tech:openai-api", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both are official SDK-backed hosted LLM APIs, with this SDK providing TypeScript access to Anthropic models per the evidence and the OpenAI API catalog record describing a hosted multimodal LLM platform with official TypeScript and…", "status": "verified", "evidence_ids": ["ev-004"]}
  - target_id: tech:opentelemetry-api
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official anthropics/anthropic-sdk-typescript LICENSE at tag sdk-v1.20.0 states @anthropic-ai/sdk is distributed under the Apache License 2.0 terms.", source_url: "https://github.com/anthropics/anthropic-sdk-typescript/blob/sdk-v1.20.0/LICENSE", source_tier: "tier1_official_primary", version_scope: "1.20.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official anthropics/anthropic-sdk-typescript repository contains the @anthropic-ai/sdk source code and release history.", source_url: "https://github.com/anthropics/anthropic-sdk-typescript", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official anthropics/anthropic-sdk-typescript releases page publishes the 1.x release history used for tracked majors of @anthropic-ai/sdk.", source_url: "https://github.com/anthropics/anthropic-sdk-typescript/releases", source_tier: "tier1_official_primary", version_scope: "1.x", observed_at: "2026-12-15"}
  - {"id": "ev-004", "claim": "integrates_with tie to tech:anthropic-api documented: The repository describes access to Anthropic's language model APIs in TypeScript through this official SDK.", "source_url": "https://github.com/anthropics/anthropic-sdk-typescript", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-005", claim: "Official package.json in anthropics/anthropic-sdk-typescript at tag sdk-v1.20.0 declares type module with main entry point dist/index.js for @anthropic-ai/sdk.", source_url: "https://github.com/anthropics/anthropic-sdk-typescript/blob/sdk-v1.20.0/package.json", source_tier: "tier1_official_primary", version_scope: "1.20.0", observed_at: "2026-12-15"}
  - id: "ev-006"
    claim: "Official anthropics/anthropic-sdk-typescript repository is the Anthropic home of the @anthropic-ai/sdk package."
    source_url: "https://github.com/anthropics/anthropic-sdk-typescript"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official package.json in anthropics/anthropic-sdk-typescript at tag sdk-v1.20.0 lists @opentelemetry/api ^1.4.1 as a dependency of @anthropic-ai/sdk."
    source_url: "https://github.com/anthropics/anthropic-sdk-typescript/blob/sdk-v1.20.0/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "1.20.0"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official anthropics/anthropic-sdk-typescript repository documents the @anthropic-ai/sdk TypeScript library for the Anthropic API."
    source_url: "https://github.com/anthropics/anthropic-sdk-typescript"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@anthropic-ai/sdk"
  install_command: "npm install @anthropic-ai/sdk"
  module_formats: ["esm", "cjs"]
maintainer:
  name: zak-anthropic
  type: unknown
---

# @anthropic-ai/sdk

## Overview
The official TypeScript library for the Anthropic API.

## When to use
- You are working on a npm project and need: The official TypeScript library for the Anthropic API.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @anthropic-ai/sdk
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
- Latest stable recorded at creation: 1.20.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @anthropic-ai/sdk version 1.20.0 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/@anthropic-ai%2fsdk | 2026-12-12 |
| `ev-002` | Demand evidence: 83,861,269 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@anthropic-ai/sdk | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
