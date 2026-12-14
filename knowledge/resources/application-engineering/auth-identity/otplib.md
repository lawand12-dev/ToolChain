---
schema_version: "2.0.0"
id: "tech:otplib"
record_revision: 3
kind: "library"
name: "Otplib"
aliases: []
summary: "OTP library generating and verifying TOTP and HOTP codes."
primary_category: "application-engineering"
subcategory: "auth-identity"
tags: ["open-source"]
external_ids: {npm_package: "otplib", github_repo: "yeojz/otplib"}
links:
  official_site: "https://otplib.yeojz.dev"
  documentation: null
  repository: "https://github.com/yeojz/otplib"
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
  note: "Listed on the npm registry at version 13.6.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"13.6.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2014-04-14"},{"major":"1","status":"eol","released_at":"2014-04-14","snapshot_path":"knowledge/versions/tech-otplib/1.md","migration_url":"https://registry.npmjs.org/otplib"},{"major":"2","status":"eol","released_at":"2015-08-21","snapshot_path":"knowledge/versions/tech-otplib/2.md","migration_url":"https://registry.npmjs.org/otplib"},{"major":"3","status":"eol","released_at":"2015-09-12","snapshot_path":"knowledge/versions/tech-otplib/3.md","migration_url":"https://registry.npmjs.org/otplib"},{"major":"4","status":"eol","released_at":"2017-04-15","snapshot_path":"knowledge/versions/tech-otplib/4.md","migration_url":"https://registry.npmjs.org/otplib"},{"major":"5","status":"eol","released_at":"2017-07-29","snapshot_path":"knowledge/versions/tech-otplib/5.md","migration_url":"https://registry.npmjs.org/otplib"},{"major":"6","status":"eol","released_at":"2017-09-02","snapshot_path":"knowledge/versions/tech-otplib/6.md","migration_url":"https://registry.npmjs.org/otplib"},{"major":"7","status":"eol","released_at":"2017-10-22","snapshot_path":"knowledge/versions/tech-otplib/7.md","migration_url":"https://registry.npmjs.org/otplib"},{"major":"8","status":"eol","released_at":"2018-03-27","snapshot_path":"knowledge/versions/tech-otplib/8.md","migration_url":"https://registry.npmjs.org/otplib"},{"major":"9","status":"eol","released_at":"2018-04-22","snapshot_path":"knowledge/versions/tech-otplib/9.md","migration_url":"https://registry.npmjs.org/otplib"},{"major":"10","status":"eol","released_at":"2018-06-17","snapshot_path":"knowledge/versions/tech-otplib/10.md","migration_url":"https://registry.npmjs.org/otplib"},{"major":"11","status":"eol","released_at":"2019-03-09","snapshot_path":"knowledge/versions/tech-otplib/11.md","migration_url":"https://registry.npmjs.org/otplib"},{"major":"12","status":"eol","released_at":"2019-12-30","snapshot_path":"knowledge/versions/tech-otplib/12.md","migration_url":"https://registry.npmjs.org/otplib"},{"major":"13","status":"current","released_at":"2026-01-10"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: OTP library generating and verifying TOTP and HOTP codes."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: "tech:speakeasy", relation: "alternative_to", status: "conditional", conditions: "Otplib generates and verifies TOTP and HOTP codes, while Speakeasy is a Node.js two-factor authentication library.", evidence_ids: ["ev-001"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists otplib version 13.6.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/otplib", "source_tier": "tier2_registry_advisory", "version_scope": "13.6.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 5,622,785 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/otplib", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms otplib module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/otplib","source_tier":"tier2_registry_advisory","version_scope":"13.6.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:otplib: maintainer.name, maintainer.type (source: https://registry.npmjs.org/otplib).'
    source_url: https://registry.npmjs.org/otplib
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/otplib). npm time: major 0 last published 2014-04-14; major 2 first published 2015-08-21; zero publishes since || npm time: major 1 last publishe…'
    source_url: https://registry.npmjs.org/otplib
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "otplib"
  install_command: "npm install otplib"
  module_formats: ["esm", "cjs"]
maintainer:
  name: geraldyeo
  type: unknown
---

# Otplib

## Overview
OTP library generating and verifying TOTP and HOTP codes.

## When to use
- You are working on a npm project and need: OTP library generating and verifying TOTP and HOTP codes.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install otplib
```

## Configuration and usage
See the upstream documentation at https://otplib.yeojz.dev; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 13.6.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists otplib version 13.6.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/otplib | 2026-12-12 |
| `ev-002` | Demand evidence: 5,622,785 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/otplib | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
