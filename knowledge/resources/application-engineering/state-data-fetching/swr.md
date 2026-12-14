---
schema_version: "2.0.0"
id: "tech:swr"
record_revision: 2
kind: "library"
name: "SWR"
aliases: []
summary: "SWR React Hooks library for remote data fetching and caching."
primary_category: "application-engineering"
subcategory: "state-data-fetching"
tags: ["open-source"]
external_ids: {npm_package: "swr", github_repo: "vercel/swr"}
links:
  official_site: "https://swr.vercel.app"
  documentation: null
  repository: "https://github.com/vercel/swr"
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
  note: "Listed on the npm registry at version 2.5.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "2.5.1", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2018-04-06"}, {major: "1", status: "unknown", released_at: "2021-08-27"}, {major: "2", status: "current", released_at: "2022-12-09"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: SWR React Hooks library for remote data fetching and caching."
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
  - {"id": "ev-001", "claim": "npm registry lists swr version 2.5.1 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/swr", "source_tier": "tier2_registry_advisory", "version_scope": "2.5.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 28,005,558 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/swr", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms swr module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/swr","source_tier":"tier2_registry_advisory","version_scope":"2.5.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:swr: maintainer.name, maintainer.type (source: https://registry.npmjs.org/swr).'
    source_url: https://registry.npmjs.org/swr
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:react for tech:swr: npm registry peerDependencies of swr@2.5.1: react@^16.11.0 || ^17.0.0 || ^18.0.0 || ^19.0.0 (source: https://registry.npmjs.org/swr).'
    source_url: https://registry.npmjs.org/swr
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "swr"
  install_command: "npm install swr"
  module_formats: ["esm", "cjs"]
maintainer:
  name: quietshu
  type: unknown
---

# SWR

## Overview
SWR React Hooks library for remote data fetching and caching.

## When to use
- You are working on a npm project and need: SWR React Hooks library for remote data fetching and caching.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install swr
```

## Configuration and usage
See the upstream documentation at https://swr.vercel.app; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 2.5.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists swr version 2.5.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/swr | 2026-12-12 |
| `ev-002` | Demand evidence: 28,005,558 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/swr | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
