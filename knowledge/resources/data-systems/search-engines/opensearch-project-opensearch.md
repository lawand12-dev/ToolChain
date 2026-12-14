---
schema_version: "2.0.0"
id: "tech:opensearch-project-opensearch"
record_revision: 2
kind: "library"
name: "OpenSearch JS Client"
aliases: []
summary: "The official OpenSearch client for Node.js."
primary_category: "data-systems"
subcategory: "search-engines"
tags: ["open-source"]
external_ids: {npm_package: "@opensearch-project/opensearch", github_repo: "opensearch-project/opensearch-js"}
links:
  official_site: "https://www.opensearch.org/"
  documentation: null
  repository: "https://github.com/opensearch-project/opensearch-js"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "Apache-2.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "Apache-2.0 licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 3.10.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.10.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2021-09-30","eol_at":"2025-05-06"},{"major":"2","status":"maintenance","released_at":"2022-06-01"},{"major":"3","status":"current","released_at":"2025-01-07"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: The official OpenSearch client for Node.js."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:debug
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @opensearch-project/opensearch version 3.10.0 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@opensearch-project%2fopensearch", "source_tier": "tier2_registry_advisory", "version_scope": "3.10.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 3,272,440 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@opensearch-project%2Fopensearch", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms @opensearch-project/opensearch module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40opensearch-project%2Fopensearch","source_tier":"tier2_registry_advisory","version_scope":"3.10.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:opensearch-project-opensearch: maintainer.name, maintainer.type (source: https://registry.npmjs.org/%40opensearch-project%2Fopensearch).'
    source_url: https://registry.npmjs.org/%40opensearch-project%2Fopensearch
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:debug for tech:opensearch-project-opensearch: npm registry dependencies of @opensearch-project/opensearch@3.10.0: ^4.3.1 (source: https://registry.npmjs.org/%40opensearch-project%2Fopensearch).'
    source_url: https://registry.npmjs.org/%40opensearch-project%2Fopensearch
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://endoflife.date/api/v1/products/opensearch/releases/1). endoflife.date product ''opensearch'' (https://endoflife.date/api/v1/products/opensearch), latest cycle ''3'', ob…'
    source_url: https://endoflife.date/api/v1/products/opensearch/releases/1
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@opensearch-project/opensearch"
  install_command: "npm install @opensearch-project/opensearch"
  module_formats: ["esm", "cjs"]
maintainer:
  name: opensearch-project-bot
  type: unknown
---

# OpenSearch JS Client

## Overview
The official OpenSearch client for Node.js.

## When to use
- You are working on a npm project and need: The official OpenSearch client for Node.js.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @opensearch-project/opensearch
```

## Configuration and usage
See the upstream documentation at https://www.opensearch.org/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.10.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @opensearch-project/opensearch version 3.10.0 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/@opensearch-project%2fopensearch | 2026-12-12 |
| `ev-002` | Demand evidence: 3,272,440 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@opensearch-project%2Fopensearch | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
