---
schema_version: "2.0.0"
id: "tech:devalue"
record_revision: 2
kind: "library"
name: "devalue"
aliases: []
summary: "Gets the job done when JSON.stringify can't."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "devalue", github_repo: "sveltejs/devalue"}
links:
  official_site: null
  documentation: https://svelte.dev/repl/138d70def7a748ce9eda736ef1c71239
  repository: "https://github.com/sveltejs/devalue"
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
  note: "Listed on the npm registry at version 6.0.4 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"6.0.4","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2018-03-10"},{"major":"2","status":"eol","released_at":"2019-06-18","snapshot_path":"knowledge/versions/tech-devalue/2.md","migration_url":"https://registry.npmjs.org/devalue"},{"major":"3","status":"eol","released_at":"2022-08-26","snapshot_path":"knowledge/versions/tech-devalue/3.md","migration_url":"https://registry.npmjs.org/devalue"},{"major":"4","status":"unknown","released_at":"2022-10-03"},{"major":"5","status":"unknown","released_at":"2024-04-19"},{"major":"6","status":"current","released_at":"2026-09-19"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Gets the job done when JSON.stringify can't."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:svelte
    relation: works_with
    status: verified
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists devalue version 6.0.4 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/devalue", "source_tier": "tier2_registry_advisory", "version_scope": "6.0.4", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 33,555,015 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/devalue", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms devalue module formats esm (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/devalue","source_tier":"tier2_registry_advisory","version_scope":"6.0.4","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:devalue: maintainer.name, maintainer.type (source: https://registry.npmjs.org/devalue).'
    source_url: https://registry.npmjs.org/devalue
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:devalue: links.documentation (source: https://github.com/sveltejs/devalue).'
    source_url: https://github.com/sveltejs/devalue
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/devalue). npm time: major 1 last published 2019-06-10; major 3 first published 2022-08-26; zero publishes since || npm time: major 2 last publish…'
    source_url: https://registry.npmjs.org/devalue
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:svelte for tech:devalue: Target-side (Svelte docs): ''Svelte uses devalue, which can serialize all sorts of things including Map, Set, URL, and BigInt.'' (source: https://svelte.dev/docs/svelte/hydratable).'
    source_url: https://svelte.dev/docs/svelte/hydratable
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "devalue"
  install_command: "npm install devalue"
  module_formats: ["esm"]
maintainer:
  name: rich_harris
  type: unknown
---

# devalue

## Overview
Gets the job done when JSON.stringify can't.

## When to use
- You are working on a npm project and need: Gets the job done when JSON.stringify can't.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install devalue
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
- Latest stable recorded at creation: 6.0.4 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists devalue version 6.0.4 under license MIT (accessed 2026-12-12). | registry.npmjs.org/devalue | 2026-12-12 |
| `ev-002` | Demand evidence: 33,555,015 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/devalue | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
