---
schema_version: "2.0.0"
id: "tech:dnd-kit-core"
record_revision: 2
kind: "library"
name: "Dnd Kit Core"
aliases: []
summary: "@dnd-kit core accessible drag and drop primitives for React."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "@dnd-kit/core", github_repo: "clauderic/dnd-kit"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/clauderic/dnd-kit"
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
  note: "Listed on the npm registry at version 6.3.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "6.3.1", lts: null, tracked_majors: []}
fit:
  use_when:
    - statement: "You are working on a npm project and need: @dnd-kit core accessible drag and drop primitives for React."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships: []
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @dnd-kit/core version 6.3.1 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@dnd-kit%2fcore", "source_tier": "tier2_registry_advisory", "version_scope": "6.3.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 47,382,261 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@dnd-kit/core", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms @dnd-kit/core module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40dnd-kit%2Fcore","source_tier":"tier2_registry_advisory","version_scope":"6.3.1","observed_at":"2026-12-12"}
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@dnd-kit/core"
  install_command: "npm install @dnd-kit/core"
  module_formats: ["esm", "cjs"]
---

# Dnd Kit Core

## Overview
@dnd-kit core accessible drag and drop primitives for React.

## When to use
- You are working on a npm project and need: @dnd-kit core accessible drag and drop primitives for React.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @dnd-kit/core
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
- Latest stable recorded at creation: 6.3.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @dnd-kit/core version 6.3.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@dnd-kit%2fcore | 2026-12-12 |
| `ev-002` | Demand evidence: 47,382,261 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@dnd-kit/core | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
