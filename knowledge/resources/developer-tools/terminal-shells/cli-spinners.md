---
schema_version: "2.0.0"
id: "tech:cli-spinners"
record_revision: 2
kind: "library"
name: "cli-spinners"
aliases: []
summary: cli-spinners provides 70+ spinners for use in the terminal, with the list of spinners available as a JSON file that can be used wherever.
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source"]
external_ids: {npm_package: "cli-spinners", github_repo: "sindresorhus/cli-spinners"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/sindresorhus/cli-spinners"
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
  note: "Listed on the npm registry at version 3.4.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.4.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2016-03-03"},{"major":"1","status":"eol","released_at":"2016-12-07","snapshot_path":"knowledge/versions/tech-cli-spinners/1.md","migration_url":"https://registry.npmjs.org/cli-spinners"},{"major":"2","status":"unknown","released_at":"2019-02-28"},{"major":"3","status":"current","released_at":"2024-04-30"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Spinners for use in the terminal."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:ora
    relation: works_with
    status: conditional
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists cli-spinners version 3.4.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/cli-spinners", "source_tier": "tier2_registry_advisory", "version_scope": "3.4.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 129,524,105 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/cli-spinners", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms cli-spinners module formats esm (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/cli-spinners","source_tier":"tier2_registry_advisory","version_scope":"3.4.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:cli-spinners: maintainer.name, maintainer.type (source: https://registry.npmjs.org/cli-spinners).'
    source_url: https://registry.npmjs.org/cli-spinners
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:ora for tech:cli-spinners: README: "You probably want to use one of these spinners through the ora package" (source: https://raw.githubusercontent.com/sindresorhus/cli-spinners/HEAD/readme.md).'
    source_url: https://raw.githubusercontent.com/sindresorhus/cli-spinners/HEAD/readme.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/cli-spinners). npm time: major 0 last published 2016-09-06; major 2 first published 2019-02-28; zero publishes since || npm time: major 1 last pu…'
    source_url: https://registry.npmjs.org/cli-spinners
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/sindresorhus/cli-spinners). README: ''70+ spinners for use in the terminal'' and ''The list of spinners is just a JSON file and can be used wherever.'''
    source_url: https://github.com/sindresorhus/cli-spinners
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "cli-spinners"
  install_command: "npm install cli-spinners"
  module_formats: ["esm"]
maintainer:
  name: sindresorhus
  type: unknown
---

# cli-spinners

## Overview
Spinners for use in the terminal.

## When to use
- You are working on a npm project and need: Spinners for use in the terminal.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install cli-spinners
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
- Latest stable recorded at creation: 3.4.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists cli-spinners version 3.4.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/cli-spinners | 2026-12-12 |
| `ev-002` | Demand evidence: 129,524,105 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/cli-spinners | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
