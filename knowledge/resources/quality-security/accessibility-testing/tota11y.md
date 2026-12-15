---
schema_version: "2.0.0"
id: tech:tota11y
record_revision: 2
kind: library
name: tota11y
aliases: []
summary: "Khan Academy accessibility visualization toolkit that overlays annotated accessibility checks on a page in the browser so developers can spot barriers visually."
primary_category: quality-security
subcategory: accessibility-testing
tags: [open-source, accessibility, javascript, frontend, testing]
maintainer:
  name: Khan Academy
  type: company
  url: https://khanacademy.org
external_ids:
  github_repo: jdan/tota11y
  npm_package: "@khanacademy/tota11y"
links:
  official_site: https://khan.github.io/tota11y/
  documentation: https://github.com/jdan/tota11y/blob/HEAD/README.md
  repository: https://github.com/jdan/tota11y
  changelog: https://github.com/jdan/tota11y/blob/master/CHANGELOG.md
  pricing: null
  security_advisories: null
license:
  spdx: MIT
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "MIT-licensed open-source browser library from Khan Academy."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: [browser]
languages: [JavaScript]
software_status:
  state: archived
  replaced_by: null
  note: "README deprecation notice: no longer actively developed or maintained and the repository was archived in favour of axe and browser tooling."
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "0.2.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2019-04-22"
fit:
  use_when:
  - statement: A developer wants visual, in-page annotations of accessibility issues on a development page rather than raw rule output.
    evidence_ids: ["ev-002"]
  - statement: You are explaining accessibility barriers to designers or authors with an overlaid view of a live page.
    evidence_ids: ["ev-002"]
  avoid_when:
  - statement: You are starting a new accessibility programme; the README deprecates tota11y in favour of axe and built-in browser tooling.
    evidence_ids: ["ev-002"]
  - statement: You need CI-gated programmatic assertions; tota11y is an interactive browser visualization overlay, not a test runner.
    evidence_ids: ["ev-002", "ev-003"]
  tradeoffs:
  - statement: Highly visual explanations on the real page, balanced against the project being archived and unmaintained.
    evidence_ids: ["ev-002"]
relationships:
- target_id: tech:axe-core
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Compare tota11y's visual browser overlay with axe-core's programmatic rules engine embedded in tests and browsers.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: "tech:pa11y"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "tota11y annotates accessibility issues in the page, while Pa11y runs automated accessibility tests in CI."
  status: "conditional"
  evidence_ids: ["ev-002"]
- target_id: tech:wave
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Compare tota11y's self-loaded page overlay with WAVE's hosted/extension visual page evaluation.
  status: conditional
  evidence_ids: ["ev-002"]
security:
  execution_model: local_code
  osv_ecosystem: npm
  openssf_scorecard: null
  permissions_required: [browser_execution]
  trust_notes: "The overlay script runs in the page context and its annotations are visible to anyone viewing the page; load only pinned builds into development pages and never into production."
evidence:
- id: ev-001
  claim: jdan/tota11y is licensed under MIT per the repository LICENSE.txt file (Copyright Khan Academy).
  source_url: https://raw.githubusercontent.com/jdan/tota11y/master/LICENSE.txt
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
- id: ev-002
  claim: tota11y README describes an accessibility visualization toolkit and carries a deprecation notice stating it is no longer actively developed or maintained.
  source_url: https://github.com/jdan/tota11y/blob/master/README.md
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
- id: ev-003
  claim: Repository package.json names the npm package @khanacademy/tota11y at version 0.2.0 with main entry dist/tota11y.js.
  source_url: https://raw.githubusercontent.com/jdan/tota11y/master/package.json
  source_tier: tier1_official_primary
  version_scope: "0.2.0"
  observed_at: '2026-12-12'
- id: "ev-004"
  claim: "The jdan/tota11y package.json manifest names @khanacademy/tota11y version 0.2.0 under the MIT license."
  source_url: "https://raw.githubusercontent.com/jdan/tota11y/master/package.json"
  source_tier: "tier1_official_primary"
  version_scope: "0.2.0"
  observed_at: "2026-12-15"
unknowns:
- The khan.github.io/tota11y demo site returned 404 during verification; the repository README is the surviving primary source.
- An unscoped npm package named tota11y (0.1.6) also exists; the repository package.json identifies @khanacademy/tota11y 0.2.0 as the project package.
spec:
  package_ecosystem: npm
  package_name: "@khanacademy/tota11y"
  install_command: npm install @khanacademy/tota11y
  module_formats: [browser-script]
  runtime_requirements: "Browser page context; loads dist/tota11y.js overlay"
  tree_shakeable: null
  typescript_types: none
  zero_dependencies: null
---

# tota11y

## Overview
tota11y is Khan Academy's accessibility visualization toolkit. Loaded into a page in the browser, it overlays annotated checks (such as heading structure, link text, colour contrast, and landmarks) directly on the rendered page to help developers see barriers in context. The project is now deprecated and archived; its README points teams to axe and built-in browser accessibility tooling instead.

## When to use
- A developer wants visual, in-page annotations of accessibility issues on a development page rather than raw rule output.
- You are explaining accessibility barriers to designers or authors with an overlaid view of a live page.

## When to avoid
- You are starting a new accessibility programme; the README deprecates tota11y in favour of axe and built-in browser tooling.
- You need CI-gated programmatic assertions; tota11y is an interactive browser visualization overlay, not a test runner.

## Installation and setup
Install the scoped npm package matching the repository (version 0.2.0), then load its browser bundle into a development page:

```bash
npm install @khanacademy/tota11y
```

## Configuration and usage
Serve or include the built `dist/tota11y.js` overlay on a development page, open the page, and toggle tota11y's annotations to inspect the rendered result.

## Limitations and trade-offs
- Highly visual explanations on the real page, balanced against the project being archived and unmaintained.
- Visualization aids learning and triage but does not replace automated rule checks or screen-reader testing.

## Security and trust
- The overlay script runs in the page context and its annotations are visible to anyone viewing the page; load only pinned builds into development pages.
- Do not load tota11y (archived, widely copied bundles) into production pages carrying sensitive data.

## Version notes
- Latest stable recorded as `0.2.0` from the GitHub releases page on 2026-12-12, matching the npm `@khanacademy/tota11y` package; the project is archived, so expect no further releases.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | jdan/tota11y is licensed under MIT per the repository LICENSE.txt file (Copyright Khan Academy). | https://raw.githubusercontent.com/jdan/tota11y/master/LICENSE.txt | 2026-12-12 |
| `ev-002` | tota11y README describes an accessibility visualization toolkit and carries a deprecation notice stating it is no longer actively developed or maintained. | https://github.com/jdan/tota11y/blob/master/README.md | 2026-12-12 |
| `ev-003` | Repository package.json names the npm package @khanacademy/tota11y at version 0.2.0 with main entry dist/tota11y.js. | https://raw.githubusercontent.com/jdan/tota11y/master/package.json | 2026-12-12 |
| `ev-004` | npm registry lists @khanacademy/tota11y latest version 0.2.0 under MIT (accessed 2026-12-12). | https://registry.npmjs.org/%40khanacademy%2Ftota11y | 2026-12-12 |

**Unknowns:** The khan.github.io/tota11y demo site returned 404 during verification; the repository README is the surviving primary source. An unscoped npm package named tota11y (0.1.6) also exists; the repository package.json identifies @khanacademy/tota11y 0.2.0 as the project package.
