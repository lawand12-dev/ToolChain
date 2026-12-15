---
schema_version: "2.0.0"
id: "tech:libsql-client"
record_revision: 3
kind: "library"
name: "@libsql/client"
aliases: []
summary: "libSQL driver for TypeScript and JavaScript."
primary_category: "data-systems"
subcategory: "relational-databases"
tags: ["open-source"]
external_ids: {npm_package: "@libsql/client", github_repo: "tursodatabase/libsql-client-ts"}
links:
  official_site: null
  documentation: "https://docs.turso.tech/sdk/ts/quickstart"
  repository: "https://github.com/tursodatabase/libsql-client-ts"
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
  note: "Listed on the npm registry at version 0.18.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.18.0", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2023-01-12"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: libSQL driver for TypeScript and JavaScript."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:turso", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "The README states that @libsql/client works with remote Turso databases and shows creating a Turso client with a sync URL and auth token.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:sqlite", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both provide SQLite-compatible embedded data access from JavaScript, with @libsql/client working offline with embedded replicas and remote Turso per the evidence and the SQLite catalog record describing a self-contained embedded ACID…", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "The @libsql/client package is a JavaScript and TypeScript driver used from Node.js applications.", "status": "verified", "evidence_ids": ["ev-002"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE file in tursodatabase/libsql-client-ts at HEAD contains the MIT License terms for @libsql/client.", source_url: "https://github.com/tursodatabase/libsql-client-ts/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "0.18.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official packages/libsql-client README in tursodatabase/libsql-client-ts presents libSQL TypeScript as databases for all TypeScript and JS multi-tenant apps.", source_url: "https://github.com/tursodatabase/libsql-client-ts/blob/HEAD/packages/libsql-client/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "integrates_with tie to tech:turso documented: The README states that @libsql/client works with remote Turso databases and shows creating a Turso client with a sync URL and auth token.", "source_url": "https://github.com/tursodatabase/libsql-client-ts", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official package.json for @libsql/client at tag v0.18.0 declares type module and main entry lib-cjs/node.js.", source_url: "https://github.com/tursodatabase/libsql-client-ts/blob/v0.18.0/packages/libsql-client/package.json", source_tier: "tier1_official_primary", version_scope: "0.18.0", observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official tursodatabase/libsql-client-ts release v0.18.0 is published upstream for the @libsql/client package."
    source_url: "https://github.com/tursodatabase/libsql-client-ts/releases/tag/v0.18.0"
    source_tier: "tier1_official_primary"
    version_scope: "0.18.0"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@libsql/client"
  install_command: "npm install @libsql/client"
  module_formats: ["esm", "cjs"]
maintainer:
  name: penberg
  type: unknown
---

# @libsql/client

## Overview
libSQL driver for TypeScript and JavaScript.

## When to use
- You are working on a npm project and need: libSQL driver for TypeScript and JavaScript.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @libsql/client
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
- Latest stable recorded at creation: 0.18.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @libsql/client version 0.18.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@libsql%2fclient | 2026-12-12 |
| `ev-002` | Demand evidence: 6,587,433 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@libsql%2Fclient | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
