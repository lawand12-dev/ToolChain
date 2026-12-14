---
schema_version: "2.0.0"
id: "tech:postcss"
record_revision: 1
kind: "developer_tool"
name: "PostCSS"
aliases: []
summary: "CSS transformation tool and parser used by Autoprefixer and many CSS build pipelines."
primary_category: "application-engineering"
subcategory: "ui-styling"
tags: [open-source]
external_ids: {npm_package: "postcss", github_repo: "postcss/postcss"}
links:
  official_site: null
  documentation: https://postcss.org
  repository: "https://github.com/postcss/postcss"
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
  note: "Listed on the npm registry at version 8.5.35 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"8.5.35","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2013-12-17"},{"major":"1","status":"eol","released_at":"2014-06-23","snapshot_path":"knowledge/versions/tech-postcss/1.md","migration_url":"https://registry.npmjs.org/postcss"},{"major":"2","status":"eol","released_at":"2014-07-23","snapshot_path":"knowledge/versions/tech-postcss/2.md","migration_url":"https://registry.npmjs.org/postcss"},{"major":"3","status":"eol","released_at":"2014-11-12","snapshot_path":"knowledge/versions/tech-postcss/3.md","migration_url":"https://registry.npmjs.org/postcss"},{"major":"4","status":"eol","released_at":"2014-12-30","snapshot_path":"knowledge/versions/tech-postcss/4.md","migration_url":"https://registry.npmjs.org/postcss"},{"major":"5","status":"eol","released_at":"2015-08-19","snapshot_path":"knowledge/versions/tech-postcss/5.md","migration_url":"https://registry.npmjs.org/postcss"},{"major":"6","status":"eol","released_at":"2017-05-06","snapshot_path":"knowledge/versions/tech-postcss/6.md","migration_url":"https://registry.npmjs.org/postcss"},{"major":"7","status":"unknown","released_at":"2018-07-16"},{"major":"8","status":"current","released_at":"2020-09-15"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: CSS transformation tool and parser used by Autoprefixer and many CSS build pipelines."
      evidence_ids: ["ev-001"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-001"]
relationships:
  - target_id: tech:nanoid
    relation: requires
    status: unknown
    evidence_ids: ["ev-003"]
  - target_id: tech:picocolors
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists postcss version 8.5.35 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/postcss", "source_tier": "tier2_registry_advisory", "version_scope": "8.5.35", "observed_at": "2026-12-12"}
  - id: ev-002
    claim: 'Staging draft evidence: registry draft applied to tech:postcss: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/postcss/postcss).'
    source_url: https://github.com/postcss/postcss
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-003
    claim: 'Staging draft evidence: relationship requires tech:nanoid for tech:postcss: npm registry dependencies of postcss@8.5.35: nanoid ^3.3.20 (source: https://registry.npmjs.org/postcss).'
    source_url: https://registry.npmjs.org/postcss
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:picocolors for tech:postcss: npm registry dependencies of postcss@8.5.35: picocolors ^1.1.1 (source: https://registry.npmjs.org/postcss).'
    source_url: https://registry.npmjs.org/postcss
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:postcss: versions.tracked_majors (source: https://github.com/postcss/postcss/releases).'
    source_url: https://github.com/postcss/postcss/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/postcss/postcss). README for postcss/postcss describes “CSS transformation tool and parser used by Autoprefixer and many CSS build pipelines.” (heading: PostCSS);…'
    source_url: https://github.com/postcss/postcss
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/postcss). npm time: major 0 last published 2014-05-30; major 5 first published 2015-08-19; zero publishes since || npm time: major 1 last publish…'
    source_url: https://registry.npmjs.org/postcss
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: postcss
  type: company
  url: https://github.com/postcss
spec:
  interface: cli
  install_methods:
    - npm
  primary_workflows:
    - css_parsing_and_transformation
    - postcss_plugin_pipeline
  config_files:
    - webpack.config.js
    - postcss.config.js
  ci_integration: null
  offline_capable: true
  lsp_or_ide_support: false
---

# PostCSS

## Overview
CSS transformation tool and parser used by Autoprefixer and many CSS build pipelines.

## When to use
- You are working on a npm project and need: CSS transformation tool and parser used by Autoprefixer and many CSS build pipelines.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install postcss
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
- Latest stable recorded at creation: 8.5.35 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists postcss version 8.5.35 under license MIT (accessed 2026-12-12). | registry.npmjs.org/postcss | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
