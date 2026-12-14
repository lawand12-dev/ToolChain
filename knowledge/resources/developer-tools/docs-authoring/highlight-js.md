---
schema_version: "2.0.0"
id: "tech:highlight-js"
record_revision: 3
kind: "library"
name: "highlight.js"
aliases: []
summary: "Syntax highlighting with language autodetection."
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: ["open-source"]
external_ids: {npm_package: "highlight.js", github_repo: "highlightjs/highlight"}
links:
  official_site: "https://highlightjs.org/"
  documentation: null
  repository: "https://github.com/highlightjs/highlight"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-3-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-3-Clause licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 11.12.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"11.12.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2011-07-15"},{"major":"7","status":"eol","released_at":"2012-06-04","snapshot_path":"knowledge/versions/tech-highlight-js/7.md","migration_url":"https://registry.npmjs.org/highlight.js"},{"major":"8","status":"eol","released_at":"2014-01-09","snapshot_path":"knowledge/versions/tech-highlight-js/8.md","migration_url":"https://registry.npmjs.org/highlight.js"},{"major":"9","status":"unknown","released_at":"2015-12-02"},{"major":"10","status":"unknown","released_at":"2020-04-21"},{"major":"11","status":"current","released_at":"2021-05-30"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Syntax highlighting with language autodetection."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: "tech:prismjs", relation: "alternative_to", status: "conditional", conditions: "Highlight.js provides syntax highlighting with language autodetection, while Prism provides lightweight, robust and elegant syntax highlighting.", evidence_ids: ["ev-001"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists highlight.js version 11.12.0 under license BSD-3-Clause (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/highlight.js", "source_tier": "tier2_registry_advisory", "version_scope": "11.12.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 62,019,874 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/highlight.js", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms highlight.js module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/highlight.js","source_tier":"tier2_registry_advisory","version_scope":"11.12.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:highlight-js: maintainer.name, maintainer.type (source: https://registry.npmjs.org/highlight.js).'
    source_url: https://registry.npmjs.org/highlight.js
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/highlight.js). npm time: major 1 last published 2012-04-24; major 8 first published 2014-01-09; zero publishes since || npm time: major 7 last pu…'
    source_url: https://registry.npmjs.org/highlight.js
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "highlight.js"
  install_command: "npm install highlight.js"
  module_formats: ["esm", "cjs"]
maintainer:
  name: marcosc
  type: unknown
---

# highlight.js

## Overview
Syntax highlighting with language autodetection.

## When to use
- You are working on a npm project and need: Syntax highlighting with language autodetection.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install highlight.js
```

## Configuration and usage
See the upstream documentation at https://highlightjs.org/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 11.12.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists highlight.js version 11.12.0 under license BSD-3-Clause (accessed 2026-12-12). | registry.npmjs.org/highlight.js | 2026-12-12 |
| `ev-002` | Demand evidence: 62,019,874 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/highlight.js | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
