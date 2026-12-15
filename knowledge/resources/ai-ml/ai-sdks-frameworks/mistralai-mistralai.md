---
schema_version: "2.0.0"
id: "tech:mistralai-mistralai"
record_revision: 3
kind: "library"
name: "Mistral AI SDK"
aliases: []
summary: "TypeScript client library for the Mistral AI API."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "@mistralai/mistralai", github_repo: "mistralai/client-ts"}
links:
  official_site: null
  documentation: "https://docs.mistral.ai"
  repository: "https://github.com/mistralai/client-ts"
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
  note: "Listed on the npm registry at version 4.1.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "4.1.0", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2023-12-07"}, {major: "1", status: "unknown", released_at: "2023-12-07"}, {major: "2", status: "unknown", released_at: "2026-03-18"}, {major: "3", status: "unknown", released_at: "2026-10-20"}, {major: "4", status: "current", released_at: "2026-11-30"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: TypeScript client library for the Mistral AI API."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:modelcontextprotocol-sdk
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:ws
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:zod
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official Mistral AI TypeScript client LICENSE file states Apache-2.0 terms.", source_url: "https://raw.githubusercontent.com/mistralai/client-ts/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official mistralai/client-ts repository presents the TypeScript client library for the Mistral AI API.", source_url: "https://github.com/mistralai/client-ts", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official @mistralai/mistralai package.json declares type module.", source_url: "https://raw.githubusercontent.com/mistralai/client-ts/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official mistralai/client-ts repository is the project repository for the Mistral AI TypeScript client."
    source_url: "https://github.com/mistralai/client-ts"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official @mistralai/mistralai package.json lists @modelcontextprotocol/sdk ^1.29.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/mistralai/client-ts/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official @mistralai/mistralai package.json lists ws ^8.18.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/mistralai/client-ts/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official @mistralai/mistralai package.json lists zod ^3.25.0 || ^4.0.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/mistralai/client-ts/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@mistralai/mistralai"
  install_command: "npm install @mistralai/mistralai"
  module_formats: ["esm"]
maintainer:
  name: mistralai-bot
  type: unknown
---

# Mistral AI SDK

## Overview
TypeScript client library for the Mistral AI API.

## When to use
- You are working on a npm project and need: TypeScript client library for the Mistral AI API.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @mistralai/mistralai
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
- Latest stable recorded at creation: 4.1.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Mistral AI TypeScript client LICENSE file states Apache-2.0 terms. | https://raw.githubusercontent.com/mistralai/client-ts/HEAD/LICENSE | 2026-12-15 |
| `ev-002` | Official mistralai/client-ts repository presents the TypeScript client library for the Mistral AI API. | https://github.com/mistralai/client-ts | 2026-12-15 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
