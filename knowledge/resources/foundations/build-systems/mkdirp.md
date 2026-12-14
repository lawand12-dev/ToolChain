---
schema_version: "2.0.0"
id: "tech:mkdirp"
record_revision: 2
kind: "library"
name: "mkdirp"
aliases: []
summary: mkdirp recursively creates directories, like `mkdir -p`, but in Node.js.
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source"]
external_ids: {npm_package: "mkdirp", github_repo: "isaacs/node-mkdirp"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/isaacs/node-mkdirp"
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
  note: "Listed on the npm registry at version 3.0.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.0.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2011-01-06"},{"major":"1","status":"eol","released_at":"2020-01-24","snapshot_path":"knowledge/versions/tech-mkdirp/1.md","migration_url":"https://registry.npmjs.org/mkdirp"},{"major":"2","status":"unknown","released_at":"2023-01-16"},{"major":"3","status":"current","released_at":"2023-04-09"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Recursively mkdir, like mkdir -p."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:nodejs
    relation: works_with
    status: conditional
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists mkdirp version 3.0.1 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/mkdirp", "source_tier": "tier2_registry_advisory", "version_scope": "3.0.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 173,568,868 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/mkdirp", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms mkdirp module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/mkdirp","source_tier":"tier2_registry_advisory","version_scope":"3.0.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:mkdirp: maintainer.name, maintainer.type (source: https://registry.npmjs.org/mkdirp).'
    source_url: https://registry.npmjs.org/mkdirp
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/mkdirp). npm time: major 0 last published 2022-03-22; major 3 first published 2023-04-09; zero publishes since || npm time: major 1 last publishe…'
    source_url: https://registry.npmjs.org/mkdirp
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:nodejs for tech:mkdirp: README heading ''# mkdirp'' + ''Like `mkdir -p`, but in Node.js!'' [fetched via Context web-scrape; GitHub MCP get_file_contents failed for this repo] (source:…'
    source_url: https://raw.githubusercontent.com/isaacs/node-mkdirp/main/readme.markdown
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/isaacs/node-mkdirp). GitHub repository page metadata: ''Recursively mkdir, like `mkdir -p`, but in node.js''.'
    source_url: https://github.com/isaacs/node-mkdirp
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "mkdirp"
  install_command: "npm install mkdirp"
  module_formats: ["esm", "cjs"]
maintainer:
  name: isaacs
  type: unknown
---

# mkdirp

## Overview
Recursively mkdir, like mkdir -p.

## When to use
- You are working on a npm project and need: Recursively mkdir, like mkdir -p.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install mkdirp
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
- Latest stable recorded at creation: 3.0.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists mkdirp version 3.0.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/mkdirp | 2026-12-12 |
| `ev-002` | Demand evidence: 173,568,868 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/mkdirp | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
