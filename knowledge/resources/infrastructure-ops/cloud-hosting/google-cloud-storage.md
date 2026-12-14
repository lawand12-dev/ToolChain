---
schema_version: "2.0.0"
id: "tech:google-cloud-storage"
record_revision: 2
kind: "library"
name: "@google-cloud/storage"
aliases: []
summary: "Cloud Storage Client Library for Node.js."
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["open-source"]
external_ids: {npm_package: "@google-cloud/storage", github_repo: "googleapis/google-cloud-node"}
links:
  official_site: null
  documentation: https://github.com/googleapis/google-cloud-node/tree/main/handwritten/storage
  repository: https://github.com/googleapis/google-cloud-node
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
  note: "Listed on the npm registry at version 9.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"9.0.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2016-08-11"},{"major":"1","status":"eol","released_at":"2017-03-31","snapshot_path":"knowledge/versions/tech-google-cloud-storage/1.md","migration_url":"https://registry.npmjs.org/%40google-cloud%2Fstorage"},{"major":"2","status":"eol","released_at":"2018-09-04","snapshot_path":"knowledge/versions/tech-google-cloud-storage/2.md","migration_url":"https://registry.npmjs.org/%40google-cloud%2Fstorage"},{"major":"3","status":"eol","released_at":"2019-06-14","snapshot_path":"knowledge/versions/tech-google-cloud-storage/3.md","migration_url":"https://registry.npmjs.org/%40google-cloud%2Fstorage"},{"major":"4","status":"eol","released_at":"2019-10-17","snapshot_path":"knowledge/versions/tech-google-cloud-storage/4.md","migration_url":"https://registry.npmjs.org/%40google-cloud%2Fstorage"},{"major":"5","status":"eol","released_at":"2020-05-13","snapshot_path":"knowledge/versions/tech-google-cloud-storage/5.md","migration_url":"https://registry.npmjs.org/%40google-cloud%2Fstorage"},{"major":"6","status":"eol","released_at":"2022-05-24","snapshot_path":"knowledge/versions/tech-google-cloud-storage/6.md","migration_url":"https://registry.npmjs.org/%40google-cloud%2Fstorage"},{"major":"7","status":"unknown","released_at":"2023-08-03"},{"major":"8","status":"unknown","released_at":"2026-08-13"},{"major":"9","status":"current","released_at":"2026-11-12"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Cloud Storage Client Library for Node.js."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:gcs", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "The quickstart uses the Google Cloud client library to create a GCS bucket with the Storage client.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:aws-sdk-client-s3", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both are official Node.js object-storage client libraries, with @google-cloud/storage creating Google Cloud Storage buckets per the evidence and the S3 client catalog record describing the AWS SDK for JavaScript S3 Client.", "status": "verified", "evidence_ids": ["ev-003"]}
  - target_id: tech:fast-xml-parser
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:google-auth-library
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:p-limit
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @google-cloud/storage version 9.0.0 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@google-cloud%2fstorage", "source_tier": "tier2_registry_advisory", "version_scope": "9.0.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 31,624,796 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@google-cloud/storage", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "integrates_with tie to tech:gcs documented: The quickstart uses the Google Cloud client library to create a GCS bucket with the Storage client.", "source_url": "https://github.com/googleapis/nodejs-storage", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-004","claim":"npm registry confirms @google-cloud/storage module formats esm (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40google-cloud%2Fstorage","source_tier":"tier2_registry_advisory","version_scope":"9.0.0","observed_at":"2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:google-cloud-storage: maintainer.name, maintainer.type, links.documentation (source: https://registry.npmjs.org/%40google-cloud%2Fstorage).'
    source_url: https://registry.npmjs.org/%40google-cloud%2Fstorage
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:google-cloud-storage: links.repository (source: https://github.com/googleapis/google-cloud-node).'
    source_url: https://github.com/googleapis/google-cloud-node
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:fast-xml-parser for tech:google-cloud-storage: npm registry dependencies of @google-cloud/storage@9.0.0: ^5.3.4 (source: https://registry.npmjs.org/%40google-cloud%2Fstorage).'
    source_url: https://registry.npmjs.org/%40google-cloud%2Fstorage
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:google-auth-library for tech:google-cloud-storage: npm registry dependencies of @google-cloud/storage@9.0.0: ^11.3.1 (source: https://registry.npmjs.org/%40google-cloud%2Fstorage).'
    source_url: https://registry.npmjs.org/%40google-cloud%2Fstorage
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:p-limit for tech:google-cloud-storage: npm registry dependencies of @google-cloud/storage@9.0.0: ^3.0.1 (source: https://registry.npmjs.org/%40google-cloud%2Fstorage).'
    source_url: https://registry.npmjs.org/%40google-cloud%2Fstorage
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/%40google-cloud%2Fstorage). npm time: major 0 last published 2017-03-14; major 2 first published 2018-09-04; zero publishes since || npm time: ma…'
    source_url: https://registry.npmjs.org/%40google-cloud%2Fstorage
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@google-cloud/storage"
  install_command: "npm install @google-cloud/storage"
  module_formats: ["esm"]
maintainer:
  name: google-wombot
  type: unknown
---

# @google-cloud/storage

## Overview
Cloud Storage Client Library for Node.js.

## When to use
- You are working on a npm project and need: Cloud Storage Client Library for Node.js.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @google-cloud/storage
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
- Latest stable recorded at creation: 9.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @google-cloud/storage version 9.0.0 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/@google-cloud%2fstorage | 2026-12-12 |
| `ev-002` | Demand evidence: 31,624,796 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@google-cloud/storage | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
