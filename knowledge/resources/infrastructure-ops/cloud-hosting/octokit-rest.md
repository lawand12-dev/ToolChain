---
schema_version: "2.0.0"
id: "tech:octokit-rest"
record_revision: 2
kind: "library"
name: "@octokit/rest"
aliases: []
summary: '@octokit/rest is a GitHub REST API client for JavaScript, used in Node via import { Octokit } from "@octokit/rest" and in browsers via esm.sh.'
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["open-source"]
external_ids: {"npm_package":"@octokit/rest","github_repo":"octokit/rest.js"}
links:
  official_site: null
  documentation: https://github.com/octokit/rest.js#readme
  repository: "https://github.com/octokit/rest.js"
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
  note: "Listed on the npm registry at version 22.0.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"22.0.1","lts":null,"tracked_majors":[{"major":"14","status":"eol","released_at":"2018-01-17"},{"major":"15","status":"eol","released_at":"2018-02-17","snapshot_path":"knowledge/versions/tech-octokit-rest/15.md","migration_url":"https://registry.npmjs.org/%40octokit%2Frest"},{"major":"16","status":"eol","released_at":"2018-11-17","snapshot_path":"knowledge/versions/tech-octokit-rest/16.md","migration_url":"https://registry.npmjs.org/%40octokit%2Frest"},{"major":"17","status":"eol","released_at":"2020-02-19","snapshot_path":"knowledge/versions/tech-octokit-rest/17.md","migration_url":"https://registry.npmjs.org/%40octokit%2Frest"},{"major":"18","status":"eol","released_at":"2020-06-11","snapshot_path":"knowledge/versions/tech-octokit-rest/18.md","migration_url":"https://registry.npmjs.org/%40octokit%2Frest"},{"major":"19","status":"eol","released_at":"2022-07-07","snapshot_path":"knowledge/versions/tech-octokit-rest/19.md","migration_url":"https://registry.npmjs.org/%40octokit%2Frest"},{"major":"20","status":"unknown","released_at":"2023-07-11"},{"major":"21","status":"unknown","released_at":"2024-06-20"},{"major":"22","status":"current","released_at":"2025-05-25"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: GitHub REST API client for Node.js."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:octokit-core", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "@octokit/rest provides an Octokit client with named rest endpoint methods such as octokit.rest.repos.listForOrg, extending the extendable @octokit/core client described in the catalog.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:octokit-plugin-paginate-rest", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Both are Octokit REST client packages, with @octokit/rest exposing octokit.rest endpoint methods per the evidence and the paginate plugin catalog record describing pagination of REST API endpoint responses on the same client.", "status": "verified", "evidence_ids": ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @octokit/rest version 22.0.1 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@octokit%2frest", "source_tier": "tier2_registry_advisory", "version_scope": "22.0.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 30,300,215 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@octokit/rest", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "works_with tie to tech:octokit-core documented: @octokit/rest provides an Octokit client with named rest endpoint methods such as octokit.rest.repos.listForOrg, extending the extendable @octokit/core client described in the catalog.", "source_url": "https://github.com/octokit/rest.js", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-004","claim":"npm registry confirms @octokit/rest module formats esm (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40octokit%2Frest","source_tier":"tier2_registry_advisory","version_scope":"22.0.1","observed_at":"2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:octokit-rest: maintainer.name, maintainer.type, links.documentation (source: https://registry.npmjs.org/%40octokit%2Frest).'
    source_url: https://registry.npmjs.org/%40octokit%2Frest
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/%40octokit%2Frest). npm time: major 14 last published 2018-02-09; major 17 first published 2020-02-03; zero publishes since || npm time: major 15…'
    source_url: https://registry.npmjs.org/%40octokit%2Frest
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://www.npmjs.com/package/@octokit/rest). Registry channel=registry (npm package page for @octokit/rest; spec.package_name matches): ''> GitHub REST API client for JavaScript''; usage ta…'
    source_url: https://www.npmjs.com/package/@octokit/rest
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-008
    claim: 'Staging draft evidence: dead repository link replaced with registry-evidenced successor (source: https://registry.npmjs.org/%40octokit%2Frest). (c) npm registry GET https://registry.npmjs.org/%40octokit%2Frest: dist-tags.latest=''22.0.1'' versions[''22.0.1''].r…'
    source_url: https://registry.npmjs.org/%40octokit%2Frest
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@octokit/rest"
  install_command: "npm install @octokit/rest"
  module_formats: ["esm"]
maintainer:
  name: octokitbot
  type: unknown
---

# @octokit/rest

## Overview
GitHub REST API client for Node.js.

## When to use
- You are working on a npm project and need: GitHub REST API client for Node.js.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @octokit/rest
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
- Latest stable recorded at creation: 22.0.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @octokit/rest version 22.0.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@octokit%2frest | 2026-12-12 |
| `ev-002` | Demand evidence: 30,300,215 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@octokit/rest | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
