---
schema_version: "2.0.0"
id: "tech:formidable"
record_revision: 2
kind: "library"
name: "Formidable"
aliases: []
summary: "Formidable multipart form parser for Node.js uploads."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "formidable"}
links:
  official_site: "https://github.com/node-formidable/formidable"
  documentation: null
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
  note: "Listed on the npm registry at version 3.5.4 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.5.4","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2011-01-18"},{"major":"1","status":"eol","released_at":"2011-04-13","snapshot_path":"knowledge/versions/tech-formidable/1.md","migration_url":"https://registry.npmjs.org/formidable"},{"major":"2","status":"unknown","released_at":"2021-10-30"},{"major":"3","status":"current","released_at":"2021-10-30"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Formidable multipart form parser for Node.js uploads."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:paralleldrive-cuid2
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists formidable version 3.5.4 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/formidable", "source_tier": "tier2_registry_advisory", "version_scope": "3.5.4", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 38,619,582 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/formidable", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms formidable module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/formidable","source_tier":"tier2_registry_advisory","version_scope":"3.5.4","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:formidable: maintainer.name, maintainer.type (source: https://registry.npmjs.org/formidable).'
    source_url: https://registry.npmjs.org/formidable
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:paralleldrive-cuid2 for tech:formidable: npm registry dependencies of formidable@3.5.4: ^2.2.2 (source: https://registry.npmjs.org/formidable).'
    source_url: https://registry.npmjs.org/formidable
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/formidable). npm time: major 0 last published 2011-01-18; major 2 first published 2020-01-29; zero publishes since || npm time: major 1 last publ…'
    source_url: https://registry.npmjs.org/formidable
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "formidable"
  install_command: "npm install formidable"
  module_formats: ["esm", "cjs"]
maintainer:
  name: felixge
  type: unknown
---

# Formidable

## Overview
Formidable multipart form parser for Node.js uploads.

## When to use
- You are working on a npm project and need: Formidable multipart form parser for Node.js uploads.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install formidable
```

## Configuration and usage
See the upstream documentation at https://github.com/node-formidable/formidable; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.5.4 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists formidable version 3.5.4 under license MIT (accessed 2026-12-12). | registry.npmjs.org/formidable | 2026-12-12 |
| `ev-002` | Demand evidence: 38,619,582 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/formidable | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
