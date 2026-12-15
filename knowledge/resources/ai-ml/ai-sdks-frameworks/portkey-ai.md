---
schema_version: "2.0.0"
id: "tech:portkey-ai"
record_revision: 3
kind: "library"
name: "portkey-ai"
aliases: []
summary: "Node client library for the Portkey API."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "portkey-ai", github_repo: "Portkey-AI/portkey-node-sdk"}
links:
  official_site: null
  documentation: "https://portkey.ai/docs"
  repository: "https://github.com/Portkey-AI/portkey-node-sdk"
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
  note: "Listed on the npm registry at version 3.1.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.1.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2023-09-19"},{"major":"1","status":"unknown","released_at":"2023-12-08"},{"major":"2","status":"unknown","released_at":"2025-09-16"},{"major":"3","status":"current","released_at":"2025-10-13"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Node client library for the Portkey API."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:dotenv
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:ws
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: "tech:litellm"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "portkey-ai and LiteLLM both provide unified access to multiple LLM providers; portkey-ai is the TypeScript client for the Portkey API while LiteLLM is a Python library."
    status: "conditional"
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official Portkey-AI/portkey-node-sdk package.json manifest at HEAD lists MIT as the license for portkey-ai.", source_url: "https://raw.githubusercontent.com/Portkey-AI/portkey-node-sdk/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official Portkey-AI/portkey-node-sdk release v3.1.0 confirms portkey-ai version 3.1.0.", source_url: "https://github.com/Portkey-AI/portkey-node-sdk/releases/tag/v3.1.0", source_tier: "tier1_official_primary", version_scope: "3.1.0", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official Portkey-AI/portkey-node-sdk package.json manifest at HEAD identifies the portkey-ai package.", source_url: "https://raw.githubusercontent.com/Portkey-AI/portkey-node-sdk/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official Portkey-AI/portkey-node-sdk repository is published under the Portkey-AI GitHub account and hosts the portkey-ai source."
    source_url: "https://github.com/Portkey-AI/portkey-node-sdk"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Portkey-AI/portkey-node-sdk package.json manifest at HEAD lists dotenv for the portkey-ai package."
    source_url: "https://raw.githubusercontent.com/Portkey-AI/portkey-node-sdk/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Portkey-AI/portkey-node-sdk package.json manifest at HEAD lists ws for the portkey-ai package."
    source_url: "https://raw.githubusercontent.com/Portkey-AI/portkey-node-sdk/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Portkey-AI/portkey-node-sdk releases page lists versioned portkey-ai releases with their publication history."
    source_url: "https://github.com/Portkey-AI/portkey-node-sdk/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official LiteLLM documentation describes LiteLLM as a library to interface with LLM API providers."
    source_url: "https://docs.litellm.ai/docs/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "portkey-ai"
  install_command: "npm install portkey-ai"
  module_formats: ["cjs"]
maintainer:
  name: ayush-portkey
  type: unknown
---

# portkey-ai

## Overview
Node client library for the Portkey API.

## When to use
- You are working on a npm project and need: Node client library for the Portkey API.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install portkey-ai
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
- Latest stable recorded at creation: 3.1.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists portkey-ai version 3.1.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/portkey-ai | 2026-12-12 |
| `ev-002` | Demand evidence: 285,070 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/portkey-ai | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
