---
schema_version: "2.0.0"
id: "tech:cloudflare-workers-types"
record_revision: 2
kind: "library"
name: "Cloudflare Workers Types"
aliases: []
summary: "TypeScript typings for Cloudflare Workers."
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["open-source"]
external_ids: {npm_package: "@cloudflare/workers-types", github_repo: "cloudflare/workerd"}
links:
  official_site: null
  documentation: https://blog.cloudflare.com/workerd-open-source-workers-runtime/
  repository: "https://github.com/cloudflare/workerd"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "MIT OR Apache-2.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "MIT OR Apache-2.0 licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 5.20261210.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "5.20261210.1", lts: null, tracked_majors: [{major: "1", status: "current", released_at: "2026-02-05"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: TypeScript typings for Cloudflare Workers."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT OR Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:cloudflare-workers
    relation: works_with
    conditions: "The @cloudflare/workers-types package provides TypeScript typings for the Cloudflare Workers runtime."
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The workers-types package is consumed by the TypeScript compiler to type Cloudflare Workers code."
    status: "verified"
    evidence_ids: ["ev-007"]
  - target_id: "tech:workers-ai"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Worker code calling Workers AI uses the runtime types provided by @cloudflare/workers-types."
    status: "conditional"
    evidence_ids: ["ev-005", "ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official cloudflare/workerd LICENSE file contains Apache License Version 2.0 terms for the workerd repository.", source_url: "https://github.com/cloudflare/workerd/blob/main/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official cloudflare/workerd types directory provides TypeScript type definitions for the Cloudflare Workers runtime.", source_url: "https://github.com/cloudflare/workerd/tree/main/types", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official cloudflare/workerd repository contains the Cloudflare Workers runtime source code."
    source_url: "https://github.com/cloudflare/workerd"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official cloudflare/workerd releases page publishes the workerd and workers-types release history."
    source_url: "https://github.com/cloudflare/workerd/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Cloudflare Workers documentation describes the Workers runtime APIs typed by @cloudflare/workers-types."
    source_url: "https://developers.cloudflare.com/workers/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://registry.npmjs.org/%40cloudflare%2Fworkers-types). npm registry @cloudflare/workers-types@5.20261211.1 (main/types/exports inspected) plus README for cloudflare/workerd descr…'
    source_url: https://registry.npmjs.org/%40cloudflare%2Fworkers-types
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-007"
    claim: "Official TypeScript site presents TypeScript as a typed superset of JavaScript that compiles to JavaScript."
    source_url: "https://www.typescriptlang.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Cloudflare Workers AI documentation describes running AI models on Cloudflare Workers."
    source_url: "https://developers.cloudflare.com/workers-ai/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: cloudflare
  type: company
  url: https://github.com/cloudflare
spec:
  package_ecosystem: npm
  package_name: '@cloudflare/workers-types'
  install_command: npm install @cloudflare/workers-types
  module_formats:
    - d.ts
  runtime_requirements: null
  tree_shakeable: null
  typescript_types: bundled
  zero_dependencies: true
---

# Cloudflare Workers Types

## Overview
TypeScript typings for Cloudflare Workers.

## When to use
- You are working on a npm project and need: TypeScript typings for Cloudflare Workers.

## When to avoid
- Your license policy cannot accept MIT OR Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @cloudflare/workers-types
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
- Latest stable recorded at creation: 5.20261210.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @cloudflare/workers-types version 5.20261210.1 under license MIT OR Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/@cloudflare%2fworkers-types | 2026-12-12 |
| `ev-002` | Demand evidence: 30,122,408 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@cloudflare%2Fworkers-types | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
