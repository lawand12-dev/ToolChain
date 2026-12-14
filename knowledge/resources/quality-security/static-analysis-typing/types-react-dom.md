---
schema_version: "2.0.0"
id: "tech:types-react-dom"
record_revision: 1
kind: "library"
name: "@types/react-dom"
aliases: []
summary: '@types/react-dom contains type definitions for react-dom (react.dev), exported from DefinitelyTyped''s types/react-dom directory, with @types/react as a peer dependency.'
primary_category: "quality-security"
subcategory: "static-analysis-typing"
tags: ["open-source"]
external_ids: {npm_package: "@types/react-dom", github_repo: "DefinitelyTyped/DefinitelyTyped"}
links:
  official_site: null
  documentation: null
  repository: https://github.com/DefinitelyTyped/DefinitelyTyped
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
  note: "Listed on the npm registry at version 19.3.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "19.3.0", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2019-09-04"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: TypeScript definitions for react-dom."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:react", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "The DefinitelyTyped directory for @types/react-dom provides TypeScript definitions for the React DOM APIs used with React.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:typescript", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "The DefinitelyTyped directory for @types/react-dom provides TypeScript definitions consumed by TypeScript projects.", "status": "verified", "evidence_ids": ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @types/react-dom version 19.3.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@types%2freact-dom", "source_tier": "tier2_registry_advisory", "version_scope": "19.3.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 222,718,805 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@types%2Freact-dom", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "works_with tie to tech:react documented: The DefinitelyTyped directory for @types/react-dom provides TypeScript definitions for the React DOM APIs used with React.", "source_url": "https://github.com/DefinitelyTyped/DefinitelyTyped/tree/master/types/react-dom", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:types-react-dom: links.repository (source: https://github.com/DefinitelyTyped/DefinitelyTyped).'
    source_url: https://github.com/DefinitelyTyped/DefinitelyTyped
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:types-react-dom: versions.tracked_majors (source: https://github.com/DefinitelyTyped/DefinitelyTyped/releases).'
    source_url: https://github.com/DefinitelyTyped/DefinitelyTyped/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://registry.npmjs.org/%40types%2Freact-dom). npm registry @types/react-dom@19.3.0 (main/types/exports inspected) plus README for DefinitelyTyped/DefinitelyTyped describing “Type…'
    source_url: https://registry.npmjs.org/%40types%2Freact-dom
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://www.npmjs.com/package/@types/react-dom). Registry channel=registry (npm package page for @types/react-dom; spec.package_name matches): ''This package contains type definitions for r…'
    source_url: https://www.npmjs.com/package/@types/react-dom
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: DefinitelyTyped
  type: company
  url: https://github.com/DefinitelyTyped
spec:
  package_ecosystem: npm
  package_name: '@types/react-dom'
  install_command: npm install @types/react-dom
  module_formats:
    - d.ts
  runtime_requirements: null
  tree_shakeable: null
  typescript_types: definitely_typed
  zero_dependencies: true
---

# @types/react-dom

## Overview
TypeScript definitions for react-dom.

## When to use
- You are working on a npm project and need: TypeScript definitions for react-dom.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @types/react-dom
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
- Latest stable recorded at creation: 19.3.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @types/react-dom version 19.3.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@types%2freact-dom | 2026-12-12 |
| `ev-002` | Demand evidence: 222,718,805 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@types%2Freact-dom | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
