---
schema_version: "2.0.0"
id: "tech:mixpanel-browser"
record_revision: 2
kind: "library"
name: "Mixpanel Browser"
aliases: []
summary: "Mixpanel Browser SDK capturing product analytics events."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {npm_package: "mixpanel-browser", github_repo: "mixpanel/mixpanel-js"}
links:
  official_site: null
  documentation: https://mixpanel.com/help/reference/javascript
  repository: "https://github.com/mixpanel/mixpanel-js"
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
  note: "Listed on the npm registry at version 2.87.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "2.87.0", lts: null, tracked_majors: [{major: "2", status: "current", released_at: "2015-10-02"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Mixpanel Browser SDK capturing product analytics events."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:mixpanel
    relation: works_with
    status: conditional
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists mixpanel-browser version 2.87.0 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/mixpanel-browser", "source_tier": "tier2_registry_advisory", "version_scope": "2.87.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 4,384,901 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/mixpanel-browser", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms mixpanel-browser module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/mixpanel-browser","source_tier":"tier2_registry_advisory","version_scope":"2.87.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:mixpanel-browser: maintainer.name, maintainer.type (source: https://registry.npmjs.org/mixpanel-browser).'
    source_url: https://registry.npmjs.org/mixpanel-browser
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:mixpanel-browser: links.documentation (source: https://github.com/mixpanel/mixpanel-js).'
    source_url: https://github.com/mixpanel/mixpanel-js
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:mixpanel for tech:mixpanel-browser: README: ''The Mixpanel JavaScript Library is a set of methods attached to a global `mixpanel` object intended to be used by websites wishing to send data to Mixpanel…'
    source_url: https://raw.githubusercontent.com/mixpanel/mixpanel-js/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "mixpanel-browser"
  install_command: "npm install mixpanel-browser"
  module_formats: ["esm", "cjs"]
maintainer:
  name: mixpanel-dev
  type: unknown
---

# Mixpanel Browser

## Overview
Mixpanel Browser SDK capturing product analytics events.

## When to use
- You are working on a npm project and need: Mixpanel Browser SDK capturing product analytics events.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install mixpanel-browser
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
- Latest stable recorded at creation: 2.87.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists mixpanel-browser version 2.87.0 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/mixpanel-browser | 2026-12-12 |
| `ev-002` | Demand evidence: 4,384,901 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/mixpanel-browser | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
