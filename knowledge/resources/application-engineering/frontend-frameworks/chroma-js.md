---
schema_version: "2.0.0"
id: "tech:chroma-js"
record_revision: 4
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
  documentation: https://github.com/gka/chroma.js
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
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.3.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2011-12-29"},{"major":"1","status":"eol","released_at":"2015-07-02","snapshot_path":"knowledge/versions/tech-chroma-js/1.md","migration_url":"https://registry.npmjs.org/chroma-js"},{"major":"2","status":"unknown","released_at":"2018-12-10"},{"major":"3","status":"current","released_at":"2024-08-17"}]}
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
  - {target_id: "tech:colord", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "Chroma.js and colord both manipulate colors in JavaScript; Chroma.js focuses on color analysis and scales.", status: "conditional", evidence_ids: ["ev-002", "ev-006"]}
  - {target_id: "tech:culori", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "Chroma.js and culori both provide JavaScript color conversion and manipulation functions.", status: "conditional", evidence_ids: ["ev-002", "ev-007"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official chroma.js LICENSE file contains BSD redistribution terms and Apache License Version 2.0 terms.", source_url: "https://github.com/gka/chroma.js/blob/main/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official gka/chroma.js repository presents Chroma.js as a JavaScript library for working with colors.", source_url: "https://github.com/gka/chroma.js", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official gka/chroma.js release v3.3.0 confirms chroma-js version 3.3.0.", source_url: "https://github.com/gka/chroma.js/releases/tag/v3.3.0", source_tier: "tier1_official_primary", version_scope: "3.3.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official gka/chroma.js repository page documents Chroma.js color manipulation and analysis functions in its README."
    source_url: "https://github.com/gka/chroma.js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official gka/chroma.js releases page publishes the Chroma.js release history."
    source_url: "https://github.com/gka/chroma.js/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official colord repository presents colord as a tiny color manipulation library for JavaScript."
    source_url: "https://github.com/omgovich/colord"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official culori repository presents culori as a JavaScript library for color manipulation."
    source_url: "https://github.com/Evercoder/culori"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "chroma-js"
  install_command: "npm install chroma-js"
  module_formats: ["esm", "cjs"]
maintainer:
  name: celtra-sysadmin
  type: unknown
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
