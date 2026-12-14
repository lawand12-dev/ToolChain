---
schema_version: "2.0.0"
id: "tech:swc-cli"
record_revision: 1
kind: "runtime_toolchain"
name: "@swc/cli"
aliases: []
summary: '@swc/cli is a command line interface for swc, one of the various npm packages for the SWC project listed in the @swc/pkgs repository.'
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source"]
external_ids: {npm_package: "@swc/cli", github_repo: "swc-project/pkgs"}
links:
  official_site: null
  documentation: null
  repository: https://github.com/swc-project/pkgs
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
  note: "Listed on the npm registry at version 0.8.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.8.2", lts: null, tracked_majors: []}
fit:
  use_when:
    - statement: "You are working on a npm project and need: CLI for the swc project."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:commander
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:minimatch
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:semver
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:write-file-atomic
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @swc/cli version 0.8.2 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@swc%2fcli", "source_tier": "tier2_registry_advisory", "version_scope": "0.8.2", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 8,890,336 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@swc%2Fcli", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:swc-cli: links.repository (source: https://github.com/swc-project/pkgs).'
    source_url: https://github.com/swc-project/pkgs
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:commander for tech:swc-cli: npm registry dependencies of @swc/cli@0.8.2: commander ^8.3.0 (source: https://registry.npmjs.org/%40swc%2Fcli).'
    source_url: https://registry.npmjs.org/%40swc%2Fcli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:minimatch for tech:swc-cli: npm registry dependencies of @swc/cli@0.8.2: minimatch ^9.0.3 (source: https://registry.npmjs.org/%40swc%2Fcli).'
    source_url: https://registry.npmjs.org/%40swc%2Fcli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:semver for tech:swc-cli: npm registry dependencies of @swc/cli@0.8.2: semver ^7.3.8 (source: https://registry.npmjs.org/%40swc%2Fcli).'
    source_url: https://registry.npmjs.org/%40swc%2Fcli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:write-file-atomic for tech:swc-cli: npm registry dependencies of @swc/cli@0.8.2: write-file-atomic ^7.0.1 (source: https://registry.npmjs.org/%40swc%2Fcli).'
    source_url: https://registry.npmjs.org/%40swc%2Fcli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/swc-project/pkgs). README for swc-project/pkgs describes “CLI for the swc project.”; install tokens seen: npm.'
    source_url: https://github.com/swc-project/pkgs
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-009
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/swc-project/pkgs). README: ''Various npm packages for the SWC project.'' ''- @swc/cli: A command line interface for swc.'''
    source_url: https://github.com/swc-project/pkgs
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: swc-project
  type: company
  url: https://github.com/swc-project
spec:
  role: compiler
  target_languages:
    - JavaScript
    - TypeScript
    - JSX
    - TSX
  install_methods:
    - npm
  lockfile_formats: []
  supported_specs:
    - SWC transpilation and compilation CLI
  native_targets:
    - node
---

# @swc/cli

## Overview
CLI for the swc project.

## When to use
- You are working on a npm project and need: CLI for the swc project.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @swc/cli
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
- Latest stable recorded at creation: 0.8.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @swc/cli version 0.8.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@swc%2fcli | 2026-12-12 |
| `ev-002` | Demand evidence: 8,890,336 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@swc%2Fcli | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
