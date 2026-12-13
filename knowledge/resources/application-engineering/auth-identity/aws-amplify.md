---
schema_version: "2.0.0"
id: "tech:aws-amplify"
record_revision: 2
kind: "library"
name: "Aws Amplify"
aliases: []
summary: "AWS Amplify JS library for cloud-backed applications."
primary_category: "application-engineering"
subcategory: "auth-identity"
tags: ["open-source"]
external_ids: {npm_package: "aws-amplify", github_repo: "aws-amplify/amplify-js"}
links:
  official_site: "https://docs.amplify.aws/"
  documentation: https://docs.amplify.aws/lib/q/platform/js
  repository: "https://github.com/aws-amplify/amplify-js"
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
  note: "Listed on the npm registry at version 6.22.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "6.22.2", lts: null, tracked_majors: [{"major": "6", "status": "current", "released_at": "2023-10-28"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: AWS Amplify JS library for cloud-backed applications."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:tslib
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists aws-amplify version 6.22.2 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/aws-amplify", "source_tier": "tier2_registry_advisory", "version_scope": "6.22.2", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 2,965,475 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/aws-amplify", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "Tracked majors (6) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://registry.npmjs.org/aws-amplify", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-004","claim":"npm registry confirms aws-amplify module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/aws-amplify","source_tier":"tier2_registry_advisory","version_scope":"6.22.2","observed_at":"2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:aws-amplify: maintainer.name, maintainer.type (source: https://registry.npmjs.org/aws-amplify).'
    source_url: https://registry.npmjs.org/aws-amplify
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:tslib for tech:aws-amplify: npm registry dependencies of aws-amplify@6.22.2: ^2.5.0 (source: https://registry.npmjs.org/aws-amplify).'
    source_url: https://registry.npmjs.org/aws-amplify
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: registry draft applied to tech:aws-amplify: links.documentation (source: https://github.com/aws-amplify/amplify-js).'
    source_url: https://github.com/aws-amplify/amplify-js
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "aws-amplify"
  install_command: "npm install aws-amplify"
  module_formats: ["esm", "cjs"]
maintainer:
  name: amzn-oss
  type: unknown
---

# Aws Amplify

## Overview
AWS Amplify JS library for cloud-backed applications.

## When to use
- You are working on a npm project and need: AWS Amplify JS library for cloud-backed applications.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install aws-amplify
```

## Configuration and usage
See the upstream documentation at https://docs.amplify.aws/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 6.22.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists aws-amplify version 6.22.2 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/aws-amplify | 2026-12-12 |
| `ev-002` | Demand evidence: 2,965,475 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/aws-amplify | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
