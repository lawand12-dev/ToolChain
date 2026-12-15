---
schema_version: "2.0.0"
id: "tech:entities"
record_revision: 3
kind: "library"
name: "entities"
aliases: []
summary: "Encode & decode XML and HTML entities with ease & speed."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "entities", github_repo: "fb55/entities"}
links:
  official_site: null
  documentation: "https://github.com/fb55/entities/blob/HEAD/readme.md"
  repository: "https://github.com/fb55/entities"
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
  note: "Listed on the npm registry at version 9.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"9.0.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2012-01-14"},{"major":"1","status":"eol","released_at":"2014-03-17","snapshot_path":"knowledge/versions/tech-entities/1.md","migration_url":"https://registry.npmjs.org/entities"},{"major":"2","status":"eol","released_at":"2019-07-17","snapshot_path":"knowledge/versions/tech-entities/2.md","migration_url":"https://registry.npmjs.org/entities"},{"major":"3","status":"eol","released_at":"2021-08-07","snapshot_path":"knowledge/versions/tech-entities/3.md","migration_url":"https://registry.npmjs.org/entities"},{"major":"4","status":"eol","released_at":"2022-04-01","snapshot_path":"knowledge/versions/tech-entities/4.md","migration_url":"https://registry.npmjs.org/entities"},{"major":"5","status":"unknown","released_at":"2024-06-26"},{"major":"6","status":"unknown","released_at":"2024-12-22"},{"major":"7","status":"unknown","released_at":"2025-09-06"},{"major":"8","status":"unknown","released_at":"2026-03-17"},{"major":"9","status":"current","released_at":"2026-10-29"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Encode & decode XML and HTML entities with ease & speed."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-2-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:htmlparser2", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "The entities README states that htmlparser2 uses entities to process HTML entities.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:cheerio", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "entities decodes HTML entities encountered by cheerio when parsing documents.", "status": "conditional", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:he", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "entities encodes and decodes HTML entities while he provides the same operations with its own implementation.", "status": "conditional", "evidence_ids": ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official fb55/entities LICENSE contains the license text for entities.", source_url: "https://raw.githubusercontent.com/fb55/entities/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official fb55/entities release v9.0.0 confirms latest stable entities version 9.0.0.", source_url: "https://github.com/fb55/entities/releases/tag/v9.0.0", source_tier: "tier1_official_primary", version_scope: "9.0.0", observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "works_with tie to tech:htmlparser2 documented: The entities README states that htmlparser2 uses entities to process HTML entities.", "source_url": "https://github.com/fb55/entities", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official fb55/entities package.json declares the entities package with type, main, and exports entry fields.", source_url: "https://raw.githubusercontent.com/fb55/entities/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official fb55/entities repository hosts the entities source code."
    source_url: "https://github.com/fb55/entities"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official fb55/entities releases page publishes the 9.x release history used for tracked majors."
    source_url: "https://github.com/fb55/entities/releases"
    source_tier: "tier1_official_primary"
    version_scope: "9.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "entities"
  install_command: "npm install entities"
  module_formats: ["esm"]
maintainer:
  name: fb55
  type: unknown
---

# entities

## Overview
Encode & decode XML and HTML entities with ease & speed.

## When to use
- You are working on a npm project and need: Encode & decode XML and HTML entities with ease & speed.

## When to avoid
- Your license policy cannot accept BSD-2-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install entities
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
- Latest stable recorded at creation: 9.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists entities version 9.0.0 under license BSD-2-Clause (accessed 2026-12-12). | registry.npmjs.org/entities | 2026-12-12 |
| `ev-002` | Demand evidence: 542,518,340 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/entities | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
