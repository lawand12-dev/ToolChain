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
  tracked_majors:
    - major: '1'
      status: unknown
      released_at: "2015-03-05"
    - major: '2'
      status: unknown
      released_at: "2016-06-19"
    - major: '3'
      status: unknown
      released_at: "2016-10-06"
    - major: '4'
      status: unknown
      released_at: "2016-11-30"
    - major: '5'
      status: unknown
      released_at: "2017-03-16"
    - major: '6'
      status: unknown
      released_at: "2017-11-27"
    - major: '7'
      status: unknown
      released_at: "2018-01-26"
    - major: '8'
      status: unknown
      released_at: "2018-06-27"
    - major: '9'
      status: unknown
      released_at: "2018-08-31"
    - major: '10'
      status: unknown
      released_at: "2019-01-14"
    - major: '11'
      status: unknown
      released_at: "2019-03-13"
    - major: '12'
      status: unknown
      released_at: "2019-03-26"
    - major: '13'
      status: unknown
      released_at: "2019-06-26"
    - major: '14'
      status: unknown
      released_at: "2019-08-05"
    - major: '15'
      status: unknown
      released_at: "2020-01-04"
    - major: '16'
      status: unknown
      released_at: "2020-03-12"
    - major: '17'
      status: unknown
      released_at: "2020-06-25"
    - major: '18'
      status: unknown
      released_at: "2020-12-29"
    - major: '19'
      status: unknown
      released_at: "2021-11-04"
    - major: '20'
      status: current
      released_at: "2022-11-10"
    - major: '21'
      status: unknown
      released_at: "2022-08-09"
    - major: '22'
      status: unknown
      released_at: "2023-05-11"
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
  - target_id: tech:ajv
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:bunyan
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:chalk
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:execa
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:fs-extra
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:glob
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:ini
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:lodash
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:semver
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:strip-ansi
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:which
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:ws
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:yargs
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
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
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:detox: versions.tracked_majors (source: https://registry.npmjs.org/detox).'
    source_url: https://registry.npmjs.org/detox
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:ajv for tech:detox: npm registry dependencies of detox@20.51.4: ^8.6.3 (source: https://registry.npmjs.org/detox).'
    source_url: https://registry.npmjs.org/detox
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:bunyan for tech:detox: npm registry dependencies of detox@20.51.4: ^1.8.12 (source: https://registry.npmjs.org/detox).'
    source_url: https://registry.npmjs.org/detox
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:chalk for tech:detox: npm registry dependencies of detox@20.51.4: ^4.0.0 (source: https://registry.npmjs.org/detox).'
    source_url: https://registry.npmjs.org/detox
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:execa for tech:detox: npm registry dependencies of detox@20.51.4: ^5.1.1 (source: https://registry.npmjs.org/detox).'
    source_url: https://registry.npmjs.org/detox
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:fs-extra for tech:detox: npm registry dependencies of detox@20.51.4: ^11.0.0 (source: https://registry.npmjs.org/detox).'
    source_url: https://registry.npmjs.org/detox
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:glob for tech:detox: npm registry dependencies of detox@20.51.4: ^8.0.3 (source: https://registry.npmjs.org/detox).'
    source_url: https://registry.npmjs.org/detox
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:ini for tech:detox: npm registry dependencies of detox@20.51.4: ^1.3.4 (source: https://registry.npmjs.org/detox).'
    source_url: https://registry.npmjs.org/detox
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:lodash for tech:detox: npm registry dependencies of detox@20.51.4: ^4.17.11 (source: https://registry.npmjs.org/detox).'
    source_url: https://registry.npmjs.org/detox
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:semver for tech:detox: npm registry dependencies of detox@20.51.4: ^7.0.0 (source: https://registry.npmjs.org/detox).'
    source_url: https://registry.npmjs.org/detox
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:strip-ansi for tech:detox: npm registry dependencies of detox@20.51.4: ^6.0.1 (source: https://registry.npmjs.org/detox).'
    source_url: https://registry.npmjs.org/detox
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:which for tech:detox: npm registry dependencies of detox@20.51.4: ^1.3.1 (source: https://registry.npmjs.org/detox).'
    source_url: https://registry.npmjs.org/detox
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:ws for tech:detox: npm registry dependencies of detox@20.51.4: ^7.0.0 (source: https://registry.npmjs.org/detox).'
    source_url: https://registry.npmjs.org/detox
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:yargs for tech:detox: npm registry dependencies of detox@20.51.4: ^17.0.0 (source: https://registry.npmjs.org/detox).'
    source_url: https://registry.npmjs.org/detox
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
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
