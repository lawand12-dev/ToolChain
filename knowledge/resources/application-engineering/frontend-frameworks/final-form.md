---
schema_version: "2.0.0"
id: "tech:final-form"
record_revision: 3
kind: "library"
name: "Final Form"
aliases: []
summary: "Final Form framework-agnostic form state management."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "final-form", github_repo: "final-form/final-form"}
links:
  official_site: null
  documentation: https://final-form.org
  repository: "https://github.com/final-form/final-form"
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
  note: "Listed on the npm registry at version 5.0.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"5.0.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2017-08-03"},{"major":"1","status":"eol","released_at":"2017-11-27","snapshot_path":"knowledge/versions/tech-final-form/1.md","migration_url":"https://registry.npmjs.org/final-form"},{"major":"2","status":"eol","released_at":"2017-12-18","snapshot_path":"knowledge/versions/tech-final-form/2.md","migration_url":"https://registry.npmjs.org/final-form"},{"major":"3","status":"eol","released_at":"2017-12-18","snapshot_path":"knowledge/versions/tech-final-form/3.md","migration_url":"https://registry.npmjs.org/final-form"},{"major":"4","status":"eol","released_at":"2018-01-12","snapshot_path":"knowledge/versions/tech-final-form/4.md","migration_url":"https://registry.npmjs.org/final-form"},{"major":"5","status":"current","released_at":"2025-06-07"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Final Form framework-agnostic form state management."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:react-final-form
    relation: works_with
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: "tech:formik"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Final Form and Formik both manage form state in React applications, with Final Form framework-agnostic and subscription-based."
    status: "conditional"
    evidence_ids: ["ev-008"]
  - target_id: "tech:react"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "React Final Form is a thin React wrapper around Final Form."
    status: "verified"
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official final-form/final-form LICENSE file states the MIT license terms for Final Form.", source_url: "https://raw.githubusercontent.com/final-form/final-form/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official final-form/final-form README presents the Final Form project.", source_url: "https://raw.githubusercontent.com/final-form/final-form/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official final-form/final-form release v5.0.1 confirms Final Form version 5.0.1.", source_url: "https://github.com/final-form/final-form/releases/tag/v5.0.1", source_tier: "tier1_official_primary", version_scope: "5.0.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official final-form/final-form repository contains the Final Form source code and project files."
    source_url: "https://github.com/final-form/final-form"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "The official Final Form documentation site presents Final Form."
    source_url: "https://final-form.org"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official final-form/final-form releases page lists versioned releases of Final Form."
    source_url: "https://github.com/final-form/final-form/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official React Final Form documentation describes React Final Form as a thin React wrapper for Final Form."
    source_url: "https://final-form.org/docs/react-final-form/getting-started"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official jaredpalmer/formik repository presents Formik."
    source_url: "https://github.com/jaredpalmer/formik"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "final-form"
  install_command: "npm install final-form"
  module_formats: ["esm", "cjs"]
maintainer:
  name: erikras
  type: unknown
---

# Final Form

## Overview
Final Form framework-agnostic form state management.

## When to use
- You are working on a npm project and need: Final Form framework-agnostic form state management.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install final-form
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
- Latest stable recorded at creation: 5.0.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists final-form version 5.0.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/final-form | 2026-12-12 |
| `ev-002` | Demand evidence: 895,697 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/final-form | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
