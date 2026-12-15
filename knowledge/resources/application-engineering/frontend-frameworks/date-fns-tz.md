---
schema_version: "2.0.0"
id: "tech:date-fns-tz"
record_revision: 3
kind: "library"
name: "Date Fns Tz"
aliases: []
summary: "Date-fns timezone utilities for IANA timezones."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "date-fns-tz", github_repo: "marnusw/date-fns-tz"}
links:
  official_site: null
  documentation: "https://github.com/marnusw/date-fns-tz/blob/HEAD/README.md"
  repository: "https://github.com/marnusw/date-fns-tz"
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
  note: "Listed on the npm registry at version 3.2.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.2.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2018-11-12"},{"major":"1","status":"eol","released_at":"2019-01-01","snapshot_path":"knowledge/versions/tech-date-fns-tz/1.md","migration_url":"https://registry.npmjs.org/date-fns-tz"},{"major":"2","status":"unknown","released_at":"2023-01-30"},{"major":"3","status":"current","released_at":"2024-04-06"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Date-fns timezone utilities for IANA timezones."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:date-fns
    relation: requires
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: "tech:luxon"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "date-fns-tz extends date-fns with IANA timezones, while Luxon provides a complete date-time library with timezone support."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-007"]
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "date-fns-tz runs in Node.js applications through the Intl API."
    status: "verified"
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE.md file in marnusw/date-fns-tz states MIT license terms for date-fns-tz.", source_url: "https://raw.githubusercontent.com/marnusw/date-fns-tz/HEAD/LICENSE.md", source_tier: "tier1_official_primary", version_scope: "3.2.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official README in marnusw/date-fns-tz describes date-fns-tz as time zone support for date-fns v3 using the Intl API.", source_url: "https://raw.githubusercontent.com/marnusw/date-fns-tz/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official package.json in marnusw/date-fns-tz at HEAD lists the date-fns-tz package manifest including its entry points.", source_url: "https://raw.githubusercontent.com/marnusw/date-fns-tz/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: "3.2.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official marnusw/date-fns-tz repository is the project home of date-fns-tz."
    source_url: "https://github.com/marnusw/date-fns-tz"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official package.json in marnusw/date-fns-tz at HEAD lists date-fns in its peerDependencies."
    source_url: "https://raw.githubusercontent.com/marnusw/date-fns-tz/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official marnusw/date-fns-tz releases page publishes the version release history for date-fns-tz."
    source_url: "https://github.com/marnusw/date-fns-tz/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Luxon documentation is the project home of the Luxon date-time library."
    source_url: "https://moment.github.io/luxon/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Node.js site is the project home of Node.js."
    source_url: "https://nodejs.org/en/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "date-fns-tz"
  install_command: "npm install date-fns-tz"
  module_formats: ["esm", "cjs"]
maintainer:
  name: marnusw
  type: unknown
---

# Date Fns Tz

## Overview
Date-fns timezone utilities for IANA timezones.

## When to use
- You are working on a npm project and need: Date-fns timezone utilities for IANA timezones.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install date-fns-tz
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
- Latest stable recorded at creation: 3.2.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists date-fns-tz version 3.2.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/date-fns-tz | 2026-12-12 |
| `ev-002` | Demand evidence: 16,143,713 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/date-fns-tz | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
