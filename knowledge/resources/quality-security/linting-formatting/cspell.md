---
schema_version: "2.0.0"
id: "tech:cspell"
record_revision: 1
kind: "developer_tool"
name: "cspell"
aliases: []
summary: cspell is a spell checker for code, maintained in the CSpell mono-repo.
primary_category: "quality-security"
subcategory: "linting-formatting"
tags: ["open-source"]
external_ids: {npm_package: "cspell", github_repo: "streetsidesoftware/cspell"}
links:
  official_site: "https://cspell.org/"
  documentation: https://cspell.org/docs/getting-started
  repository: "https://github.com/streetsidesoftware/cspell"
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
  note: "Listed on the npm registry at version 10.7.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"10.7.0","lts":null,"tracked_majors":[{"major":"5","status":"eol","released_at":"2021-09-01"},{"major":"6","status":"eol","released_at":"2022-05-21","snapshot_path":"knowledge/versions/tech-cspell/6.md","migration_url":"https://registry.npmjs.org/cspell"},{"major":"7","status":"eol","released_at":"2023-08-10","snapshot_path":"knowledge/versions/tech-cspell/7.md","migration_url":"https://registry.npmjs.org/cspell"},{"major":"8","status":"unknown","released_at":"2023-11-07"},{"major":"9","status":"unknown","released_at":"2025-05-05"},{"major":"10","status":"current","released_at":"2026-04-06"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: A Spelling Checker for Code!."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:chalk
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:commander
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:flatted
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:semver
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists cspell version 10.7.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/cspell", "source_tier": "tier2_registry_advisory", "version_scope": "10.7.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 2,448,211 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/cspell", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:cspell: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/streetsidesoftware/cspell).'
    source_url: https://github.com/streetsidesoftware/cspell
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:chalk for tech:cspell: npm registry dependencies of cspell@10.7.0: chalk ^6.0.1 (source: https://registry.npmjs.org/cspell).'
    source_url: https://registry.npmjs.org/cspell
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:commander for tech:cspell: npm registry dependencies of cspell@10.7.0: commander ^15.1.0 (source: https://registry.npmjs.org/cspell).'
    source_url: https://registry.npmjs.org/cspell
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:flatted for tech:cspell: npm registry dependencies of cspell@10.7.0: flatted ^3.4.4 (source: https://registry.npmjs.org/cspell).'
    source_url: https://registry.npmjs.org/cspell
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:semver for tech:cspell: npm registry dependencies of cspell@10.7.0: semver ^7.8.6 (source: https://registry.npmjs.org/cspell).'
    source_url: https://registry.npmjs.org/cspell
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: registry draft applied to tech:cspell: versions.tracked_majors (source: https://github.com/streetsidesoftware/cspell/releases).'
    source_url: https://github.com/streetsidesoftware/cspell/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: registry draft applied to tech:cspell: links.documentation (source: https://cspell.org/docs/getting-started).'
    source_url: https://cspell.org/docs/getting-started
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/streetsidesoftware/cspell). README for streetsidesoftware/cspell describes “A Spelling Checker for Code!.” (heading: CSpell); install tokens seen: npm.'
    source_url: https://github.com/streetsidesoftware/cspell
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-011
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/cspell). npm time: major 5 last published 2022-05-21; major 8 first published 2023-11-07; zero publishes since || npm time: major 6 last publishe…'
    source_url: https://registry.npmjs.org/cspell
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-012
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/streetsidesoftware/cspell). README: ''The CSpell mono-repo, a spell checker for code.'''
    source_url: https://github.com/streetsidesoftware/cspell
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: streetsidesoftware
  type: company
  url: https://github.com/streetsidesoftware
spec:
  interface: cli
  install_methods:
    - npm
  primary_workflows:
    - code_spell_checking
    - dictionary_based_linting
  config_files: []
  ci_integration: null
  offline_capable: true
  lsp_or_ide_support: true
---

# cspell

## Overview
A Spelling Checker for Code!.

## When to use
- You are working on a npm project and need: A Spelling Checker for Code!.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install cspell
```

## Configuration and usage
See the upstream documentation at https://cspell.org/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 10.7.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists cspell version 10.7.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/cspell | 2026-12-12 |
| `ev-002` | Demand evidence: 2,448,211 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/cspell | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
