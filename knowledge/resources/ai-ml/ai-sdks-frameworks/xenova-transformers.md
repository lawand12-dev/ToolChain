---
schema_version: "2.0.0"
id: "tech:xenova-transformers"
record_revision: 3
kind: "library"
name: "Transformers.js (Xenova)"
aliases: []
summary: "State-of-the-art Machine Learning for the web. Run 🤗 Transformers directly in your browser, with no need for a server!."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "@xenova/transformers", github_repo: "xenova/transformers"}
links:
  official_site: null
  documentation: https://github.com/xenova/transformers.js#readme
  repository: "https://github.com/xenova/transformers"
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
  note: "Listed on the npm registry at version 2.17.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "2.17.2", lts: null, tracked_majors: [{major: "1", status: "unknown", released_at: "2023-03-03"}, {major: "2", status: "current", released_at: "2023-05-17"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: State-of-the-art Machine Learning for the web. Run 🤗 Transformers directly in your browser, with no need for a server!."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:sharp
    relation: requires
    conditions: "The @xenova/transformers package.json at 2.17.2 declares sharp as a dependency."
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: "tech:huggingface"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Transformers.js loads pretrained models from the Hugging Face Hub to run in the browser."
    status: "verified"
    evidence_ids: ["ev-002", "ev-006"]
  - target_id: "tech:onnx-runtime"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Transformers.js declares onnxruntime-web to run models with ONNX Runtime in the browser."
    status: "verified"
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official @xenova/transformers package.json at version 2.17.2 declares the Apache-2.0 license.", source_url: "https://github.com/xenova/transformers.js/blob/2.17.2/package.json", source_tier: "tier1_official_primary", version_scope: "2.17.2", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official xenova/transformers.js repository presents Transformers.js for running machine learning models in the browser.", source_url: "https://github.com/xenova/transformers.js", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official xenova/transformers.js release 2.17.2 confirms @xenova/transformers version 2.17.2.", source_url: "https://github.com/xenova/transformers.js/releases/tag/2.17.2", source_tier: "tier1_official_primary", version_scope: "2.17.2", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official transformers.js LICENSE file contains Apache License Version 2.0 terms."
    source_url: "https://github.com/xenova/transformers.js/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official @xenova/transformers package.json at 2.17.2 declares sharp ^0.32.0 and onnxruntime-web 1.14.0 dependencies."
    source_url: "https://github.com/xenova/transformers.js/blob/2.17.2/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "2.17.2"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Hugging Face Transformers.js documentation describes running pretrained models in JavaScript."
    source_url: "https://huggingface.co/docs/transformers.js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@xenova/transformers"
  install_command: "npm install @xenova/transformers"
  module_formats: ["esm"]
maintainer:
  name: xenova
  type: unknown
---

# Transformers.js (Xenova)

## Overview
State-of-the-art Machine Learning for the web. Run 🤗 Transformers directly in your browser, with no need for a server!.

## When to use
- You are working on a npm project and need: State-of-the-art Machine Learning for the web. Run 🤗 Transformers directly in your browser, with no need for a server!.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @xenova/transformers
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
- Latest stable recorded at creation: 2.17.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @xenova/transformers version 2.17.2 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/@xenova%2ftransformers | 2026-12-12 |
| `ev-002` | Demand evidence: 678,617 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@xenova%2Ftransformers | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
