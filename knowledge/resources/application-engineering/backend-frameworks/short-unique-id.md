---
schema_version: "2.0.0"
id: "tech:short-unique-id"
record_revision: 2
kind: "library"
name: "Short Unique Id"
aliases: []
summary: "Short-unique-id flexible unique identifier generator."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "short-unique-id", github_repo: "jeanlescure/short-unique-id"}
links:
  official_site: "https://shortunique.id"
  documentation: https://www.npmjs.com/package/short-unique-id
  repository: "https://github.com/jeanlescure/short-unique-id"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "Apache-2.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "Apache-2.0 licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 5.3.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"5.3.2","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2017-05-14"},{"major":"2","status":"eol","released_at":"2020-03-04","snapshot_path":"knowledge/versions/tech-short-unique-id/2.md","migration_url":"https://registry.npmjs.org/short-unique-id"},{"major":"3","status":"eol","released_at":"2020-05-14","snapshot_path":"knowledge/versions/tech-short-unique-id/3.md","migration_url":"https://registry.npmjs.org/short-unique-id"},{"major":"4","status":"eol","released_at":"2021-05-04","snapshot_path":"knowledge/versions/tech-short-unique-id/4.md","migration_url":"https://registry.npmjs.org/short-unique-id"},{"major":"5","status":"current","released_at":"2023-09-04"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Short-unique-id flexible unique identifier generator."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships: []
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists short-unique-id version 5.3.2 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/short-unique-id", "source_tier": "tier2_registry_advisory", "version_scope": "5.3.2", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 2,004,573 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/short-unique-id", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms short-unique-id module formats cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/short-unique-id","source_tier":"tier2_registry_advisory","version_scope":"5.3.2","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:short-unique-id: maintainer.name, maintainer.type (source: https://registry.npmjs.org/short-unique-id).'
    source_url: https://registry.npmjs.org/short-unique-id
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:short-unique-id: links.documentation (source: https://github.com/simplyhexagonal/short-unique-id).'
    source_url: https://github.com/simplyhexagonal/short-unique-id
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/short-unique-id). npm time: major 1 last published 2017-12-29; major 2 first published 2020-03-04; zero publishes since || npm time: major 2 last…'
    source_url: https://registry.npmjs.org/short-unique-id
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "short-unique-id"
  install_command: "npm install short-unique-id"
  module_formats: ["cjs"]
maintainer:
  name: jeanlescure
  type: unknown
---

# Short Unique Id

## Overview
Short-unique-id flexible unique identifier generator.

## When to use
- You are working on a npm project and need: Short-unique-id flexible unique identifier generator.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install short-unique-id
```

## Configuration and usage
See the upstream documentation at https://shortunique.id; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 5.3.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists short-unique-id version 5.3.2 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/short-unique-id | 2026-12-12 |
| `ev-002` | Demand evidence: 2,004,573 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/short-unique-id | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
