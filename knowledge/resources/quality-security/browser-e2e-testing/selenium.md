---
schema_version: "2.0.0"
id: "tech:selenium"
record_revision: 1
kind: "framework"
name: "Selenium"
aliases: ["Selenium WebDriver", "Selenium 4"]
summary: "Apache-2.0 browser automation framework driving Chrome, Firefox, Edge, and Safari through the W3C WebDriver standard from Java, Python, C#, Ruby, JavaScript, and Kotlin."
primary_category: "quality-security"
subcategory: "browser-e2e-testing"
tags: ["open-source", "e2e-testing", "browser-automation", "testing", "python", "javascript", "typescript", "ci-cd"]
maintainer:
  name: "Selenium Project (Software Freedom Conservancy)"
  type: "foundation"
  url: "https://www.selenium.dev"
external_ids:
  github_repo: "seleniumhq/selenium"
  npm_package: "selenium-webdriver"
  pypi_package: "selenium"
  purl: "pkg:pypi/selenium"
  context7_id: "/seleniumhq/selenium"
links:
  official_site: "https://www.selenium.dev"
  documentation: "https://www.selenium.dev/documentation/"
  repository: "https://github.com/seleniumhq/selenium"
  changelog: "https://github.com/seleniumhq/selenium/releases"
  security_advisories: "https://github.com/seleniumhq/selenium/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source framework; Selenium Grid infrastructure and CI machines are self-operated costs."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "browser"]
