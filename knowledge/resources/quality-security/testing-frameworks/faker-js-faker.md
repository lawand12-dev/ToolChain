---
schema_version: "2.0.0"
id: "tech:faker-js-faker"
record_revision: 2
kind: "library"
name: "Faker.js"
aliases: []
summary: "Generate large amounts of fake, realistic placeholder data for tests and fixtures."
primary_category: "quality-security"
subcategory: "testing-frameworks"
tags: [open-source]
external_ids: {npm_package: "@faker-js/faker", github_repo: "faker-js/faker"}
links:
  official_site: "https://fakerjs.dev"
  documentation: https://fakerjs.dev/guide/
  repository: "https://github.com/faker-js/faker"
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
  note: "Listed on the npm registry at version 10.6.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"10.6.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2022-01-10"},{"major":"2","status":"eol","released_at":"2022-01-10","snapshot_path":"knowledge/versions/tech-faker-js-faker/2.md","migration_url":"https://registry.npmjs.org/%40faker-js%2Ffaker"},{"major":"3","status":"eol","released_at":"2022-01-10","snapshot_path":"knowledge/versions/tech-faker-js-faker/3.md","migration_url":"https://registry.npmjs.org/%40faker-js%2Ffaker"},{"major":"4","status":"eol","released_at":"2022-01-10","snapshot_path":"knowledge/versions/tech-faker-js-faker/4.md","migration_url":"https://registry.npmjs.org/%40faker-js%2Ffaker"},{"major":"5","status":"eol","released_at":"2022-01-10","snapshot_path":"knowledge/versions/tech-faker-js-faker/5.md","migration_url":"https://registry.npmjs.org/%40faker-js%2Ffaker"},{"major":"6","status":"eol","released_at":"2022-03-15","snapshot_path":"knowledge/versions/tech-faker-js-faker/6.md","migration_url":"https://registry.npmjs.org/%40faker-js%2Ffaker"},{"major":"7","status":"eol","released_at":"2022-05-23","snapshot_path":"knowledge/versions/tech-faker-js-faker/7.md","migration_url":"https://registry.npmjs.org/%40faker-js%2Ffaker"},{"major":"8","status":"unknown","released_at":"2023-05-11"},{"major":"9","status":"unknown","released_at":"2024-09-04"},{"major":"10","status":"current","released_at":"2025-08-24"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Generate large amounts of fake, realistic placeholder data for tests and fixtures."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:vitest
    relation: works_with
    status: conditional
    evidence_ids: ["ev-007"]
  - target_id: tech:jest
    relation: works_with
    status: conditional
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @faker-js/faker version 10.6.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@faker-js%2ffaker", "source_tier": "tier2_registry_advisory", "version_scope": "10.6.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 27,843,830 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@faker-js/faker", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms @faker-js/faker module formats esm (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40faker-js%2Ffaker","source_tier":"tier2_registry_advisory","version_scope":"10.6.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:faker-js-faker: maintainer.name, maintainer.type (source: https://registry.npmjs.org/%40faker-js%2Ffaker).'
    source_url: https://registry.npmjs.org/%40faker-js%2Ffaker
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:faker-js-faker: links.documentation (source: https://fakerjs.dev/guide/).'
    source_url: https://fakerjs.dev/guide/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/%40faker-js%2Ffaker). npm time: major 1 last published 2022-01-10; major 9 first published 2024-04-12; zero publishes since || npm time: major 2…'
    source_url: https://registry.npmjs.org/%40faker-js%2Ffaker
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:vitest for tech:faker-js-faker: Ecosystem index (Faker Frameworks page, angle 2): section heading ''Vitest and Jest'' with examples importing { faker } from ''@faker-js/faker/locale/en'' alongside import from…'
    source_url: https://fakerjs.dev/guide/frameworks
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: relationship works_with tech:jest for tech:faker-js-faker: Ecosystem index (Faker Frameworks page, angle 2): section heading ''Vitest and Jest'' + ''Simply crop that line out for a Jest integration.'' on Faker''s Frameworks page with faker…'
    source_url: https://fakerjs.dev/guide/frameworks
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@faker-js/faker"
  install_command: "npm install @faker-js/faker"
  module_formats: ["esm"]
maintainer:
  name: shinigami92
  type: unknown
---

# Faker.js

## Overview
Generate large amounts of fake, realistic placeholder data for tests and fixtures.

## When to use
- You are working on a npm project and need: Generate large amounts of fake, realistic placeholder data for tests and fixtures.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @faker-js/faker
```

## Configuration and usage
See the upstream documentation at https://fakerjs.dev; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 10.6.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @faker-js/faker version 10.6.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@faker-js%2ffaker | 2026-12-12 |
| `ev-002` | Demand evidence: 27,843,830 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@faker-js/faker | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
