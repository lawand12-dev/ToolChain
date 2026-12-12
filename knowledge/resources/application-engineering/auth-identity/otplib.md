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
versions: {scheme: "semver", latest_stable: "13.6.0", lts: null, tracked_majors: []}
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
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "otplib"
  install_command: "npm install otplib"
  module_formats: ["esm", "cjs"]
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
