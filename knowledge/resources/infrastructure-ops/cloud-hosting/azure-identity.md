---
schema_version: "2.0.0"
id: "tech:azure-identity"
record_revision: 2
kind: "library"
name: "Azure Identity"
aliases: []
summary: "Provides credential implementations for Azure SDK libraries that can authenticate with Microsoft Entra ID."
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["open-source"]
external_ids: {npm_package: "@azure/identity", github_repo: "Azure/azure-sdk-for-js"}
links:
  official_site: null
  documentation: https://github.com/Azure/azure-sdk-for-js/tree/main/sdk/identity/identity/README.md
  repository: "https://github.com/Azure/azure-sdk-for-js"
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
  note: "Listed on the npm registry at version 4.14.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "4.14.1", lts: null, tracked_majors: [{"major": "4", "status": "current", "released_at": "2023-11-08"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Provides credential implementations for Azure SDK libraries that can authenticate with Microsoft Entra ID."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:open
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:tslib
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @azure/identity version 4.14.1 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@azure%2fidentity", "source_tier": "tier2_registry_advisory", "version_scope": "4.14.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 28,160,835 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@azure%2Fidentity", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "Tracked majors (4) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://registry.npmjs.org/%40azure%2Fidentity", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-004","claim":"npm registry confirms @azure/identity module formats esm (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40azure%2Fidentity","source_tier":"tier2_registry_advisory","version_scope":"4.14.1","observed_at":"2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:azure-identity: maintainer.name, maintainer.type, links.documentation (source: https://registry.npmjs.org/%40azure%2Fidentity).'
    source_url: https://registry.npmjs.org/%40azure%2Fidentity
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:open for tech:azure-identity: npm registry dependencies of @azure/identity@4.14.1: ^11.0.0 (source: https://registry.npmjs.org/%40azure%2Fidentity).'
    source_url: https://registry.npmjs.org/%40azure%2Fidentity
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:tslib for tech:azure-identity: npm registry dependencies of @azure/identity@4.14.1: ^2.2.0 (source: https://registry.npmjs.org/%40azure%2Fidentity).'
    source_url: https://registry.npmjs.org/%40azure%2Fidentity
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@azure/identity"
  install_command: "npm install @azure/identity"
  module_formats: ["esm"]
maintainer:
  name: azure-sdk
  type: unknown
---

# Azure Identity

## Overview
Provides credential implementations for Azure SDK libraries that can authenticate with Microsoft Entra ID.

## When to use
- You are working on a npm project and need: Provides credential implementations for Azure SDK libraries that can authenticate with Microsoft Entra ID.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @azure/identity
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
- Latest stable recorded at creation: 4.14.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @azure/identity version 4.14.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@azure%2fidentity | 2026-12-12 |
| `ev-002` | Demand evidence: 28,160,835 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@azure%2Fidentity | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
