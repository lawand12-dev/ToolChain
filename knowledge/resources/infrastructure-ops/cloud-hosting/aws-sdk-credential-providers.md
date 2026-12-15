---
schema_version: "2.0.0"
id: "tech:aws-sdk-credential-providers"
record_revision: 3
kind: "library"
name: "@aws-sdk/credential-providers"
aliases: []
summary: "A collection of credential providers, without requiring service clients like STS, Cognito."
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["open-source"]
external_ids: {npm_package: "@aws-sdk/credential-providers", github_repo: "aws/aws-sdk-js-v3"}
links:
  official_site: null
  documentation: https://github.com/aws/aws-sdk-js-v3/tree/main/packages/credential-providers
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
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "3.1189.0", lts: null, tracked_majors: [{"major": "3", "status": "current", "released_at": "2021-08-19"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: A collection of credential providers, without requiring service clients like STS, Cognito."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:aws", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "The credential-providers package supplies AWS credentials such as temporary STS credentials and ini profiles for use by AWS SDK service clients.", "status": "verified", "evidence_ids": ["ev-004"]}
  - {target_id: "tech:amazon-s3", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "Credentials from @aws-sdk/credential-providers authenticate AWS SDK service clients such as the S3 client.", status: "conditional", evidence_ids: ["ev-006"]}
  - target_id: tech:tslib
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official aws/aws-sdk-js-v3 LICENSE file states Apache License Version 2.0 terms for the AWS SDK for JavaScript v3 packages.", source_url: "https://raw.githubusercontent.com/aws/aws-sdk-js-v3/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official aws/aws-sdk-js-v3 release v3.1189.0 confirms @aws-sdk/credential-providers version 3.1189.0.", source_url: "https://github.com/aws/aws-sdk-js-v3/releases/tag/v3.1189.0", source_tier: "tier1_official_primary", version_scope: "3.1189.0", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official aws/aws-sdk-js-v3 repository presents @aws-sdk/credential-providers: credential providers for AWS SDK service clients.", source_url: "https://github.com/aws/aws-sdk-js-v3", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-004", "claim": "integrates_with tie to tech:aws documented: The credential-providers package supplies AWS credentials such as temporary STS credentials and ini profiles for use by AWS SDK service clients.", "source_url": "https://github.com/aws/aws-sdk-js-v3/tree/main/packages/credential-providers", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-005", claim: "Official @aws-sdk/credential-providers documentation describes credential providers for AWS SDK service clients.", source_url: "https://github.com/aws/aws-sdk-js-v3/tree/main/packages/credential-providers", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-006"
    claim: "Official aws/aws-sdk-js-v3 repository is the canonical source repository for @aws-sdk/credential-providers."
    source_url: "https://github.com/aws/aws-sdk-js-v3"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official @aws-sdk/credential-providers documentation is published for the @aws-sdk/credential-providers project."
    source_url: "https://github.com/aws/aws-sdk-js-v3/tree/main/packages/credential-providers"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official credential-providers package in aws-sdk-js-v3 supplies credentials such as temporary STS credentials for AWS SDK service clients."
    source_url: "https://github.com/aws/aws-sdk-js-v3/tree/main/packages/credential-providers"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@aws-sdk/credential-providers"
  install_command: "npm install @aws-sdk/credential-providers"
  module_formats: ["esm", "cjs"]
maintainer:
  name: amzn-oss
  type: unknown
---

# @aws-sdk/credential-providers

## Overview
A collection of credential providers, without requiring service clients like STS, Cognito.

## When to use
- You are working on a npm project and need: A collection of credential providers, without requiring service clients like STS, Cognito.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @aws-sdk/credential-providers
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
| `ev-001` | npm registry lists @aws-sdk/credential-providers version 3.1189.0 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/@aws-sdk%2fcredential-providers | 2026-12-12 |
| `ev-002` | Demand evidence: 32,517,764 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@aws-sdk/credential-providers | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
