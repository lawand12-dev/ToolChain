---
schema_version: "2.0.0"
id: "tech:aws-sdk-s3-request-presigner"
record_revision: 2
kind: "library"
name: "@aws-sdk/s3-request-presigner"
aliases: []
summary: "[![NPM version](https://img.shields.io/npm/v/@aws-sdk/s3-request-presigner/latest.svg)](https://www.npmjs.com/package/@aws-sdk/s3-request-presigner) [![NPM."
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["open-source"]
external_ids: {npm_package: "@aws-sdk/s3-request-presigner", github_repo: "aws/aws-sdk-js-v3"}
links:
  official_site: null
  documentation: https://github.com/aws/aws-sdk-js-v3/tree/main/packages/s3-request-presigner
  repository: https://github.com/aws/aws-sdk-js-v3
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
  note: "Listed on the npm registry at version 3.1189.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "3.1189.0", lts: null, tracked_majors: [{"major": "3", "status": "current", "released_at": "2020-12-15"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: [![NPM version](https://img.shields.io/npm/v/@aws-sdk/s3-request-presigner/latest.svg)](https://www.npmjs.com/package/@aws-sdk/s3-request-presigner) [![NPM."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:aws-sdk-client-s3", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "The package README shows generating a presigned URL from an S3Client and command imported from @aws-sdk/client-s3.", "status": "verified", "evidence_ids": ["ev-004"]}
  - {"target_id": "tech:amazon-s3", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "The package provides a signature V4 presigner that generates signed URLs for S3 operations.", "status": "verified", "evidence_ids": ["ev-004"]}
  - target_id: tech:tslib
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @aws-sdk/s3-request-presigner version 3.1189.0 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@aws-sdk%2fs3-request-presigner", "source_tier": "tier2_registry_advisory", "version_scope": "3.1189.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 41,309,563 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@aws-sdk/s3-request-presigner", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "Tracked majors (3) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://registry.npmjs.org/%40aws-sdk%2Fs3-request-presigner", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "works_with tie to tech:aws-sdk-client-s3 documented: The package README shows generating a presigned URL from an S3Client and command imported from @aws-sdk/client-s3.", "source_url": "https://www.npmjs.com/package/@aws-sdk/s3-request-presigner", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-005","claim":"npm registry confirms @aws-sdk/s3-request-presigner module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40aws-sdk%2Fs3-request-presigner","source_tier":"tier2_registry_advisory","version_scope":"3.1189.0","observed_at":"2026-12-12"}
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:aws-sdk-s3-request-presigner: maintainer.name, maintainer.type, links.documentation (source: https://registry.npmjs.org/%40aws-sdk%2Fs3-request-presigner).'
    source_url: https://registry.npmjs.org/%40aws-sdk%2Fs3-request-presigner
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: registry draft applied to tech:aws-sdk-s3-request-presigner: links.repository (source: https://github.com/aws/aws-sdk-js-v3).'
    source_url: https://github.com/aws/aws-sdk-js-v3
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:tslib for tech:aws-sdk-s3-request-presigner: npm registry dependencies of @aws-sdk/s3-request-presigner@3.1189.0: ^2.6.2 (source: https://registry.npmjs.org/%40aws-sdk%2Fs3-request-presigner).'
    source_url: https://registry.npmjs.org/%40aws-sdk%2Fs3-request-presigner
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@aws-sdk/s3-request-presigner"
  install_command: "npm install @aws-sdk/s3-request-presigner"
  module_formats: ["esm", "cjs"]
maintainer:
  name: amzn-oss
  type: unknown
---

# @aws-sdk/s3-request-presigner

## Overview
[![NPM version](https://img.shields.io/npm/v/@aws-sdk/s3-request-presigner/latest.svg)](https://www.npmjs.com/package/@aws-sdk/s3-request-presigner) [![NPM.

## When to use
- You are working on a npm project and need: [![NPM version](https://img.shields.io/npm/v/@aws-sdk/s3-request-presigner/latest.svg)](https://www.npmjs.com/package/@aws-sdk/s3-request-presigner) [![NPM.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @aws-sdk/s3-request-presigner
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
- Latest stable recorded at creation: 3.1189.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @aws-sdk/s3-request-presigner version 3.1189.0 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/@aws-sdk%2fs3-request-presigner | 2026-12-12 |
| `ev-002` | Demand evidence: 41,309,563 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@aws-sdk/s3-request-presigner | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
