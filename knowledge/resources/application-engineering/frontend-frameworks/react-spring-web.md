---
schema_version: "2.0.0"
id: "tech:react-spring-web"
record_revision: 2
kind: "library"
name: "Web"
aliases: []
summary: "Spring physics animation for React web applications."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "@react-spring/web", github_repo: "pmndrs/react-spring"}
links:
  official_site: null
  documentation: https://github.com/pmndrs/react-spring#readme
  repository: null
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
  note: "Listed on the npm registry at version 10.1.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "10.1.2", lts: null, tracked_majors: [{major: "9", status: "unknown", released_at: "2021-03-23"}, {major: "10", status: "current", released_at: "2025-05-14"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Spring physics animation for React web applications."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:react-spring-core
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @react-spring/web version 10.1.2 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@react-spring%2fweb", "source_tier": "tier2_registry_advisory", "version_scope": "10.1.2", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 7,328,355 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@react-spring/web", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms @react-spring/web module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40react-spring%2Fweb","source_tier":"tier2_registry_advisory","version_scope":"10.1.2","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:react-spring-web: maintainer.name, maintainer.type, links.documentation (source: https://registry.npmjs.org/%40react-spring%2Fweb).'
    source_url: https://registry.npmjs.org/%40react-spring%2Fweb
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:react-spring-core for tech:react-spring-web: npm registry dependencies of @react-spring/web@10.1.2: ~10.1.2 (source: https://registry.npmjs.org/%40react-spring%2Fweb).'
    source_url: https://registry.npmjs.org/%40react-spring%2Fweb
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@react-spring/web"
  install_command: "npm install @react-spring/web"
  module_formats: ["esm", "cjs"]
maintainer:
  name: tdfka_rick
  type: unknown
---

# Web

## Overview
Spring physics animation for React web applications.

## When to use
- You are working on a npm project and need: Spring physics animation for React web applications.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @react-spring/web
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
- Latest stable recorded at creation: 10.1.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @react-spring/web version 10.1.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@react-spring%2fweb | 2026-12-12 |
| `ev-002` | Demand evidence: 7,328,355 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@react-spring/web | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
