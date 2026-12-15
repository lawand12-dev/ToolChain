---
schema_version: "2.0.0"
id: "tech:gsap"
record_revision: 3
kind: "library"
name: "GSAP"
aliases: []
summary: "High-performance JavaScript animation library for DOM, SVG, canvas and WebGL targets."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: [open-source]
external_ids: {npm_package: "gsap", github_repo: "greensock/GSAP"}
links:
  official_site: "https://gsap.com"
  documentation: "https://gsap.com/docs/v3/"
  repository: "https://github.com/greensock/GSAP"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "Standard 'no charge' license: https://gsap.com/standard-license.", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "Standard 'no charge' license: https://gsap.com/standard-license. licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 3.15.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.15.1","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2014-08-25"},{"major":"2","status":"eol","released_at":"2018-05-23","snapshot_path":"knowledge/versions/tech-gsap/2.md","migration_url":"https://registry.npmjs.org/gsap"},{"major":"3","status":"current","released_at":"2019-11-10"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: High-performance JavaScript animation library for DOM, SVG, canvas and WebGL targets."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Standard 'no charge' license: https://gsap.com/standard-license. terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:vue"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "GSAP is framework-agnostic and animates properties in Vue components as well as vanilla DOM elements."
    status: "conditional"
    evidence_ids: ["ev-003"]
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "GSAP ships TypeScript declarations, so TypeScript projects can consume it with typed imports."
    status: "conditional"
    evidence_ids: ["ev-004"]
  - {"target_id": "tech:react", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "GSAP's React guide provides the useGSAP hook from @gsap/react for cleanup of GSAP animations in React components.", "status": "verified", "evidence_ids": ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official GSAP standard license page describes the no-charge standard license terms for GSAP.", source_url: "https://gsap.com/standard-license", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official greensock/GSAP release 3.15.1 publishes GSAP version 3.15.1.", source_url: "https://github.com/greensock/GSAP/releases/tag/3.15.1", source_tier: "tier1_official_primary", version_scope: "3.15.1", observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "works_with tie to tech:react documented: GSAP's React guide provides the useGSAP hook from @gsap/react for cleanup of GSAP animations in React components.", "source_url": "https://gsap.com/resources/React/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official greensock/GSAP package.json at HEAD defines the GSAP package metadata.", source_url: "https://raw.githubusercontent.com/greensock/GSAP/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official greensock/GSAP repository hosts the GSAP source code."
    source_url: "https://github.com/greensock/GSAP"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official greensock/GSAP releases page publishes the GSAP release history."
    source_url: "https://github.com/greensock/GSAP/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "gsap"
  install_command: "npm install gsap"
  module_formats: ["esm", "cjs"]
maintainer:
  name: greensock
  type: unknown
---

# GSAP

## Overview
High-performance JavaScript animation library for DOM, SVG, canvas and WebGL targets.

## When to use
- You are working on a npm project and need: High-performance JavaScript animation library for DOM, SVG, canvas and WebGL targets.

## When to avoid
- Your license policy cannot accept Standard 'no charge' license: https://gsap.com/standard-license. terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install gsap
```

## Configuration and usage
See the upstream documentation at https://gsap.com; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.15.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists gsap version 3.15.1 under license Standard 'no charge' license: https://gsap.com/standard-license. (accessed 2026-12-12). | registry.npmjs.org/gsap | 2026-12-12 |
| `ev-002` | Demand evidence: 9,131,449 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/gsap | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
