---
schema_version: "2.0.0"
id: "tech:passport-local"
record_revision: 3
kind: "library"
name: "passport-local"
aliases: []
summary: "Local username and password authentication strategy for Passport."
primary_category: "application-engineering"
subcategory: "auth-identity"
tags: ["javascript"]
external_ids: {npm_package: "passport-local", github_repo: "jaredhanson/passport-local"}
links:
  official_site: null
  documentation: https://www.passportjs.org/packages/passport-local/?utm_source=github&utm_medium=referral&utm_campaign=passport-local&utm_content=about
  repository: "https://github.com/jaredhanson/passport-local"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Repo License section states The MIT License; no price stated."
  status: verified
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 1.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"1.0.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2011-10-23"},{"major":"1","status":"current","released_at":"2014-03-08"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Local username and password authentication strategy for Passport."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "License terms are unverified in this record; check the registry page before adopting."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:express
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-008"]
  - target_id: tech:passportjs
    relation: works_with
    status: verified
    evidence_ids: ["ev-009"]
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "passport-local is a Node.js Passport strategy distributed as an npm package."
    status: "verified"
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official jaredhanson/passport-local release v1.0.0 confirms passport-local version 1.0.0.", source_url: "https://github.com/jaredhanson/passport-local/releases/tag/v1.0.0", source_tier: "tier1_official_primary", version_scope: "1.0.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official Passport.js site lists passport-local as a Passport strategy for username and password authentication.", source_url: "https://www.passportjs.org/packages/passport-local/", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official jaredhanson/passport-local LICENSE file states MIT License terms for passport-local.", source_url: "https://raw.githubusercontent.com/jaredhanson/passport-local/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-004", "claim": "Official pricing page states: Repo License section states The MIT License; no price stated. (accessed 2026-12-12).", "source_url": "https://github.com/jaredhanson/passport-local", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-005", claim: "Official passport-local package.json at 1.0.0 identifies passport-local and its passport-strategy dependency.", source_url: "https://raw.githubusercontent.com/jaredhanson/passport-local/v1.0.0/package.json", source_tier: "tier1_official_primary", version_scope: "1.0.0", observed_at: "2026-12-15"}
  - id: "ev-006"
    claim: "Official jaredhanson/passport-local repository is the canonical source repository for passport-local."
    source_url: "https://github.com/jaredhanson/passport-local"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official jaredhanson/passport-local releases page publishes the 1.x release history for passport-local."
    source_url: "https://github.com/jaredhanson/passport-local/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official passport-local README states the strategy integrates unobtrusively with Connect-style middleware including Express."
    source_url: "https://raw.githubusercontent.com/jaredhanson/passport-local/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official passport-local README describes passport-local as a Passport strategy plugged into Passport."
    source_url: "https://raw.githubusercontent.com/jaredhanson/passport-local/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official jaredhanson/passport-local releases page lists versioned passport-local releases."
    source_url: "https://github.com/jaredhanson/passport-local/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
  - "License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption."
spec:
  package_ecosystem: "npm"
  package_name: "passport-local"
  install_command: "npm install passport-local"
  module_formats: ["cjs"]
maintainer:
  name: jaredhanson
  type: unknown
---

# passport-local

## Overview
Local username and password authentication strategy for Passport.

## When to use
- You are working on a npm project and need: Local username and password authentication strategy for Passport.

## When to avoid
- License terms are unverified in this record; check the registry page before adopting.

## Installation and setup
```bash
npm install passport-local
```

## Configuration and usage
See the upstream documentation; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
- License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists passport-local version 1.0.0 (accessed 2026-12-12); license terms were not captured as SPDX in this record. | registry.npmjs.org/passport-local | 2026-12-12 |
| `ev-002` | Demand evidence: 2,964,689 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/passport-local | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited. License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.
