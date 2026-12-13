---
schema_version: "2.0.0"
id: "tech:eslint-plugin-unicorn"
record_revision: 1
kind: "developer_tool"
name: "eslint-plugin-unicorn"
aliases: []
summary: "More than 300 powerful ESLint rules."
primary_category: "quality-security"
subcategory: "linting-formatting"
tags: ["open-source"]
external_ids: {npm_package: "eslint-plugin-unicorn", github_repo: "sindresorhus/eslint-plugin-unicorn"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/sindresorhus/eslint-plugin-unicorn"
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
  note: "Listed on the npm registry at version 80.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "80.0.0", lts: null, tracked_majors: []}
fit:
  use_when:
    - statement: "You are working on a npm project and need: More than 300 powerful ESLint rules."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:entities
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:minimatch
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:parse5
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:semver
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:yaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists eslint-plugin-unicorn version 80.0.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/eslint-plugin-unicorn", "source_tier": "tier2_registry_advisory", "version_scope": "80.0.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 10,275,244 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/eslint-plugin-unicorn", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:eslint-plugin-unicorn: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/sindresorhus/eslint-plugin-unicorn).'
    source_url: https://github.com/sindresorhus/eslint-plugin-unicorn
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:entities for tech:eslint-plugin-unicorn: npm registry dependencies of eslint-plugin-unicorn@81.0.2: entities ^8.1.0 (source: https://registry.npmjs.org/eslint-plugin-unicorn).'
    source_url: https://registry.npmjs.org/eslint-plugin-unicorn
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:minimatch for tech:eslint-plugin-unicorn: npm registry dependencies of eslint-plugin-unicorn@81.0.2: minimatch ^11.0.8 (source: https://registry.npmjs.org/eslint-plugin-unicorn).'
    source_url: https://registry.npmjs.org/eslint-plugin-unicorn
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:parse5 for tech:eslint-plugin-unicorn: npm registry dependencies of eslint-plugin-unicorn@81.0.2: parse5 ^8.0.1 (source: https://registry.npmjs.org/eslint-plugin-unicorn).'
    source_url: https://registry.npmjs.org/eslint-plugin-unicorn
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:semver for tech:eslint-plugin-unicorn: npm registry dependencies of eslint-plugin-unicorn@81.0.2: semver ^7.8.5 (source: https://registry.npmjs.org/eslint-plugin-unicorn).'
    source_url: https://registry.npmjs.org/eslint-plugin-unicorn
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:yaml for tech:eslint-plugin-unicorn: npm registry dependencies of eslint-plugin-unicorn@81.0.2: yaml ^2.9.1 (source: https://registry.npmjs.org/eslint-plugin-unicorn).'
    source_url: https://registry.npmjs.org/eslint-plugin-unicorn
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: sindresorhus
  type: unknown
  url: https://github.com/sindresorhus
---

# eslint-plugin-unicorn

## Overview
More than 300 powerful ESLint rules.

## When to use
- You are working on a npm project and need: More than 300 powerful ESLint rules.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install eslint-plugin-unicorn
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
- Latest stable recorded at creation: 80.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists eslint-plugin-unicorn version 80.0.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/eslint-plugin-unicorn | 2026-12-12 |
| `ev-002` | Demand evidence: 10,275,244 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/eslint-plugin-unicorn | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
