---
schema_version: "2.0.0"
id: "tech:mathjax-full"
record_revision: 3
kind: "library"
name: "MathJax"
aliases: []
summary: "MathJax full package rendering math to accessible output."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "mathjax-full", github_repo: "mathjax/Mathjax-src"}
links:
  official_site: null
  documentation: https://www.mathjax.org/
  repository: "https://github.com/mathjax/Mathjax-src"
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
  note: "Listed on the npm registry at version 3.2.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "3.2.2", lts: null, tracked_majors: [{major: "3", status: "current", released_at: "2019-09-04"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: MathJax full package rendering math to accessible output."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:nodejs
    relation: works_with
    status: conditional
    evidence_ids: ["ev-006"]
  - target_id: tech:katex
    relation: alternative_to
    conditions: "Both render TeX math in the browser; MathJax-full is the Node.js server-side component package while KaTeX is a fast browser rendering library."
    status: conditional
    evidence_ids: ["ev-003", "ev-007"]
  - target_id: tech:typescript
    relation: works_with
    conditions: "mathjax-full is distributed as TypeScript-based MathJax v3 components for Node.js applications."
    status: conditional
    evidence_ids: ["ev-004"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official mathjax/MathJax-src LICENSE file states the Apache-2.0 license terms for the project.", source_url: "https://raw.githubusercontent.com/mathjax/MathJax-src/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official mathjax/MathJax-src release 3.2.2 confirms version 3.2.2 of mathjax-full is published.", source_url: "https://github.com/mathjax/MathJax-src/releases/tag/3.2.2", source_tier: "tier1_official_primary", version_scope: "3.2.2", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official MathJax site presents MathJax as a display engine for mathematics on the web.", source_url: "https://www.mathjax.org/", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official mathjax/MathJax-src README presents the MathJax source repository for building MathJax components."
    source_url: "https://raw.githubusercontent.com/mathjax/MathJax-src/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official mathjax/MathJax-src releases page publishes the 3.x release history for mathjax-full."
    source_url: "https://github.com/mathjax/MathJax-src/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official mathjax/MathJax-src tags page lists the 3.2.2 tag for MathJax releases tracked as mathjax-full."
    source_url: "https://github.com/mathjax/MathJax-src/tags"
    source_tier: "tier1_official_primary"
    version_scope: "3.2.2"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official KaTeX/KaTeX repository presents KaTeX as a fast JavaScript library for TeX math rendering on the web."
    source_url: "https://github.com/KaTeX/KaTeX"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "mathjax-full"
  install_command: "npm install mathjax-full"
  module_formats: ["cjs"]
maintainer:
  name: mjadmin
  type: unknown
---

# MathJax

## Overview
MathJax full package rendering math to accessible output.

## When to use
- You are working on a npm project and need: MathJax full package rendering math to accessible output.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install mathjax-full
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
- Latest stable recorded at creation: 3.2.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists mathjax-full version 3.2.2 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/mathjax-full | 2026-12-12 |
| `ev-002` | Demand evidence: 1,495,066 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/mathjax-full | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
