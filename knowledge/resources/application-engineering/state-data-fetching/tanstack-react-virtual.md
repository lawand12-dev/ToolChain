---
schema_version: "2.0.0"
id: "tech:tanstack-react-virtual"
record_revision: 2
kind: "library"
name: "@tanstack/react-virtual"
aliases: []
summary: "Headless UI for virtualizing scrollable elements in React."
primary_category: "application-engineering"
subcategory: "state-data-fetching"
tags: ["open-source"]
external_ids: {npm_package: "@tanstack/react-virtual", github_repo: "TanStack/virtual"}
links:
  official_site: "https://tanstack.com/virtual"
  documentation: null
  repository: "https://github.com/TanStack/virtual"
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
  note: "Listed on the npm registry at version 3.14.34 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "3.14.34", lts: null, tracked_majors: [{major: "3", status: "current", released_at: "2023-12-01"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Headless UI for virtualizing scrollable elements in React."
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
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @tanstack/react-virtual version 3.14.34 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@tanstack%2freact-virtual", "source_tier": "tier2_registry_advisory", "version_scope": "3.14.34", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 49,900,815 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@tanstack/react-virtual", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms @tanstack/react-virtual module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40tanstack%2Freact-virtual","source_tier":"tier2_registry_advisory","version_scope":"3.14.34","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:tanstack-react-virtual: maintainer.name, maintainer.type (source: https://registry.npmjs.org/%40tanstack%2Freact-virtual).'
    source_url: https://registry.npmjs.org/%40tanstack%2Freact-virtual
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:react for tech:tanstack-react-virtual: npm registry peerDependencies of @tanstack/react-virtual@3.15.0: react@^16.8.0 || ^17.0.0 || ^18.0.0 || ^19.0.0 (source:…'
    source_url: https://registry.npmjs.org/%40tanstack%2Freact-virtual
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@tanstack/react-virtual"
  install_command: "npm install @tanstack/react-virtual"
  module_formats: ["esm", "cjs"]
maintainer:
  name: tannerlinsley
  type: unknown
---

# @tanstack/react-virtual

## Overview
Headless UI for virtualizing scrollable elements in React.

## When to use
- You are working on a npm project and need: Headless UI for virtualizing scrollable elements in React.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @tanstack/react-virtual
```

## Configuration and usage
See the upstream documentation at https://tanstack.com/virtual; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.14.34 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @tanstack/react-virtual version 3.14.34 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@tanstack%2freact-virtual | 2026-12-12 |
| `ev-002` | Demand evidence: 49,900,815 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@tanstack/react-virtual | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
