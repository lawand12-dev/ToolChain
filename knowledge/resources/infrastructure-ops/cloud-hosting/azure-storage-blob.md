---
schema_version: "2.0.0"
id: "tech:azure-storage-blob"
record_revision: 3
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
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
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
  - target_id: "tech:azure"
    relation: "integrates_with"
    source_version_range: null
    target_version_range: null
    conditions: "The @azure/storage-blob package is part of the Azure SDK for JavaScript and accesses Azure Blob Storage."
    status: "verified"
    evidence_ids: ["ev-008"]
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The Azure Blob Storage client for JavaScript runs in Node.js applications."
    status: "verified"
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official Azure/azure-sdk-for-js LICENSE file states the MIT license terms for Azure Blob Storage.", source_url: "https://raw.githubusercontent.com/Azure/azure-sdk-for-js/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official Azure/azure-sdk-for-js README presents the Azure Blob Storage project.", source_url: "https://raw.githubusercontent.com/Azure/azure-sdk-for-js/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official Azure/azure-sdk-for-js releases page lists versioned releases of Azure Blob Storage.", source_url: "https://github.com/Azure/azure-sdk-for-js/releases", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official Azure/azure-sdk-for-js release @azure/storage-blob_12.34.0 confirms Azure Blob Storage version 12.34.0.", source_url: "https://github.com/Azure/azure-sdk-for-js/releases/tag/%40azure%2Fstorage-blob_12.34.0", source_tier: "tier1_official_primary", version_scope: "12.34.0", observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official Azure/azure-sdk-for-js repository presents the Azure Blob Storage project and its source code."
    source_url: "https://github.com/Azure/azure-sdk-for-js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Azure/azure-sdk-for-js repository contains the Azure Blob Storage source code and project files."
    source_url: "https://github.com/Azure/azure-sdk-for-js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official @azure/storage-blob package.json lists tslib among its dependencies."
    source_url: "https://raw.githubusercontent.com/Azure/azure-sdk-for-js/HEAD/sdk/storage/storage-blob/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Microsoft Azure site presents Microsoft Azure cloud services and SDKs."
    source_url: "https://azure.microsoft.com/en-us/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official nodejs/node repository presents Node.js."
    source_url: "https://github.com/nodejs/node"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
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
