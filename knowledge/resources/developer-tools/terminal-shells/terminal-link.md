---
schema_version: "2.0.0"
id: "tech:terminal-link"
record_revision: 2
kind: "library"
name: "terminal-link"
aliases: []
summary: terminal-link creates clickable links in the terminal for use in stdout and stderr, falling back to plain text with a space separator on unsupported terminals.
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source"]
external_ids: {npm_package: "terminal-link", github_repo: "sindresorhus/terminal-link"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/sindresorhus/terminal-link"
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
  note: "Listed on the npm registry at version 5.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"5.0.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2018-04-04"},{"major":"2","status":"eol","released_at":"2019-09-01","snapshot_path":"knowledge/versions/tech-terminal-link/2.md","migration_url":"https://registry.npmjs.org/terminal-link"},{"major":"3","status":"eol","released_at":"2021-04-18","snapshot_path":"knowledge/versions/tech-terminal-link/3.md","migration_url":"https://registry.npmjs.org/terminal-link"},{"major":"4","status":"unknown","released_at":"2025-03-25"},{"major":"5","status":"current","released_at":"2025-09-08"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Create clickable links in the terminal."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships: []
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists terminal-link version 5.0.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/terminal-link", "source_tier": "tier2_registry_advisory", "version_scope": "5.0.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 34,633,739 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/terminal-link", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms terminal-link module formats esm (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/terminal-link","source_tier":"tier2_registry_advisory","version_scope":"5.0.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:terminal-link: maintainer.name, maintainer.type (source: https://registry.npmjs.org/terminal-link).'
    source_url: https://registry.npmjs.org/terminal-link
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/terminal-link). npm time: major 1 last published 2019-04-06; major 3 first published 2021-04-18; zero publishes since || npm time: major 2 last p…'
    source_url: https://registry.npmjs.org/terminal-link
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-006
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/sindresorhus/terminal-link). README: ''> Create clickable links in the terminal''; ''Create a link for use in stdout.''; ''For unsupported terminals, by default the link will…'
    source_url: https://github.com/sindresorhus/terminal-link
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "terminal-link"
  install_command: "npm install terminal-link"
  module_formats: ["esm"]
maintainer:
  name: sindresorhus
  type: unknown
---

# terminal-link

## Overview
Create clickable links in the terminal.

## When to use
- You are working on a npm project and need: Create clickable links in the terminal.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install terminal-link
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
- Latest stable recorded at creation: 5.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists terminal-link version 5.0.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/terminal-link | 2026-12-12 |
| `ev-002` | Demand evidence: 34,633,739 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/terminal-link | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
