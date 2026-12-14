---
schema_version: "2.0.0"
id: "tech:validate-npm-package-name"
record_revision: 2
kind: "library"
name: "validate-npm-package-name"
aliases: []
summary: "Give me a string and I'll tell you if it's a valid npm package name."
primary_category: "foundations"
subcategory: "package-managers"
tags: ["open-source"]
external_ids: {npm_package: "validate-npm-package-name", github_repo: "npm/validate-npm-package-name"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/npm/validate-npm-package-name"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "ISC", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "ISC licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 8.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"8.0.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2014-11-12"},{"major":"2","status":"eol","released_at":"2015-01-20","snapshot_path":"knowledge/versions/tech-validate-npm-package-name/2.md","migration_url":"https://registry.npmjs.org/validate-npm-package-name"},{"major":"3","status":"eol","released_at":"2017-02-13","snapshot_path":"knowledge/versions/tech-validate-npm-package-name/3.md","migration_url":"https://registry.npmjs.org/validate-npm-package-name"},{"major":"4","status":"eol","released_at":"2022-03-29","snapshot_path":"knowledge/versions/tech-validate-npm-package-name/4.md","migration_url":"https://registry.npmjs.org/validate-npm-package-name"},{"major":"5","status":"unknown","released_at":"2022-10-14"},{"major":"6","status":"unknown","released_at":"2024-09-25"},{"major":"7","status":"unknown","released_at":"2025-10-22"},{"major":"8","status":"current","released_at":"2026-05-08"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Give me a string and I'll tell you if it's a valid npm package name."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept ISC terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:npm
    relation: works_with
    status: conditional
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists validate-npm-package-name version 8.0.0 under license ISC (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/validate-npm-package-name", "source_tier": "tier2_registry_advisory", "version_scope": "8.0.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 79,587,443 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/validate-npm-package-name", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms validate-npm-package-name module formats cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/validate-npm-package-name","source_tier":"tier2_registry_advisory","version_scope":"8.0.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:validate-npm-package-name: maintainer.name, maintainer.type (source: https://registry.npmjs.org/validate-npm-package-name).'
    source_url: https://registry.npmjs.org/validate-npm-package-name
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/validate-npm-package-name). npm time: major 1 last published 2014-11-13; major 3 first published 2017-02-13; zero publishes since || npm time: ma…'
    source_url: https://registry.npmjs.org/validate-npm-package-name
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:npm for tech:validate-npm-package-name: README heading ''# validate-npm-package-name'' + ''Give me a string and I''ll tell you if it''s a valid `npm` package name.'' (source:…'
    source_url: https://raw.githubusercontent.com/npm/validate-npm-package-name/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "validate-npm-package-name"
  install_command: "npm install validate-npm-package-name"
  module_formats: ["cjs"]
maintainer:
  name: saquibkhan
  type: unknown
---

# validate-npm-package-name

## Overview
Give me a string and I'll tell you if it's a valid npm package name.

## When to use
- You are working on a npm project and need: Give me a string and I'll tell you if it's a valid npm package name.

## When to avoid
- Your license policy cannot accept ISC terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install validate-npm-package-name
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
- Latest stable recorded at creation: 8.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists validate-npm-package-name version 8.0.0 under license ISC (accessed 2026-12-12). | registry.npmjs.org/validate-npm-package-name | 2026-12-12 |
| `ev-002` | Demand evidence: 79,587,443 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/validate-npm-package-name | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
