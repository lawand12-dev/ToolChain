---
schema_version: "2.0.0"
id: "tech:supabase-ssr"
record_revision: 3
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
  documentation: "https://github.com/supabase/ssr/blob/HEAD/README.md"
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
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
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
  - target_id: "tech:supabase"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Supabase SSR provides a framework-agnostic way to use the Supabase JavaScript library in server-side rendering frameworks."
    status: "verified"
    evidence_ids: ["ev-006"]
  - target_id: "tech:nextjs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Supabase SSR targets SSR frameworks such as Next.js for auth-aware server rendering."
    status: "conditional"
    evidence_ids: ["ev-003"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official supabase/ssr LICENSE file states MIT license terms.", source_url: "https://raw.githubusercontent.com/supabase/ssr/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official supabase/ssr release v0.12.7 confirms version 0.12.7.", source_url: "https://github.com/supabase/ssr/releases/tag/v0.12.7", source_tier: "tier1_official_primary", version_scope: "0.12.7", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official @supabase/ssr package.json manifest at HEAD lists keywords including Next and Next.js for server-side rendering frameworks.", source_url: "https://raw.githubusercontent.com/supabase/ssr/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official supabase/ssr releases page publishes the 0.x release history."
    source_url: "https://github.com/supabase/ssr/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official @supabase/ssr package.json manifest at HEAD lists cookie ^1.0.2 among its runtime dependencies."
    source_url: "https://raw.githubusercontent.com/supabase/ssr/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official supabase/ssr repository hosts the source code for @supabase/ssr."
    source_url: "https://github.com/supabase/ssr"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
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
