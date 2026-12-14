---
schema_version: "2.0.0"
id: "tech:path-to-regexp"
record_revision: 2
kind: "library"
name: "path-to-regexp"
aliases: []
summary: path-to-regexp turns a path string such as `/user/:name` into a regular expression.
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "path-to-regexp", github_repo: "pillarjs/path-to-regexp"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/pillarjs/path-to-regexp"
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
  note: "Listed on the npm registry at version 9.0.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"9.0.1","lts":null,"tracked_majors":[{"major":"0","status":"unknown","released_at":"2012-08-01"},{"major":"1","status":"unknown","released_at":"2014-08-17"},{"major":"2","status":"eol","released_at":"2017-08-23","snapshot_path":"knowledge/versions/tech-path-to-regexp/2.md","migration_url":"https://registry.npmjs.org/path-to-regexp"},{"major":"3","status":"unknown","released_at":"2019-01-14"},{"major":"4","status":"eol","released_at":"2019-11-12","snapshot_path":"knowledge/versions/tech-path-to-regexp/4.md","migration_url":"https://registry.npmjs.org/path-to-regexp"},{"major":"5","status":"eol","released_at":"2019-11-12","snapshot_path":"knowledge/versions/tech-path-to-regexp/5.md","migration_url":"https://registry.npmjs.org/path-to-regexp"},{"major":"6","status":"unknown","released_at":"2019-11-20"},{"major":"7","status":"unknown","released_at":"2024-06-20"},{"major":"8","status":"unknown","released_at":"2024-09-01"},{"major":"9","status":"current","released_at":"2026-10-22"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Express style path to RegExp utility."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:express", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Path-to-regexp turns Express-style path strings such as /user/:name into regular expressions for Express-style routing.", "status": "verified", "evidence_ids": ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists path-to-regexp version 9.0.1 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/path-to-regexp", "source_tier": "tier2_registry_advisory", "version_scope": "9.0.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 356,700,695 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/path-to-regexp", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "works_with tie to tech:express documented: Path-to-regexp turns Express-style path strings such as /user/:name into regular expressions for Express-style routing.", "source_url": "https://github.com/pillarjs/path-to-regexp", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-004","claim":"npm registry confirms path-to-regexp module formats esm (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/path-to-regexp","source_tier":"tier2_registry_advisory","version_scope":"9.0.1","observed_at":"2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:path-to-regexp: maintainer.name, maintainer.type (source: https://registry.npmjs.org/path-to-regexp).'
    source_url: https://registry.npmjs.org/path-to-regexp
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/path-to-regexp). npm time: major 2 last published 2018-08-26; major 4 first published 2019-11-12; zero publishes since || npm time: major 4 last…'
    source_url: https://registry.npmjs.org/path-to-regexp
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/pillarjs/path-to-regexp). README (repository page excerpt): ''Turn a path string such as `/user/:name` into a regular expression.'''
    source_url: https://github.com/pillarjs/path-to-regexp
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "path-to-regexp"
  install_command: "npm install path-to-regexp"
  module_formats: ["esm"]
maintainer:
  name: ulisesgascon
  type: unknown
---

# path-to-regexp

## Overview
Express style path to RegExp utility.

## When to use
- You are working on a npm project and need: Express style path to RegExp utility.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install path-to-regexp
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
- Latest stable recorded at creation: 9.0.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists path-to-regexp version 9.0.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/path-to-regexp | 2026-12-12 |
| `ev-002` | Demand evidence: 356,700,695 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/path-to-regexp | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
