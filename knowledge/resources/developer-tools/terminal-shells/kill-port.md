---
schema_version: "2.0.0"
id: "tech:kill-port"
record_revision: 1
kind: "developer_tool"
name: "kill-port"
aliases: []
summary: kill-port kills the process running on a given port, via a JavaScript API and CLI.
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source"]
external_ids: {npm_package: "kill-port", github_repo: "tiaanduplessis/kill-port"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/tiaanduplessis/kill-port"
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
  note: "Listed on the npm registry at version 2.0.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "2.0.1", lts: null, tracked_majors: []}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Kill process running on given port."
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
  - {"id": "ev-001", "claim": "npm registry lists kill-port version 2.0.1 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/kill-port", "source_tier": "tier2_registry_advisory", "version_scope": "2.0.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 2,838,719 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/kill-port", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:kill-port: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/tiaanduplessis/kill-port).'
    source_url: https://github.com/tiaanduplessis/kill-port
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/tiaanduplessis/kill-port). README for tiaanduplessis/kill-port describes “Kill process running on given port.” (heading: Table of Contents); install tokens seen: n…'
    source_url: https://github.com/tiaanduplessis/kill-port
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-005
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/tiaanduplessis/kill-port). README: ''Kill process running on given port'' (tagline under the kill-port heading).'
    source_url: https://github.com/tiaanduplessis/kill-port
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: tiaanduplessis
  type: unknown
  url: https://github.com/tiaanduplessis
spec:
  interface: cli
  install_methods:
    - npm
    - npx
    - yarn
    - pnpm
  primary_workflows:
    - port_process_termination
  config_files: []
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# kill-port

## Overview
Kill process running on given port.

## When to use
- You are working on a npm project and need: Kill process running on given port.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install kill-port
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
- Latest stable recorded at creation: 2.0.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists kill-port version 2.0.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/kill-port | 2026-12-12 |
| `ev-002` | Demand evidence: 2,838,719 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/kill-port | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
