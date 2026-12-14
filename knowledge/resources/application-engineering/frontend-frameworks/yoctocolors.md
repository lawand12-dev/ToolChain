---
schema_version: "2.0.0"
id: "tech:yoctocolors"
record_revision: 2
kind: "library"
name: "yoctocolors"
aliases: []
summary: "The smallest and fastest command-line coloring package on the internet."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "yoctocolors", github_repo: "sindresorhus/yoctocolors"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/sindresorhus/yoctocolors"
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
  note: "Listed on the npm registry at version 2.2.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2.2.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2021-10-01"},{"major":"1","status":"eol","released_at":"2022-06-30","snapshot_path":"knowledge/versions/tech-yoctocolors/1.md","migration_url":"https://registry.npmjs.org/yoctocolors"},{"major":"2","status":"current","released_at":"2024-03-01"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: The smallest and fastest command-line coloring package on the internet."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:chalk
    relation: alternative_to
    status: conditional
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists yoctocolors version 2.2.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/yoctocolors", "source_tier": "tier2_registry_advisory", "version_scope": "2.2.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 81,567,606 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/yoctocolors", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms yoctocolors module formats esm (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/yoctocolors","source_tier":"tier2_registry_advisory","version_scope":"2.2.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:yoctocolors: maintainer.name, maintainer.type (source: https://registry.npmjs.org/yoctocolors).'
    source_url: https://registry.npmjs.org/yoctocolors
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/yoctocolors). npm time: major 0 last published 2021-10-27; major 2 first published 2024-03-01; zero publishes since || npm time: major 1 last pub…'
    source_url: https://registry.npmjs.org/yoctocolors
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-006
    claim: 'Staging draft evidence: relationship alternative_to tech:chalk for tech:yoctocolors: README heading ''<sup>yoctocolors 🌈</sup>'' + ''*Check out [Chalk](https://github.com/chalk/chalk) if you want something more mature and comprehensive.*'' (source:…'
    source_url: https://raw.githubusercontent.com/sindresorhus/yoctocolors/HEAD/readme.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "yoctocolors"
  install_command: "npm install yoctocolors"
  module_formats: ["esm"]
maintainer:
  name: sindresorhus
  type: unknown
---

# yoctocolors

## Overview
The smallest and fastest command-line coloring package on the internet.

## When to use
- You are working on a npm project and need: The smallest and fastest command-line coloring package on the internet.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install yoctocolors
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
- Latest stable recorded at creation: 2.2.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists yoctocolors version 2.2.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/yoctocolors | 2026-12-12 |
| `ev-002` | Demand evidence: 81,567,606 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/yoctocolors | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
