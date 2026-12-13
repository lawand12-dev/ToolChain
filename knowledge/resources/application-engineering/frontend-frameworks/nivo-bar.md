---
schema_version: "2.0.0"
id: "tech:nivo-bar"
record_revision: 2
kind: "library"
name: "Nivo Bar"
aliases: []
summary: "Nivo bar chart components for React data visualization."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "@nivo/bar", github_repo: "plouc/nivo"}
links:
  official_site: null
  documentation: null
  repository: https://github.com/plouc/nivo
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
  note: "Listed on the npm registry at version 0.99.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.99.0", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2017-12-05"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Nivo bar chart components for React data visualization."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:nivo-core
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:react-spring-web
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:lodash
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @nivo/bar version 0.99.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@nivo%2fbar", "source_tier": "tier2_registry_advisory", "version_scope": "0.99.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 1,410,511 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@nivo/bar", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms @nivo/bar module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40nivo%2Fbar","source_tier":"tier2_registry_advisory","version_scope":"0.99.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:nivo-bar: maintainer.name, maintainer.type (source: https://registry.npmjs.org/%40nivo%2Fbar).'
    source_url: https://registry.npmjs.org/%40nivo%2Fbar
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:nivo-bar: links.repository (source: https://github.com/plouc/nivo).'
    source_url: https://github.com/plouc/nivo
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:nivo-core for tech:nivo-bar: npm registry dependencies of @nivo/bar@0.99.0: 0.99.0 (source: https://registry.npmjs.org/%40nivo%2Fbar).'
    source_url: https://registry.npmjs.org/%40nivo%2Fbar
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:react-spring-web for tech:nivo-bar: npm registry dependencies of @nivo/bar@0.99.0: 9.4.5 || ^9.7.2 || ^10.0 (source: https://registry.npmjs.org/%40nivo%2Fbar).'
    source_url: https://registry.npmjs.org/%40nivo%2Fbar
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:lodash for tech:nivo-bar: npm registry dependencies of @nivo/bar@0.99.0: ^4.17.21 (source: https://registry.npmjs.org/%40nivo%2Fbar).'
    source_url: https://registry.npmjs.org/%40nivo%2Fbar
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@nivo/bar"
  install_command: "npm install @nivo/bar"
  module_formats: ["esm", "cjs"]
maintainer:
  name: plouc
  type: unknown
---

# Nivo Bar

## Overview
Nivo bar chart components for React data visualization.

## When to use
- You are working on a npm project and need: Nivo bar chart components for React data visualization.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @nivo/bar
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
- Latest stable recorded at creation: 0.99.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @nivo/bar version 0.99.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@nivo%2fbar | 2026-12-12 |
| `ev-002` | Demand evidence: 1,410,511 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@nivo/bar | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
