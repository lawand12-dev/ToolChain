---
schema_version: "2.0.0"
id: "tech:chroma-js"
record_revision: 3
kind: "library"
name: "Chroma.js"
aliases: []
summary: "Chroma.js color manipulation and analysis library."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "chroma-js", github_repo: "gka/chroma"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/gka/chroma"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "(BSD-3-Clause AND Apache-2.0)", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "(BSD-3-Clause AND Apache-2.0) licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 3.3.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "3.3.0", lts: null, tracked_majors: []}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Chroma.js color manipulation and analysis library."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept (BSD-3-Clause AND Apache-2.0) terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: "tech:tinycolor2", relation: "alternative_to", status: "conditional", conditions: "Chroma.js provides color manipulation and analysis, while TinyColor2 provides color manipulation for JavaScript.", evidence_ids: ["ev-001"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists chroma-js version 3.3.0 under license (BSD-3-Clause AND Apache-2.0) (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/chroma-js", "source_tier": "tier2_registry_advisory", "version_scope": "3.3.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 4,639,410 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/chroma-js", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms chroma-js module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/chroma-js","source_tier":"tier2_registry_advisory","version_scope":"3.3.0","observed_at":"2026-12-12"}
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "chroma-js"
  install_command: "npm install chroma-js"
  module_formats: ["esm", "cjs"]
---

# Chroma.js

## Overview
Chroma.js color manipulation and analysis library.

## When to use
- You are working on a npm project and need: Chroma.js color manipulation and analysis library.

## When to avoid
- Your license policy cannot accept (BSD-3-Clause AND Apache-2.0) terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install chroma-js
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
- Latest stable recorded at creation: 3.3.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists chroma-js version 3.3.0 under license (BSD-3-Clause AND Apache-2.0) (accessed 2026-12-12). | registry.npmjs.org/chroma-js | 2026-12-12 |
| `ev-002` | Demand evidence: 4,639,410 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/chroma-js | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
