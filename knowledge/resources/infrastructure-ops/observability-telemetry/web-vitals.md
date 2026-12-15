---
schema_version: "2.0.0"
id: "tech:web-vitals"
record_revision: 3
kind: "library"
name: "web-vitals"
aliases: []
summary: "Easily measure performance metrics in JavaScript."
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["open-source"]
external_ids: {npm_package: "web-vitals", github_repo: "GoogleChrome/web-vitals"}
links:
  official_site: null
  documentation: https://web.dev/vitals
  repository: "https://github.com/GoogleChrome/web-vitals"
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
  note: "Listed on the npm registry at version 6.2.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"6.2.3","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2020-04-24"},{"major":"1","status":"eol","released_at":"2020-11-17","snapshot_path":"knowledge/versions/tech-web-vitals/1.md","migration_url":"https://registry.npmjs.org/web-vitals"},{"major":"2","status":"eol","released_at":"2021-06-02","snapshot_path":"knowledge/versions/tech-web-vitals/2.md","migration_url":"https://registry.npmjs.org/web-vitals"},{"major":"3","status":"unknown","released_at":"2022-08-24"},{"major":"4","status":"unknown","released_at":"2024-05-13"},{"major":"5","status":"unknown","released_at":"2025-05-07"},{"major":"6","status":"current","released_at":"2026-07-21"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Easily measure performance metrics in JavaScript."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:bigquery
    relation: works_with
    status: conditional
    evidence_ids: ["ev-007"]
  - target_id: "tech:lighthouse"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "web-vitals and Lighthouse both assess web performance; web-vitals measures field metrics in real browsers while Lighthouse runs lab audits."
    status: "conditional"
    evidence_ids: ["ev-008", "ev-002"]
  - target_id: "tech:chrome-devtools"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "web-vitals collects Core Web Vitals metrics in the browser, complementing Chrome DevTools performance inspection."
    status: "conditional"
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official GoogleChrome/web-vitals LICENSE file contains the Apache License Version 2.0 text.", source_url: "https://raw.githubusercontent.com/GoogleChrome/web-vitals/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official GoogleChrome/web-vitals release v6.2.3 is the web-vitals 6.2.3 release recorded for this package.", source_url: "https://github.com/GoogleChrome/web-vitals/releases/tag/v6.2.3", source_tier: "tier1_official_primary", version_scope: "6.2.3", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official package.json at tag v6.2.3 sets name web-vitals, version 6.2.3, type module, main dist/web-vitals.umd.cjs and module dist/web-vitals.js.", source_url: "https://raw.githubusercontent.com/GoogleChrome/web-vitals/v6.2.3/package.json", source_tier: "tier1_official_primary", version_scope: "6.2.3", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official package.json at tag v6.2.3 lists Philip Walton as the web-vitals author."
    source_url: "https://raw.githubusercontent.com/GoogleChrome/web-vitals/v6.2.3/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "6.2.3"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official web.dev Web Vitals documentation is published at web.dev/vitals."
    source_url: "https://web.dev/vitals"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official GoogleChrome/web-vitals releases page lists the 6.x release history for this package."
    source_url: "https://github.com/GoogleChrome/web-vitals/releases"
    source_tier: "tier1_official_primary"
    version_scope: "6.x"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official web-vitals README Integrations section lists a Web Vitals Connector for dashboards from Web Vitals data captured in BigQuery."
    source_url: "https://raw.githubusercontent.com/GoogleChrome/web-vitals/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official GoogleChrome/lighthouse repository describes Lighthouse as automated auditing, performance metrics and best practices for the web."
    source_url: "https://github.com/GoogleChrome/lighthouse"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official Chrome DevTools documentation is published at developer.chrome.com/docs/devtools."
    source_url: "https://developer.chrome.com/docs/devtools"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "web-vitals"
  install_command: "npm install web-vitals"
  module_formats: ["esm", "cjs"]
maintainer:
  name: philipwalton
  type: unknown
---

# web-vitals

## Overview
Easily measure performance metrics in JavaScript.

## When to use
- You are working on a npm project and need: Easily measure performance metrics in JavaScript.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install web-vitals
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
- Latest stable recorded at creation: 6.2.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists web-vitals version 6.2.3 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/web-vitals | 2026-12-12 |
| `ev-002` | Demand evidence: 96,301,357 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/web-vitals | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
