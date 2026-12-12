---
schema_version: "2.0.0"
id: "tech:detox"
record_revision: 1
kind: "library"
name: "Detox"
aliases: ["wix-detox"]
summary: "Detox is a JavaScript end-to-end testing library for React Native apps that drives iOS Simulator and Android Emulator with grey-box synchronisation."
primary_category: "quality-security"
subcategory: "browser-e2e-testing"
tags: ["open-source", "javascript", "typescript", "testing", "e2e-testing", "mobile", "local-first", "ci-cd"]
maintainer:
  name: "Wix"
  type: "company"
  url: "https://wix.github.io/Detox/"
external_ids:
  github_repo: "wix/Detox"
links:
  official_site: "https://wix.github.io/Detox/"
  documentation: "https://wix.github.io/Detox/docs/introduction/getting-started"
  repository: "https://github.com/wix/Detox"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/wix/Detox/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source React Native testing library."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "ios", "android"]
languages: ["JavaScript", "TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Grey-box synchronisation waits for app idle/network before asserting; iOS simulator tests need macOS."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "20.51.3"
  lts: null
  tracked_majors: []
fit:
  use_when:
    - statement: "A React Native app needs reliable end-to-end tests against a real built app in iOS Simulator or Android Emulator."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Pure web apps (use Playwright/Cypress) or native-only apps where a native UI test framework fits better."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Synchronisation reduces flakiness versus black-box drivers, balanced against simulator setup and React Native version coupling."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:react-native"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Detox automates React Native apps built for iOS Simulator and Android Emulator."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["local_test_execution", "device_simulator_control"]
  trust_notes: "Detox builds and launches your test app build on simulators/emulators you control; use test builds and dummy data only."
evidence:
  - id: "ev-001"
    claim: "Detox is released on GitHub under the MIT license."
    source_url: "https://github.com/wix/Detox"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Detox documentation describes installing Detox, building the app, and running end-to-end tests on simulators/emulators."
    source_url: "https://wix.github.io/Detox/docs/introduction/getting-started"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "GitHub latest release confirms wix/Detox latest stable version 20.51.3 (accessed 2026-12-12)."
    source_url: https://github.com/wix/Detox/releases/tag/20.51.3
    source_tier: tier2_registry_advisory
    version_scope: "20.51.3"
    observed_at: '2026-12-12'
unknowns:
  - "Exact latest stable Detox version was not pinned in this entry; check GitHub releases before pinning."
  - "React Native, Xcode, and Android SDK versions constrain which Detox releases you can run; verify per project."
spec:
  package_ecosystem: "npm"
  package_name: "detox"
  install_command: "npm install --save-dev detox"
  module_formats: ["esm", "cjs"]
---

# Detox

## Overview
Detox is a grey-box end-to-end testing framework for React Native. Tests (typically under Jest) drive a built app in the iOS Simulator or Android Emulator using element matchers, while Detox synchronises with app activity (timers, network, animations) before asserting.

## When to use
- React Native teams needing native-app end-to-end coverage of navigation, forms, and native modules.
- CI pipelines with macOS/iOS simulator or Android emulator workers for mobile regression gates.

## When to avoid
- Web-only products; a browser runner gives faster, cheaper coverage there.
- Teams unwilling to maintain simulator/emulator CI infrastructure.

## Installation and setup
Install Detox and initialise configuration in a React Native project:

```bash
npm install --save-dev detox
npx detox init
```

## Configuration and usage
Write an end-to-end test that launches the app and asserts visible UI:

```javascript
describe('Example', () => {
  beforeAll(async () => { await device.launchApp(); });
  it('shows the welcome text', async () => {
    await expect(element(by.text('Welcome'))).toBeVisible();
  });
});
```

Build once, then run: `npx detox build -c ios.sim.debug` and `npx detox test -c ios.sim.debug`.

## Limitations and trade-offs
- iOS simulator runs require macOS/Xcode hosts; budget CI accordingly.
- Native-module changes and React Native upgrades often need Detox/configuration upgrades in lockstep.

## Security and trust
- Detox runs test builds with test data only; never point it at production backends with real credentials.
- Simulator/emulator images and detox config are part of your trusted build setup; review them in pull requests.

## Version notes
- Detox versions track React Native and Jest major changes; check the compatibility notes for your RN version before upgrading.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Detox is released on GitHub under the MIT license. | https://github.com/wix/Detox | 2026-12-11 |
| `ev-002` | Official Detox documentation describes installing Detox, building the app, and running end-to-end tests on simulators/emulators. | https://wix.github.io/Detox/docs/introduction/getting-started | 2026-12-11 |

**Unknowns:** Exact latest stable Detox version was not pinned in this entry; check GitHub releases before pinning. React Native, Xcode, and Android SDK versions constrain which Detox releases you can run; verify per project.
