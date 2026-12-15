---
schema_version: "2.0.0"
id: "tech:helmet"
record_revision: 3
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
  documentation: "https://helmet.js.org/faq/"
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
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"9.0.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2012-02-02"},{"major":"1","status":"eol","released_at":"2015-12-19","snapshot_path":"knowledge/versions/tech-helmet/1.md","migration_url":"https://registry.npmjs.org/helmet"},{"major":"2","status":"eol","released_at":"2016-04-29","snapshot_path":"knowledge/versions/tech-helmet/2.md","migration_url":"https://registry.npmjs.org/helmet"},{"major":"3","status":"eol","released_at":"2016-10-28","snapshot_path":"knowledge/versions/tech-helmet/3.md","migration_url":"https://registry.npmjs.org/helmet"},{"major":"4","status":"eol","released_at":"2020-08-02","snapshot_path":"knowledge/versions/tech-helmet/4.md","migration_url":"https://registry.npmjs.org/helmet"},{"major":"5","status":"eol","released_at":"2022-01-02","snapshot_path":"knowledge/versions/tech-helmet/5.md","migration_url":"https://registry.npmjs.org/helmet"},{"major":"6","status":"eol","released_at":"2022-08-26","snapshot_path":"knowledge/versions/tech-helmet/6.md","migration_url":"https://registry.npmjs.org/helmet"},{"major":"7","status":"unknown","released_at":"2023-05-06"},{"major":"8","status":"unknown","released_at":"2024-09-28"},{"major":"9","status":"current","released_at":"2026-12-09"}]}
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
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Helmet helps secure Node.js apps by setting HTTP response headers."
    status: "verified"
    evidence_ids: ["ev-003"]
  - target_id: "tech:cors"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Helmet sets security headers while cors handles cross-origin policies in the same Express middleware stack."
    status: "conditional"
    evidence_ids: ["ev-003"]
  - {"target_id": "tech:express", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Helmet helps secure Node/Express apps by setting HTTP response headers such as Content-Security-Policy and Strict-Transport-Security as Express middleware.", "status": "verified", "evidence_ids": ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official helmetjs/helmet LICENSE file states MIT License terms for helmet.", source_url: "https://raw.githubusercontent.com/helmetjs/helmet/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official helmetjs/helmet release v9.0.0 publishes helmet version 9.0.0.", source_url: "https://github.com/helmetjs/helmet/releases/tag/v9.0.0", source_tier: "tier1_official_primary", version_scope: "9.0.0", observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "works_with tie to tech:express documented: Helmet helps secure Node/Express apps by setting HTTP response headers such as Content-Security-Policy and Strict-Transport-Security as Express middleware.", "source_url": "https://helmetjs.github.io/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official helmetjs/helmet package.json at HEAD defines the helmet package metadata.", source_url: "https://raw.githubusercontent.com/helmetjs/helmet/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official helmetjs/helmet repository hosts the helmet source code."
    source_url: "https://github.com/helmetjs/helmet"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official helmetjs/helmet releases page publishes the helmet release history."
    source_url: "https://github.com/helmetjs/helmet/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "helmet"
  install_command: "npm install helmet"
  module_formats: ["esm", "cjs"]
maintainer:
  name: adam_baldwin
  type: unknown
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
