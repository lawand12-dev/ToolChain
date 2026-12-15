---
schema_version: "2.0.0"
id: "tech:formik"
record_revision: 4
kind: "library"
name: "Formik"
aliases: []
summary: "Formik form management library for React."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "formik", github_repo: "jaredpalmer/formik"}
links:
  official_site: "https://formik.org"
  documentation: "https://formik.org/docs/overview"
  repository: "https://github.com/jaredpalmer/formik"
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
  note: "Listed on the npm registry at version 2.4.9 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2.4.9","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2017-06-14"},{"major":"1","status":"eol","released_at":"2018-07-12","snapshot_path":"knowledge/versions/tech-formik/1.md","migration_url":"https://registry.npmjs.org/formik"},{"major":"2","status":"current","released_at":"2019-03-08"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Formik form management library for React."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:react"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Formik is a form management library built for React applications."
    status: "verified"
    evidence_ids: ["ev-001", "ev-002"]
  - target_id: "tech:final-form"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Formik and Final Form both manage React form state; Formik favours a component API while Final Form uses a headless subscription model."
    status: "conditional"
    evidence_ids: ["ev-001", "ev-002"]
  - {target_id: "tech:react-hook-form", relation: "alternative_to", status: "conditional", conditions: "Formik is a form management library for React, while React Hook Form uses uncontrolled inputs and refs to minimise re-renders in React forms.", evidence_ids: ["ev-001"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official jaredpalmer/formik LICENSE file states Apache License 2.0 terms for Formik.", source_url: "https://raw.githubusercontent.com/jaredpalmer/formik/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official jaredpalmer/formik release formik@2.4.9 publishes Formik version 2.4.9.", source_url: "https://github.com/jaredpalmer/formik/releases/tag/formik%402.4.9", source_tier: "tier1_official_primary", version_scope: "2.4.9", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official jaredpalmer/formik package.json at HEAD defines the Formik package metadata.", source_url: "https://raw.githubusercontent.com/jaredpalmer/formik/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official jaredpalmer/formik repository hosts the Formik source code."
    source_url: "https://github.com/jaredpalmer/formik"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official jaredpalmer/formik releases page publishes the Formik release history."
    source_url: "https://github.com/jaredpalmer/formik/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "formik"
  install_command: "npm install formik"
  module_formats: ["esm", "cjs"]
maintainer:
  name: jaredpalmer
  type: unknown
---

# Formik

## Overview
Formik form management library for React.

## When to use
- You are working on a npm project and need: Formik form management library for React.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install formik
```

## Configuration and usage
See the upstream documentation at https://formik.org; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 2.4.9 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists formik version 2.4.9 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/formik | 2026-12-12 |
| `ev-002` | Demand evidence: 6,860,474 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/formik | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
