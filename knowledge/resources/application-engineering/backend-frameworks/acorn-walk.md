---
schema_version: "2.0.0"
id: "tech:acorn-walk"
record_revision: 3
kind: "library"
name: "acorn-walk"
aliases: []
summary: Acorn-walk is an abstract syntax tree walker for the ESTree format, part of the Acorn JavaScript parser project.
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "acorn-walk", github_repo: "acornjs/acorn"}
links:
  official_site: null
  documentation: https://github.com/acornjs/acorn
  repository: null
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
  note: "Listed on the npm registry at version 8.3.5 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "8.3.5", lts: null, tracked_majors: [{"major": "8", "status": "current", "released_at": "2020-08-12"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: ECMAScript (ESTree) AST walker."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: "tech:acorn", relation: "works_with", status: "conditional", conditions: "Acorn parses JavaScript source into an ESTree AST, while acorn-walk traverses ESTree ASTs such as those parsed by Acorn.", evidence_ids: ["ev-001"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists acorn-walk version 8.3.5 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/acorn-walk", "source_tier": "tier2_registry_advisory", "version_scope": "8.3.5", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 108,934,912 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/acorn-walk", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "Tracked majors (8) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://registry.npmjs.org/acorn-walk", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-004","claim":"npm registry confirms acorn-walk module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/acorn-walk","source_tier":"tier2_registry_advisory","version_scope":"8.3.5","observed_at":"2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:acorn-walk: maintainer.name, maintainer.type, links.documentation (source: https://registry.npmjs.org/acorn-walk).'
    source_url: https://registry.npmjs.org/acorn-walk
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/acornjs/acorn/blob/master/acorn-walk/README.md). README at acorn-walk/README.md: heading ''Acorn AST walker'' and ''An abstract syntax tree walker for the ESTree format.'''
    source_url: https://github.com/acornjs/acorn/blob/master/acorn-walk/README.md
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "acorn-walk"
  install_command: "npm install acorn-walk"
  module_formats: ["esm", "cjs"]
maintainer:
  name: marijn
  type: unknown
---

# acorn-walk

## Overview
ECMAScript (ESTree) AST walker.

## When to use
- You are working on a npm project and need: ECMAScript (ESTree) AST walker.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install acorn-walk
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
- Latest stable recorded at creation: 8.3.5 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists acorn-walk version 8.3.5 under license MIT (accessed 2026-12-12). | registry.npmjs.org/acorn-walk | 2026-12-12 |
| `ev-002` | Demand evidence: 108,934,912 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/acorn-walk | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
