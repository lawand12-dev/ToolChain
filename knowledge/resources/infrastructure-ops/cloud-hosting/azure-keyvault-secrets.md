---
schema_version: "2.0.0"
id: "tech:azure-keyvault-secrets"
record_revision: 3
kind: "library"
name: "@azure/keyvault-secrets"
aliases: []
summary: The Azure Key Vault Secrets client library for Node.js lets applications securely store and tightly control access to tokens, passwords, certificates, and API keys.
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["open-source"]
external_ids: {npm_package: "@azure/keyvault-secrets", github_repo: "Azure/azure-sdk-for-js"}
links:
  official_site: null
  documentation: https://github.com/Azure/azure-sdk-for-js/tree/main/sdk/keyvault/keyvault-secrets/README.md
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
  note: "Listed on the npm registry at version 4.12.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "4.12.0", lts: null, tracked_majors: [{"major": "4", "status": "current", "released_at": "2019-10-31"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Azure Key Vault Secrets."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:azure-keyvault", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "The Secret client is the primary interface to interact with the Azure Key Vault API to create, read, update and delete secrets.", "status": "verified", "evidence_ids": ["ev-004"]}
  - {"target_id": "tech:azure-identity", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "The examples authenticate with a DefaultAzureCredential credential object, matching the Azure Identity catalog record that provides credential implementations for Azure SDK libraries.", "status": "verified", "evidence_ids": ["ev-004"]}
  - target_id: tech:tslib
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official Azure/azure-sdk-for-js LICENSE at tag @azure/keyvault-secrets_4.12.0 states @azure/keyvault-secrets is distributed under the MIT License terms.", source_url: "https://github.com/Azure/azure-sdk-for-js/blob/@azure/keyvault-secrets_4.12.0/LICENSE", source_tier: "tier1_official_primary", version_scope: "4.12.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official Azure/azure-sdk-for-js repository contains the @azure/keyvault-secrets source under sdk/keyvault/keyvault-secrets and its release history.", source_url: "https://github.com/Azure/azure-sdk-for-js", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official Azure/azure-sdk-for-js releases page publishes the 4.x release history used for tracked majors of @azure/keyvault-secrets.", source_url: "https://github.com/Azure/azure-sdk-for-js/releases", source_tier: "tier1_official_primary", version_scope: "4.x", observed_at: "2026-12-15"}
  - {"id": "ev-004", "claim": "integrates_with tie to tech:azure-keyvault documented: The Secret client is the primary interface to interact with the Azure Key Vault API to create, read, update and delete secrets.", "source_url": "https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/keyvault/keyvault-secrets/README.md", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-005", claim: "Official sdk/keyvault/keyvault-secrets/package.json in Azure/azure-sdk-for-js at tag @azure/keyvault-secrets_4.12.0 declares type module with main ./dist/commonjs/index.js and module ./dist/esm/index.js entry points for @azure/keyvault-secrets.", source_url: "https://github.com/Azure/azure-sdk-for-js/blob/@azure/keyvault-secrets_4.12.0/sdk/keyvault/keyvault-secrets/package.json", source_tier: "tier1_official_primary", version_scope: "4.12.0", observed_at: "2026-12-15"}
  - id: "ev-006"
    claim: "Official Azure/azure-sdk-for-js repository is the Microsoft home of the @azure/keyvault-secrets package."
    source_url: "https://github.com/Azure/azure-sdk-for-js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Azure/azure-sdk-for-js repository contains the @azure/keyvault-secrets package under sdk/keyvault/keyvault-secrets/."
    source_url: "https://github.com/Azure/azure-sdk-for-js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official sdk/keyvault/keyvault-secrets/package.json in Azure/azure-sdk-for-js at tag @azure/keyvault-secrets_4.12.0 lists tslib ^2.8.1 as a dependency of @azure/keyvault-secrets."
    source_url: "https://github.com/Azure/azure-sdk-for-js/blob/@azure/keyvault-secrets_4.12.0/sdk/keyvault/keyvault-secrets/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.12.0"
    observed_at: "2026-12-15"
  - id: ev-009
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/keyvault/keyvault-secrets/README.md). README: ''Azure Key Vault Secrets management allows you to securely store and tightly control a…'
    source_url: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/keyvault/keyvault-secrets/README.md
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@azure/keyvault-secrets"
  install_command: "npm install @azure/keyvault-secrets"
  module_formats: ["esm"]
maintainer:
  name: azure-sdk
  type: unknown
---

# @azure/keyvault-secrets

## Overview
Azure Key Vault Secrets.

## When to use
- You are working on a npm project and need: Azure Key Vault Secrets.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @azure/keyvault-secrets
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
- Latest stable recorded at creation: 4.12.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @azure/keyvault-secrets version 4.12.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@azure%2fkeyvault-secrets | 2026-12-12 |
| `ev-002` | Demand evidence: 3,161,236 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@azure%2Fkeyvault-secrets | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
