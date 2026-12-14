---
schema_version: "2.0.0"
id: "tech:ejs"
record_revision: 2
kind: "library"
name: "ejs"
aliases: []
summary: EJS provides embedded JavaScript templates and supports both CommonJS and ES Modules.
primary_category: "data-systems"
subcategory: "lakehouse-formats"
tags: ["open-source"]
external_ids: {npm_package: "ejs", github_repo: "mde/ejs"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/mde/ejs"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "Apache-2.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "Apache-2.0 licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 7.0.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"7.0.2","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2011-02-14"},{"major":"1","status":"eol","released_at":"2014-03-24","snapshot_path":"knowledge/versions/tech-ejs/1.md","migration_url":"https://registry.npmjs.org/ejs"},{"major":"2","status":"eol","released_at":"2015-01-04","snapshot_path":"knowledge/versions/tech-ejs/2.md","migration_url":"https://registry.npmjs.org/ejs"},{"major":"3","status":"unknown","released_at":"2019-11-24"},{"major":"4","status":"unknown","released_at":"2026-01-14"},{"major":"5","status":"unknown","released_at":"2026-03-05"},{"major":"6","status":"unknown","released_at":"2026-05-26"},{"major":"7","status":"current","released_at":"2026-10-04"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Embedded JavaScript templates."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:bun
    relation: works_with
    status: conditional
    evidence_ids: ["ev-005"]
  - target_id: tech:deno
    relation: works_with
    status: conditional
    evidence_ids: ["ev-006"]
  - target_id: tech:esbuild
    relation: works_with
    status: conditional
    evidence_ids: ["ev-007"]
  - target_id: tech:express
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-008"]
  - target_id: tech:rollup
    relation: works_with
    status: conditional
    evidence_ids: ["ev-009"]
  - target_id: tech:vite
    relation: works_with
    status: conditional
    evidence_ids: ["ev-010"]
  - target_id: tech:vscode
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-011"]
  - target_id: tech:webpack
    relation: works_with
    status: conditional
    evidence_ids: ["ev-012"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists ejs version 7.0.2 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/ejs", "source_tier": "tier2_registry_advisory", "version_scope": "7.0.2", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 67,184,417 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/ejs", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms ejs module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/ejs","source_tier":"tier2_registry_advisory","version_scope":"7.0.2","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:ejs: maintainer.name, maintainer.type (source: https://registry.npmjs.org/ejs).'
    source_url: https://registry.npmjs.org/ejs
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:bun for tech:ejs: README: "as of v6.0, the published package imports cleanly under Rollup, Rolldown, tsdown, esbuild, Webpack, Vite, Browserify, Bun, and Deno" (source:…'
    source_url: https://raw.githubusercontent.com/mde/ejs/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:deno for tech:ejs: README: "as of v6.0, the published package imports cleanly under Rollup, Rolldown, tsdown, esbuild, Webpack, Vite, Browserify, Bun, and Deno" (source:…'
    source_url: https://raw.githubusercontent.com/mde/ejs/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:esbuild for tech:ejs: README: "as of v6.0, the published package imports cleanly under Rollup, Rolldown, tsdown, esbuild, Webpack, Vite, Browserify, Bun, and Deno" (source:…'
    source_url: https://raw.githubusercontent.com/mde/ejs/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: relationship integrates_with tech:express for tech:ejs: README features list: "Complies with the Express view system" (source: https://raw.githubusercontent.com/mde/ejs/HEAD/README.md).'
    source_url: https://raw.githubusercontent.com/mde/ejs/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-009
    claim: 'Staging draft evidence: relationship works_with tech:rollup for tech:ejs: README: "as of v6.0, the published package imports cleanly under Rollup, Rolldown, tsdown, esbuild, Webpack, Vite, Browserify, Bun, and Deno" (source:…'
    source_url: https://raw.githubusercontent.com/mde/ejs/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-010
    claim: 'Staging draft evidence: relationship works_with tech:vite for tech:ejs: README: "as of v6.0, the published package imports cleanly under Rollup, Rolldown, tsdown, esbuild, Webpack, Vite, Browserify, Bun, and Deno" (source:…'
    source_url: https://raw.githubusercontent.com/mde/ejs/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-011
    claim: 'Staging draft evidence: relationship integrates_with tech:vscode for tech:ejs: README section "IDE Integration with Syntax Highlighting" lists "VSCode:Javascript EJS" (source: https://raw.githubusercontent.com/mde/ejs/HEAD/README.md).'
    source_url: https://raw.githubusercontent.com/mde/ejs/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-012
    claim: 'Staging draft evidence: relationship works_with tech:webpack for tech:ejs: README: "as of v6.0, the published package imports cleanly under Rollup, Rolldown, tsdown, esbuild, Webpack, Vite, Browserify, Bun, and Deno" (source:…'
    source_url: https://raw.githubusercontent.com/mde/ejs/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-013
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/ejs). npm time: major 0 last published 2014-03-24; major 3 first published 2019-11-24; zero publishes since || npm time: major 1 last published 2…'
    source_url: https://registry.npmjs.org/ejs
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-014
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/mde/ejs). README heading: ''Embedded JavaScript templates'' and ''Supports both CommonJS and ES Modules.'''
    source_url: https://github.com/mde/ejs
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "ejs"
  install_command: "npm install ejs"
  module_formats: ["esm", "cjs"]
maintainer:
  name: mde
  type: unknown
---

# ejs

## Overview
Embedded JavaScript templates.

## When to use
- You are working on a npm project and need: Embedded JavaScript templates.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install ejs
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
- Latest stable recorded at creation: 7.0.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists ejs version 7.0.2 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/ejs | 2026-12-12 |
| `ev-002` | Demand evidence: 67,184,417 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/ejs | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
