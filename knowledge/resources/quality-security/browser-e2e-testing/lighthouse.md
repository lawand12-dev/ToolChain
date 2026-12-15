---
schema_version: "2.0.0"
id: "tech:lighthouse"
record_revision: 2
kind: "developer_tool"
name: "Lighthouse"
aliases: ["chrome-lighthouse", "lighthouse-cli"]
summary: "Google's open-source automated auditing tool for web pages that scores performance, accessibility, best practices, and SEO using headless Chrome and lab metrics."
primary_category: "quality-security"
subcategory: "browser-e2e-testing"
tags: ["open-source", "performance", "accessibility", "testing", "frontend", "cli-first", "local-first"]
maintainer:
  name: "Google Chrome Team"
  type: "company"
  url: "https://developer.chrome.com"
external_ids:
  github_repo: "GoogleChrome/lighthouse"
links:
  official_site: "https://developer.chrome.com/docs/lighthouse/overview"
  documentation: "https://developer.chrome.com/docs/devtools/lighthouse/"
  repository: "https://github.com/GoogleChrome/lighthouse"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/GoogleChrome/lighthouse/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source auditing CLI and library."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Also powers Chrome DevTools audits and PageSpeed Insights; scores are lab estimates, not field data."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "13.8.0"
  lts: null
  tracked_majors:
    - major: '1'
      status: eol
      released_at: '2016-08-06'
    - major: '2'
      status: eol
      released_at: '2017-06-30'
      snapshot_path: "knowledge/versions/tech-lighthouse/2.md"
      migration_url: "https://api.github.com/repos/GoogleChrome/lighthouse/releases?per_page=100&page=1"
    - major: '3'
      status: eol
      released_at: '2018-07-11'
      snapshot_path: "knowledge/versions/tech-lighthouse/3.md"
      migration_url: "https://api.github.com/repos/GoogleChrome/lighthouse/releases?per_page=100&page=1"
    - major: '4'
      status: eol
      released_at: '2019-01-16'
      snapshot_path: "knowledge/versions/tech-lighthouse/4.md"
      migration_url: "https://api.github.com/repos/GoogleChrome/lighthouse/releases?per_page=100&page=1"
    - major: '5'
      status: eol
      released_at: '2019-05-08'
      snapshot_path: "knowledge/versions/tech-lighthouse/5.md"
      migration_url: "https://api.github.com/repos/GoogleChrome/lighthouse/releases?per_page=100&page=1"
    - major: '6'
      status: eol
      released_at: '2020-05-19'
      snapshot_path: "knowledge/versions/tech-lighthouse/6.md"
      migration_url: "https://api.github.com/repos/GoogleChrome/lighthouse/releases?per_page=100&page=1"
    - major: '7'
      status: eol
      released_at: '2020-12-18'
      snapshot_path: "knowledge/versions/tech-lighthouse/7.md"
      migration_url: "https://api.github.com/repos/GoogleChrome/lighthouse/releases?per_page=100&page=1"
    - major: '8'
      status: eol
      released_at: '2021-06-02'
      snapshot_path: "knowledge/versions/tech-lighthouse/8.md"
      migration_url: "https://api.github.com/repos/GoogleChrome/lighthouse/releases?per_page=100&page=1"
    - major: '9'
      status: eol
      released_at: '2021-11-16'
      snapshot_path: "knowledge/versions/tech-lighthouse/9.md"
      migration_url: "https://api.github.com/repos/GoogleChrome/lighthouse/releases?per_page=100&page=1"
    - major: '10'
      status: eol
      released_at: '2023-02-09'
      snapshot_path: "knowledge/versions/tech-lighthouse/10.md"
      migration_url: "https://api.github.com/repos/GoogleChrome/lighthouse/releases?per_page=100&page=1"
    - major: '11'
      status: unknown
      released_at: '2023-08-03'
    - major: '12'
      status: unknown
      released_at: '2024-04-22'
    - major: '13'
      status: current
      released_at: '2025-10-10'
