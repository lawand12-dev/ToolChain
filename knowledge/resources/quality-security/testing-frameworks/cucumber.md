---
schema_version: "2.0.0"
id: "tech:cucumber"
record_revision: 1
kind: "library"
name: "Cucumber"
aliases: ["cucumber-js", "@cucumber/cucumber"]
summary: "Cucumber is a BDD acceptance-testing tool that runs executable Gherkin feature files (Given/When/Then) against JavaScript step definitions."
primary_category: "quality-security"
subcategory: "testing-frameworks"
tags: ["open-source", "javascript", "testing", "cli-first", "local-first", "ci-cd"]
maintainer:
  name: "Cucumber Contributors"
  type: "community"
  url: "https://cucumber.io"
external_ids:
  context7_id: "/cucumber/cucumber-js"
  github_repo: "cucumber/cucumber-js"
links:
  official_site: "https://cucumber.io"
  documentation: "https://github.com/cucumber/cucumber-js/tree/main/docs"
  repository: "https://github.com/cucumber/cucumber-js"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/cucumber/cucumber-js/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source JavaScript implementation."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["JavaScript", "TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "This entry covers the JavaScript implementation; the JVM, Ruby, and other Cucumber implementations are separate packages."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "13.3.0"
  lts: null
  tracked_majors: []
fit:
  use_when:
    - statement: "A JavaScript/TypeScript team wants business-readable acceptance scenarios in Gherkin executed against real code."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Plain unit tests are enough (use Vitest/Jest), or scenarios would duplicate UI tests better kept in a browser runner."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Executable specifications improve stakeholder communication, but step-definition glue code needs ongoing maintenance."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:rspec"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare Cucumber Gherkin acceptance tests with RSpec BDD-style examples."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["local_test_execution"]
  trust_notes: "Step definitions execute local application and test code; run untrusted feature suites in isolated CI sandboxes."
evidence:
  - id: "ev-001"
    claim: "Cucumber for JavaScript (cucumber-js) is released on GitHub under the MIT license."
    source_url: "https://github.com/cucumber/cucumber-js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Cucumber-js documentation describes writing Gherkin features and JavaScript step definitions and running cucumber-js."
    source_url: "https://github.com/cucumber/cucumber-js/tree/main/docs"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "GitHub latest release confirms cucumber/cucumber-js latest stable version 13.3.0 (accessed 2026-12-12)."
    source_url: https://github.com/cucumber/cucumber-js/releases/tag/v13.3.0
    source_tier: tier2_registry_advisory
    version_scope: "13.3.0"
    observed_at: '2026-12-12'
unknowns:
  - "Exact latest stable cucumber-js version was not pinned in this entry; check GitHub releases before pinning."
  - "This entry covers the JavaScript implementation only; other official Cucumber implementations (JVM, Ruby) use separate packages."
spec:
  package_ecosystem: "npm"
  package_name: "@cucumber/cucumber"
  install_command: "npm install --save-dev @cucumber/cucumber"
  module_formats: ["esm", "cjs"]
---

# Cucumber

## Overview
Cucumber pairs plain-language `.feature` files written in Gherkin (`Feature`, `Scenario`, `Given`/`When`/`Then`) with step definitions in code. This entry covers Cucumber for JavaScript (`@cucumber/cucumber`), which runs those scenarios in Node.js against your application code or APIs.

## When to use
- Acceptance criteria shared with non-programmers that must execute against the real backend or UI layer.
- Teams pairing Gherkin scenarios with API-level step definitions for regulated workflows.

## When to avoid
- Fast unit feedback loops; keep most tests as plain unit tests and reserve Cucumber for acceptance scenarios.
- Duplicating browser end-to-end suites that Playwright/Cypress already cover.

## Installation and setup
Install cucumber-js as a development dependency:

```bash
npm install --save-dev @cucumber/cucumber
npx cucumber-js --version
```

## Configuration and usage
Pair a feature file with matching step definitions:

```
# features/calculator.feature
Feature: Calculator
  Scenario: Adding numbers
    Given I have a calculator
    When I add 2 and 3
    Then the result should be 5

```

Matching step definitions in `features/steps/calculator.steps.js`:

```javascript
const { Given, When, Then } = require('@cucumber/cucumber');
const assert = require('assert');

let a, b, result;
Given('I have a calculator', function () { a = 0; b = 0; });
When('I add {int} and {int}', function (x, y) { a = x; b = y; result = a + b; });
Then('the result should be {int}', function (expected) { assert.equal(result, expected); });
```

Run the features with `npx cucumber-js`.

## Limitations and trade-offs
- Steps written as long scripts become a second codebase; keep glue thin and push logic into tested helpers.
- Scenario prose can drift from intent if steps assert too loosely; review feature files like code.

## Security and trust
- Step definitions run local code with your credentials; treat untrusted repositories as untrusted execution.
- Do not embed secrets in feature files; inject them via environment in CI.

## Version notes
- cucumber-js releases are not pinned here; check step-definition API changes (Given/When/Then imports) on upgrade.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Cucumber for JavaScript (cucumber-js) is released on GitHub under the MIT license. | https://github.com/cucumber/cucumber-js | 2026-12-11 |
| `ev-002` | Cucumber-js documentation describes writing Gherkin features and JavaScript step definitions and running cucumber-js. | https://github.com/cucumber/cucumber-js/tree/main/docs | 2026-12-11 |

**Unknowns:** Exact latest stable cucumber-js version was not pinned in this entry; check GitHub releases before pinning. This entry covers the JavaScript implementation only; other official Cucumber implementations (JVM, Ruby) use separate packages.
