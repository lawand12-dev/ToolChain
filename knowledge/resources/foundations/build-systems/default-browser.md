---
schema_version: "2.0.0"
id: "tech:default-browser"
record_revision: 2
kind: "library"
name: "default-browser"
aliases: []
summary: default-browser gets the default browser and works on macOS, Linux, and Windows.
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source"]
external_ids: {npm_package: "default-browser", github_repo: "sindresorhus/default-browser"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/sindresorhus/default-browser"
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
  note: "Listed on the npm registry at version 5.5.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"5.5.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2014-01-27"},{"major":"1","status":"eol","released_at":"2014-08-14","snapshot_path":"knowledge/versions/tech-default-browser/1.md","migration_url":"https://registry.npmjs.org/default-browser"},{"major":"2","status":"eol","released_at":"2016-04-22","snapshot_path":"knowledge/versions/tech-default-browser/2.md","migration_url":"https://registry.npmjs.org/default-browser"},{"major":"3","status":"eol","released_at":"2021-03-07","snapshot_path":"knowledge/versions/tech-default-browser/3.md","migration_url":"https://registry.npmjs.org/default-browser"},{"major":"4","status":"unknown","released_at":"2023-03-26"},{"major":"5","status":"current","released_at":"2023-08-31"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Get the default browser."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:bundle-name
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists default-browser version 5.5.1 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/default-browser", "source_tier": "tier2_registry_advisory", "version_scope": "5.5.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 109,848,036 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/default-browser", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms default-browser module formats esm (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/default-browser","source_tier":"tier2_registry_advisory","version_scope":"5.5.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:default-browser: maintainer.name, maintainer.type (source: https://registry.npmjs.org/default-browser).'
    source_url: https://registry.npmjs.org/default-browser
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:bundle-name for tech:default-browser: npm registry dependencies of default-browser@5.5.1: ^4.1.0 (source: https://registry.npmjs.org/default-browser).'
    source_url: https://registry.npmjs.org/default-browser
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/default-browser). npm time: major 0 last published 2014-01-27; major 2 first published 2016-04-22; zero publishes since || npm time: major 1 last…'
    source_url: https://registry.npmjs.org/default-browser
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/sindresorhus/default-browser). README: ''Get the default browser'' and ''Works on macOS, Linux, and Windows.'''
    source_url: https://github.com/sindresorhus/default-browser
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "default-browser"
  install_command: "npm install default-browser"
  module_formats: ["esm"]
maintainer:
  name: sindresorhus
  type: unknown
---

# default-browser

## Overview
Get the default browser.

## When to use
- You are working on a npm project and need: Get the default browser.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install default-browser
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
- Latest stable recorded at creation: 5.5.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists default-browser version 5.5.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/default-browser | 2026-12-12 |
| `ev-002` | Demand evidence: 109,848,036 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/default-browser | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
