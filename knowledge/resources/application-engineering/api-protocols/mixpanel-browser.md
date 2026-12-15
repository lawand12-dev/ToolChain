---
schema_version: "2.0.0"
id: "tech:mixpanel-browser"
record_revision: 3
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
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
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
  - target_id: tech:amplitude-analytics-browser
    relation: alternative_to
    conditions: "Both capture product analytics events in the browser; mixpanel-browser sends events to Mixpanel while Amplitude's browser SDK sends them to Amplitude."
    status: conditional
    evidence_ids: ["ev-003", "ev-007"]
  - target_id: tech:posthog
    relation: alternative_to
    conditions: "Both capture product analytics in the browser; mixpanel-browser targets Mixpanel hosted analytics while PostHog is an open-source all-in-one analytics suite."
    status: conditional
    evidence_ids: ["ev-003", "ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official mixpanel/mixpanel-js LICENSE file states the Apache-2.0 license terms for the project.", source_url: "https://raw.githubusercontent.com/mixpanel/mixpanel-js/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official mixpanel/mixpanel-js release v2.87.0 confirms version 2.87.0 of mixpanel-browser is published.", source_url: "https://github.com/mixpanel/mixpanel-js/releases/tag/v2.87.0", source_tier: "tier1_official_primary", version_scope: "2.87.0", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official mixpanel/mixpanel-js README presents the Mixpanel JavaScript Library for capturing product analytics events in the browser.", source_url: "https://raw.githubusercontent.com/mixpanel/mixpanel-js/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official mixpanel/mixpanel-js repository is the source repository for the mixpanel-browser package."
    source_url: "https://github.com/mixpanel/mixpanel-js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official mixpanel/mixpanel-js releases page publishes the 2.x release history for mixpanel-browser."
    source_url: "https://github.com/mixpanel/mixpanel-js/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official mixpanel/mixpanel-js tags page lists the v2.87.0 tag for mixpanel-browser."
    source_url: "https://github.com/mixpanel/mixpanel-js/tags"
    source_tier: "tier1_official_primary"
    version_scope: "2.87.0"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official amplitude/amplitude-typescript repository presents the Amplitude browser analytics SDK for product analytics."
    source_url: "https://github.com/amplitude/amplitude-typescript"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official PostHog/posthog-js repository presents the PostHog JavaScript library, an open-source analytics suite client for the browser."
    source_url: "https://github.com/PostHog/posthog-js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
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
