---
schema_version: "2.0.0"
id: "tech:flags"
record_revision: 3
kind: "library"
name: "Flags SDK"
aliases: []
summary: "Vercel Flags SDK for feature flags in Next.js and SvelteKit."
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["open-source"]
external_ids: {npm_package: "flags", github_repo: "vercel/flags"}
links:
  official_site: "https://flags-sdk.dev"
  documentation: "https://flags-sdk.dev/docs"
  repository: "https://github.com/vercel/flags"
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
  note: "Listed on the npm registry at version 4.6.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "4.6.1", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2011-04-04"}, {major: "3", status: "unknown", released_at: "2025-02-20"}, {major: "4", status: "current", released_at: "2025-05-02"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Vercel Flags SDK for feature flags in Next.js and SvelteKit."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:jose
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: "tech:nextjs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Flags SDK integrates with Next.js applications to evaluate feature flags in server and client code."
    status: "conditional"
    evidence_ids: ["ev-003"]
  - target_id: "tech:launchdarkly"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Flags SDK is an open-source feature flag toolkit while LaunchDarkly provides a hosted feature management platform."
    status: "conditional"
    evidence_ids: ["ev-003"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official vercel/flags LICENSE.md contains the license text for flags.", source_url: "https://raw.githubusercontent.com/vercel/flags/HEAD/LICENSE.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official vercel/flags release flags@4.6.1 confirms latest stable flags version 4.6.1.", source_url: "https://github.com/vercel/flags/releases/tag/flags%404.6.1", source_tier: "tier1_official_primary", version_scope: "4.6.1", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official vercel/flags package.json declares the flags package with type and exports entry fields.", source_url: "https://raw.githubusercontent.com/vercel/flags/HEAD/packages/flags/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official vercel/flags repository hosts the flags source code."
    source_url: "https://github.com/vercel/flags"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official vercel/flags packages/flags/package.json declares a dependency on jose ^5.10.0 for flags."
    source_url: "https://raw.githubusercontent.com/vercel/flags/HEAD/packages/flags/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "flags"
  install_command: "npm install flags"
  module_formats: ["esm", "cjs"]
maintainer:
  name: matheuss
  type: unknown
---

# Flags SDK

## Overview
Vercel Flags SDK for feature flags in Next.js and SvelteKit.

## When to use
- You are working on a npm project and need: Vercel Flags SDK for feature flags in Next.js and SvelteKit.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install flags
```

## Configuration and usage
See the upstream documentation at https://flags-sdk.dev; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 4.6.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists flags version 4.6.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/flags | 2026-12-12 |
| `ev-002` | Demand evidence: 1,812,510 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/flags | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