languages: ["Java", "Python", "C#", "Ruby", "JavaScript", "Kotlin"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained with frequent 4.x releases; selenium-4.55.0 verified on 2026-12-11 via GitHub releases and PyPI."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "4.55.0"
  lts: null
  tracked_majors:
    - major: "4"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You need real-browser automation across Chrome, Firefox, Edge, and Safari via the W3C WebDriver standard in your existing language."
      evidence_ids: ["ev-002"]
    - statement: "You must scale dozens of browser sessions through Selenium Grid in a self-hosted CI farm."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You want built-in auto-waiting assertions, tracing, and a batteries-included test runner; Playwright provides those out of the box."
      evidence_ids: ["ev-002"]
    - statement: "Your suite is Chromium-only component testing where dev-server integration matters more than multi-browser coverage."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Maximum browser and language interoperability via W3C WebDriver, traded against DIY waits, reporting, and driver management."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:playwright"
    relation: "alternative_to"
    source_version_range: ">=4.55"
    target_version_range: null
    conditions: "Both automate real browsers end-to-end; Selenium standardizes on W3C WebDriver across vendors, Playwright uses patched browsers with a built-in runner."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:cypress"
    relation: "alternative_to"
    source_version_range: ">=4.55"
    target_version_range: null
    conditions: "Both run in-browser E2E tests; Cypress targets Chromium-family dev workflows, Selenium targets cross-browser enterprise estates."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:puppeteer"
    relation: "alternative_to"
    source_version_range: ">=4.55"
    target_version_range: null
    conditions: "Both drive browsers programmatically; Puppeteer is Node/CDP-first for Chromium, Selenium is multi-language W3C WebDriver."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: tech:trio
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:urllib3
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:websocket-client
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:ws
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["browser_process", "outbound_network", "workspace_read_write"]
  trust_notes: "Grid hubs accept remote sessions — lock them to private networks with authenticated endpoints; browser drivers must match installed browser versions or sessions fail insecurely disabled."
evidence:
  - id: "ev-001"
    claim: "Selenium selenium-4.55.0 is published on GitHub under the Apache-2.0 license (PyPI selenium 4.55.0 matches)."
    source_url: "https://github.com/seleniumhq/selenium/releases/tag/selenium-4.55.0"
    source_tier: "tier1_official_primary"
    version_scope: "4.55.0"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official documentation presents Selenium as a browser automation project: WebDriver guides, Grid, and language bindings driving browsers natively."
    source_url: "https://www.selenium.dev/documentation/"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official site states Selenium gives full control over Chrome, Firefox, Edge, and Safari from Java, Python, C#, Ruby, JavaScript, or Kotlin via the W3C WebDriver standard."
    source_url: "https://www.selenium.dev/"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "GitHub releases page for seleniumhq/selenium lists the versioned release stream including selenium-4.55.0."
    source_url: "https://github.com/seleniumhq/selenium/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-11"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:trio for tech:selenium: PyPI requires_dist of selenium@4.55.0: trio<1.0,>=0.31.0 (source: https://pypi.org/pypi/selenium/json).'
    source_url: https://pypi.org/pypi/selenium/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:urllib3 for tech:selenium: PyPI requires_dist of selenium@4.55.0: urllib3[socks]<3.0,>=2.6.3 (source: https://pypi.org/pypi/selenium/json).'
    source_url: https://pypi.org/pypi/selenium/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:websocket-client for tech:selenium: PyPI requires_dist of selenium@4.55.0: websocket-client<2.0,>=1.8.0 (source: https://pypi.org/pypi/selenium/json).'
    source_url: https://pypi.org/pypi/selenium/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:ws for tech:selenium: npm registry dependencies of selenium-webdriver@4.55.0: ws ^8.23.1 (source: https://registry.npmjs.org/selenium-webdriver).'
    source_url: https://registry.npmjs.org/selenium-webdriver
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact Selenium Manager driver resolution behavior for pinned browser versions in air-gapped CI should be verified in the 4.55.0 release notes when pre-provisioning drivers."
spec:
  domain: "browser_e2e_testing"
  primary_languages: ["Java", "Python", "C#", "Ruby", "JavaScript", "Kotlin"]
  rendering_or_execution_model: "W3C WebDriver protocol: client bindings drive native browser drivers locally or through Selenium Grid hubs"
  install_command: "pip install selenium==4.55.0"
  routing_model: null
  deployment_targets: ["linux", "macos", "windows", "ci_containers", "selenium_grid"]
  built_in_capabilities: ["webdriver_protocol", "selenium_grid", "selenium_manager_driver_resolution", "cross_browser_support"]
  starter_cli: null
---

# Selenium

## Overview
Selenium is the Apache-2.0 browser automation framework that standardized on the W3C WebDriver protocol. Official language bindings (Java, Python, C#, Ruby, JavaScript, Kotlin) drive Chrome, Firefox, Edge, and Safari through their native drivers, locally or remotely through Selenium Grid hubs for parallel cross-browser runs. Selenium Manager resolves matching driver binaries automatically, and the framework focuses on the protocol and bindings rather than shipping its own test runner or assertions.

## When to use
- Enterprise estates needing the same tests across Chrome/Firefox/Edge/Safari and multiple implementation languages.
- Large self-hosted browser farms via Selenium Grid with on-prem browsers (including real Safari).
- Legacy suites already written against WebDriver APIs.

## When to avoid
- Greenfield Chromium/JavaScript suites wanting auto-waiting, traces, and sharding built in — Playwright covers that ergonomics.
- Component-level testing where dev-server feedback loops matter more than browser plurality.

## Installation and setup
Install the pinned Python binding (driver binaries are resolved by Selenium Manager):

```bash
pip install selenium==4.55.0
python3 -c "import selenium; print(selenium.__version__)"
```

## Configuration and usage
Canonical first script from the official documentation, in Python form:

```python
from selenium import webdriver
from selenium.webdriver.common.by import By

driver = webdriver.Chrome()
try:
    driver.get("https://www.selenium.dev")
    assert driver.title != ""
    driver.find_element(By.LINK_TEXT, "Documentation").click()
finally:
    driver.quit()
```

Scale out through a Grid hub instead of local drivers:

```python
from selenium import webdriver

driver = webdriver.Remote(
    command_executor="http://grid.internal:4444",
    options=webdriver.ChromeOptions(),
)
```

## Limitations and trade-offs
- No built-in test runner, auto-waiting locators, or trace viewer; teams assemble waits (explicit waits) and reporting themselves.
- Driver/browser version skew is a perennial CI failure source; Selenium Manager mitigates but does not eliminate it.
- Relative-locator and modern automation niceties trail Playwright's ergonomics.

## Security and trust
- Selenium Grid hubs are unauthenticated control planes by default: keep them on private networks, never expose port 4444 publicly.
- Pin client and browser versions together in CI images for reproducible driver resolution.
- Treat downloaded driver binaries as supply-chain artifacts; prefer Selenium Manager's verified resolution over manual downloads.

## Version notes
- `selenium-4.55.0` is the latest verified stable release as of 2026-12-11 (GitHub `releases/latest`, Apache-2.0; PyPI `selenium 4.55.0` matches).
- Release tags carry the `selenium-` prefix; language bindings release in lockstep.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `selenium-4.55.0` and `Apache-2.0` license | GitHub release | 2026-12-11 |
| `ev-002` | WebDriver project, guides, and Grid | selenium.dev/documentation | 2026-12-11 |
| `ev-003` | Cross-browser, multi-language W3C WebDriver positioning | selenium.dev | 2026-12-11 |
| `ev-004` | Release stream | GitHub releases | 2026-12-11 |

**Unknowns:** Selenium Manager driver-resolution behavior for pinned browser versions in air-gapped CI should be verified in the 4.55.0 release notes when pre-provisioning drivers.
