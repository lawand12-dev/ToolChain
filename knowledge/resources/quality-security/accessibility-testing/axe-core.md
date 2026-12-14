---
schema_version: "2.0.0"
id: "tech:axe-core"
record_revision: 1
kind: "library"
name: "axe-core"
aliases: ["axe-core-npm"]
summary: "axe-core is Deque's open-source accessibility rules engine/library that runs automated WCAG/ARIA checks inside browsers and test runners and returns detailed violation data."
primary_category: "quality-security"
subcategory: "accessibility-testing"
tags: ["open-source", "accessibility", "testing", "frontend", "browser-automation", "javascript", "ci-cd"]
maintainer:
  name: "Deque Systems"
  type: "company"
  url: "https://www.deque.com"
external_ids:
  context7_id: "/dequelabs/axe-core"
  github_repo: "dequelabs/axe-core"
links:
  official_site: "https://www.deque.com/axe/"
  documentation: "https://github.com/dequelabs/axe-core/blob/develop/doc/rule-descriptions.md"
  repository: "https://github.com/dequelabs/axe-core"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/dequelabs/axe-core/security/advisories"
license:
  spdx: "MPL-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MPL-2.0 open-source axe-core library; commercial axe DevTools/extensions are separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "browser"]
languages: ["JavaScript", "TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Run via axe.run() in page, Playwright/Jest injectors, or axe DevTools; returns violations/passes/incomplete."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "4.14.1"
  lts: null
  tracked_majors:
    - major: '1'
      status: eol
      released_at: '2015-06-10'
    - major: '2'
      status: eol
      released_at: '2016-07-11'
      snapshot_path: "knowledge/versions/tech-axe-core/2.md"
      migration_url: "https://registry.npmjs.org/axe-core"
    - major: '3'
      status: unknown
      released_at: '2018-03-19'
    - major: '4'
      status: current
      released_at: '2020-08-03'
fit:
  use_when:
    - statement: "A web team wants automated WCAG checks embedded in unit/E2E tests and CI against rendered pages/components."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Manual AT/screen-reader testing needs (axe is automated only) or native-mobile accessibility audits."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "The de-facto automated rules engine with rich output, balanced against automation covering only part of WCAG conformance."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:pa11y"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare axe-core library checks embedded in tests with Pa11y CLI auditing."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:lighthouse"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare axe-core WCAG rule results with Lighthouse accessibility audits."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:playwright"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Inject axe-core into Playwright tests to assert violations in CI."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["browser_execution", "local_test_execution"]
  trust_notes: "axe-core runs in your page/test context; load pinned versions and treat results as signals requiring manual AT verification."
evidence:
  - id: "ev-001"
    claim: "axe-core is released on GitHub under the MPL-2.0 license."
    source_url: "https://github.com/dequelabs/axe-core"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "The axe-core repository/documentation describes accessibility rules, APIs (axe.run), and integrations for automated testing."
    source_url: "https://github.com/dequelabs/axe-core/blob/develop/doc/rule-descriptions.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "GitHub latest release confirms dequelabs/axe-core latest stable version 4.14.1 (accessed 2026-12-12)."
    source_url: https://github.com/dequelabs/axe-core/releases/tag/v4.14.1
    source_tier: tier2_registry_advisory
    version_scope: "4.14.1"
    observed_at: '2026-12-12'
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:axe-core: versions.tracked_majors (source: https://registry.npmjs.org/axe-core).'
    source_url: https://registry.npmjs.org/axe-core
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/axe-core). npm time: major 1 last published 2015-09-04; major 3 first published 2017-08-09; zero publishes since || npm time: major 2 last publis…'
    source_url: https://registry.npmjs.org/axe-core
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable axe-core version was not pinned in this entry; check npm/GitHub releases before pinning."
  - "Automated coverage percentage vs full WCAG conformance varies by page; manual testing still required."
spec:
  package_ecosystem: "npm"
  package_name: "axe-core"
  install_command: "npm install --save-dev axe-core"
  module_formats: ["esm", "cjs"]
---

# axe-core

## Overview
axe-core is an accessibility testing library/engine from Deque. It evaluates a rendered page or component against a large set of automated WCAG/ARIA rules and returns structured results (violations, passes, incomplete/manual checks) that can be embedded in Jest, Playwright, Cypress, or custom harnesses.

## When to use
- CI accessibility gates on rendered routes/components in existing E2E suites.
- Design-system/component libraries asserting zero critical violations per component.

## When to avoid
- Claiming full WCAG conformance from automation alone; screen-reader/manual review is still needed.
- Native mobile apps, where platform accessibility scanners fit better.

## Installation and setup
Install axe-core as a dev dependency:

```bash
npm install --save-dev axe-core
# plus a runner adapter e.g. @axe-core/playwright or jest-axe
```

## Configuration and usage
Run axe inside a Playwright test:

```
import AxeBuilder from '@axe-core/playwright';
const results = await new AxeBuilder({ page }).analyze();
expect(results.violations).toEqual([]);
```

Tag rules by WCAG level (wcag2a/wcag2aa) and fail only on selected impacts during adoption.

## Limitations and trade-offs
- Automation cannot judge meaningful alt text, focus order quality, or screen-reader UX.
- SPA timing/routing must settle before analysis or results are flaky snapshots.

## Security and trust
- axe-core executes in the tested page context; pin versions and avoid injecting untrusted builds.
- Reports may include page text/selectors; scrub before sharing publicly.

## Version notes
- axe-core rules/tags evolve with WCAG interpretations; pin versions and diff new-rule findings on upgrade.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | axe-core is released on GitHub under the MPL-2.0 license. | https://github.com/dequelabs/axe-core | 2026-12-11 |
| `ev-002` | The axe-core repository/documentation describes accessibility rules, APIs (axe.run), and integrations for automated testing. | https://github.com/dequelabs/axe-core/blob/develop/doc/rule-descriptions.md | 2026-12-11 |

**Unknowns:** Exact latest stable axe-core version was not pinned in this entry; check npm/GitHub releases before pinning. Automated coverage percentage vs full WCAG conformance varies by page; manual testing still required.
