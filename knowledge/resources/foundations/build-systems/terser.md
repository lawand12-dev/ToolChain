---
schema_version: "2.0.0"
id: "tech:terser"
record_revision: 2
kind: "developer_tool"
name: "terser"
aliases: []
summary: "JavaScript parser, mangler/compressor and beautifier toolkit for ES6+."
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source"]
external_ids: {npm_package: "terser", github_repo: "terser/terser"}
links:
  official_site: "https://terser.org"
  documentation: "https://terser.org/docs/api-reference/"
  repository: "https://github.com/terser/terser"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-2-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-2-Clause licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 5.51.4 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "5.51.4", lts: null, tracked_majors: [{"major": "5", "status": "current", "released_at": null}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: JavaScript parser, mangler/compressor and beautifier toolkit for ES6+."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-2-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:acorn
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:commander
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: "tech:esbuild"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Terser and esbuild both minify JavaScript; Terser is a standalone parser and compressor while esbuild is a Go-based bundler with minification."
    status: "conditional"
    evidence_ids: ["ev-006", "ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official terser/terser LICENSE file is the BSD 2-Clause License text.", source_url: "https://raw.githubusercontent.com/terser/terser/main/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official terser/terser README describes Terser as a JavaScript parser, mangler/compressor and beautifier toolkit for ES6+.", source_url: "https://github.com/terser/terser/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official terser/terser repository presents Terser, a JavaScript parser, mangler/compressor and beautifier toolkit."
    source_url: "https://github.com/terser/terser"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official terser/terser package.json at tag v5.51.4 lists acorn ^8.15.0 under dependencies."
    source_url: "https://github.com/terser/terser/blob/v5.51.4/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "5.51.4"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official terser/terser package.json at tag v5.51.4 lists commander ^2.20.0 under dependencies."
    source_url: "https://github.com/terser/terser/blob/v5.51.4/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "5.51.4"
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/terser/terser). README for terser/terser describes “JavaScript parser, mangler/compressor and beautifier toolkit for ES6+.” (heading: Command line usage); install…'
    source_url: https://github.com/terser/terser
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-007"
    claim: "Official esbuild site presents esbuild as an extremely fast bundler and minifier for JavaScript and CSS."
    source_url: "https://esbuild.github.io/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: terser
  type: company
  url: https://github.com/terser
spec:
  interface: cli
  install_methods:
    - npm
    - npx
  primary_workflows:
    - javascript_minification_and_mangling
  config_files: []
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# terser

## Overview
JavaScript parser, mangler/compressor and beautifier toolkit for ES6+.

## When to use
- You are working on a npm project and need: JavaScript parser, mangler/compressor and beautifier toolkit for ES6+.

## When to avoid
- Your license policy cannot accept BSD-2-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install terser
```

## Configuration and usage
See the upstream documentation at https://terser.org; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 5.51.4 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists terser version 5.51.4 under license BSD-2-Clause (accessed 2026-12-12). | registry.npmjs.org/terser | 2026-12-12 |
| `ev-002` | Demand evidence: 124,158,352 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/terser | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
