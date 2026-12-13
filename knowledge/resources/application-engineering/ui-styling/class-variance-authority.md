---
schema_version: "2.0.0"
id: "tech:class-variance-authority"
record_revision: 2
kind: "library"
name: "class-variance-authority"
aliases: []
summary: "Build type-safe, variant-driven CSS class compositions for component APIs."
primary_category: "application-engineering"
subcategory: "ui-styling"
tags: [open-source]
external_ids: {npm_package: "class-variance-authority", github_repo: "joe-bell/cva"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/joe-bell/cva"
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
  note: "Listed on the npm registry at version 0.7.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.7.1", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2022-01-26"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Build type-safe, variant-driven CSS class compositions for component APIs."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:tailwindcss", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "The CVA installation guide includes a Tailwind CSS section for configuring Tailwind IntelliSense and handling style conflicts with variant classes.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:tailwind-merge", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "The CVA guide shows resolving style conflicts by wrapping cva variants output with tailwind-merge's twMerge.", "status": "verified", "evidence_ids": ["ev-003"]}
  - target_id: tech:clsx
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists class-variance-authority version 0.7.1 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/class-variance-authority", "source_tier": "tier2_registry_advisory", "version_scope": "0.7.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 91,214,938 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/class-variance-authority", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "works_with tie to tech:tailwindcss documented: The CVA installation guide includes a Tailwind CSS section for configuring Tailwind IntelliSense and handling style conflicts with variant classes.", "source_url": "https://cva.style/getting-started/installation/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-004","claim":"npm registry confirms class-variance-authority module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/class-variance-authority","source_tier":"tier2_registry_advisory","version_scope":"0.7.1","observed_at":"2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:class-variance-authority: maintainer.name, maintainer.type (source: https://registry.npmjs.org/class-variance-authority).'
    source_url: https://registry.npmjs.org/class-variance-authority
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:clsx for tech:class-variance-authority: npm registry dependencies of class-variance-authority@0.7.1: ^2.1.1 (source: https://registry.npmjs.org/class-variance-authority).'
    source_url: https://registry.npmjs.org/class-variance-authority
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "class-variance-authority"
  install_command: "npm install class-variance-authority"
  module_formats: ["esm", "cjs"]
maintainer:
  name: joebell93
  type: unknown
---

# class-variance-authority

## Overview
Build type-safe, variant-driven CSS class compositions for component APIs.

## When to use
- You are working on a npm project and need: Build type-safe, variant-driven CSS class compositions for component APIs.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install class-variance-authority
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
- Latest stable recorded at creation: 0.7.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists class-variance-authority version 0.7.1 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/class-variance-authority | 2026-12-12 |
| `ev-002` | Demand evidence: 91,214,938 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/class-variance-authority | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
