---
schema_version: "2.0.0"
id: "tech:vitejs-plugin-react"
record_revision: 1
kind: "runtime_toolchain"
name: "Vite React Plugin"
aliases: []
summary: "The default Vite plugin for React projects."
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source"]
external_ids: {npm_package: "@vitejs/plugin-react", github_repo: "vitejs/vite-plugin-react"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/vitejs/vite-plugin-react"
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
  note: "Listed on the npm registry at version 6.3.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "6.3.1", lts: null, tracked_majors: []}
fit:
  use_when:
    - statement: "You are working on a npm project and need: The default Vite plugin for React projects."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:vite
    relation: requires
    status: verified
    evidence_ids: ["ev-004"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @vitejs/plugin-react version 6.3.1 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@vitejs%2fplugin-react", "source_tier": "tier2_registry_advisory", "version_scope": "6.3.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 154,811,030 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@vitejs%2Fplugin-react", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:vitejs-plugin-react: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/vitejs/vite-plugin-react).'
    source_url: https://github.com/vitejs/vite-plugin-react
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:vite for tech:vitejs-plugin-react: npm registry peerDependencies of @vitejs/plugin-react@6.3.1: vite@^8.0.0 (source: https://registry.npmjs.org/%40vitejs%2Fplugin-react).'
    source_url: https://registry.npmjs.org/%40vitejs%2Fplugin-react
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-005
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/vitejs/vite-plugin-react). README for vitejs/vite-plugin-react describes “The default Vite plugin for React projects.”; install tokens seen: npm.'
    source_url: https://github.com/vitejs/vite-plugin-react
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: vitejs
  type: company
  url: https://github.com/vitejs
spec:
  role: bundler
  target_languages:
    - JavaScript
    - TypeScript
    - JSX
  install_methods:
    - npm
  lockfile_formats: []
  supported_specs:
    - Vite plugin API
    - React Fast Refresh integration
  native_targets:
    - node
    - web
---

# Vite React Plugin

## Overview
The default Vite plugin for React projects.

## When to use
- You are working on a npm project and need: The default Vite plugin for React projects.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @vitejs/plugin-react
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
- Latest stable recorded at creation: 6.3.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @vitejs/plugin-react version 6.3.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@vitejs%2fplugin-react | 2026-12-12 |
| `ev-002` | Demand evidence: 154,811,030 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@vitejs%2Fplugin-react | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
