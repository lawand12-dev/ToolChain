---
schema_version: "2.0.0"
id: "tech:knip"
record_revision: 1
kind: "developer_tool"
name: "knip"
aliases: []
summary: "Find and fix unused dependencies, exports and files in your TypeScript and JavaScript projects."
primary_category: "quality-security"
subcategory: "linting-formatting"
tags: ["open-source"]
external_ids: {npm_package: "knip", github_repo: "webpro-nl/knip"}
links:
  official_site: "https://knip.dev"
  documentation: null
  repository: "https://github.com/webpro-nl/knip"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "ISC", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "ISC licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 6.55.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "6.55.0", lts: null, tracked_majors: [{major: "5", status: "current", released_at: "2024-05-06"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Find and fix unused dependencies, exports and files in your TypeScript and JavaScript projects."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept ISC terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:picomatch
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:smol-toml
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:yaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists knip version 6.55.0 under license ISC (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/knip", "source_tier": "tier2_registry_advisory", "version_scope": "6.55.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 37,198,894 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/knip", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:knip: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/webpro-nl/knip).'
    source_url: https://github.com/webpro-nl/knip
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:picomatch for tech:knip: npm registry dependencies of knip@6.56.0: picomatch ^4.0.7 (source: https://registry.npmjs.org/knip).'
    source_url: https://registry.npmjs.org/knip
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:smol-toml for tech:knip: npm registry dependencies of knip@6.56.0: smol-toml ^1.9.1 (source: https://registry.npmjs.org/knip).'
    source_url: https://registry.npmjs.org/knip
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:yaml for tech:knip: npm registry dependencies of knip@6.56.0: yaml ^2.9.1 (source: https://registry.npmjs.org/knip).'
    source_url: https://registry.npmjs.org/knip
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: registry draft applied to tech:knip: versions.tracked_majors (source: https://github.com/webpro-nl/knip/releases).'
    source_url: https://github.com/webpro-nl/knip/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/webpro-nl/knip). README for webpro-nl/knip describes “Find and fix unused dependencies, exports and files in your TypeScript and JavaScript projects.” (heading: Ge…'
    source_url: https://github.com/webpro-nl/knip
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: webpro-nl
  type: company
  url: https://github.com/webpro-nl
spec:
  interface: cli
  install_methods:
    - npm
  primary_workflows:
    - unused_code_detection
    - unused_dependency_reporting
  config_files: []
  ci_integration: null
  offline_capable: true
  lsp_or_ide_support: true
---

# knip

## Overview
Find and fix unused dependencies, exports and files in your TypeScript and JavaScript projects.

## When to use
- You are working on a npm project and need: Find and fix unused dependencies, exports and files in your TypeScript and JavaScript projects.

## When to avoid
- Your license policy cannot accept ISC terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install knip
```

## Configuration and usage
See the upstream documentation at https://knip.dev; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 6.55.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists knip version 6.55.0 under license ISC (accessed 2026-12-12). | registry.npmjs.org/knip | 2026-12-12 |
| `ev-002` | Demand evidence: 37,198,894 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/knip | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
