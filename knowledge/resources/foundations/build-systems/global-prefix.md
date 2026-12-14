---
schema_version: "2.0.0"
id: "tech:global-prefix"
record_revision: 2
kind: "library"
name: "global-prefix"
aliases: []
summary: global-prefix gets the npm global path prefix, partially based on code used by npm internally to resolve the global prefix.
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source"]
external_ids: {npm_package: "global-prefix", github_repo: "jonschlinkert/global-prefix"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/jonschlinkert/global-prefix"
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
  note: "Listed on the npm registry at version 4.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.0.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2015-02-28"},{"major":"1","status":"eol","released_at":"2017-06-28","snapshot_path":"knowledge/versions/tech-global-prefix/1.md","migration_url":"https://registry.npmjs.org/global-prefix"},{"major":"3","status":"eol","released_at":"2018-12-15","snapshot_path":"knowledge/versions/tech-global-prefix/3.md","migration_url":"https://registry.npmjs.org/global-prefix"},{"major":"4","status":"current","released_at":"2024-08-17"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Get the npm global path prefix."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:ini
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:which
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists global-prefix version 4.0.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/global-prefix", "source_tier": "tier2_registry_advisory", "version_scope": "4.0.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 36,504,416 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/global-prefix", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms global-prefix module formats cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/global-prefix","source_tier":"tier2_registry_advisory","version_scope":"4.0.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:global-prefix: maintainer.name, maintainer.type (source: https://registry.npmjs.org/global-prefix).'
    source_url: https://registry.npmjs.org/global-prefix
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:ini for tech:global-prefix: npm registry dependencies of global-prefix@4.0.0: ^4.1.3 (source: https://registry.npmjs.org/global-prefix).'
    source_url: https://registry.npmjs.org/global-prefix
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:which for tech:global-prefix: npm registry dependencies of global-prefix@4.0.0: ^4.0.0 (source: https://registry.npmjs.org/global-prefix).'
    source_url: https://registry.npmjs.org/global-prefix
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/global-prefix). npm time: major 0 last published 2016-11-30; major 3 first published 2018-12-15; zero publishes since || npm time: major 1 last p…'
    source_url: https://registry.npmjs.org/global-prefix
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-008
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/jonschlinkert/global-prefix). README: ''Get the npm global path prefix.'' and ''This is partially based on the code used by npm internally to resolve the global prefix.'''
    source_url: https://github.com/jonschlinkert/global-prefix
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "global-prefix"
  install_command: "npm install global-prefix"
  module_formats: ["cjs"]
maintainer:
  name: phated
  type: unknown
---

# global-prefix

## Overview
Get the npm global path prefix.

## When to use
- You are working on a npm project and need: Get the npm global path prefix.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install global-prefix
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
- Latest stable recorded at creation: 4.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists global-prefix version 4.0.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/global-prefix | 2026-12-12 |
| `ev-002` | Demand evidence: 36,504,416 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/global-prefix | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
