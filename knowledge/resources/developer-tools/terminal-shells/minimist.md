---
schema_version: "2.0.0"
id: "tech:minimist"
record_revision: 3
kind: "library"
name: "minimist"
aliases: []
summary: minimist is a module to parse argument options, described as the guts of optimist's argument parser without the fanciful decoration.
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source"]
external_ids: {npm_package: "minimist", github_repo: "minimistjs/minimist"}
links:
  official_site: null
  documentation: "https://github.com/minimistjs/minimist/blob/HEAD/README.md"
  repository: "https://github.com/minimistjs/minimist"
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
  note: "Listed on the npm registry at version 1.2.8 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.2.8", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2013-06-25"}, {major: "1", status: "current", released_at: "2014-08-11"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: parse argument options."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:yargs", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Minimist parses argument options in argv objects, while yargs builds interactive command-line tools by parsing arguments and generating a user interface.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:commander", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Minimist parses argument options in argv objects, while Commander builds command-line interfaces with subcommands and option parsing.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Minimist parses argv argument options in Node.js command-line programs.", "status": "verified", "evidence_ids": ["ev-002"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE file in minimistjs/minimist at HEAD contains the MIT License terms for minimist.", source_url: "https://github.com/minimistjs/minimist/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "1.2.8", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official minimist README describes minimist as parsing argument options, the guts of optimist's argument parser.", source_url: "https://github.com/minimistjs/minimist/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "alternative_to tie to tech:yargs documented: Minimist parses argument options in argv objects, while yargs builds interactive command-line tools by parsing arguments and generating a user interface.", "source_url": "https://github.com/minimistjs/minimist", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official package.json in minimistjs/minimist at HEAD declares main entry index.js and description parse argument options for minimist.", source_url: "https://github.com/minimistjs/minimist/blob/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: "1.2.8", observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official minimistjs/minimist release v1.2.8 is published upstream for the minimist package."
    source_url: "https://github.com/minimistjs/minimist/releases/tag/v1.2.8"
    source_tier: "tier1_official_primary"
    version_scope: "1.2.8"
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/minimistjs/minimist). README: ''parse argument options'' and ''This module is the guts of optimist''s argument parser without all the fanciful decoration.'''
    source_url: https://github.com/minimistjs/minimist
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "minimist"
  install_command: "npm install minimist"
  module_formats: ["cjs"]
maintainer:
  name: shadowspawn
  type: unknown
---

# minimist

## Overview
parse argument options.

## When to use
- You are working on a npm project and need: parse argument options.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install minimist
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
- Latest stable recorded at creation: 1.2.8 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists minimist version 1.2.8 under license MIT (accessed 2026-12-12). | registry.npmjs.org/minimist | 2026-12-12 |
| `ev-002` | Demand evidence: 250,958,667 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/minimist | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
