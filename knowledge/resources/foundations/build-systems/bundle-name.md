---
schema_version: "2.0.0"
id: "tech:bundle-name"
record_revision: 2
kind: "library"
name: "bundle-name"
aliases: []
summary: "Get bundle name from a bundle identifier (macOS): com.apple.Safari → Safari."
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source"]
external_ids: {npm_package: "bundle-name", github_repo: "sindresorhus/bundle-name"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/sindresorhus/bundle-name"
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
  note: "Listed on the npm registry at version 4.1.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.1.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2014-01-27"},{"major":"1","status":"eol","released_at":"2014-08-14","snapshot_path":"knowledge/versions/tech-bundle-name/1.md","migration_url":"https://registry.npmjs.org/bundle-name"},{"major":"2","status":"eol","released_at":"2015-10-08","snapshot_path":"knowledge/versions/tech-bundle-name/2.md","migration_url":"https://registry.npmjs.org/bundle-name"},{"major":"3","status":"eol","released_at":"2021-03-07","snapshot_path":"knowledge/versions/tech-bundle-name/3.md","migration_url":"https://registry.npmjs.org/bundle-name"},{"major":"4","status":"current","released_at":"2023-08-31"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Get bundle name from a bundle identifier (macOS): com.apple.Safari → Safari."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:run-applescript
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists bundle-name version 4.1.1 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/bundle-name", "source_tier": "tier2_registry_advisory", "version_scope": "4.1.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 105,069,844 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/bundle-name", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms bundle-name module formats esm (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/bundle-name","source_tier":"tier2_registry_advisory","version_scope":"4.1.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:bundle-name: maintainer.name, maintainer.type (source: https://registry.npmjs.org/bundle-name).'
    source_url: https://registry.npmjs.org/bundle-name
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:run-applescript for tech:bundle-name: npm registry dependencies of bundle-name@4.1.1: ^7.0.0 (source: https://registry.npmjs.org/bundle-name).'
    source_url: https://registry.npmjs.org/bundle-name
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/bundle-name). npm time: major 0 last published 2014-01-27; major 2 first published 2015-10-08; zero publishes since || npm time: major 1 last pub…'
    source_url: https://registry.npmjs.org/bundle-name
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "bundle-name"
  install_command: "npm install bundle-name"
  module_formats: ["esm"]
maintainer:
  name: sindresorhus
  type: unknown
---

# bundle-name

## Overview
Get bundle name from a bundle identifier (macOS): com.apple.Safari → Safari.

## When to use
- You are working on a npm project and need: Get bundle name from a bundle identifier (macOS): com.apple.Safari → Safari.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install bundle-name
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
- Latest stable recorded at creation: 4.1.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists bundle-name version 4.1.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/bundle-name | 2026-12-12 |
| `ev-002` | Demand evidence: 105,069,844 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/bundle-name | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
