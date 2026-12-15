---
schema_version: "2.0.0"
id: "tech:chromatic"
record_revision: 2
kind: "developer_tool"
name: "chromatic"
aliases: []
summary: "Automate visual testing across browsers. Gather UI feedback. Versioned documentation."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source"]
external_ids: {npm_package: "chromatic", github_repo: "chromaui/chromatic-cli"}
links:
  official_site: "https://www.chromatic.com"
  documentation: https://www.chromatic.com/docs/cli
  repository: "https://github.com/chromaui/chromatic-cli"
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
  note: "Listed on the npm registry at version 18.19.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"18.19.1","lts":null,"tracked_majors":[{"major":"7","status":"eol","released_at":"2023-10-04"},{"major":"8","status":"eol","released_at":"2023-11-09","snapshot_path":"knowledge/versions/tech-chromatic/8.md","migration_url":"https://registry.npmjs.org/chromatic"},{"major":"9","status":"eol","released_at":"2023-11-10","snapshot_path":"knowledge/versions/tech-chromatic/9.md","migration_url":"https://registry.npmjs.org/chromatic"},{"major":"10","status":"unknown","released_at":"2023-12-01"},{"major":"11","status":"unknown","released_at":"2024-02-22"},{"major":"12","status":"unknown","released_at":"2025-05-24"},{"major":"13","status":"unknown","released_at":"2025-06-16"},{"major":"14","status":"unknown","released_at":"2026-02-02"},{"major":"15","status":"unknown","released_at":"2026-02-02"},{"major":"16","status":"unknown","released_at":"2026-03-23"},{"major":"17","status":"unknown","released_at":"2026-05-19"},{"major":"18","status":"current","released_at":"2026-07-01"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Automate visual testing across browsers. Gather UI feedback. Versioned documentation."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:semver
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:storybook
    relation: works_with
    conditions: "The Chromatic CLI publishes Storybook builds to Chromatic and kicks off visual tests when enabled."
    status: verified
    evidence_ids: ["ev-004"]
  - target_id: tech:github-actions
    relation: works_with
    conditions: "The Chromatic CLI runs in CI pipelines to publish Storybook and run visual tests on proposed changes."
    status: conditional
    evidence_ids: ["ev-003"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official chromaui/chromatic-cli LICENSE file states the MIT license terms for the project.", source_url: "https://raw.githubusercontent.com/chromaui/chromatic-cli/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official chromaui/chromatic-cli release v18.19.1 confirms version 18.19.1 of chromatic is published.", source_url: "https://github.com/chromaui/chromatic-cli/releases/tag/v18.19.1", source_tier: "tier1_official_primary", version_scope: "18.19.1", observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official Chromatic CLI documentation describes publishing Storybook builds to Chromatic and running visual tests from the command line."
    source_url: "https://www.chromatic.com/docs/cli"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official chromaui/chromatic-cli README states the CLI publishes your Storybook to Chromatic and kicks off tests if they are enabled."
    source_url: "https://raw.githubusercontent.com/chromaui/chromatic-cli/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official chromaui/chromatic-cli releases page publishes the 18.x release history for chromatic."
    source_url: "https://github.com/chromaui/chromatic-cli/releases"
    source_tier: "tier1_official_primary"
    version_scope: "18.x"
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/chromaui/chromatic-cli). README for chromaui/chromatic-cli describes “Automate visual testing across browsers. Gather UI feedback. Versioned documentation.” (headi…'
    source_url: https://github.com/chromaui/chromatic-cli
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-007"
    claim: "Official chromaui/chromatic-cli repository is the source repository for the Chromatic CLI."
    source_url: "https://github.com/chromaui/chromatic-cli"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: chromaui
  type: company
  url: https://github.com/chromaui
spec:
  interface: cli
  install_methods:
    - npm
  primary_workflows:
    - visual_regression_testing
    - storybook_publishing_and_review
  config_files: []
  ci_integration: null
  offline_capable: false
  lsp_or_ide_support: false
---

# chromatic

## Overview
Automate visual testing across browsers. Gather UI feedback. Versioned documentation.

## When to use
- You are working on a npm project and need: Automate visual testing across browsers. Gather UI feedback. Versioned documentation.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install chromatic
```

## Configuration and usage
See the upstream documentation at https://www.chromatic.com; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 18.19.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists chromatic version 18.19.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/chromatic | 2026-12-12 |
| `ev-002` | Demand evidence: 12,070,570 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/chromatic | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
