---
schema_version: "2.0.0"
id: "tech:open"
record_revision: 2
kind: "library"
name: "open"
aliases: []
summary: "Open stuff like URLs, files, executables."
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source"]
external_ids: {npm_package: "open", github_repo: "sindresorhus/open"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/sindresorhus/open"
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
  note: "Listed on the npm registry at version 11.0.4 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"11.0.4","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2012-04-14"},{"major":"6","status":"eol","released_at":"2019-03-26","snapshot_path":"knowledge/versions/tech-open/6.md","migration_url":"https://registry.npmjs.org/open"},{"major":"7","status":"eol","released_at":"2019-10-15","snapshot_path":"knowledge/versions/tech-open/7.md","migration_url":"https://registry.npmjs.org/open"},{"major":"8","status":"eol","released_at":"2021-03-02","snapshot_path":"knowledge/versions/tech-open/8.md","migration_url":"https://registry.npmjs.org/open"},{"major":"9","status":"eol","released_at":"2023-03-20","snapshot_path":"knowledge/versions/tech-open/9.md","migration_url":"https://registry.npmjs.org/open"},{"major":"10","status":"unknown","released_at":"2023-12-19"},{"major":"11","status":"current","released_at":"2025-11-15"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Open stuff like URLs, files, executables."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "The open package.json declares engines node >=20 for opening URLs, files and executables cross-platform.", "status": "verified", "evidence_ids": ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists open version 11.0.4 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/open", "source_tier": "tier2_registry_advisory", "version_scope": "11.0.4", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 248,525,454 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/open", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "works_with tie to tech:nodejs documented: The open package.json declares engines node >=20 for opening URLs, files and executables cross-platform.", "source_url": "https://github.com/sindresorhus/open", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-004","claim":"npm registry confirms open module formats esm (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/open","source_tier":"tier2_registry_advisory","version_scope":"11.0.4","observed_at":"2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:open: maintainer.name, maintainer.type (source: https://registry.npmjs.org/open).'
    source_url: https://registry.npmjs.org/open
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/open). npm time: major 0 last published 2014-04-10; major 6 first published 2019-03-26; zero publishes since || npm time: major 6 last published…'
    source_url: https://registry.npmjs.org/open
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "open"
  install_command: "npm install open"
  module_formats: ["esm"]
maintainer:
  name: sindresorhus
  type: unknown
---

# open

## Overview
Open stuff like URLs, files, executables.

## When to use
- You are working on a npm project and need: Open stuff like URLs, files, executables.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install open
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
- Latest stable recorded at creation: 11.0.4 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists open version 11.0.4 under license MIT (accessed 2026-12-12). | registry.npmjs.org/open | 2026-12-12 |
| `ev-002` | Demand evidence: 248,525,454 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/open | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
