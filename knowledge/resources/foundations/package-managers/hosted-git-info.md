---
schema_version: "2.0.0"
id: "tech:hosted-git-info"
record_revision: 2
kind: "library"
name: "hosted-git-info"
aliases: []
summary: "Provides metadata and conversions from repository urls for GitHub, Bitbucket and GitLab."
primary_category: "foundations"
subcategory: "package-managers"
tags: ["open-source"]
external_ids: {npm_package: "hosted-git-info", github_repo: "npm/hosted-git-info"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/npm/hosted-git-info"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "ISC", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "ISC licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 10.1.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"10.1.1","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2014-10-09"},{"major":"2","status":"eol","released_at":"2015-04-06","snapshot_path":"knowledge/versions/tech-hosted-git-info/2.md","migration_url":"https://registry.npmjs.org/hosted-git-info"},{"major":"3","status":"eol","released_at":"2019-08-12","snapshot_path":"knowledge/versions/tech-hosted-git-info/3.md","migration_url":"https://registry.npmjs.org/hosted-git-info"},{"major":"4","status":"eol","released_at":"2021-03-09","snapshot_path":"knowledge/versions/tech-hosted-git-info/4.md","migration_url":"https://registry.npmjs.org/hosted-git-info"},{"major":"5","status":"eol","released_at":"2022-03-14","snapshot_path":"knowledge/versions/tech-hosted-git-info/5.md","migration_url":"https://registry.npmjs.org/hosted-git-info"},{"major":"6","status":"unknown","released_at":"2022-10-12"},{"major":"7","status":"unknown","released_at":"2023-08-14"},{"major":"8","status":"unknown","released_at":"2024-09-04"},{"major":"9","status":"unknown","released_at":"2025-07-24"},{"major":"10","status":"current","released_at":"2026-05-08"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Provides metadata and conversions from repository urls for GitHub, Bitbucket and GitLab."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept ISC terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:lru-cache
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists hosted-git-info version 10.1.1 under license ISC (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/hosted-git-info", "source_tier": "tier2_registry_advisory", "version_scope": "10.1.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 149,967,786 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/hosted-git-info", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms hosted-git-info module formats cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/hosted-git-info","source_tier":"tier2_registry_advisory","version_scope":"10.1.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:hosted-git-info: maintainer.name, maintainer.type (source: https://registry.npmjs.org/hosted-git-info).'
    source_url: https://registry.npmjs.org/hosted-git-info
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:lru-cache for tech:hosted-git-info: npm registry dependencies of hosted-git-info@10.1.1: ^11.1.0 (source: https://registry.npmjs.org/hosted-git-info).'
    source_url: https://registry.npmjs.org/hosted-git-info
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/hosted-git-info). npm time: major 1 last published 2015-04-06; major 3 first published 2019-08-12; zero publishes since || npm time: major 2 last…'
    source_url: https://registry.npmjs.org/hosted-git-info
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "hosted-git-info"
  install_command: "npm install hosted-git-info"
  module_formats: ["cjs"]
maintainer:
  name: saquibkhan
  type: unknown
---

# hosted-git-info

## Overview
Provides metadata and conversions from repository urls for GitHub, Bitbucket and GitLab.

## When to use
- You are working on a npm project and need: Provides metadata and conversions from repository urls for GitHub, Bitbucket and GitLab.

## When to avoid
- Your license policy cannot accept ISC terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install hosted-git-info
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
- Latest stable recorded at creation: 10.1.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists hosted-git-info version 10.1.1 under license ISC (accessed 2026-12-12). | registry.npmjs.org/hosted-git-info | 2026-12-12 |
| `ev-002` | Demand evidence: 149,967,786 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/hosted-git-info | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
