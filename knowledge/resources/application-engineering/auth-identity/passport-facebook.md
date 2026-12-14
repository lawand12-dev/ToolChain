---
schema_version: "2.0.0"
id: "tech:passport-facebook"
record_revision: 2
kind: "library"
name: "passport-facebook"
aliases: []
summary: "Facebook authentication strategy for Passport."
primary_category: "application-engineering"
subcategory: "auth-identity"
tags: ["open-source"]
external_ids: {npm_package: "passport-facebook", github_repo: "jaredhanson/passport-facebook"}
links:
  official_site: null
  documentation: https://www.passportjs.org/packages/passport-facebook/?utm_source=github&utm_medium=referral&utm_campaign=passport-facebook&utm_content=about
  repository: "https://github.com/jaredhanson/passport-facebook"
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
  note: "Listed on the npm registry at version 3.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.0.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2011-10-23"},{"major":"1","status":"eol","released_at":"2013-08-15","snapshot_path":"knowledge/versions/tech-passport-facebook/1.md","migration_url":"https://registry.npmjs.org/passport-facebook"},{"major":"2","status":"eol","released_at":"2015-03-03","snapshot_path":"knowledge/versions/tech-passport-facebook/2.md","migration_url":"https://registry.npmjs.org/passport-facebook"},{"major":"3","status":"current","released_at":"2019-01-22"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Facebook authentication strategy for Passport."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:express
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:passportjs
    relation: works_with
    status: verified
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists passport-facebook version 3.0.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/passport-facebook", "source_tier": "tier2_registry_advisory", "version_scope": "3.0.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 403,727 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/passport-facebook", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms passport-facebook module formats cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/passport-facebook","source_tier":"tier2_registry_advisory","version_scope":"3.0.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:passport-facebook: maintainer.name, maintainer.type (source: https://registry.npmjs.org/passport-facebook).'
    source_url: https://registry.npmjs.org/passport-facebook
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:passport-facebook: links.documentation (source: https://github.com/jaredhanson/passport-facebook).'
    source_url: https://github.com/jaredhanson/passport-facebook
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship integrates_with tech:express for tech:passport-facebook: README states the strategy "can be easily and unobtrusively integrated into any application or framework that supports Connect-style middleware, including Express".…'
    source_url: https://raw.githubusercontent.com/jaredhanson/passport-facebook/master/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:passportjs for tech:passport-facebook: README describes it as a Passport strategy ("By plugging into Passport...") for the named provider. (source:…'
    source_url: https://raw.githubusercontent.com/jaredhanson/passport-facebook/master/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/passport-facebook). npm time: major 0 last published 2013-08-15; major 2 first published 2015-03-03; zero publishes since || npm time: major 1 la…'
    source_url: https://registry.npmjs.org/passport-facebook
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "passport-facebook"
  install_command: "npm install passport-facebook"
  module_formats: ["cjs"]
maintainer:
  name: jaredhanson
  type: unknown
---

# passport-facebook

## Overview
Facebook authentication strategy for Passport.

## When to use
- You are working on a npm project and need: Facebook authentication strategy for Passport.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install passport-facebook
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
- Latest stable recorded at creation: 3.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists passport-facebook version 3.0.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/passport-facebook | 2026-12-12 |
| `ev-002` | Demand evidence: 403,727 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/passport-facebook | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
