---
schema_version: "2.0.0"
id: "tech:huggingface-transformers"
record_revision: 2
kind: "library"
name: "@huggingface/transformers"
aliases: []
summary: "State-of-the-art Machine Learning for the web. Run 🤗 Transformers directly in your browser, with no need for a server!."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "@huggingface/transformers", github_repo: "huggingface/transformers"}
links:
  official_site: null
  documentation: https://github.com/huggingface/transformers.js#readme
  repository: https://github.com/huggingface/transformers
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
  note: "Listed on the npm registry at version 4.3.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "4.3.2", lts: null, tracked_majors: [{major: "3", status: "unknown", released_at: "2024-10-18"}, {major: "4", status: "current", released_at: "2026-03-30"}]}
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
  - {"target_id": "tech:transformers", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both run pretrained transformer models through a pipeline API, with Transformers.js described as functionally equivalent to the Hugging Face transformers Python library per the evidence and the Transformers catalog record describing…", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:xenova-transformers", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both bring Transformers into the browser in JavaScript, with this library running pretrained models directly in the browser per the evidence and the Xenova Transformers catalog record describing the same browser Transformers.js function.", "status": "verified", "evidence_ids": ["ev-003"]}
  - target_id: tech:sharp
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @huggingface/transformers version 4.3.2 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@huggingface%2ftransformers", "source_tier": "tier2_registry_advisory", "version_scope": "4.3.2", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 4,831,056 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@huggingface%2Ftransformers", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "alternative_to tie to tech:transformers documented: Both run pretrained transformer models through a pipeline API, with Transformers.js described as functionally equivalent to the Hugging Face transformers Python library per the evidence and the…", "source_url": "https://github.com/huggingface/transformers.js", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-004","claim":"npm registry confirms @huggingface/transformers module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40huggingface%2Ftransformers","source_tier":"tier2_registry_advisory","version_scope":"4.3.2","observed_at":"2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:huggingface-transformers: maintainer.name, maintainer.type, links.documentation (source: https://registry.npmjs.org/%40huggingface%2Ftransformers).'
    source_url: https://registry.npmjs.org/%40huggingface%2Ftransformers
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:huggingface-transformers: links.repository (source: https://github.com/huggingface/transformers).'
    source_url: https://github.com/huggingface/transformers
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:sharp for tech:huggingface-transformers: npm registry dependencies of @huggingface/transformers@4.3.2: ^0.35.4 (source: https://registry.npmjs.org/%40huggingface%2Ftransformers).'
    source_url: https://registry.npmjs.org/%40huggingface%2Ftransformers
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@huggingface/transformers"
  install_command: "npm install @huggingface/transformers"
  module_formats: ["esm", "cjs"]
maintainer:
  name: julien-c
  type: unknown
---

# @huggingface/transformers

## Overview
State-of-the-art Machine Learning for the web. Run 🤗 Transformers directly in your browser, with no need for a server!.

## When to use
- You are working on a npm project and need: State-of-the-art Machine Learning for the web. Run 🤗 Transformers directly in your browser, with no need for a server!.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @huggingface/transformers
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
- Latest stable recorded at creation: 4.3.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @huggingface/transformers version 4.3.2 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/@huggingface%2ftransformers | 2026-12-12 |
| `ev-002` | Demand evidence: 4,831,056 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@huggingface%2Ftransformers | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
