---
schema_version: "2.0.0"
id: "tech:manypkg-cli"
record_revision: 1
kind: "developer_tool"
name: "@manypkg/cli"
aliases: []
summary: "Manypkg is a linter for `package.json` files in Yarn, npm, Lerna, pnpm, Bun or Rush monorepos."
primary_category: "foundations"
subcategory: "monorepo-task-runners"
tags: ["open-source"]
external_ids: {npm_package: "@manypkg/cli", github_repo: "Thinkmill/manypkg"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/Thinkmill/manypkg"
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
  note: "Listed on the npm registry at version 0.25.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.25.1", lts: null, tracked_majors: []}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Manypkg is a linter for `package.json` files in Yarn, npm, Lerna, pnpm, Bun or Rush monorepos."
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
  - {"id": "ev-001", "claim": "npm registry lists @manypkg/cli version 0.25.1 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@manypkg%2fcli", "source_tier": "tier2_registry_advisory", "version_scope": "0.25.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 725,972 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@manypkg%2Fcli", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:manypkg-cli: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/Thinkmill/manypkg).'
    source_url: https://github.com/Thinkmill/manypkg
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: Thinkmill
  type: company
  url: https://github.com/Thinkmill
---

# @manypkg/cli

## Overview
Manypkg is a linter for `package.json` files in Yarn, npm, Lerna, pnpm, Bun or Rush monorepos.

## When to use
- You are working on a npm project and need: Manypkg is a linter for `package.json` files in Yarn, npm, Lerna, pnpm, Bun or Rush monorepos.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @manypkg/cli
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
- Latest stable recorded at creation: 0.25.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @manypkg/cli version 0.25.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@manypkg%2fcli | 2026-12-12 |
| `ev-002` | Demand evidence: 725,972 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@manypkg%2Fcli | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
