---
schema_version: "2.0.0"
id: "tech:daily-co-daily-js"
record_revision: 2
kind: "library"
name: "Daily.js"
aliases: []
summary: "Daily.co JavaScript SDK for WebRTC video calls."
primary_category: "application-engineering"
subcategory: "realtime-communication"
tags: ["open-source"]
external_ids: {npm_package: "@daily-co/daily-js"}
links:
  official_site: "https://github.com/daily-co/daily-js/"
  documentation: null
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-2-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-2-Clause licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 0.95.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.95.0", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2019-05-17"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Daily.co JavaScript SDK for WebRTC video calls."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-2-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:sentry-browser
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @daily-co/daily-js version 0.95.0 under license BSD-2-Clause (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@daily-co%2fdaily-js", "source_tier": "tier2_registry_advisory", "version_scope": "0.95.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 1,468,485 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@daily-co/daily-js", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms @daily-co/daily-js module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40daily-co%2Fdaily-js","source_tier":"tier2_registry_advisory","version_scope":"0.95.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:daily-co-daily-js: maintainer.name, maintainer.type (source: https://registry.npmjs.org/%40daily-co%2Fdaily-js).'
    source_url: https://registry.npmjs.org/%40daily-co%2Fdaily-js
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:sentry-browser for tech:daily-co-daily-js: npm registry dependencies of @daily-co/daily-js@0.95.0: ^8.33.1 (source: https://registry.npmjs.org/%40daily-co%2Fdaily-js).'
    source_url: https://registry.npmjs.org/%40daily-co%2Fdaily-js
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@daily-co/daily-js"
  install_command: "npm install @daily-co/daily-js"
  module_formats: ["esm", "cjs"]
maintainer:
  name: ruthless_daily
  type: unknown
---

# Daily.js

## Overview
Daily.co JavaScript SDK for WebRTC video calls.

## When to use
- You are working on a npm project and need: Daily.co JavaScript SDK for WebRTC video calls.

## When to avoid
- Your license policy cannot accept BSD-2-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @daily-co/daily-js
```

## Configuration and usage
See the upstream documentation at https://github.com/daily-co/daily-js/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 0.95.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @daily-co/daily-js version 0.95.0 under license BSD-2-Clause (accessed 2026-12-12). | registry.npmjs.org/@daily-co%2fdaily-js | 2026-12-12 |
| `ev-002` | Demand evidence: 1,468,485 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@daily-co/daily-js | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
