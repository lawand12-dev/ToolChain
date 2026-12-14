---
schema_version: "2.0.0"
id: "tech:rehype-sanitize"
record_revision: 2
kind: "library"
name: "Rehype Sanitize"
aliases: []
summary: "Rehype plugin sanitizing HTML in processed markdown."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "rehype-sanitize", github_repo: "rehypejs/rehype-sanitize"}
links:
  official_site: null
  documentation: https://unifiedjs.com
  repository: "https://github.com/rehypejs/rehype-sanitize"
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
  note: "Listed on the npm registry at version 6.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"6.0.0","lts":null,"tracked_majors":[{"major":"2","status":"eol","released_at":"2017-02-23"},{"major":"3","status":"eol","released_at":"2019-07-01","snapshot_path":"knowledge/versions/tech-rehype-sanitize/3.md","migration_url":"https://registry.npmjs.org/rehype-sanitize"},{"major":"4","status":"eol","released_at":"2020-08-22","snapshot_path":"knowledge/versions/tech-rehype-sanitize/4.md","migration_url":"https://registry.npmjs.org/rehype-sanitize"},{"major":"5","status":"eol","released_at":"2021-08-01","snapshot_path":"knowledge/versions/tech-rehype-sanitize/5.md","migration_url":"https://registry.npmjs.org/rehype-sanitize"},{"major":"6","status":"current","released_at":"2023-08-26"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Rehype plugin sanitizing HTML in processed markdown."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:unified
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists rehype-sanitize version 6.0.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/rehype-sanitize", "source_tier": "tier2_registry_advisory", "version_scope": "6.0.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 26,965,429 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/rehype-sanitize", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms rehype-sanitize module formats esm (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/rehype-sanitize","source_tier":"tier2_registry_advisory","version_scope":"6.0.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:rehype-sanitize: maintainer.name, maintainer.type (source: https://registry.npmjs.org/rehype-sanitize).'
    source_url: https://registry.npmjs.org/rehype-sanitize
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:rehype-sanitize: links.documentation (source: https://github.com/rehypejs/rehype-sanitize).'
    source_url: https://github.com/rehypejs/rehype-sanitize
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship integrates_with tech:unified for tech:rehype-sanitize: README usage shows unified().use(rehypeSanitize[, schema]) - a unified/rehype plugin. (source:…'
    source_url: https://raw.githubusercontent.com/rehypejs/rehype-sanitize/main/readme.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/rehype-sanitize). npm time: major 2 last published 2019-06-01; major 4 first published 2020-08-22; zero publishes since || npm time: major 3 last…'
    source_url: https://registry.npmjs.org/rehype-sanitize
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "rehype-sanitize"
  install_command: "npm install rehype-sanitize"
  module_formats: ["esm"]
maintainer:
  name: remcohaszing
  type: unknown
---

# Rehype Sanitize

## Overview
Rehype plugin sanitizing HTML in processed markdown.

## When to use
- You are working on a npm project and need: Rehype plugin sanitizing HTML in processed markdown.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install rehype-sanitize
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
- Latest stable recorded at creation: 6.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists rehype-sanitize version 6.0.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/rehype-sanitize | 2026-12-12 |
| `ev-002` | Demand evidence: 26,965,429 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/rehype-sanitize | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
