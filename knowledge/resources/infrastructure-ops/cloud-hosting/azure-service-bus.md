---
schema_version: "2.0.0"
id: "tech:azure-service-bus"
record_revision: 3
kind: "library"
name: "@azure/service-bus"
aliases: []
summary: The @azure/service-bus client library lets Node.js applications use Azure Service Bus, a highly-reliable cloud messaging service from Microsoft.
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["open-source"]
external_ids: {npm_package: "@azure/service-bus", github_repo: "Azure/azure-sdk-for-js"}
links:
  official_site: null
  documentation: https://github.com/Azure/azure-sdk-for-js/tree/main/sdk/servicebus/service-bus/README.md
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
  note: "Listed on the npm registry at version 7.10.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "7.10.0", lts: null, tracked_majors: [{"major": "7", "status": "current", "released_at": "2020-11-23"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Azure Service Bus SDK for JavaScript."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:azure", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "The client library sends and receives messages to and from Azure Service Bus queues and topics.", "status": "verified", "evidence_ids": ["ev-004"]}
  - {"target_id": "tech:rabbitmq", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both are message brokers for queue and topic style messaging, with this client sending and receiving Azure Service Bus queue and topic messages per the evidence and the RabbitMQ catalog record describing a multi-protocol message broker…", "status": "verified", "evidence_ids": ["ev-004"]}
  - target_id: tech:tslib
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official Azure/azure-sdk-for-js LICENSE at tag @azure/service-bus_7.10.0 states @azure/service-bus is distributed under the MIT License terms.", source_url: "https://github.com/Azure/azure-sdk-for-js/blob/@azure/service-bus_7.10.0/LICENSE", source_tier: "tier1_official_primary", version_scope: "7.10.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official Azure/azure-sdk-for-js repository contains the @azure/service-bus source under sdk/servicebus/service-bus and its release history.", source_url: "https://github.com/Azure/azure-sdk-for-js", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official Azure/azure-sdk-for-js releases page publishes the 7.x release history used for tracked majors of @azure/service-bus.", source_url: "https://github.com/Azure/azure-sdk-for-js/releases", source_tier: "tier1_official_primary", version_scope: "7.x", observed_at: "2026-12-15"}
  - {"id": "ev-004", "claim": "integrates_with tie to tech:azure documented: The client library sends and receives messages to and from Azure Service Bus queues and topics.", "source_url": "https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/servicebus/service-bus/README.md", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-005", claim: "Official sdk/servicebus/service-bus/package.json in Azure/azure-sdk-for-js at tag @azure/service-bus_7.10.0 declares type module with main ./dist/commonjs/index.js and module ./dist/esm/index.js entry points for @azure/service-bus.", source_url: "https://github.com/Azure/azure-sdk-for-js/blob/@azure/service-bus_7.10.0/sdk/servicebus/service-bus/package.json", source_tier: "tier1_official_primary", version_scope: "7.10.0", observed_at: "2026-12-15"}
  - id: "ev-006"
    claim: "Official Azure/azure-sdk-for-js repository is the Microsoft home of the @azure/service-bus package."
    source_url: "https://github.com/Azure/azure-sdk-for-js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Azure/azure-sdk-for-js repository contains the @azure/service-bus package under sdk/servicebus/service-bus/."
    source_url: "https://github.com/Azure/azure-sdk-for-js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official sdk/servicebus/service-bus/package.json in Azure/azure-sdk-for-js at tag @azure/service-bus_7.10.0 lists tslib ^2.8.1 as a dependency of @azure/service-bus."
    source_url: "https://github.com/Azure/azure-sdk-for-js/blob/@azure/service-bus_7.10.0/sdk/servicebus/service-bus/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "7.10.0"
    observed_at: "2026-12-15"
  - id: ev-009
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/servicebus/service-bus/README.md). README: ''Azure Service Bus is a highly-reliable cloud messaging service from Microsoft.'' and ''Use…'
    source_url: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/servicebus/service-bus/README.md
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@azure/service-bus"
  install_command: "npm install @azure/service-bus"
  module_formats: ["esm"]
maintainer:
  name: azure-sdk
  type: unknown
---

# @azure/service-bus

## Overview
Azure Service Bus SDK for JavaScript.

## When to use
- You are working on a npm project and need: Azure Service Bus SDK for JavaScript.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @azure/service-bus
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
- Latest stable recorded at creation: 7.10.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @azure/service-bus version 7.10.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@azure%2fservice-bus | 2026-12-12 |
| `ev-002` | Demand evidence: 1,119,327 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@azure%2Fservice-bus | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
