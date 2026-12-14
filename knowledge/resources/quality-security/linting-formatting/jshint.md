---
schema_version: "2.0.0"
id: "tech:jshint"
record_revision: 1
kind: "developer_tool"
name: "jshint"
aliases: []
summary: JSHint is a community-driven static code analysis tool for JavaScript that detects errors and potential problems in code.
primary_category: "quality-security"
subcategory: "linting-formatting"
tags: ["open-source"]
external_ids: {npm_package: "jshint", github_repo: "jshint/jshint"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/jshint/jshint"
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
  note: "Listed on the npm registry at version 2.13.6 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "2.13.6", lts: null, tracked_majors: [{major: "2", status: "current", released_at: "2013-10-18"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Static analysis tool for JavaScript."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:htmlparser2
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:lodash
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:minimatch
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists jshint version 2.13.6 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/jshint", "source_tier": "tier2_registry_advisory", "version_scope": "2.13.6", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 892,211 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/jshint", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:jshint: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/jshint/jshint).'
    source_url: https://github.com/jshint/jshint
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:htmlparser2 for tech:jshint: npm registry dependencies of jshint@2.13.6: htmlparser2 3.8.x (source: https://registry.npmjs.org/jshint).'
    source_url: https://registry.npmjs.org/jshint
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:lodash for tech:jshint: npm registry dependencies of jshint@2.13.6: lodash ~4.17.21 (source: https://registry.npmjs.org/jshint).'
    source_url: https://registry.npmjs.org/jshint
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:minimatch for tech:jshint: npm registry dependencies of jshint@2.13.6: minimatch ~3.0.2 (source: https://registry.npmjs.org/jshint).'
    source_url: https://registry.npmjs.org/jshint
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: registry draft applied to tech:jshint: versions.tracked_majors (source: https://github.com/jshint/jshint/releases).'
    source_url: https://github.com/jshint/jshint/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/jshint/jshint). README for jshint/jshint describes “Static analysis tool for JavaScript.” (heading: JSHint, A Static Code Analysis Tool for JavaScript); install to…'
    source_url: https://github.com/jshint/jshint
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-009
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/jshint/jshint). README: ''JSHint, A Static Code Analysis Tool for JavaScript'' and ''JSHint is a community-driven tool that detects errors and potential problems in JavaScr…'
    source_url: https://github.com/jshint/jshint
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: jshint
  type: company
  url: https://github.com/jshint
spec:
  interface: cli
  install_methods:
    - npm
  primary_workflows:
    - javascript_static_analysis
    - linting
  config_files: []
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# jshint

## Overview
Static analysis tool for JavaScript.

## When to use
- You are working on a npm project and need: Static analysis tool for JavaScript.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install jshint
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
- Latest stable recorded at creation: 2.13.6 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists jshint version 2.13.6 under license MIT (accessed 2026-12-12). | registry.npmjs.org/jshint | 2026-12-12 |
| `ev-002` | Demand evidence: 892,211 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/jshint | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
