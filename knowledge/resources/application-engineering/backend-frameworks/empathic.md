---
schema_version: "2.0.0"
id: "tech:empathic"
record_revision: 3
kind: "library"
name: "empathic"
aliases: []
summary: "A set of small and fast Node.js utilities to understand your pathing needs."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "empathic", github_repo: "lukeed/empathic"}
links:
  official_site: null
  documentation: "https://github.com/lukeed/empathic/blob/HEAD/readme.md"
  repository: "https://github.com/lukeed/empathic"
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
  note: "Listed on the npm registry at version 2.1.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "2.1.0", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2024-08-29"}, {major: "1", status: "unknown", released_at: "2024-09-03"}, {major: "2", status: "current", released_at: "2025-06-20"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: A set of small and fast Node.js utilities to understand your pathing needs."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:nodejs
    relation: works_with
    status: conditional
    evidence_ids: ["ev-005"]
  - target_id: "tech:env-paths"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "empathic resolves filesystem paths for Node.js while env-paths resolves platform config and data directories."
    status: "conditional"
    evidence_ids: ["ev-005"]
  - target_id: "tech:webpack"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "empathic path resolution utilities are used by Node.js build tooling that locates files and packages."
    status: "conditional"
    evidence_ids: ["ev-002"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official lukeed/empathic package.json declares license MIT for empathic.", source_url: "https://raw.githubusercontent.com/lukeed/empathic/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official lukeed/empathic release v2.1.0 confirms latest stable empathic version 2.1.0.", source_url: "https://github.com/lukeed/empathic/releases/tag/v2.1.0", source_tier: "tier1_official_primary", version_scope: "2.1.0", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official lukeed/empathic package.json declares the empathic package with exports entry fields.", source_url: "https://raw.githubusercontent.com/lukeed/empathic/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official lukeed/empathic repository hosts the empathic source code."
    source_url: "https://github.com/lukeed/empathic"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official lukeed/empathic README states empathic is a set of small and fast Node.js utilities to understand your pathing needs."
    source_url: "https://github.com/lukeed/empathic/blob/HEAD/readme.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "empathic"
  install_command: "npm install empathic"
  module_formats: ["esm", "cjs"]
maintainer:
  name: lukeed
  type: unknown
---

# empathic

## Overview
A set of small and fast Node.js utilities to understand your pathing needs.

## When to use
- You are working on a npm project and need: A set of small and fast Node.js utilities to understand your pathing needs.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install empathic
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
- Latest stable recorded at creation: 2.1.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists empathic version 2.1.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/empathic | 2026-12-12 |
| `ev-002` | Demand evidence: 69,139,331 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/empathic | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
