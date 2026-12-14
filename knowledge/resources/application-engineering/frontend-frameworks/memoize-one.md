---
schema_version: "2.0.0"
id: "tech:memoize-one"
record_revision: 2
kind: "library"
name: "memoize-one"
aliases: []
summary: "A memoization library which only remembers the latest invocation."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "memoize-one", github_repo: "alexreardon/memoize-one"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/alexreardon/memoize-one"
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
  note: "Listed on the npm registry at version 7.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"7.0.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2017-02-08"},{"major":"2","status":"eol","released_at":"2017-05-05","snapshot_path":"knowledge/versions/tech-memoize-one/2.md","migration_url":"https://registry.npmjs.org/memoize-one"},{"major":"3","status":"eol","released_at":"2017-05-15","snapshot_path":"knowledge/versions/tech-memoize-one/3.md","migration_url":"https://registry.npmjs.org/memoize-one"},{"major":"4","status":"eol","released_at":"2018-06-29","snapshot_path":"knowledge/versions/tech-memoize-one/4.md","migration_url":"https://registry.npmjs.org/memoize-one"},{"major":"5","status":"eol","released_at":"2018-12-17","snapshot_path":"knowledge/versions/tech-memoize-one/5.md","migration_url":"https://registry.npmjs.org/memoize-one"},{"major":"6","status":"eol","released_at":"2021-10-20","snapshot_path":"knowledge/versions/tech-memoize-one/6.md","migration_url":"https://registry.npmjs.org/memoize-one"},{"major":"7","status":"current","released_at":"2026-11-22"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: A memoization library which only remembers the latest invocation."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:nodejs
    relation: works_with
    status: conditional
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists memoize-one version 7.0.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/memoize-one", "source_tier": "tier2_registry_advisory", "version_scope": "7.0.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 60,968,766 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/memoize-one", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms memoize-one module formats esm (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/memoize-one","source_tier":"tier2_registry_advisory","version_scope":"7.0.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:memoize-one: maintainer.name, maintainer.type (source: https://registry.npmjs.org/memoize-one).'
    source_url: https://registry.npmjs.org/memoize-one
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/memoize-one). npm time: major 1 last published 2017-02-14; major 4 first published 2018-06-29; zero publishes since || npm time: major 2 last pub…'
    source_url: https://registry.npmjs.org/memoize-one
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:nodejs for tech:memoize-one: README heading ''# memoize-one'', Supported environments bullet: ''**Node.js**: `import` works in all supported versions. `require()` works in Node.js 20.19+ and 22.12+'' (source:…'
    source_url: https://raw.githubusercontent.com/alexreardon/memoize-one/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "memoize-one"
  install_command: "npm install memoize-one"
  module_formats: ["esm"]
maintainer:
  name: alexreardon
  type: unknown
---

# memoize-one

## Overview
A memoization library which only remembers the latest invocation.

## When to use
- You are working on a npm project and need: A memoization library which only remembers the latest invocation.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install memoize-one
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
- Latest stable recorded at creation: 7.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists memoize-one version 7.0.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/memoize-one | 2026-12-12 |
| `ev-002` | Demand evidence: 60,968,766 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/memoize-one | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
