---
schema_version: "2.0.0"
id: "tech:next-intl"
record_revision: 2
kind: "library"
name: "Next Intl"
aliases: []
summary: "Next-intl internationalization for Next.js applications."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "next-intl", github_repo: "amannn/next-intl"}
links:
  official_site: "https://next-intl.dev"
  documentation: null
  repository: "https://github.com/amannn/next-intl"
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
  note: "Listed on the npm registry at version 4.17.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.17.2","lts":null,"tracked_majors":[{"major":"0","status":"unknown","released_at":"2020-11-19"},{"major":"1","status":"eol","released_at":"2021-01-13","snapshot_path":"knowledge/versions/tech-next-intl/1.md","migration_url":"https://registry.npmjs.org/next-intl"},{"major":"2","status":"eol","released_at":"2021-08-26","snapshot_path":"knowledge/versions/tech-next-intl/2.md","migration_url":"https://registry.npmjs.org/next-intl"},{"major":"3","status":"unknown","released_at":"2023-11-14"},{"major":"4","status":"current","released_at":"2025-03-12"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Next-intl internationalization for Next.js applications."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:swc
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists next-intl version 4.17.2 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/next-intl", "source_tier": "tier2_registry_advisory", "version_scope": "4.17.2", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 10,309,393 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/next-intl", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms next-intl module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/next-intl","source_tier":"tier2_registry_advisory","version_scope":"4.17.2","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:next-intl: maintainer.name, maintainer.type (source: https://registry.npmjs.org/next-intl).'
    source_url: https://registry.npmjs.org/next-intl
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:swc for tech:next-intl: npm registry dependencies of next-intl@4.17.2: ~1.16.0 (source: https://registry.npmjs.org/next-intl).'
    source_url: https://registry.npmjs.org/next-intl
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/next-intl). npm time: major 1 last published 2021-08-13; major 3 first published 2022-12-08; zero publishes since || npm time: major 2 last publi…'
    source_url: https://registry.npmjs.org/next-intl
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "next-intl"
  install_command: "npm install next-intl"
  module_formats: ["esm", "cjs"]
maintainer:
  name: amann
  type: unknown
---

# Next Intl

## Overview
Next-intl internationalization for Next.js applications.

## When to use
- You are working on a npm project and need: Next-intl internationalization for Next.js applications.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install next-intl
```

## Configuration and usage
See the upstream documentation at https://next-intl.dev; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 4.17.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists next-intl version 4.17.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/next-intl | 2026-12-12 |
| `ev-002` | Demand evidence: 10,309,393 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/next-intl | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
