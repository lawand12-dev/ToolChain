---
schema_version: "2.0.0"
id: "tech:nivo-line"
record_revision: 3
kind: "library"
name: "Nivo Line"
aliases: []
summary: "Nivo line chart components for React data visualization."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "@nivo/line", github_repo: "plouc/nivo"}
links:
  official_site: null
  documentation: "https://nivo.rocks/line/"
  repository: https://github.com/plouc/nivo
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
  note: "Listed on the npm registry at version 0.99.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.99.0", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2017-12-05"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Nivo line chart components for React data visualization."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:nivo-core
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:react-spring-web
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: "tech:react"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "@nivo/line provides React line chart components for data visualization."
    status: "verified"
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official plouc/nivo LICENSE.md at HEAD states MIT terms for Nivo Line.", source_url: "https://raw.githubusercontent.com/plouc/nivo/HEAD/LICENSE.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official plouc/nivo release v0.99.0 confirms Nivo Line version 0.99.0.", source_url: "https://github.com/plouc/nivo/releases/tag/v0.99.0", source_tier: "tier1_official_primary", version_scope: "0.99.0", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official plouc/nivo packages/line/package.json manifest at HEAD identifies the @nivo/line package.", source_url: "https://raw.githubusercontent.com/plouc/nivo/HEAD/packages/line/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official plouc/nivo repository is published under the plouc GitHub account and hosts the Nivo Line source."
    source_url: "https://github.com/plouc/nivo"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official plouc/nivo packages/line/package.json manifest at HEAD identifies the @nivo/line package in the monorepo."
    source_url: "https://raw.githubusercontent.com/plouc/nivo/HEAD/packages/line/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official plouc/nivo packages/line/package.json manifest at HEAD lists @nivo/core for the @nivo/line package."
    source_url: "https://raw.githubusercontent.com/plouc/nivo/HEAD/packages/line/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official plouc/nivo packages/line/package.json manifest at HEAD lists @react-spring/web for the @nivo/line package."
    source_url: "https://raw.githubusercontent.com/plouc/nivo/HEAD/packages/line/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official React site describes React as a library for building user interfaces from components."
    source_url: "https://react.dev/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@nivo/line"
  install_command: "npm install @nivo/line"
  module_formats: ["esm", "cjs"]
maintainer:
  name: plouc
  type: unknown
---

# Nivo Line

## Overview
Nivo line chart components for React data visualization.

## When to use
- You are working on a npm project and need: Nivo line chart components for React data visualization.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @nivo/line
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
- Latest stable recorded at creation: 0.99.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @nivo/line version 0.99.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@nivo%2fline | 2026-12-12 |
| `ev-002` | Demand evidence: 1,414,310 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@nivo/line | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
