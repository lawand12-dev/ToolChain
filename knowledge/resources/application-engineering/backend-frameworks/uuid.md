---
schema_version: "2.0.0"
id: "tech:uuid"
record_revision: 3
kind: "library"
name: "uuid"
aliases: []
summary: "RFC 4122 / UUID generation utilities for v1, v3, v4, v5 and v6 identifiers."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: [open-source]
external_ids: {npm_package: "uuid", github_repo: "uuidjs/uuid"}
links:
  official_site: null
  documentation: "https://github.com/uuidjs/uuid/blob/HEAD/README.md"
  repository: "https://github.com/uuidjs/uuid"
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
  note: "Listed on the npm registry at version 14.0.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "14.0.3", lts: null, tracked_majors: [{"major": "14", "status": "current", "released_at": "2026-04-19"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: RFC 4122 / UUID generation utilities for v1, v3, v4, v5 and v6 identifiers."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:nanoid", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "UUID generates RFC-compliant identifiers across RFC9562 versions, while nanoid generates tiny secure URL-friendly unique string identifiers.", "status": "verified", "evidence_ids": ["ev-004"]}
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "The uuid README lists NodeJS support for generating RFC-compliant UUIDs in JavaScript.", "status": "verified", "evidence_ids": ["ev-004"]}
  - {"target_id": "tech:ulid", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "uuid generates RFC-compliant identifiers across RFC9562 versions, while ULID generates sortable unique identifiers.", "status": "verified", "evidence_ids": ["ev-004"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official uuidjs/uuid LICENSE.md file is the MIT license text for uuid.", source_url: "https://github.com/uuidjs/uuid/blob/HEAD/LICENSE.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official uuidjs/uuid release tag v14.0.3 confirms version 14.0.3 of uuid.", source_url: "https://github.com/uuidjs/uuid/releases/tag/v14.0.3", source_tier: "tier1_official_primary", version_scope: "14.0.3", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official package manifest at tag v14.0.3 declares uuid version 14.0.3 under the MIT license.", source_url: "https://github.com/uuidjs/uuid/blob/v14.0.3/package.json", source_tier: "tier1_official_primary", version_scope: "14.0.3", observed_at: "2026-12-15"}
  - {"id": "ev-004", "claim": "alternative_to tie to tech:nanoid documented: UUID generates RFC-compliant identifiers across RFC9562 versions, while nanoid generates tiny secure URL-friendly unique string identifiers.", "source_url": "https://github.com/uuidjs/uuid", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-005", claim: "Official package manifest at tag v14.0.3 declares type module, types entry ./dist/index.d.ts and an exports map.", source_url: "https://github.com/uuidjs/uuid/blob/v14.0.3/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-006"
    claim: "Official repository README describes uuid for the creation of RFC9562 UUIDs in JavaScript."
    source_url: "https://github.com/uuidjs/uuid/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "uuid"
  install_command: "npm install uuid"
  module_formats: ["esm"]
maintainer:
  name: broofa
  type: unknown
---

# uuid

## Overview
RFC 4122 / UUID generation utilities for v1, v3, v4, v5 and v6 identifiers.

## When to use
- You are working on a npm project and need: RFC 4122 / UUID generation utilities for v1, v3, v4, v5 and v6 identifiers.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install uuid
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
- Latest stable recorded at creation: 14.0.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists uuid version 14.0.3 under license MIT (accessed 2026-12-12). | registry.npmjs.org/uuid | 2026-12-12 |
| `ev-002` | Demand evidence: 403,949,934 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/uuid | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
