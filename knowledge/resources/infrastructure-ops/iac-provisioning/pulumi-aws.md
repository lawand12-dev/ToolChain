---
schema_version: "2.0.0"
id: "tech:pulumi-aws"
record_revision: 2
kind: "library"
name: "@pulumi/aws"
aliases: []
summary: "A Pulumi package for creating and managing Amazon Web Services (AWS) cloud resources."
primary_category: "infrastructure-ops"
subcategory: "iac-provisioning"
tags: ["open-source"]
external_ids: {npm_package: "@pulumi/aws", github_repo: "pulumi/pulumi-aws"}
links:
  official_site: "https://pulumi.io"
  documentation: "https://www.pulumi.com/docs/clouds/aws/"
  repository: "https://github.com/pulumi/pulumi-aws"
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
  note: "Listed on the npm registry at version 7.56.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"7.56.0","lts":null,"tracked_majors":[{"major":"4","status":"eol","released_at":"2021-06-15"},{"major":"5","status":"eol","released_at":"2022-03-23","snapshot_path":"knowledge/versions/tech-pulumi-aws/5.md","migration_url":"https://registry.npmjs.org/%40pulumi%2Faws"},{"major":"6","status":"unknown","released_at":"2023-08-28"},{"major":"7","status":"current","released_at":"2025-07-18"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: A Pulumi package for creating and managing Amazon Web Services (AWS) cloud resources."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:aws", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "The @pulumi/aws package provides a strongly-typed means to create cloud applications that create and interact closely with AWS resources.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:pulumi", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "The AWS resource provider for Pulumi lets you use AWS resources in Pulumi cloud programs after installing the Pulumi CLI.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:terraform", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both provision AWS resources as code, with @pulumi/aws creating AWS resources in Pulumi programs.", "status": "verified", "evidence_ids": ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official pulumi/pulumi-aws LICENSE file is the Apache-2.0 license text for @pulumi/aws.", source_url: "https://github.com/pulumi/pulumi-aws/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official pulumi/pulumi-aws release tag v7.56.0 confirms version 7.56.0 of @pulumi/aws.", source_url: "https://github.com/pulumi/pulumi-aws/releases/tag/v7.56.0", source_tier: "tier1_official_primary", version_scope: "7.56.0", observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "integrates_with tie to tech:aws documented: The @pulumi/aws package provides a strongly-typed means to create cloud applications that create and interact closely with AWS resources.", "source_url": "https://github.com/pulumi/pulumi-aws", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official repository README titles pulumi-aws as the Amazon Web Services (AWS) provider for Pulumi."
    source_url: "https://github.com/pulumi/pulumi-aws/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Node.js SDK manifest at tag v7.56.0 declares @pulumi/aws under the Apache-2.0 license."
    source_url: "https://github.com/pulumi/pulumi-aws/blob/v7.56.0/sdk/nodejs/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "7.56.0"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Node.js SDK manifest at tag v7.56.0 lists @pulumi/pulumi among the dependencies of @pulumi/aws."
    source_url: "https://github.com/pulumi/pulumi-aws/blob/v7.56.0/sdk/nodejs/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "7.56.0"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Pulumi documentation provides an AWS cloud page for using Pulumi with AWS resources."
    source_url: "https://www.pulumi.com/docs/clouds/aws/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: pulumi
  type: company
  url: https://github.com/pulumi
spec:
  package_ecosystem: npm
  package_name: '@pulumi/aws'
  install_command: npm install @pulumi/aws
  module_formats:
    - cjs
  runtime_requirements: Node.js with @pulumi/pulumi
  tree_shakeable: null
  typescript_types: bundled
  zero_dependencies: false
---

# @pulumi/aws

## Overview
A Pulumi package for creating and managing Amazon Web Services (AWS) cloud resources.

## When to use
- You are working on a npm project and need: A Pulumi package for creating and managing Amazon Web Services (AWS) cloud resources.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @pulumi/aws
```

## Configuration and usage
See the upstream documentation at https://pulumi.io; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 7.56.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @pulumi/aws version 7.56.0 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/@pulumi%2faws | 2026-12-12 |
| `ev-002` | Demand evidence: 3,874,547 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@pulumi%2Faws | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
