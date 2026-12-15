---
schema_version: "2.0.0"
id: "tech:amplitude-analytics-node"
record_revision: 3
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
  documentation: https://github.com/amplitude/Amplitude-TypeScript/blob/HEAD/packages/analytics-node/README.md
  repository: https://github.com/amplitude/Amplitude-TypeScript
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
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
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
  - target_id: "tech:amplitude"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "@amplitude/analytics-node sends Amplitude events from Node.js servers, while the Amplitude browser SDK captures events in web browsers."
    status: "conditional"
    evidence_ids: ["ev-007", "ev-005"]
  - target_id: "tech:posthog"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "@amplitude/analytics-node and PostHog both provide product analytics from server-side SDKs, with different event pipelines and pricing."
    status: "conditional"
    evidence_ids: ["ev-008", "ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official amplitude/Amplitude-TypeScript release @amplitude/analytics-node@1.6.3 confirms @amplitude/analytics-node version 1.6.3.", source_url: "https://github.com/amplitude/Amplitude-TypeScript/releases/tag/@amplitude/analytics-node@1.6.3", source_tier: "tier1_official_primary", version_scope: "1.6.3", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official Amplitude-TypeScript LICENSE file states the MIT license terms for the repository.", source_url: "https://raw.githubusercontent.com/amplitude/Amplitude-TypeScript/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official amplitude/Amplitude-TypeScript releases page publishes the 1.x release history used for tracked majors.", source_url: "https://github.com/amplitude/Amplitude-TypeScript/releases", source_tier: "tier1_official_primary", version_scope: "1.x", observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official amplitude/Amplitude-TypeScript repository is the canonical source repository for @amplitude/analytics-node.", source_url: "https://github.com/amplitude/Amplitude-TypeScript", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official @amplitude/analytics-node package.json at HEAD lists version 1.6.3 under the MIT license."
    source_url: "https://raw.githubusercontent.com/amplitude/Amplitude-TypeScript/HEAD/packages/analytics-node/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "1.6.3"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official @amplitude/analytics-node package.json at the 1.6.3 tag lists tslib among its dependencies."
    source_url: "https://raw.githubusercontent.com/amplitude/Amplitude-TypeScript/@amplitude/analytics-node@1.6.3/packages/analytics-node/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Amplitude site presents Amplitude as a product analytics platform for understanding user behavior."
    source_url: "https://amplitude.com"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official PostHog site presents PostHog as an all-in-one product analytics platform."
    source_url: "https://posthog.com"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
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
