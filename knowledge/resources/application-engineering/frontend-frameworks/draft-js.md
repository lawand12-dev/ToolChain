---
schema_version: "2.0.0"
id: "tech:draft-js"
record_revision: 2
kind: "framework"
name: "Draft.js"
aliases: []
summary: "Rich text editor framework for React from Meta."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "draft-js", github_repo: "facebook/draft-js"}
links:
  official_site: null
  documentation: https://draftjs.org/
  repository: "https://github.com/facebook/draft-js"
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
  note: "Listed on the npm registry at version 0.11.7 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.11.7", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2016-03-09"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Rich text editor framework for React from Meta."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:react
    relation: requires
    conditions: "Draft.js is a rich text editor framework built for React applications."
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: "tech:lexical"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Draft.js and Lexical both build rich text editors for React with different editor models."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-007"]
  - target_id: "tech:slate"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Draft.js and Slate both provide frameworks for building rich text editors in React applications."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official facebookarchive/draft-js LICENSE file contains MIT License text for Draft.js.", source_url: "https://github.com/facebookarchive/draft-js/blob/main/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official facebookarchive/draft-js repository presents Draft.js as a rich text editor framework for React from Meta.", source_url: "https://github.com/facebookarchive/draft-js", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official facebookarchive/draft-js repository contains the Draft.js rich text editor source code."
    source_url: "https://github.com/facebookarchive/draft-js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official facebookarchive/draft-js release v0.11.7 confirms draft-js version 0.11.7."
    source_url: "https://github.com/facebookarchive/draft-js/releases/tag/v0.11.7"
    source_tier: "tier1_official_primary"
    version_scope: "0.11.7"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Draft.js documentation site describes building rich text editors with React."
    source_url: "https://draftjs.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/facebook/draft-js). README for facebook/draft-js describes “Rich text editor framework for React from Meta.”; model/capabilities taken from README feature descript…'
    source_url: https://github.com/facebook/draft-js
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-007"
    claim: "Official Lexical site presents Lexical as an extensible text editor framework."
    source_url: "https://lexical.dev/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Slate documentation presents Slate as a framework for building rich text editors."
    source_url: "https://docs.slatejs.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: facebookarchive
  type: company
  url: https://github.com/facebookarchive
spec:
  domain: rich_text_editor_framework
  primary_languages:
    - JavaScript
  rendering_or_execution_model: React rich-text editor framework with immutable block/inline content model
  install_command: npm install draft-js
  routing_model: null
  deployment_targets:
    - web
  built_in_capabilities:
    - rich_text_editing
    - immutable_model
    - react_components
  starter_cli: null
---

# Draft.js

## Overview
Rich text editor framework for React from Meta.

## When to use
- You are working on a npm project and need: Rich text editor framework for React from Meta.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install draft-js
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
- Latest stable recorded at creation: 0.11.7 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists draft-js version 0.11.7 under license MIT (accessed 2026-12-12). | registry.npmjs.org/draft-js | 2026-12-12 |
| `ev-002` | Demand evidence: 1,197,633 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/draft-js | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
