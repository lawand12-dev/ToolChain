---
schema_version: "2.0.0"
id: "tech:amplitude-analytics-node"
record_revision: 2
kind: "library"
name: "Analytics Node"
aliases: []
summary: "Amplitude Analytics Node SDK for server events."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {npm_package: "@amplitude/analytics-node", github_repo: "amplitude/Amplitude-TypeScript"}
links:
  official_site: null
  documentation: https://github.com/amplitude/Amplitude-TypeScript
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
  note: "Listed on the npm registry at version 1.6.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.6.3", lts: null, tracked_majors: [{"major": "1", "status": "current", "released_at": "2022-12-10"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Amplitude Analytics Node SDK for server events."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:tslib
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @amplitude/analytics-node version 1.6.3 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@amplitude%2fanalytics-node", "source_tier": "tier2_registry_advisory", "version_scope": "1.6.3", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 1,855,372 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@amplitude/analytics-node", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "Tracked majors (1) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://registry.npmjs.org/%40amplitude%2Fanalytics-node", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-004","claim":"npm registry confirms @amplitude/analytics-node module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40amplitude%2Fanalytics-node","source_tier":"tier2_registry_advisory","version_scope":"1.6.3","observed_at":"2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:amplitude-analytics-node: maintainer.name, maintainer.type, links.documentation (source: https://registry.npmjs.org/%40amplitude%2Fanalytics-node).'
    source_url: https://registry.npmjs.org/%40amplitude%2Fanalytics-node
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:tslib for tech:amplitude-analytics-node: npm registry dependencies of @amplitude/analytics-node@1.6.3: ^2.4.1 (source: https://registry.npmjs.org/%40amplitude%2Fanalytics-node).'
    source_url: https://registry.npmjs.org/%40amplitude%2Fanalytics-node
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@amplitude/analytics-node"
  install_command: "npm install @amplitude/analytics-node"
  module_formats: ["esm", "cjs"]
maintainer:
  name: curtisbliu
  type: unknown
---

# Analytics Node

## Overview
Amplitude Analytics Node SDK for server events.

## When to use
- You are working on a npm project and need: Amplitude Analytics Node SDK for server events.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @amplitude/analytics-node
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
- Latest stable recorded at creation: 1.6.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @amplitude/analytics-node version 1.6.3 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@amplitude%2fanalytics-node | 2026-12-12 |
| `ev-002` | Demand evidence: 1,855,372 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@amplitude/analytics-node | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