fit:
  use_when:
    - statement: "A web team wants repeatable lab audits for performance budgets, accessibility checks, and SEO/best-practice regressions in CI."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need real-user field metrics (use CrUX/RUM data) or deterministic end-to-end assertions (use Playwright)."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Standardised category scores and actionable audits, but lab scores vary with CPU/network conditions and are not production percentiles."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The Lighthouse CLI runs on Node.js and launches Chrome for audits."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:chrome-devtools"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Lighthouse audits can be run from Chrome DevTools as well as from the command line."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:web-vitals"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Lighthouse estimates performance and quality in laboratory audits while web-vitals measures field Web Vitals from real user visits."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["browser_process", "outbound_network"]
  trust_notes: "Drives a local Chrome instance against target URLs; only audit pages you are authorised to test."
evidence:
  - id: "ev-001"
    claim: "Lighthouse is released on GitHub under the Apache-2.0 license."
    source_url: "https://github.com/GoogleChrome/lighthouse/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Chrome documentation describes Lighthouse audits, scoring categories, and running it from the CLI or DevTools."
    source_url: "https://developer.chrome.com/docs/lighthouse/overview"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official GoogleChrome/lighthouse release v13.8.0 confirms Lighthouse version 13.8.0."
    source_url: "https://github.com/GoogleChrome/lighthouse/releases/tag/v13.8.0"
    source_tier: "tier1_official_primary"
    version_scope: "13.8.0"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official GoogleChrome/lighthouse releases page publishes the 13.x release history used for tracked majors."
    source_url: "https://github.com/GoogleChrome/lighthouse/releases"
    source_tier: "tier1_official_primary"
    version_scope: "13.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official GoogleChrome/lighthouse releases page lists versioned Lighthouse releases."
    source_url: "https://github.com/GoogleChrome/lighthouse/releases"
    source_tier: "tier1_official_primary"
    version_scope: "13.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable Lighthouse version was not pinned in this entry; check GitHub releases before pinning."
  - "Scoring weights and audit thresholds change between Lighthouse majors and need re-baselining."
spec:
  interface: "cli"
  install_methods: ["npm", "npx", "chrome_devtools"]
  primary_workflows: ["performance_audit", "accessibility_audit", "seo_audit", "ci_budget_checks"]
  config_files: ["lighthouserc.js"]
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: false
---

# Lighthouse

## Overview
Lighthouse is Google's automated web-page auditor: it loads a page in headless Chrome under controlled conditions and produces scored reports for performance, accessibility, best practices, and SEO, each backed by individual audits with diagnostics.

## When to use
- CI budget checks on key pages (performance scores, Core Web Vitals lab estimates, accessibility audits).
- Pre-release audits of marketing/docs pages where SEO and accessibility regressions are costly.

## When to avoid
- Measuring real-user experience; lab data cannot replace field/RUM measurement.
- Asserting application behaviour, which needs functional E2E tests rather than audits.

## Installation and setup
Run Lighthouse via npx without a global install, or install the CLI:

```bash
npx lighthouse --version
# or pin it as a dev dependency:
npm install --save-dev lighthouse
```

## Configuration and usage
Audit a URL and write a JSON report for CI tooling:

```
lighthouse https://example.com --output=json --output-path=./lighthouse-report.json --chrome-flags='--headless=new --no-sandbox'
```

```bash
npx lighthouse https://example.com --view
```

## Limitations and trade-offs
- Scores fluctuate with machine load and network throttling; use medians/minimum runs in CI rather than single runs.
- Performance budgets need explicit `--budget-path`/assertions or scores alone will not fail a build.

## Security and trust
- Lighthouse launches Chrome with access to target pages; collect reports carefully if pages contain sensitive data.
- Output reports can embed page content traces; review before publishing artifacts.

## Version notes
- Versions are not pinned here; scoring changes between majors, so re-baseline budgets on upgrade.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Lighthouse is released on GitHub under the Apache-2.0 license. | https://github.com/GoogleChrome/lighthouse/blob/main/LICENSE | 2026-12-11 |
| `ev-002` | Official Chrome documentation describes Lighthouse audits, scoring categories, and running it from the CLI or DevTools. | https://developer.chrome.com/docs/lighthouse/overview | 2026-12-11 |

**Unknowns:** Exact latest stable Lighthouse version was not pinned in this entry; check GitHub releases before pinning. Scoring weights and audit thresholds change between Lighthouse majors and need re-baselining.
