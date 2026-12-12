---
schema_version: "2.0.0"
id: "tech:helmet"
record_revision: 2
kind: "library"
name: "helmet"
aliases: []
summary: "Express middleware that sets HTTP security headers to reduce common web vulnerabilities."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: [open-source]
external_ids: {npm_package: "helmet", github_repo: "helmetjs/helmet"}
links:
  official_site: "https://helmet.js.org/"
  documentation: null
  repository: "https://github.com/helmetjs/helmet"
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
  note: "Listed on the npm registry at version 9.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "9.0.0", lts: null, tracked_majors: []}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Express middleware that sets HTTP security headers to reduce common web vulnerabilities."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:express", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Helmet helps secure Node/Express apps by setting HTTP response headers such as Content-Security-Policy and Strict-Transport-Security as Express middleware.", "status": "verified", "evidence_ids": ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists helmet version 9.0.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/helmet", "source_tier": "tier2_registry_advisory", "version_scope": "9.0.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 25,894,066 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/helmet", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "works_with tie to tech:express documented: Helmet helps secure Node/Express apps by setting HTTP response headers such as Content-Security-Policy and Strict-Transport-Security as Express middleware.", "source_url": "https://helmetjs.github.io/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-004","claim":"npm registry confirms helmet module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/helmet","source_tier":"tier2_registry_advisory","version_scope":"9.0.0","observed_at":"2026-12-12"}
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "helmet"
  install_command: "npm install helmet"
  module_formats: ["esm", "cjs"]
---

# helmet

## Overview
Express middleware that sets HTTP security headers to reduce common web vulnerabilities.

## When to use
- You are working on a npm project and need: Express middleware that sets HTTP security headers to reduce common web vulnerabilities.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install helmet
```

## Configuration and usage
See the upstream documentation at https://helmet.js.org/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 9.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists helmet version 9.0.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/helmet | 2026-12-12 |
| `ev-002` | Demand evidence: 25,894,066 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/helmet | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
