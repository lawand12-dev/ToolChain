---
schema_version: "2.0.0"
id: "tech:aws-amplify-ui-react"
record_revision: 3
kind: "library"
name: "UI React"
aliases: []
summary: "AWS Amplify UI React components for authentication screens."
primary_category: "application-engineering"
subcategory: "auth-identity"
tags: ["open-source"]
external_ids: {npm_package: "@aws-amplify/ui-react", github_repo: "aws-amplify/amplify-ui"}
links:
  official_site: null
  documentation: https://ui.docs.amplify.aws
  repository: "https://github.com/aws-amplify/amplify-ui"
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
  note: "Listed on the npm registry at version 6.15.8 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "6.15.8", lts: null, tracked_majors: [{"major": "6", "status": "current", "released_at": "2023-11-14"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: AWS Amplify UI React components for authentication screens."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:lodash
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:tslib
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: "tech:react"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "The @aws-amplify/ui-react package.json lists react as a peer dependency."
    status: "verified"
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official aws-amplify/amplify-ui LICENSE file contains the Apache License Version 2.0 text.", source_url: "https://raw.githubusercontent.com/aws-amplify/amplify-ui/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official aws-amplify/amplify-ui release @aws-amplify/ui-react@6.15.8 is the @aws-amplify/ui-react 6.15.8 release recorded for this package.", source_url: "https://github.com/aws-amplify/amplify-ui/releases/tag/%40aws-amplify%2Fui-react%406.15.8", source_tier: "tier1_official_primary", version_scope: "6.15.8", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official aws-amplify/amplify-ui releases page lists the 6.x release history for this package.", source_url: "https://github.com/aws-amplify/amplify-ui/releases", source_tier: "tier1_official_primary", version_scope: "6.x", observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official packages/react/package.json at tag @aws-amplify/ui-react@6.15.8 sets name @aws-amplify/ui-react, version 6.15.8, license Apache-2.0, main dist/index.js and module dist/esm/index.mjs.", source_url: "https://raw.githubusercontent.com/aws-amplify/amplify-ui/%40aws-amplify%2Fui-react%406.15.8/packages/react/package.json", source_tier: "tier1_official_primary", version_scope: "6.15.8", observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official Amplify UI README introduces Amplify UI, the AWS Amplify user-interface library."
    source_url: "https://raw.githubusercontent.com/aws-amplify/amplify-ui/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official packages/react/package.json at tag @aws-amplify/ui-react@6.15.8 lists lodash 4.18.1 as a dependency."
    source_url: "https://raw.githubusercontent.com/aws-amplify/amplify-ui/%40aws-amplify%2Fui-react%406.15.8/packages/react/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "6.15.8"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official packages/react/package.json at tag @aws-amplify/ui-react@6.15.8 lists tslib ^2.5.2 as a dependency."
    source_url: "https://raw.githubusercontent.com/aws-amplify/amplify-ui/%40aws-amplify%2Fui-react%406.15.8/packages/react/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "6.15.8"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Amplify UI documentation is published at ui.docs.amplify.aws."
    source_url: "https://ui.docs.amplify.aws"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official packages/react/package.json at tag @aws-amplify/ui-react@6.15.8 lists react and react-dom as peer dependencies."
    source_url: "https://raw.githubusercontent.com/aws-amplify/amplify-ui/%40aws-amplify%2Fui-react%406.15.8/packages/react/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "6.15.8"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@aws-amplify/ui-react"
  install_command: "npm install @aws-amplify/ui-react"
  module_formats: ["esm", "cjs"]
maintainer:
  name: amzn-oss
  type: unknown
---

# UI React

## Overview
AWS Amplify UI React components for authentication screens.

## When to use
- You are working on a npm project and need: AWS Amplify UI React components for authentication screens.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @aws-amplify/ui-react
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
- Latest stable recorded at creation: 6.15.8 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @aws-amplify/ui-react version 6.15.8 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/@aws-amplify%2fui-react | 2026-12-12 |
| `ev-002` | Demand evidence: 656,568 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@aws-amplify/ui-react | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
