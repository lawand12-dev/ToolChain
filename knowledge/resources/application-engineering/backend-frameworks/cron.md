---
schema_version: "2.0.0"
id: "tech:cron"
record_revision: 2
kind: "library"
name: "Cron"
aliases: []
summary: "Cron parser and scheduler for Node.js jobs."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "cron", github_repo: "kelektiv/node-cron"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/kelektiv/node-cron"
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
  note: "Listed on the npm registry at version 4.4.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.4.2","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2011-04-09"},{"major":"1","status":"eol","released_at":"2012-08-07","snapshot_path":"knowledge/versions/tech-cron/1.md","migration_url":"https://registry.npmjs.org/cron"},{"major":"2","status":"eol","released_at":"2022-05-03","snapshot_path":"knowledge/versions/tech-cron/2.md","migration_url":"https://registry.npmjs.org/cron"},{"major":"3","status":"unknown","released_at":"2023-09-30"},{"major":"4","status":"current","released_at":"2025-02-19"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Cron parser and scheduler for Node.js jobs."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:luxon
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists cron version 4.4.2 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/cron", "source_tier": "tier2_registry_advisory", "version_scope": "4.4.2", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 11,031,432 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/cron", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms cron module formats cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/cron","source_tier":"tier2_registry_advisory","version_scope":"4.4.2","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:cron: maintainer.name, maintainer.type (source: https://registry.npmjs.org/cron).'
    source_url: https://registry.npmjs.org/cron
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:luxon for tech:cron: npm registry dependencies of cron@4.4.2: ~3.7.0 (source: https://registry.npmjs.org/cron).'
    source_url: https://registry.npmjs.org/cron
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/cron). npm time: major 0 last published 2012-07-04; major 2 first published 2022-05-03; zero publishes since || npm time: major 1 last published…'
    source_url: https://registry.npmjs.org/cron
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "cron"
  install_command: "npm install cron"
  module_formats: ["cjs"]
maintainer:
  name: ncb000gt
  type: unknown
---

# Cron

## Overview
Cron parser and scheduler for Node.js jobs.

## When to use
- You are working on a npm project and need: Cron parser and scheduler for Node.js jobs.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install cron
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
- Latest stable recorded at creation: 4.4.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists cron version 4.4.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/cron | 2026-12-12 |
| `ev-002` | Demand evidence: 11,031,432 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/cron | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
