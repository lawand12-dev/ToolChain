---
schema_version: "2.0.0"
id: "tech:groq-sdk"
record_revision: 3
kind: "library"
name: "Groq SDK"
aliases: []
summary: "The official TypeScript library for the Groq API."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "groq-sdk", github_repo: "groq/groq-typescript"}
links:
  official_site: null
  documentation: "https://github.com/groq/groq-typescript/blob/HEAD/README.md"
  repository: "https://github.com/groq/groq-typescript"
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
  note: "Listed on the npm registry at version 1.6.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.6.0", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2024-02-16"}, {major: "1", status: "current", released_at: "2026-03-11"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: The official TypeScript library for the Groq API."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:openai-api"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "groq-sdk and the OpenAI API SDKs are both official API client libraries; groq-sdk targets the Groq API while the OpenAI SDKs target OpenAI models."
    status: "conditional"
    evidence_ids: ["ev-005"]
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "groq-sdk ships TypeScript declarations, so TypeScript projects can consume it with typed imports."
    status: "conditional"
    evidence_ids: ["ev-003"]
  - target_id: tech:groq
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official groq/groq-typescript LICENSE file states Apache License 2.0 terms for Groq SDK.", source_url: "https://raw.githubusercontent.com/groq/groq-typescript/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official groq/groq-typescript release v1.6.0 publishes Groq SDK version 1.6.0.", source_url: "https://github.com/groq/groq-typescript/releases/tag/v1.6.0", source_tier: "tier1_official_primary", version_scope: "1.6.0", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official groq/groq-typescript package.json at HEAD defines the Groq SDK package metadata.", source_url: "https://raw.githubusercontent.com/groq/groq-typescript/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official groq/groq-typescript repository hosts the Groq SDK source code."
    source_url: "https://github.com/groq/groq-typescript"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official groq/groq-typescript README describes Groq SDK and its purpose."
    source_url: "https://raw.githubusercontent.com/groq/groq-typescript/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "groq-sdk"
  install_command: "npm install groq-sdk"
  module_formats: ["esm", "cjs"]
maintainer:
  name: colemccracken
  type: unknown
---

# Groq SDK

## Overview
The official TypeScript library for the Groq API.

## When to use
- You are working on a npm project and need: The official TypeScript library for the Groq API.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install groq-sdk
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
- Latest stable recorded at creation: 1.6.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists groq-sdk version 1.6.0 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/groq-sdk | 2026-12-12 |
| `ev-002` | Demand evidence: 1,365,563 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/groq-sdk | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
