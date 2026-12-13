---
schema_version: "2.0.0"
id: "tech:pa11y"
record_revision: 2
kind: "developer_tool"
name: "pa11y"
aliases: ["pa11y-cli"]
summary: "Pa11y is an open-source command-line accessibility testing tool that loads pages in headless Chrome and reports WCAG/Section 508 issues for CI and local audits."
primary_category: "quality-security"
subcategory: "accessibility-testing"
tags: ["open-source", "accessibility", "testing", "cli-first", "ci-cd", "frontend", "browser-automation"]
maintainer:
  name: "Pa11y Contributors"
  type: "community"
  url: "https://pa11y.org"
external_ids:
  github_repo: "pa11y/pa11y"
links:
  official_site: "https://pa11y.org"
  documentation: null
  repository: "https://github.com/pa11y/pa11y"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/pa11y/pa11y/security/advisories"
license:
  spdx: "LGPL-3.0"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Open-source Pa11y tool; exact licence terms were not pinned in this entry."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "CLI runs headless Chrome via puppeteer; pa11y-ci runs URL lists, config via .pa11yci JSON."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "10.0.0"
  lts: null
  tracked_majors:
    - major: '7'
      status: unknown
      released_at: "2024-01-16"
    - major: '8'
      status: unknown
      released_at: "2024-03-27"
    - major: '9'
      status: unknown
      released_at: "2025-05-09"
    - major: '10'
      status: current
      released_at: "2026-08-28"
fit:
  use_when:
    - statement: "A team wants simple CLI/CI page audits (single URL or sitemap lists) reporting WCAG issues without embedding a library in tests."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Component-level TDD assertions inside a test runner (axe-core fits) or manual screen-reader evaluation."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Dead-simple CLI audits with CI mode, balanced against page-by-page browser startup and automated-only coverage limits."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:axe-core"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare Pa11y CLI auditing with axe-core rules embedded in test suites."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:puppeteer"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Pa11y drives headless Chrome through Puppeteer under the hood."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:wave"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare Pa11y CLI/CI WCAG audits with WAVE's visual page-overlay evaluation for overlapping automated accessibility checks."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["browser_execution", "outbound_network"]
  trust_notes: "Pa11y loads target pages in headless Chrome; audit only authorised/staging URLs, use dummy data, and pin the npm package in CI."
evidence:
  - id: "ev-001"
    claim: "Pa11y source and CLI are published on GitHub; its exact licence terms were not pinned in this entry."
    source_url: "https://github.com/pa11y/pa11y"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "The Pa11y README/documentation describes command-line and CI usage, standards (WCAG2AA), and configuration."
    source_url: "https://github.com/pa11y/pa11y#readme"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "GitHub latest release confirms pa11y/pa11y latest stable version 10.0.0 and license LGPL-3.0 (accessed 2026-12-12)."
    source_url: https://github.com/pa11y/pa11y/releases/tag/10.0.0
    source_tier: tier2_registry_advisory
    version_scope: "10.0.0"
    observed_at: '2026-12-12'
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:pa11y: versions.tracked_majors (source: https://github.com/pa11y/pa11y/releases).'
    source_url: https://github.com/pa11y/pa11y/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable Pa11y version was not pinned in this entry; check npm/GitHub releases before pinning."
  - "Exact licence terms were not pinned here; confirm in the repository if redistribution matters."
spec:
  interface: "cli"
  install_methods: ["npm_global", "npx"]
  primary_workflows: ["accessibility_audit", "ci_audit"]
  config_files: [".pa11yci", "pa11y.json"]
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: false
---

# pa11y

## Overview
Pa11y is a command-line accessibility testing tool for web pages. It launches headless Chrome, loads a URL, waits for the page, and reports accessibility errors/warnings/notices against selectable standards (such as WCAG2AA), with a CI companion (`pa11y-ci`) for auditing lists of URLs from config files.

## When to use
- Quick local audits of marketing/docs pages and staging routes.
- CI jobs auditing sitemaps/route lists with threshold gates.

## When to avoid
- In-test component assertions; embed axe-core in the runner for those.
- Pages requiring authenticated complex flows without a scripted Pa11y action setup.

## Installation and setup
Install Pa11y from npm:

```bash
npm install -g pa11y
pa11y --version
# or per-project: npm install --save-dev pa11y pa11y-ci
```

## Configuration and usage
Audit a URL and configure CI runs:

```
pa11y https://example.org
# .pa11yci
{ "defaults": { "standard": "WCAG2AA", "threshold": 0 } }
pa11y-ci --config .pa11yci
```

Use `actions` in config for clicks/waits on JS-heavy pages; keep actions deterministic.

## Limitations and trade-offs
- Starts a real browser per run, so large sitemaps are slow; parallelise in CI deliberately.
- Automated output still needs manual remediation knowledge and AT verification.

## Security and trust
- Only audit authorised/staging URLs with test data; pages can phone home/trackers.
- Config actions execute browser steps; review committed configs like test code.

## Version notes
- Pa11y majors track Chrome/Puppeteer changes; pin versions and re-check installed Chrome availability in CI images.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Pa11y source and CLI are published on GitHub; its exact licence terms were not pinned in this entry. | https://github.com/pa11y/pa11y | 2026-12-11 |
| `ev-002` | The Pa11y README/documentation describes command-line and CI usage, standards (WCAG2AA), and configuration. | https://github.com/pa11y/pa11y#readme | 2026-12-11 |

**Unknowns:** Exact latest stable Pa11y version was not pinned in this entry; check npm/GitHub releases before pinning. Exact licence terms were not pinned here; confirm in the repository if redistribution matters.
