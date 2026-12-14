---
schema_version: "2.0.0"
id: "tech:ini"
record_revision: 2
kind: "library"
name: "ini"
aliases: []
summary: ini is an INI format parser and serializer that can read, modify and write INI files as nested data objects.
primary_category: "data-systems"
subcategory: "lakehouse-formats"
tags: ["open-source"]
external_ids: {npm_package: "ini", github_repo: "npm/ini"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/npm/ini"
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
  note: "Listed on the npm registry at version 7.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"7.0.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2011-08-07"},{"major":"2","status":"eol","released_at":"2020-12-11","snapshot_path":"knowledge/versions/tech-ini/2.md","migration_url":"https://registry.npmjs.org/ini"},{"major":"3","status":"eol","released_at":"2022-04-05","snapshot_path":"knowledge/versions/tech-ini/3.md","migration_url":"https://registry.npmjs.org/ini"},{"major":"4","status":"unknown","released_at":"2023-03-21"},{"major":"5","status":"unknown","released_at":"2024-09-04"},{"major":"6","status":"unknown","released_at":"2025-10-22"},{"major":"7","status":"current","released_at":"2026-05-08"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: An ini encoder/decoder for node."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept ISC terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Ini's usage example imports node:fs/promises to read an INI file and parse it in Node.js.", "status": "verified", "evidence_ids": ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists ini version 7.0.0 under license ISC (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/ini", "source_tier": "tier2_registry_advisory", "version_scope": "7.0.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 228,452,408 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/ini", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "works_with tie to tech:nodejs documented: Ini's usage example imports node:fs/promises to read an INI file and parse it in Node.js.", "source_url": "https://github.com/npm/ini", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-004","claim":"npm registry confirms ini module formats cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/ini","source_tier":"tier2_registry_advisory","version_scope":"7.0.0","observed_at":"2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:ini: maintainer.name, maintainer.type (source: https://registry.npmjs.org/ini).'
    source_url: https://registry.npmjs.org/ini
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/ini). npm time: major 1 last published 2020-12-11; major 3 first published 2022-04-05; zero publishes since || npm time: major 2 last published 2…'
    source_url: https://registry.npmjs.org/ini
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/npm/ini). README: ''An INI format parser & serializer.'' ''You can read, modify and write it like so'' ''Attempts to turn the given INI string into a nested data object.'''
    source_url: https://github.com/npm/ini
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "ini"
  install_command: "npm install ini"
  module_formats: ["cjs"]
maintainer:
  name: saquibkhan
  type: unknown
---

# ini

## Overview
An ini encoder/decoder for node.

## When to use
- You are working on a npm project and need: An ini encoder/decoder for node.

## When to avoid
- Your license policy cannot accept ISC terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install ini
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
- Latest stable recorded at creation: 7.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists ini version 7.0.0 under license ISC (accessed 2026-12-12). | registry.npmjs.org/ini | 2026-12-12 |
| `ev-002` | Demand evidence: 228,452,408 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/ini | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
