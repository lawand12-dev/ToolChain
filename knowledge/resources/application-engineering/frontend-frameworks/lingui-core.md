---
schema_version: "2.0.0"
id: "tech:lingui-core"
record_revision: 2
kind: "library"
name: "Core"
aliases: []
summary: "LinguiJS core internationalization runtime."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "@lingui/core", github_repo: "lingui/js-lingui"}
links:
  official_site: "https://lingui.dev"
  documentation: null
  repository: "https://github.com/lingui/js-lingui"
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
  note: "Listed on the npm registry at version 6.13.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"6.13.0","lts":null,"tracked_majors":[{"major":"2","status":"eol","released_at":"2018-01-23"},{"major":"3","status":"eol","released_at":"2020-10-28","snapshot_path":"knowledge/versions/tech-lingui-core/3.md","migration_url":"https://registry.npmjs.org/%40lingui%2Fcore"},{"major":"4","status":"unknown","released_at":"2023-04-26"},{"major":"5","status":"unknown","released_at":"2024-11-28"},{"major":"6","status":"current","released_at":"2026-04-22"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: LinguiJS core internationalization runtime."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:react-native
    relation: works_with
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: tech:vue
    relation: works_with
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:svelte
    relation: works_with
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: tech:solidjs
    relation: works_with
    status: verified
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @lingui/core version 6.13.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@lingui%2fcore", "source_tier": "tier2_registry_advisory", "version_scope": "6.13.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 3,186,304 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@lingui/core", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms @lingui/core module formats esm (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40lingui%2Fcore","source_tier":"tier2_registry_advisory","version_scope":"6.13.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:lingui-core: maintainer.name, maintainer.type (source: https://registry.npmjs.org/%40lingui%2Fcore).'
    source_url: https://registry.npmjs.org/%40lingui%2Fcore
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:react-native for tech:lingui-core: README states Lingui brings macros/CLI "to React, React Native, Vue, SolidJS, Astro, Svelte, and Node.js". (source:…'
    source_url: https://raw.githubusercontent.com/lingui/js-lingui/main/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:vue for tech:lingui-core: README states Lingui brings macros/CLI "to React, React Native, Vue, SolidJS, Astro, Svelte, and Node.js". (source:…'
    source_url: https://raw.githubusercontent.com/lingui/js-lingui/main/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:svelte for tech:lingui-core: README states Lingui brings macros/CLI "to React, React Native, Vue, SolidJS, Astro, Svelte, and Node.js". (source:…'
    source_url: https://raw.githubusercontent.com/lingui/js-lingui/main/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: relationship works_with tech:solidjs for tech:lingui-core: README states Lingui brings macros/CLI "to React, React Native, Vue, SolidJS, Astro, Svelte, and Node.js". (source:…'
    source_url: https://raw.githubusercontent.com/lingui/js-lingui/main/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-009
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/%40lingui%2Fcore). npm time: major 2 last published 2020-09-11; major 4 first published 2023-03-06; zero publishes since || npm time: major 3 las…'
    source_url: https://registry.npmjs.org/%40lingui%2Fcore
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@lingui/core"
  install_command: "npm install @lingui/core"
  module_formats: ["esm"]
maintainer:
  name: andrii.bodnar
  type: unknown
---

# Core

## Overview
LinguiJS core internationalization runtime.

## When to use
- You are working on a npm project and need: LinguiJS core internationalization runtime.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @lingui/core
```

## Configuration and usage
See the upstream documentation at https://lingui.dev; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 6.13.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @lingui/core version 6.13.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@lingui%2fcore | 2026-12-12 |
| `ev-002` | Demand evidence: 3,186,304 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@lingui/core | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
