---
schema_version: "2.0.0"
id: "tech:htmlhint"
record_revision: 2
kind: "developer_tool"
name: "htmlhint"
aliases: []
summary: "The Static Code Analysis Tool for your HTML."
primary_category: "quality-security"
subcategory: "linting-formatting"
tags: ["open-source"]
external_ids: {npm_package: "htmlhint", github_repo: "htmlhint/HTMLHint"}
links:
  official_site: "https://htmlhint.com"
  documentation: "https://htmlhint.com/getting-started/"
  repository: "https://github.com/htmlhint/HTMLHint"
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
  note: "Listed on the npm registry at version 1.9.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.9.2", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2018-09-03"}, {major: "1", status: "current", released_at: "2021-11-26"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: The Static Code Analysis Tool for your HTML."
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
  - target_id: tech:glob
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official HTMLHint LICENSE.md file states MIT terms.", source_url: "https://raw.githubusercontent.com/htmlhint/HTMLHint/HEAD/LICENSE.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official htmlhint/HTMLHint repository presents HTMLHint as the static code analysis tool for HTML.", source_url: "https://github.com/htmlhint/HTMLHint", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official htmlhint/HTMLHint repository is the project repository for HTMLHint."
    source_url: "https://github.com/htmlhint/HTMLHint"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official HTMLHint package.json at v1.9.2 lists chalk 4.1.2 as a dependency."
    source_url: "https://raw.githubusercontent.com/htmlhint/HTMLHint/v1.9.2/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "1.9.2"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official HTMLHint package.json at v1.9.2 lists commander 11.1.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/htmlhint/HTMLHint/v1.9.2/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "1.9.2"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official HTMLHint package.json at v1.9.2 lists glob ^13.0.6 as a dependency."
    source_url: "https://raw.githubusercontent.com/htmlhint/HTMLHint/v1.9.2/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "1.9.2"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official htmlhint/HTMLHint releases page publishes the HTMLHint release history used for tracked majors."
    source_url: "https://github.com/htmlhint/HTMLHint/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-008
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/htmlhint/HTMLHint). README for htmlhint/HTMLHint describes “The Static Code Analysis Tool for your HTML.” (heading: Table of Contents); install tokens seen: npm; c…'
    source_url: https://github.com/htmlhint/HTMLHint
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: htmlhint
  type: company
  url: https://github.com/htmlhint
spec:
  interface: cli
  install_methods:
    - npm
  primary_workflows:
    - html_static_analysis
    - markup_linting
  config_files:
    - .htmlhintrc
  ci_integration: null
  offline_capable: true
  lsp_or_ide_support: false
---

# htmlhint

## Overview
The Static Code Analysis Tool for your HTML.

## When to use
- You are working on a npm project and need: The Static Code Analysis Tool for your HTML.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install htmlhint
```

## Configuration and usage
See the upstream documentation at https://htmlhint.com; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.9.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official HTMLHint LICENSE.md file states MIT terms. | https://raw.githubusercontent.com/htmlhint/HTMLHint/HEAD/LICENSE.md | 2026-12-15 |
| `ev-002` | Official htmlhint/HTMLHint repository presents HTMLHint as the static code analysis tool for HTML. | https://github.com/htmlhint/HTMLHint | 2026-12-15 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
