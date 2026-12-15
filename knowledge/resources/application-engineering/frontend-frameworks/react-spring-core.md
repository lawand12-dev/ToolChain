---
schema_version: "2.0.0"
id: "tech:react-spring-core"
record_revision: 3
kind: "library"
name: "Core"
aliases: []
summary: "Spring physics animation core for React Spring renderers."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "@react-spring/core", github_repo: "pmndrs/react-spring"}
links:
  official_site: null
  documentation: "https://github.com/pmndrs/react-spring/blob/HEAD/README.md"
  repository: "https://github.com/pmndrs/react-spring"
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
  note: "Listed on the npm registry at version 10.1.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "10.1.2", lts: null, tracked_majors: [{major: "9", status: "unknown", released_at: "2021-03-23"}, {major: "10", status: "current", released_at: "2025-05-14"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Spring physics animation core for React Spring renderers."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:react
    relation: requires
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: "tech:gsap"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "React-Spring core targets React spring animations while GSAP is an imperative JavaScript animation library for DOM, SVG and canvas; both animate web interfaces."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-007"]
  - target_id: "tech:motion"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "@react-spring/core provides spring-physics animation primitives for React while Motion provides an animation library for React and JavaScript; both animate UI motion."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official pmndrs/react-spring LICENSE states MIT license terms under Paul Henschel, react-spring and contributors copyright.", source_url: "https://raw.githubusercontent.com/pmndrs/react-spring/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official packages/core/package.json declares name @react-spring/core for the react-spring core package.", source_url: "https://raw.githubusercontent.com/pmndrs/react-spring/HEAD/packages/core/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official packages/core/package.json sets type module with ESM exports for @react-spring/core.", source_url: "https://raw.githubusercontent.com/pmndrs/react-spring/HEAD/packages/core/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official packages/core/package.json lists author Paul Henschel for @react-spring/core."
    source_url: "https://raw.githubusercontent.com/pmndrs/react-spring/HEAD/packages/core/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official packages/core/package.json declares a react peerDependency range covering React 16 through 19 for @react-spring/core."
    source_url: "https://raw.githubusercontent.com/pmndrs/react-spring/HEAD/packages/core/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Motion GitHub repository describes motion as an animation library for JavaScript and React."
    source_url: "https://github.com/motiondivision/motion"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official GSAP GitHub repository describes GSAP as a JavaScript animation library for DOM, SVG, canvas and WebGL."
    source_url: "https://github.com/greensock/GSAP"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@react-spring/core"
  install_command: "npm install @react-spring/core"
  module_formats: ["esm", "cjs"]
maintainer:
  name: tdfka_rick
  type: unknown
---

# Core

## Overview
Spring physics animation core for React Spring renderers.

## When to use
- You are working on a npm project and need: Spring physics animation core for React Spring renderers.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @react-spring/core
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
- Latest stable recorded at creation: 10.1.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @react-spring/core version 10.1.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@react-spring%2fcore | 2026-12-12 |
| `ev-002` | Demand evidence: 8,163,388 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@react-spring/core | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
