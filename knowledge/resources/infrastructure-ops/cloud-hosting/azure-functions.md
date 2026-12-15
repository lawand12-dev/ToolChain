---
schema_version: "2.0.0"
id: "tech:azure-functions"
record_revision: 3
kind: "library"
name: "@azure/functions"
aliases: []
summary: "Microsoft Azure Functions NodeJS Framework."
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["open-source"]
external_ids: {npm_package: "@azure/functions", github_repo: "Azure/azure-functions-nodejs-library"}
links:
  official_site: null
  documentation: https://www.npmjs.com/package/@azure/functions
  repository: "https://github.com/Azure/azure-functions-nodejs-library"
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
  note: "Listed on the npm registry at version 4.17.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "4.17.1", lts: null, tracked_majors: [{"major": "4", "status": "current", "released_at": "2023-09-26"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Microsoft Azure Functions NodeJS Framework."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:azure", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "The repository describes the Node.js programming model for the Azure Functions runtime on Microsoft Azure.", "status": "verified", "evidence_ids": ["ev-004"]}
  - {"target_id": "tech:aws-lambda", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both are serverless function platforms, with @azure/functions authoring functions for the Azure Functions runtime per the evidence and the AWS Lambda catalog record describing event-driven functions without provisioning servers.", "status": "verified", "evidence_ids": ["ev-004"]}
  - target_id: tech:cookie
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official Azure/azure-functions-nodejs-library LICENSE at tag v4.17.1 states @azure/functions is distributed under the MIT License terms.", source_url: "https://github.com/Azure/azure-functions-nodejs-library/blob/v4.17.1/LICENSE", source_tier: "tier1_official_primary", version_scope: "4.17.1", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official Azure/azure-functions-nodejs-library repository contains the @azure/functions source code and release history.", source_url: "https://github.com/Azure/azure-functions-nodejs-library", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official Azure/azure-functions-nodejs-library releases page publishes the 4.x release history used for tracked majors of @azure/functions.", source_url: "https://github.com/Azure/azure-functions-nodejs-library/releases", source_tier: "tier1_official_primary", version_scope: "4.x", observed_at: "2026-12-15"}
  - {"id": "ev-004", "claim": "integrates_with tie to tech:azure documented: The repository describes the Node.js programming model for the Azure Functions runtime on Microsoft Azure.", "source_url": "https://github.com/Azure/azure-functions-nodejs-library", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-005", claim: "Official package.json in Azure/azure-functions-nodejs-library at tag v4.17.1 declares main entry point ./dist/azure-functions.js for @azure/functions.", source_url: "https://github.com/Azure/azure-functions-nodejs-library/blob/v4.17.1/package.json", source_tier: "tier1_official_primary", version_scope: "4.17.1", observed_at: "2026-12-15"}
  - id: "ev-006"
    claim: "Official Azure/azure-functions-nodejs-library repository is the Microsoft Azure home of the @azure/functions package."
    source_url: "https://github.com/Azure/azure-functions-nodejs-library"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official package.json in Azure/azure-functions-nodejs-library at tag v4.17.1 lists cookie ^0.7.0 as a dependency of @azure/functions."
    source_url: "https://github.com/Azure/azure-functions-nodejs-library/blob/v4.17.1/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.17.1"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Azure/azure-functions-nodejs-library repository documents the @azure/functions library for Azure Functions."
    source_url: "https://github.com/Azure/azure-functions-nodejs-library"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@azure/functions"
  install_command: "npm install @azure/functions"
  module_formats: ["cjs"]
maintainer:
  name: pgopa
  type: unknown
---

# @azure/functions

## Overview
Microsoft Azure Functions NodeJS Framework.

## When to use
- You are working on a npm project and need: Microsoft Azure Functions NodeJS Framework.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @azure/functions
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
- Latest stable recorded at creation: 4.17.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @azure/functions version 4.17.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@azure%2ffunctions | 2026-12-12 |
| `ev-002` | Demand evidence: 2,656,161 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@azure%2Ffunctions | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
