---
schema_version: "2.0.0"
id: "tech:sentry-nextjs"
record_revision: 2
kind: "library"
name: "Nextjs"
aliases: []
summary: "Sentry Next.js SDK for full-stack monitoring."
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["open-source"]
external_ids: {npm_package: "@sentry/nextjs", github_repo: "getsentry/sentry-javascript"}
links:
  official_site: "https://github.com/getsentry/sentry-javascript/tree/master/packages/nextjs"
  documentation: null
  repository: "https://github.com/getsentry/sentry-javascript"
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
  note: "Listed on the npm registry at version 11.27.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "11.27.0", lts: null, tracked_majors: []}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Sentry Next.js SDK for full-stack monitoring."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships: []
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @sentry/nextjs version 11.27.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@sentry%2fnextjs", "source_tier": "tier2_registry_advisory", "version_scope": "11.27.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 17,560,711 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@sentry/nextjs", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms @sentry/nextjs module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40sentry%2Fnextjs","source_tier":"tier2_registry_advisory","version_scope":"11.27.0","observed_at":"2026-12-12"}
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@sentry/nextjs"
  install_command: "npm install @sentry/nextjs"
  module_formats: ["esm", "cjs"]
---

# Nextjs

## Overview
Sentry Next.js SDK for full-stack monitoring.

## When to use
- You are working on a npm project and need: Sentry Next.js SDK for full-stack monitoring.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @sentry/nextjs
```

## Configuration and usage
See the upstream documentation at https://github.com/getsentry/sentry-javascript/tree/master/packages/nextjs; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 11.27.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @sentry/nextjs version 11.27.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@sentry%2fnextjs | 2026-12-12 |
| `ev-002` | Demand evidence: 17,560,711 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@sentry/nextjs | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
