---
schema_version: "2.0.0"
id: "tech:netlify-blobs"
record_revision: 3
kind: "library"
name: "@netlify/blobs"
aliases: []
summary: '@netlify/blobs is the TypeScript client for Netlify Blobs, one of the packages in the Netlify Primitives monorepo.'
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["open-source"]
external_ids: {npm_package: "@netlify/blobs", github_repo: "netlify/primitives"}
links:
  official_site: null
  documentation: "https://docs.netlify.com/blobs/overview/"
  repository: "https://github.com/netlify/primitives"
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
  note: "Listed on the npm registry at version 11.1.13 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"11.1.13","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2023-06-27"},{"major":"1","status":"eol","released_at":"2023-07-18","snapshot_path":"knowledge/versions/tech-netlify-blobs/1.md","migration_url":"https://registry.npmjs.org/%40netlify%2Fblobs"},{"major":"2","status":"eol","released_at":"2023-09-25","snapshot_path":"knowledge/versions/tech-netlify-blobs/2.md","migration_url":"https://registry.npmjs.org/%40netlify%2Fblobs"},{"major":"3","status":"eol","released_at":"2023-10-17","snapshot_path":"knowledge/versions/tech-netlify-blobs/3.md","migration_url":"https://registry.npmjs.org/%40netlify%2Fblobs"},{"major":"4","status":"eol","released_at":"2023-10-26","snapshot_path":"knowledge/versions/tech-netlify-blobs/4.md","migration_url":"https://registry.npmjs.org/%40netlify%2Fblobs"},{"major":"5","status":"eol","released_at":"2023-11-09","snapshot_path":"knowledge/versions/tech-netlify-blobs/5.md","migration_url":"https://registry.npmjs.org/%40netlify%2Fblobs"},{"major":"6","status":"unknown","released_at":"2023-11-10"},{"major":"7","status":"unknown","released_at":"2024-03-07"},{"major":"8","status":"unknown","released_at":"2024-07-04"},{"major":"9","status":"unknown","released_at":"2025-05-02"},{"major":"10","status":"unknown","released_at":"2025-06-11"},{"major":"11","status":"current","released_at":"2026-08-18"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: TypeScript client for Netlify Blobs."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:netlify", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "The Netlify Primitives packages table lists @netlify/blobs as the TypeScript client for Netlify Blobs.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:azure-storage-blob", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "@netlify/blobs is Netlify's TypeScript client for its blob store while Azure Blob Storage SDK is Microsoft's client for Azure Blob Storage; both store binary objects via cloud APIs.", "status": "conditional", "evidence_ids": ["ev-002", "ev-008"]}
  - {"target_id": "tech:typescript", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "The @netlify/blobs package.json description is 'TypeScript client for Netlify Blobs'.", "status": "verified", "evidence_ids": ["ev-002"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official netlify/primitives packages/blobs LICENSE file states MIT license terms for @netlify/blobs.", source_url: "https://raw.githubusercontent.com/netlify/primitives/HEAD/packages/blobs/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official packages/blobs/package.json declares @netlify/blobs with description 'TypeScript client for Netlify Blobs'.", source_url: "https://raw.githubusercontent.com/netlify/primitives/HEAD/packages/blobs/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "integrates_with tie to tech:netlify documented: The Netlify Primitives packages table lists @netlify/blobs as the TypeScript client for Netlify Blobs.", "source_url": "https://github.com/netlify/primitives", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official packages/blobs/package.json sets type module with main ./dist/main.cjs and exports for @netlify/blobs.", source_url: "https://raw.githubusercontent.com/netlify/primitives/HEAD/packages/blobs/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official packages/blobs/package.json lists author Netlify Inc. for @netlify/blobs."
    source_url: "https://raw.githubusercontent.com/netlify/primitives/HEAD/packages/blobs/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official netlify/primitives releases page publishes the Netlify Primitives release history including @netlify/blobs."
    source_url: "https://github.com/netlify/primitives/releases"
    source_tier: "tier1_official_primary"
    version_scope: "11.x"
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/netlify/primitives). README Packages table: ''@netlify/blobs | TypeScript client for Netlify Blobs''; root README: ''Implementation of different Netlify platform primitives.'''
    source_url: https://github.com/netlify/primitives
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-008"
    claim: "Official Azure SDK for JavaScript repository includes the Azure Blob Storage client libraries for JavaScript and TypeScript."
    source_url: "https://github.com/Azure/azure-sdk-for-js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@netlify/blobs"
  install_command: "npm install @netlify/blobs"
  module_formats: ["esm", "cjs"]
maintainer:
  name: netlify-bot
  type: unknown
---

# @netlify/blobs

## Overview
TypeScript client for Netlify Blobs.

## When to use
- You are working on a npm project and need: TypeScript client for Netlify Blobs.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @netlify/blobs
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
- Latest stable recorded at creation: 11.1.13 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @netlify/blobs version 11.1.13 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@netlify%2fblobs | 2026-12-12 |
| `ev-002` | Demand evidence: 1,892,680 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@netlify%2Fblobs | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
