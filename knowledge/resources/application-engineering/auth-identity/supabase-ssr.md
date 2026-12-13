---
schema_version: "2.0.0"
id: "tech:supabase-ssr"
record_revision: 2
kind: "library"
name: "@supabase/ssr"
aliases: []
summary: "Use the Supabase JavaScript library in popular server-side rendering (SSR) frameworks."
primary_category: "application-engineering"
subcategory: "auth-identity"
tags: ["open-source"]
external_ids: {npm_package: "@supabase/ssr", github_repo: "supabase/ssr"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/supabase/ssr"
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
  note: "Listed on the npm registry at version 0.12.7 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.12.7", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2023-09-06"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Use the Supabase JavaScript library in popular server-side rendering (SSR) frameworks."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:cookie
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @supabase/ssr version 0.12.7 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@supabase%2fssr", "source_tier": "tier2_registry_advisory", "version_scope": "0.12.7", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 11,966,711 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@supabase%2Fssr", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms @supabase/ssr module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40supabase%2Fssr","source_tier":"tier2_registry_advisory","version_scope":"0.12.7","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:supabase-ssr: versions.tracked_majors (source: https://registry.npmjs.org/%40supabase%2Fssr).'
    source_url: https://registry.npmjs.org/%40supabase%2Fssr
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:cookie for tech:supabase-ssr: npm registry dependencies of @supabase/ssr@0.12.7: ^1.0.2 (source: https://registry.npmjs.org/%40supabase%2Fssr).'
    source_url: https://registry.npmjs.org/%40supabase%2Fssr
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:supabase-ssr: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/supabase/ssr).'
    source_url: https://github.com/supabase/ssr
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@supabase/ssr"
  install_command: "npm install @supabase/ssr"
  module_formats: ["esm", "cjs"]
maintainer:
  name: supabase
  type: company
  url: https://github.com/supabase
---

# @supabase/ssr

## Overview
Use the Supabase JavaScript library in popular server-side rendering (SSR) frameworks.

## When to use
- You are working on a npm project and need: Use the Supabase JavaScript library in popular server-side rendering (SSR) frameworks.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @supabase/ssr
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
- Latest stable recorded at creation: 0.12.7 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @supabase/ssr version 0.12.7 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@supabase%2fssr | 2026-12-12 |
| `ev-002` | Demand evidence: 11,966,711 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@supabase%2Fssr | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
