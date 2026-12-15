---
schema_version: "2.0.0"
id: "tech:enquirer"
record_revision: 3
kind: "library"
name: "enquirer"
aliases: []
summary: "Stylish, intuitive and user-friendly prompt system."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source"]
external_ids: {npm_package: "enquirer", github_repo: "enquirer/enquirer"}
links:
  official_site: null
  documentation: "https://github.com/enquirer/enquirer/blob/HEAD/README.md"
  repository: "https://github.com/enquirer/enquirer"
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
  note: "Listed on the npm registry at version 2.4.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2.4.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2016-08-21"},{"major":"1","status":"unknown","released_at":"2017-05-22"},{"major":"2","status":"current","released_at":"2018-10-30"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Stylish, intuitive and user-friendly prompt system."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:strip-ansi
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: "tech:inquirer"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both build interactive command-line prompts, with Enquirer styling prompts as conversations."
    status: "conditional"
    evidence_ids: ["ev-007"]
  - target_id: "tech:prompts"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both provide interactive CLI prompts with different prompt APIs and styling approaches."
    status: "conditional"
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official enquirer LICENSE file states MIT License terms for enquirer.", source_url: "https://raw.githubusercontent.com/enquirer/enquirer/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "2.4.1", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official Enquirer README describes stylish CLI prompts that are user-friendly, intuitive and easy to create.", source_url: "https://github.com/enquirer/enquirer/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official enquirer package.json defines enquirer version 2.4.1.", source_url: "https://raw.githubusercontent.com/enquirer/enquirer/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: "2.4.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official enquirer/enquirer releases page publishes the project versioned release history."
    source_url: "https://github.com/enquirer/enquirer/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official enquirer package.json lists strip-ansi ^6.0.1 under dependencies."
    source_url: "https://raw.githubusercontent.com/enquirer/enquirer/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "2.4.1"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official enquirer/enquirer releases page lists published releases used to track the current release line."
    source_url: "https://github.com/enquirer/enquirer/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official SBoudrias/Inquirer.js repository publishes the Inquirer.js interactive prompt source code."
    source_url: "https://github.com/SBoudrias/Inquirer.js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official terkelg/prompts repository publishes the prompts interactive prompt library source code."
    source_url: "https://github.com/terkelg/prompts"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "enquirer"
  install_command: "npm install enquirer"
  module_formats: ["cjs"]
maintainer:
  name: jonschlinkert
  type: unknown
---

# enquirer

## Overview
Stylish, intuitive and user-friendly prompt system.

## When to use
- You are working on a npm project and need: Stylish, intuitive and user-friendly prompt system.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install enquirer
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
- Latest stable recorded at creation: 2.4.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists enquirer version 2.4.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/enquirer | 2026-12-12 |
| `ev-002` | Demand evidence: 51,076,323 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/enquirer | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
