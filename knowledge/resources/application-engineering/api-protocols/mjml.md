---
schema_version: "2.0.0"
id: "tech:mjml"
record_revision: 3
kind: "library"
name: "Mjml"
aliases: []
summary: "MJML framework compiling responsive email templates to HTML."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {npm_package: "mjml", github_repo: "mjmlio/mjml"}
links:
  official_site: "https://mjml.io"
  documentation: "https://documentation.mjml.io/"
  repository: "https://github.com/mjmlio/mjml"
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
  note: "Listed on the npm registry at version 5.4.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"5.4.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2016-01-28"},{"major":"1","status":"eol","released_at":"2016-01-29","snapshot_path":"knowledge/versions/tech-mjml/1.md","migration_url":"https://registry.npmjs.org/mjml"},{"major":"2","status":"eol","released_at":"2016-04-27","snapshot_path":"knowledge/versions/tech-mjml/2.md","migration_url":"https://registry.npmjs.org/mjml"},{"major":"3","status":"eol","released_at":"2016-10-18","snapshot_path":"knowledge/versions/tech-mjml/3.md","migration_url":"https://registry.npmjs.org/mjml"},{"major":"4","status":"unknown","released_at":"2018-02-27"},{"major":"5","status":"current","released_at":"2026-04-16"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: MJML framework compiling responsive email templates to HTML."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:vscode
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: "tech:express"
    relation: "integrates_with"
    source_version_range: null
    target_version_range: null
    conditions: "MJML rendering can be invoked from Express mail handlers."
    status: "verified"
    evidence_ids: ["ev-005"]
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The MJML CLI and API run on Node.js to compile email templates."
    status: "verified"
    evidence_ids: ["ev-002"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE file in the MJML repository states MIT terms.", source_url: "https://github.com/mjmlio/mjml/blob/HEAD/LICENSE.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official MJML repository README describes MJML and its usage.", source_url: "https://github.com/mjmlio/mjml/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official package.json manifest in the MJML repository declares the MJML package.", source_url: "https://github.com/mjmlio/mjml/blob/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official mjmlio/mjml release v5.4.1 confirms MJML version 5.4.1 published."
    source_url: "https://github.com/mjmlio/mjml/releases/tag/v5.4.1"
    source_tier: "tier1_official_primary"
    version_scope: "5.4.1"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official MJML documentation describes using MJML."
    source_url: "https://documentation.mjml.io/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official mjmlio/mjml releases page lists published MJML releases."
    source_url: "https://github.com/mjmlio/mjml/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "mjml"
  install_command: "npm install mjml"
  module_formats: ["cjs"]
maintainer:
  name: mjmlio
  type: unknown
---

# Mjml

## Overview
MJML framework compiling responsive email templates to HTML.

## When to use
- You are working on a npm project and need: MJML framework compiling responsive email templates to HTML.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install mjml
```

## Configuration and usage
See the upstream documentation at https://mjml.io; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 5.4.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists mjml version 5.4.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/mjml | 2026-12-12 |
| `ev-002` | Demand evidence: 3,185,202 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/mjml | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
