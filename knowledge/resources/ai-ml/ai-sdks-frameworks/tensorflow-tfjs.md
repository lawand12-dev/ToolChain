---
schema_version: "2.0.0"
id: "tech:tensorflow-tfjs"
record_revision: 3
kind: "library"
name: "TensorFlow.js"
aliases: []
summary: "TensorFlow.js machine learning library for browsers and Node."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "@tensorflow/tfjs", github_repo: "tensorflow/tfjs"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/tensorflow/tfjs"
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
  note: "Listed on the npm registry at version 4.22.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.22.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2018-03-14"},{"major":"1","status":"eol","released_at":"2019-03-05","snapshot_path":"knowledge/versions/tech-tensorflow-tfjs/1.md","migration_url":"https://registry.npmjs.org/%40tensorflow%2Ftfjs"},{"major":"2","status":"eol","released_at":"2020-05-27","snapshot_path":"knowledge/versions/tech-tensorflow-tfjs/2.md","migration_url":"https://registry.npmjs.org/%40tensorflow%2Ftfjs"},{"major":"3","status":"unknown","released_at":"2021-01-25"},{"major":"4","status":"current","released_at":"2022-10-13"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: TensorFlow.js machine learning library for browsers and Node."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: "tech:tensorflow", relation: "alternative_to", status: "conditional", conditions: "TensorFlow.js runs machine learning in browsers and Node.js, while TensorFlow is an end-to-end platform for training and serving neural networks with Keras APIs and TFX production tooling.", evidence_ids: ["ev-001"]}
  - target_id: tech:chalk
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:yargs
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @tensorflow/tfjs version 4.22.0 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@tensorflow%2ftfjs", "source_tier": "tier2_registry_advisory", "version_scope": "4.22.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 642,614 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@tensorflow/tfjs", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms @tensorflow/tfjs module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40tensorflow%2Ftfjs","source_tier":"tier2_registry_advisory","version_scope":"4.22.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:tensorflow-tfjs: maintainer.name, maintainer.type (source: https://registry.npmjs.org/%40tensorflow%2Ftfjs).'
    source_url: https://registry.npmjs.org/%40tensorflow%2Ftfjs
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:chalk for tech:tensorflow-tfjs: npm registry dependencies of @tensorflow/tfjs@4.22.0: ^4.1.0 (source: https://registry.npmjs.org/%40tensorflow%2Ftfjs).'
    source_url: https://registry.npmjs.org/%40tensorflow%2Ftfjs
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:yargs for tech:tensorflow-tfjs: npm registry dependencies of @tensorflow/tfjs@4.22.0: ^16.0.3 (source: https://registry.npmjs.org/%40tensorflow%2Ftfjs).'
    source_url: https://registry.npmjs.org/%40tensorflow%2Ftfjs
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/%40tensorflow%2Ftfjs). npm time: major 0 last published 2019-02-21; major 2 first published 2020-04-30; zero publishes since || npm time: major 1…'
    source_url: https://registry.npmjs.org/%40tensorflow%2Ftfjs
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@tensorflow/tfjs"
  install_command: "npm install @tensorflow/tfjs"
  module_formats: ["esm", "cjs"]
maintainer:
  name: pyu10055
  type: unknown
---

# TensorFlow.js

## Overview
TensorFlow.js machine learning library for browsers and Node.

## When to use
- You are working on a npm project and need: TensorFlow.js machine learning library for browsers and Node.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @tensorflow/tfjs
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
- Latest stable recorded at creation: 4.22.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @tensorflow/tfjs version 4.22.0 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/@tensorflow%2ftfjs | 2026-12-12 |
| `ev-002` | Demand evidence: 642,614 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@tensorflow/tfjs | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
