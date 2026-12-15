---
schema_version: "2.0.0"
id: "tech:dotenv"
record_revision: 3
kind: "library"
name: "dotenv"
aliases: []
summary: "Load environment variables from .env files into process.env for application configuration."
primary_category: "infrastructure-ops"
subcategory: "secrets-config"
tags: [open-source]
external_ids: {npm_package: "dotenv", github_repo: "motdotla/dotenv"}
links:
  official_site: null
  documentation: "https://github.com/motdotla/dotenv/blob/HEAD/README.md"
  repository: "https://github.com/motdotla/dotenv"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-2-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-2-Clause licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 18.0.10 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"18.0.10","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2013-07-05"},{"major":"1","status":"eol","released_at":"2015-03-14","snapshot_path":"knowledge/versions/tech-dotenv/1.md","migration_url":"https://registry.npmjs.org/dotenv"},{"major":"2","status":"eol","released_at":"2016-01-21","snapshot_path":"knowledge/versions/tech-dotenv/2.md","migration_url":"https://registry.npmjs.org/dotenv"},{"major":"3","status":"eol","released_at":"2017-01-07","snapshot_path":"knowledge/versions/tech-dotenv/3.md","migration_url":"https://registry.npmjs.org/dotenv"},{"major":"4","status":"eol","released_at":"2017-01-07","snapshot_path":"knowledge/versions/tech-dotenv/4.md","migration_url":"https://registry.npmjs.org/dotenv"},{"major":"5","status":"eol","released_at":"2018-01-29","snapshot_path":"knowledge/versions/tech-dotenv/5.md","migration_url":"https://registry.npmjs.org/dotenv"},{"major":"6","status":"eol","released_at":"2018-06-02","snapshot_path":"knowledge/versions/tech-dotenv/6.md","migration_url":"https://registry.npmjs.org/dotenv"},{"major":"7","status":"eol","released_at":"2019-03-13","snapshot_path":"knowledge/versions/tech-dotenv/7.md","migration_url":"https://registry.npmjs.org/dotenv"},{"major":"8","status":"eol","released_at":"2019-05-02","snapshot_path":"knowledge/versions/tech-dotenv/8.md","migration_url":"https://registry.npmjs.org/dotenv"},{"major":"9","status":"eol","released_at":"2021-05-05","snapshot_path":"knowledge/versions/tech-dotenv/9.md","migration_url":"https://registry.npmjs.org/dotenv"},{"major":"10","status":"eol","released_at":"2021-05-21","snapshot_path":"knowledge/versions/tech-dotenv/10.md","migration_url":"https://registry.npmjs.org/dotenv"},{"major":"11","status":"eol","released_at":"2022-01-11","snapshot_path":"knowledge/versions/tech-dotenv/11.md","migration_url":"https://registry.npmjs.org/dotenv"},{"major":"12","status":"eol","released_at":"2022-01-14","snapshot_path":"knowledge/versions/tech-dotenv/12.md","migration_url":"https://registry.npmjs.org/dotenv"},{"major":"13","status":"eol","released_at":"2022-01-16","snapshot_path":"knowledge/versions/tech-dotenv/13.md","migration_url":"https://registry.npmjs.org/dotenv"},{"major":"14","status":"eol","released_at":"2022-01-17","snapshot_path":"knowledge/versions/tech-dotenv/14.md","migration_url":"https://registry.npmjs.org/dotenv"},{"major":"15","status":"eol","released_at":"2022-01-31","snapshot_path":"knowledge/versions/tech-dotenv/15.md","migration_url":"https://registry.npmjs.org/dotenv"},{"major":"16","status":"unknown","released_at":"2022-02-02"},{"major":"17","status":"unknown","released_at":"2025-06-27"},{"major":"18","status":"current","released_at":"2026-09-17"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Load environment variables from .env files into process.env for application configuration."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-2-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "dotenv loads environment variables from .env files into process.env for nodejs projects.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:express", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "dotenv loads .env values into process.env for Express applications at startup.", "status": "conditional", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:python-dotenv", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "dotenv loads environment variables from .env files in Node.js while python-dotenv does the same in Python.", "status": "conditional", "evidence_ids": ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official motdotla/dotenv LICENSE contains the license text for dotenv.", source_url: "https://raw.githubusercontent.com/motdotla/dotenv/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official motdotla/dotenv release v18.0.10 confirms latest stable dotenv version 18.0.10.", source_url: "https://github.com/motdotla/dotenv/releases/tag/v18.0.10", source_tier: "tier1_official_primary", version_scope: "18.0.10", observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "works_with tie to tech:nodejs documented: dotenv loads environment variables from .env files into process.env for nodejs projects.", "source_url": "https://github.com/motdotla/dotenv", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official motdotla/dotenv package.json declares the dotenv package with main and exports entry fields.", source_url: "https://raw.githubusercontent.com/motdotla/dotenv/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official motdotla/dotenv repository hosts the dotenv source code."
    source_url: "https://github.com/motdotla/dotenv"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official motdotla/dotenv releases page publishes the 18.x release history used for tracked majors."
    source_url: "https://github.com/motdotla/dotenv/releases"
    source_tier: "tier1_official_primary"
    version_scope: "18.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "dotenv"
  install_command: "npm install dotenv"
  module_formats: ["cjs"]
maintainer:
  name: scottmotte
  type: unknown
---

# dotenv

## Overview
Load environment variables from .env files into process.env for application configuration.

## When to use
- You are working on a npm project and need: Load environment variables from .env files into process.env for application configuration.

## When to avoid
- Your license policy cannot accept BSD-2-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install dotenv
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
- Latest stable recorded at creation: 18.0.10 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists dotenv version 18.0.10 under license BSD-2-Clause (accessed 2026-12-12). | registry.npmjs.org/dotenv | 2026-12-12 |
| `ev-002` | Demand evidence: 313,691,910 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/dotenv | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
