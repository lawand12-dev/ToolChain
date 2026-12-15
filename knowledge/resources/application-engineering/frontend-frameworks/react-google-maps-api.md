---
schema_version: "2.0.0"
id: "tech:react-google-maps-api"
record_revision: 3
kind: "library"
name: "React Google Maps"
aliases: []
summary: "React components for Google Maps JavaScript API."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "@react-google-maps/api", github_repo: "JustFly1984/react-google-maps-api"}
links:
  official_site: "https://react-google-maps-api-docs.netlify.app"
  documentation: "https://github.com/JustFly1984/react-google-maps-api/blob/HEAD/README.md"
  repository: "https://github.com/JustFly1984/react-google-maps-api"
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
  note: "Listed on the npm registry at version 2.20.8 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "2.20.8", lts: null, tracked_majors: [{major: "1", status: "unknown", released_at: "2019-01-28"}, {major: "2", status: "current", released_at: "2020-12-12"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: React components for Google Maps JavaScript API."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:googlemaps-js-api-loader
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "@react-google-maps/api ships CJS and ESM entry points in its package.json manifest."
    status: "conditional"
    evidence_ids: ["ev-003"]
  - target_id: "tech:react"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "@react-google-maps/api package.json peer-depends on react covering React 16 through 19."
    status: "verified"
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official react-google-maps-api LICENSE file states MIT license terms under Alexey Lyakhov copyright.", source_url: "https://raw.githubusercontent.com/JustFly1984/react-google-maps-api/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official packages/react-google-maps-api/package.json describes @react-google-maps/api as a React.js Google Maps API integration.", source_url: "https://raw.githubusercontent.com/JustFly1984/react-google-maps-api/HEAD/packages/react-google-maps-api/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official packages/react-google-maps-api/package.json sets main dist/cjs.js and module dist/esm.js for @react-google-maps/api.", source_url: "https://raw.githubusercontent.com/JustFly1984/react-google-maps-api/HEAD/packages/react-google-maps-api/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official packages/react-google-maps-api/package.json lists author Alexey Lyakhov for @react-google-maps/api."
    source_url: "https://raw.githubusercontent.com/JustFly1984/react-google-maps-api/HEAD/packages/react-google-maps-api/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official packages/react-google-maps-api/package.json declares dependency @googlemaps/js-api-loader and peerDependencies react covering React 16 through 19."
    source_url: "https://raw.githubusercontent.com/JustFly1984/react-google-maps-api/HEAD/packages/react-google-maps-api/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@react-google-maps/api"
  install_command: "npm install @react-google-maps/api"
  module_formats: ["esm", "cjs"]
maintainer:
  name: justfly1984
  type: unknown
---

# React Google Maps

## Overview
React components for Google Maps JavaScript API.

## When to use
- You are working on a npm project and need: React components for Google Maps JavaScript API.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @react-google-maps/api
```

## Configuration and usage
See the upstream documentation at https://react-google-maps-api-docs.netlify.app; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 2.20.8 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @react-google-maps/api version 2.20.8 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@react-google-maps%2fapi | 2026-12-12 |
| `ev-002` | Demand evidence: 2,341,246 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@react-google-maps/api | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
