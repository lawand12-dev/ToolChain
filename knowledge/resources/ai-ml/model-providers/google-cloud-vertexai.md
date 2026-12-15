---
schema_version: "2.0.0"
id: "tech:google-cloud-vertexai"
record_revision: 3
kind: "library"
name: "@google-cloud/vertexai"
aliases: []
summary: "Vertex Generative AI client for Node.js."
primary_category: "ai-ml"
subcategory: "model-providers"
tags: ["open-source"]
external_ids: {npm_package: "@google-cloud/vertexai", github_repo: "googleapis/nodejs-vertexai"}
links:
  official_site: null
  documentation: "https://cloud.google.com/vertex-ai/generative-ai/docs/sdks/overview"
  repository: "https://github.com/googleapis/nodejs-vertexai"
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
  note: "Listed on the npm registry at version 1.12.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.12.0", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2023-12-12"}, {major: "1", status: "current", released_at: "2024-04-08"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Vertex Generative AI client for Node.js."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:vertex-ai", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "This official Vertex AI Node.js client calls Gemini platform models, with the repository now presenting the Gemini platform SDK formerly known as Vertex AI.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:google-genai", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "The repository shows prompt types from the Gen AI SDK @google/genai and calling models.generateContent() with the Gen AI SDK configured for Vertex AI.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "The Vertex AI Node.js client runs inside Node.js applications that call Vertex AI models.", "status": "conditional", "evidence_ids": ["ev-006"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "Official googleapis/nodejs-vertexai LICENSE file states Apache License Version 2.0 terms for the Vertex AI Node.js client.", "source_url": "https://raw.githubusercontent.com/googleapis/nodejs-vertexai/HEAD/LICENSE", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-15"}
  - {"id": "ev-002", "claim": "Official googleapis/nodejs-vertexai repository presents the Gemini platform SDK for Node.js, formerly known as Vertex AI, for building AI-powered features.", "source_url": "https://github.com/googleapis/nodejs-vertexai", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-15"}
  - {"id": "ev-003", "claim": "integrates_with tie to tech:vertex-ai documented: This official Vertex AI Node.js client calls Gemini platform models, with the repository now presenting the Gemini platform SDK formerly known as Vertex AI.", "source_url": "https://github.com/googleapis/nodejs-vertexai", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "Official googleapis/nodejs-vertexai release v1.12.0 confirms @google-cloud/vertexai version 1.12.0.", "source_url": "https://github.com/googleapis/nodejs-vertexai/releases/tag/v1.12.0", "source_tier": "tier1_official_primary", "version_scope": "1.12.0", "observed_at": "2026-12-15"}
  - id: "ev-005"
    claim: "Official googleapis/nodejs-vertexai releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/googleapis/nodejs-vertexai/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Node.js site presents Node.js with the tagline Run JavaScript Everywhere."
    source_url: "https://nodejs.org"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@google-cloud/vertexai"
  install_command: "npm install @google-cloud/vertexai"
  module_formats: ["cjs"]
maintainer:
  name: google-wombot
  type: unknown
---

# @google-cloud/vertexai

## Overview
Vertex Generative AI client for Node.js.

## When to use
- You are working on a npm project and need: Vertex Generative AI client for Node.js.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @google-cloud/vertexai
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
- Latest stable recorded at creation: 1.12.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @google-cloud/vertexai version 1.12.0 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/@google-cloud%2fvertexai | 2026-12-12 |
| `ev-002` | Demand evidence: 1,495,636 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@google-cloud%2Fvertexai | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
