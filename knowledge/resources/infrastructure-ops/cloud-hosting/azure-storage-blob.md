---
schema_version: "2.0.0"
id: "tech:azure-storage-blob"
record_revision: 2
kind: "library"
name: "Azure Blob Storage"
aliases: []
summary: "Microsoft Azure Storage SDK for JavaScript - Blob."
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["open-source"]
external_ids: {npm_package: "@azure/storage-blob", github_repo: "Azure/azure-sdk-for-js"}
links:
  official_site: null
  documentation: https://github.com/Azure/azure-sdk-for-js/tree/main/sdk/storage/storage-blob/README.md
  repository: https://github.com/Azure/azure-sdk-for-js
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
  note: "Listed on the npm registry at version 12.34.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "12.34.0", lts: null, tracked_majors: [{"major": "12", "status": "current", "released_at": "2019-10-31"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Microsoft Azure Storage SDK for JavaScript - Blob."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:tslib
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @azure/storage-blob version 12.34.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@azure%2fstorage-blob", "source_tier": "tier2_registry_advisory", "version_scope": "12.34.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 17,747,568 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@azure%2Fstorage-blob", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "Tracked majors (12) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://registry.npmjs.org/%40azure%2Fstorage-blob", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-004","claim":"npm registry confirms @azure/storage-blob module formats esm (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40azure%2Fstorage-blob","source_tier":"tier2_registry_advisory","version_scope":"12.34.0","observed_at":"2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:azure-storage-blob: maintainer.name, maintainer.type, links.documentation (source: https://registry.npmjs.org/%40azure%2Fstorage-blob).'
    source_url: https://registry.npmjs.org/%40azure%2Fstorage-blob
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:azure-storage-blob: links.repository (source: https://github.com/Azure/azure-sdk-for-js).'
    source_url: https://github.com/Azure/azure-sdk-for-js
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:tslib for tech:azure-storage-blob: npm registry dependencies of @azure/storage-blob@12.34.0: ^2.8.1 (source: https://registry.npmjs.org/%40azure%2Fstorage-blob).'
    source_url: https://registry.npmjs.org/%40azure%2Fstorage-blob
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@azure/storage-blob"
  install_command: "npm install @azure/storage-blob"
  module_formats: ["esm"]
maintainer:
  name: xiaonli
  type: unknown
---

# Azure Blob Storage

## Overview
Microsoft Azure Storage SDK for JavaScript - Blob.

## When to use
- You are working on a npm project and need: Microsoft Azure Storage SDK for JavaScript - Blob.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @azure/storage-blob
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
- Latest stable recorded at creation: 12.34.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @azure/storage-blob version 12.34.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@azure%2fstorage-blob | 2026-12-12 |
| `ev-002` | Demand evidence: 17,747,568 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@azure%2Fstorage-blob | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
