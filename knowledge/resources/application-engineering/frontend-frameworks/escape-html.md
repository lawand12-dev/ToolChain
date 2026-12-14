---
schema_version: "2.0.0"
id: "tech:escape-html"
record_revision: 1
kind: "library"
name: "escape-html"
aliases: []
summary: escape-html exports a single function, escapeHtml, used to escape a string of content so it can be interpolated in HTML content.
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "escape-html", github_repo: "component/escape-html"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/component/escape-html"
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
  note: "Listed on the npm registry at version 1.0.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.0.3", lts: null, tracked_majors: []}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Escape string for use in HTML."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Escape-html escapes strings for interpolation in HTML content, with its example shown as require('escape-html') in Node.js.", "status": "verified", "evidence_ids": ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists escape-html version 1.0.3 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/escape-html", "source_tier": "tier2_registry_advisory", "version_scope": "1.0.3", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 204,518,490 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/escape-html", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "works_with tie to tech:nodejs documented: Escape-html escapes strings for interpolation in HTML content, with its example shown as require('escape-html') in Node.js.", "source_url": "https://github.com/component/escape-html", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:escape-html: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/component/escape-html).'
    source_url: https://github.com/component/escape-html
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/component/escape-html). npm registry escape-html@1.0.3 (main/types/exports inspected) plus README for component/escape-html describing “Escape string for use in HT…'
    source_url: https://github.com/component/escape-html
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-006
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/component/escape-html). README: ''Escape string for use in HTML'' and ''This module exports a single function, escapeHtml, that is used to escape a string of content such t…'
    source_url: https://github.com/component/escape-html
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: component
  type: company
  url: https://github.com/component
spec:
  package_ecosystem: npm
  package_name: escape-html
  install_command: npm install escape-html
  module_formats:
    - cjs
  runtime_requirements: null
  tree_shakeable: null
  typescript_types: definitely_typed
  zero_dependencies: true
---

# escape-html

## Overview
Escape string for use in HTML.

## When to use
- You are working on a npm project and need: Escape string for use in HTML.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install escape-html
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
- Latest stable recorded at creation: 1.0.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists escape-html version 1.0.3 under license MIT (accessed 2026-12-12). | registry.npmjs.org/escape-html | 2026-12-12 |
| `ev-002` | Demand evidence: 204,518,490 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/escape-html | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
