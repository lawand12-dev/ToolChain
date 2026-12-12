---
schema_version: "2.0.0"
id: "tech:yargs"
record_revision: 2
kind: "library"
name: "yargs"
aliases: []
summary: "Command-line argument parser that builds interactive CLI tools with demand/option definitions."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: [open-source]
external_ids: {npm_package: "yargs", github_repo: "yargs/yargs"}
links:
  official_site: "https://yargs.js.org/"
  documentation: null
  repository: "https://github.com/yargs/yargs"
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
  note: "Listed on the npm registry at version 18.2.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "18.2.1", lts: null, tracked_majors: []}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Command-line argument parser that builds interactive CLI tools with demand/option definitions."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Yargs describes itself as a node.js library for parsing optstrings to build interactive command-line tools.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:commander", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Yargs helps build interactive command-line tools by parsing arguments, while Commander.js is a complete command-line interface solution for Node.js CLIs with subcommands and option parsing.", "status": "verified", "evidence_ids": ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists yargs version 18.2.1 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/yargs", "source_tier": "tier2_registry_advisory", "version_scope": "18.2.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 418,350,988 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/yargs", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "works_with tie to tech:nodejs documented: Yargs describes itself as a node.js library for parsing optstrings to build interactive command-line tools.", "source_url": "https://github.com/yargs/yargs", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-004","claim":"npm registry confirms yargs module formats esm (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/yargs","source_tier":"tier2_registry_advisory","version_scope":"18.2.1","observed_at":"2026-12-12"}
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "yargs"
  install_command: "npm install yargs"
  module_formats: ["esm"]
---

# yargs

## Overview
Command-line argument parser that builds interactive CLI tools with demand/option definitions.

## When to use
- You are working on a npm project and need: Command-line argument parser that builds interactive CLI tools with demand/option definitions.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install yargs
```

## Configuration and usage
See the upstream documentation at https://yargs.js.org/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 18.2.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists yargs version 18.2.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/yargs | 2026-12-12 |
| `ev-002` | Demand evidence: 418,350,988 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/yargs | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
