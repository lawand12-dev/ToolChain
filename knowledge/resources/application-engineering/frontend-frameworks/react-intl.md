---
schema_version: "2.0.0"
id: "tech:react-intl"
record_revision: 3
kind: "library"
name: "React Intl"
aliases: []
summary: "React Intl internationalization components via FormatJS."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "react-intl", github_repo: "formatjs/formatjs"}
links:
  official_site: "https://formatjs.github.io/docs/react-intl"
  documentation: "https://formatjs.io/docs/react-intl/"
  repository: https://github.com/formatjs/formatjs
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-3-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-3-Clause licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 12.2.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"12.2.3","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2014-10-07"},{"major":"2","status":"eol","released_at":"2016-04-06","snapshot_path":"knowledge/versions/tech-react-intl/2.md","migration_url":"https://registry.npmjs.org/react-intl"},{"major":"3","status":"eol","released_at":"2019-08-06","snapshot_path":"knowledge/versions/tech-react-intl/3.md","migration_url":"https://registry.npmjs.org/react-intl"},{"major":"4","status":"eol","released_at":"2020-03-05","snapshot_path":"knowledge/versions/tech-react-intl/4.md","migration_url":"https://registry.npmjs.org/react-intl"},{"major":"5","status":"eol","released_at":"2020-07-03","snapshot_path":"knowledge/versions/tech-react-intl/5.md","migration_url":"https://registry.npmjs.org/react-intl"},{"major":"6","status":"unknown","released_at":"2022-05-19"},{"major":"7","status":"unknown","released_at":"2024-11-18"},{"major":"8","status":"unknown","released_at":"2025-12-15"},{"major":"9","status":"unknown","released_at":"2026-03-16"},{"major":"10","status":"unknown","released_at":"2026-03-16"},{"major":"11","status":"unknown","released_at":"2026-09-15"},{"major":"12","status":"current","released_at":"2026-09-15"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: React Intl internationalization components via FormatJS."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:formatjs-intl
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: "tech:react"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "react-intl provides React components and hooks backed by FormatJS internationalization APIs."
    status: "verified"
    evidence_ids: ["ev-008"]
  - target_id: "tech:next-intl"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "react-intl and next-intl are alternative internationalization libraries for React applications."
    status: "conditional"
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official formatjs/formatjs packages/react-intl/package.json declares the react-intl package under the BSD-3-Clause license.", source_url: "https://raw.githubusercontent.com/formatjs/formatjs/HEAD/packages/react-intl/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official formatjs/formatjs packages/react-intl README describes the react-intl package.", source_url: "https://raw.githubusercontent.com/formatjs/formatjs/HEAD/packages/react-intl/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official formatjs/formatjs packages/react-intl/package.json declares the react-intl package metadata.", source_url: "https://raw.githubusercontent.com/formatjs/formatjs/HEAD/packages/react-intl/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official formatjs/formatjs repository contains the react-intl source code."
    source_url: "https://github.com/formatjs/formatjs"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official formatjs/formatjs repository is the GitHub repository for react-intl."
    source_url: "https://github.com/formatjs/formatjs"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official formatjs/formatjs packages/react-intl/package.json declares a dependency on @formatjs/intl for react-intl."
    source_url: "https://raw.githubusercontent.com/formatjs/formatjs/HEAD/packages/react-intl/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official formatjs/formatjs release react-intl@12.2.3 publishes react-intl version 12.2.3."
    source_url: "https://github.com/formatjs/formatjs/releases/tag/react-intl%4012.2.3"
    source_tier: "tier1_official_primary"
    version_scope: "12.2.3"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official React site describes React as a library for building user interfaces with components."
    source_url: "https://react.dev/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official next-intl site describes internationalization tooling for Next.js applications."
    source_url: "https://next-intl.dev/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "react-intl"
  install_command: "npm install react-intl"
  module_formats: ["esm"]
maintainer:
  name: longlho
  type: unknown
---

# React Intl

## Overview
React Intl internationalization components via FormatJS.

## When to use
- You are working on a npm project and need: React Intl internationalization components via FormatJS.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install react-intl
```

## Configuration and usage
See the upstream documentation at https://formatjs.github.io/docs/react-intl; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 12.2.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists react-intl version 12.2.3 under license BSD-3-Clause (accessed 2026-12-12). | registry.npmjs.org/react-intl | 2026-12-12 |
| `ev-002` | Demand evidence: 5,738,018 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/react-intl | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
