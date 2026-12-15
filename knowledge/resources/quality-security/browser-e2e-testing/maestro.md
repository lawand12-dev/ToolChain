---
schema_version: "2.0.0"
id: "tech:maestro"
record_revision: 2
kind: "developer_tool"
name: "Maestro"
aliases: ["mobile-dev-maestro"]
summary: "Maestro is an open-source mobile testing tool that runs declarative YAML flows against iOS, Android, and web apps with built-in waiting and assertions."
primary_category: "quality-security"
subcategory: "browser-e2e-testing"
tags: ["open-source", "mobile", "testing", "e2e-testing", "cli-first", "local-first", "yaml", "ci-cd"]
maintainer:
  name: "Mobile Dev Inc"
  type: "company"
  url: "https://maestro.mobile.dev"
external_ids:
  github_repo: "mobile-dev-inc/maestro"
links:
  official_site: "https://maestro.mobile.dev"
  documentation: "https://maestro.mobile.dev/getting-started/installing-maestro"
  repository: "https://github.com/mobile-dev-inc/maestro"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/mobile-dev-inc/maestro/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source CLI; Maestro hosted/cloud offerings are separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "ios", "android"]
languages: ["YAML"]
software_status:
  state: "active"
  replaced_by: null
  note: "Flows are declarative YAML with built-in waits; the CLI drives simulators, emulators, devices, or browsers."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.13.0"
  lts: null
  tracked_majors: [{"major": "2", "status": "current", "released_at": null}]
fit:
  use_when:
    - statement: "A mobile team wants short YAML end-to-end flows without writing Appium/Espresso/XCUITest glue code."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need deep native instrumentation or custom driver code, or the app is web-only with established browser tests."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Declarative flows learn fast and stay readable, balanced against YAML expressiveness limits for complex test logic."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:selenium"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare Maestro YAML mobile flows with Selenium WebDriver automation."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:appium"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both automate mobile application testing, with Maestro using declarative YAML flows and Appium driving apps through WebDriver."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:detox"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both test native mobile applications end to end, with Maestro running YAML flows on iOS and Android and Detox focusing on React Native synchronization."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["device_simulator_control", "local_test_execution"]
  trust_notes: "Maestro drives simulators/emulators/devices you control with your test builds; keep real credentials out of flows."
evidence:
  - id: "ev-001"
    claim: "Maestro is released on GitHub under the Apache-2.0 license."
    source_url: "https://github.com/mobile-dev-inc/maestro"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Maestro documentation describes installing the Maestro CLI and writing YAML flows to run app tests."
    source_url: "https://maestro.mobile.dev/getting-started/installing-maestro"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "Latest stable version 2.13.0 confirmed via Official GitHub mobile-dev-inc/Maestro latest release 'CLI 2.13.0' (2026-11-27). (accessed 2026-12-12)."
    source_url: https://github.com/mobile-dev-inc/maestro/releases/tag/cli-2.13.0
    source_tier: tier1_official_primary
    version_scope: "2.13.0"
    observed_at: '2026-12-12'
unknowns:
  - "Exact latest stable Maestro version was not pinned in this entry; check GitHub releases before pinning."
  - "Device-farm/cloud execution setup and pricing are separate from the open-source CLI and need per-vendor checks."
spec:
  interface: "cli"
  install_methods: ["official_install_script", "homebrew"]
  primary_workflows: ["mobile_e2e_testing", "yaml_flows", "ui_assertions"]
  config_files: ["*.yaml (Maestro flows)"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Maestro

## Overview
Maestro is an open-source mobile UI testing tool from Mobile Dev Inc. Tests are YAML flows (`launchApp`, `tapOn`, `assertVisible`); the Maestro CLI executes them against iOS simulators/devices, Android emulators/devices, or web browsers, handling waiting and retries internally.

## When to use
- Mobile teams writing readable YAML flows for login, onboarding, and purchase journeys across iOS/Android.
- CI smoke/regression suites where flow files double as living documentation.

## When to avoid
- Web-browser-only products already covered by Playwright/Cypress suites.
- Tests needing custom native hooks, deep driver APIs, or imperative programming constructs.

## Installation and setup
Install the Maestro CLI with the official installer:

```bash
curl -fsSL "https://get.maestro.mobile.dev" | bash
maestro --version
```

## Configuration and usage
Write a short flow and run it against a booted simulator or device:

```
# flow.yaml
appId: com.example.app
---
- launchApp
- tapOn: "Sign in"
- assertVisible: "Welcome"
- tapOn: "Continue"
```

Execute the flow with `maestro test flow.yaml`.

## Limitations and trade-offs
- Complex branching/data-driven logic fights the declarative model; split flows or use sub-flows judiciously.
- Selectors depend on visible text/accessibility identifiers, so UI copy changes can break flows.

## Security and trust
- Flows run your test builds on devices/simulators you control; use test accounts and non-production data.
- Treat downloaded installer scripts as executable supply chain: pin and review the install method in CI images.

## Version notes
- Maestro CLI versions are not pinned here; flow syntax is stable but device/OS support changes, so smoke-test flows on upgrade.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Maestro is released on GitHub under the Apache-2.0 license. | https://github.com/mobile-dev-inc/maestro | 2026-12-11 |
| `ev-002` | Official Maestro documentation describes installing the Maestro CLI and writing YAML flows to run app tests. | https://maestro.mobile.dev/getting-started/installing-maestro | 2026-12-11 |

**Unknowns:** Exact latest stable Maestro version was not pinned in this entry; check GitHub releases before pinning. Device-farm/cloud execution setup and pricing are separate from the open-source CLI and need per-vendor checks.
