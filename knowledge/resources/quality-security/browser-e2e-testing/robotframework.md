---
schema_version: "2.0.0"
id: "tech:robotframework"
record_revision: 2
kind: "library"
name: "Robot Framework"
aliases: ["robot-framework"]
summary: "Robot Framework is a Python-based keyword-driven test automation framework using a tabular plain-text syntax for acceptance, end-to-end, and RPA-style tests."
primary_category: "quality-security"
subcategory: "browser-e2e-testing"
tags: ["open-source", "python", "testing", "e2e-testing", "browser-automation", "local-first", "ci-cd", "extensible"]
maintainer:
  name: "Robot Framework Contributors"
  type: "community"
  url: "https://robotframework.org"
external_ids:
  github_repo: "robotframework/robotframework"
links:
  official_site: "https://robotframework.org"
  documentation: "https://robotframework.org/robotframework/latest/RobotFrameworkUserGuide.html"
  repository: "https://github.com/robotframework/robotframework"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/robotframework/robotframework/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source keyword-driven testing framework."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Libraries (SeleniumLibrary, Browser, requests) provide keywords; suites are .robot files run with the robot command."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "7.5.1"
  lts: null
  tracked_majors:
    - major: '2'
      status: eol
      released_at: '2013-11-26'
    - major: '3'
      status: eol
      released_at: '2015-12-31'
      snapshot_path: "knowledge/versions/tech-robotframework/3.md"
      migration_url: "https://pypi.org/pypi/robotframework/json"
    - major: '4'
      status: eol
      released_at: '2021-03-11'
      snapshot_path: "knowledge/versions/tech-robotframework/4.md"
      migration_url: "https://pypi.org/pypi/robotframework/json"
    - major: '5'
      status: eol
      released_at: '2022-03-23'
      snapshot_path: "knowledge/versions/tech-robotframework/5.md"
      migration_url: "https://pypi.org/pypi/robotframework/json"
    - major: '6'
      status: unknown
      released_at: '2022-10-19'
    - major: '7'
      status: current
      released_at: '2024-01-11'
fit:
  use_when:
    - statement: "QA and engineering teams want readable keyword-driven acceptance/E2E tests decoupled from a single programming language."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Developer-centric unit tests, or teams that want typed code-driven browser tests (Playwright) as the primary suite."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Highly readable, library-extensible suites and logs, balanced against tabular syntax limits for complex programming logic."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:selenium"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Robot Framework commonly drives browsers through SeleniumLibrary keywords."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:playwright"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare keyword-driven Robot Framework suites with code-driven Playwright tests."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:python"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Robot Framework test libraries can be written in Python, and the framework's Python package is installed for running suites."
    status: "conditional"
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["local_test_execution", "outbound_network"]
  trust_notes: "Robot libraries are executable Python/browser code; only use trusted libraries and test data, and keep credentials out of plain-text suites/logs."
evidence:
  - id: "ev-001"
    claim: "Robot Framework core is released on GitHub under the Apache-2.0 license."
    source_url: "https://github.com/robotframework/robotframework"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Robot Framework user guide describes keyword-driven test data, libraries, and running suites with the robot command."
    source_url: "https://robotframework.org/robotframework/latest/RobotFrameworkUserGuide.html"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official robotframework/robotframework release v7.5.1 confirms version 7.5.1 in this record."
    source_url: "https://github.com/robotframework/robotframework/releases/tag/v7.5.1"
    source_tier: "tier1_official_primary"
    version_scope: "7.5.1"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official robotframework/robotframework releases page publishes the Robot Framework release history used for tracked majors."
    source_url: "https://github.com/robotframework/robotframework/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official robotframework/robotframework releases page lists versioned Robot Framework releases with publication dates."
    source_url: "https://github.com/robotframework/robotframework/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Robot Framework site describes Robot Framework libraries written in Python, Java, and other languages."
    source_url: "https://robotframework.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable Robot Framework version was not pinned in this entry; check PyPI/GitHub releases before pinning."
  - "Individual library (SeleniumLibrary/Browser) versions are separate projects; pin them per suite."
spec:
  package_ecosystem: "pypi"
  package_name: "robotframework"
  install_command: "pip install robotframework"
  module_formats: ["pypi"]
---

# Robot Framework

## Overview
Robot Framework is a generic keyword-driven acceptance-testing framework originally built on Python. Test suites are plain-text `.robot` files composed of keywords from imported libraries (for browsers, APIs, or custom code), executed with the `robot` command and reported as HTML logs/reports.

## When to use
- Acceptance and end-to-end suites shared between QA and developers in readable keyword form.
- API-driven and browser-driven regression gates in CI with rich logs.

## When to avoid
- Fine-grained unit tests, where pytest/JUnit-style code frameworks fit better.
- Suites needing heavy imperative programming logic in every test.

## Installation and setup
Install Robot Framework and a browser library:

```bash
pip install robotframework robotframework-seleniumlibrary
robot --version
python -m seleniumlibrary.install_driver chrome
```

## Configuration and usage
Write a minimal suite using SeleniumLibrary keywords:

```
*** Settings ***
Library    SeleniumLibrary

*** Test Cases ***
Example Opens Site
    Open Browser    https://example.org    chrome
    Title Should Be    Example Domain
    Close Browser
```

Run it with `robot suite.robot`; outputs land in `log.html`/`report.html` by default.

## Limitations and trade-offs
- Complex logic in tabular syntax becomes awkward; push it into custom Python libraries.
- Library ecosystem versions move independently; pin framework and libraries together.

## Security and trust
- Suites and logs can contain URLs/data; use test credentials only and scrub logs before sharing.
- Only import trusted Robot libraries — they execute arbitrary code.

## Version notes
- Robot Framework releases track Python versions; library compatibility (e.g. SeleniumLibrary) should be checked on upgrade.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Robot Framework core is released on GitHub under the Apache-2.0 license. | https://github.com/robotframework/robotframework | 2026-12-11 |
| `ev-002` | Official Robot Framework user guide describes keyword-driven test data, libraries, and running suites with the robot command. | https://robotframework.org/robotframework/latest/RobotFrameworkUserGuide.html | 2026-12-11 |

**Unknowns:** Exact latest stable Robot Framework version was not pinned in this entry; check PyPI/GitHub releases before pinning. Individual library (SeleniumLibrary/Browser) versions are separate projects; pin them per suite.
