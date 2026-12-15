---
schema_version: "2.0.0"
id: "tech:nativewind"
record_revision: 3
kind: "library"
name: "Nativewind"
aliases: []
summary: "Tailwind CSS styling for React Native apps via NativeWind."
primary_category: "application-engineering"
subcategory: "mobile-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "nativewind", github_repo: "nativewind/nativewind"}
links:
  official_site: "https://nativewind.dev"
  documentation: "https://www.nativewind.dev/docs/getting-started/installation"
  repository: "https://github.com/nativewind/nativewind"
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
  note: "Listed on the npm registry at version 4.2.7 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.2.7","lts":null,"tracked_majors":[{"major":"0","status":"unknown","released_at":"2018-10-31"},{"major":"1","status":"eol","released_at":"2018-10-31","snapshot_path":"knowledge/versions/tech-nativewind/1.md","migration_url":"https://registry.npmjs.org/nativewind"},{"major":"2","status":"eol","released_at":"2022-08-25","snapshot_path":"knowledge/versions/tech-nativewind/2.md","migration_url":"https://registry.npmjs.org/nativewind"},{"major":"4","status":"current","released_at":"2023-11-01"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Tailwind CSS styling for React Native apps via NativeWind."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:debug
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: "tech:tailwindcss"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "NativeWind compiles Tailwind CSS utility classes for React Native styling."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:react-native"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "NativeWind brings Tailwind CSS classes to React Native components."
    status: "verified"
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE file in the NativeWind repository states MIT terms.", source_url: "https://github.com/nativewind/nativewind/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official NativeWind repository README describes NativeWind and its usage.", source_url: "https://github.com/nativewind/nativewind/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official package.json manifest in the NativeWind repository declares the NativeWind package.", source_url: "https://github.com/nativewind/nativewind/blob/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official nativewind/nativewind release nativewind@4.2.7 confirms NativeWind version 4.2.7 published."
    source_url: "https://github.com/nativewind/nativewind/releases/tag/nativewind%404.2.7"
    source_tier: "tier1_official_primary"
    version_scope: "4.2.7"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official NativeWind CHANGELOG file lists NativeWind releases and changes."
    source_url: "https://github.com/nativewind/nativewind/blob/HEAD/CHANGELOG.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official NativeWind documentation describes using NativeWind."
    source_url: "https://www.nativewind.dev/docs/getting-started/installation"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "nativewind"
  install_command: "npm install nativewind"
  module_formats: ["cjs"]
maintainer:
  name: marklawlor
  type: unknown
---

# Nativewind

## Overview
Tailwind CSS styling for React Native apps via NativeWind.

## When to use
- You are working on a npm project and need: Tailwind CSS styling for React Native apps via NativeWind.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install nativewind
```

## Configuration and usage
See the upstream documentation at https://nativewind.dev; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 4.2.7 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists nativewind version 4.2.7 under license MIT (accessed 2026-12-12). | registry.npmjs.org/nativewind | 2026-12-12 |
| `ev-002` | Demand evidence: 2,846,045 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/nativewind | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
