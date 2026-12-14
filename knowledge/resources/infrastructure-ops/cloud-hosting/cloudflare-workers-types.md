---
schema_version: "2.0.0"
id: "tech:cloudflare-workers-types"
record_revision: 1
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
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
    status: verified
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @cloudflare/workers-types version 5.20261210.1 under license MIT OR Apache-2.0 (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@cloudflare%2fworkers-types", "source_tier": "tier2_registry_advisory", "version_scope": "5.20261210.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 30,122,408 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@cloudflare%2Fworkers-types", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:cloudflare-workers-types: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/cloudflare/workerd).'
    source_url: https://github.com/cloudflare/workerd
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:cloudflare-workers-types: versions.tracked_majors (source: https://github.com/cloudflare/workerd/releases).'
    source_url: https://github.com/cloudflare/workerd/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:cloudflare-workers for tech:cloudflare-workers-types: npm registry description for @cloudflare/workers-types: "TypeScript typings for Cloudflare Workers" - types for the Cloudflare Workers runtime.…'
    source_url: https://registry.npmjs.org/%40cloudflare%2Fworkers-types
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://registry.npmjs.org/%40cloudflare%2Fworkers-types). npm registry @cloudflare/workers-types@5.20261211.1 (main/types/exports inspected) plus README for cloudflare/workerd descr…'
    source_url: https://registry.npmjs.org/%40cloudflare%2Fworkers-types
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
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
