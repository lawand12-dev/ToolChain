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
      status: eol
      released_at: '2015-03-05'
    - major: '2'
      status: eol
      released_at: '2016-06-19'
      snapshot_path: "knowledge/versions/tech-detox/2.md"
      migration_url: "https://registry.npmjs.org/detox"
    - major: '3'
      status: eol
      released_at: '2016-10-06'
      snapshot_path: "knowledge/versions/tech-detox/3.md"
      migration_url: "https://registry.npmjs.org/detox"
    - major: '4'
      status: eol
      released_at: '2016-11-30'
      snapshot_path: "knowledge/versions/tech-detox/4.md"
      migration_url: "https://registry.npmjs.org/detox"
    - major: '5'
      status: eol
      released_at: '2017-03-16'
      snapshot_path: "knowledge/versions/tech-detox/5.md"
      migration_url: "https://registry.npmjs.org/detox"
    - major: '6'
      status: eol
      released_at: '2017-11-27'
      snapshot_path: "knowledge/versions/tech-detox/6.md"
      migration_url: "https://registry.npmjs.org/detox"
    - major: '7'
      status: eol
      released_at: '2018-01-26'
      snapshot_path: "knowledge/versions/tech-detox/7.md"
      migration_url: "https://registry.npmjs.org/detox"
    - major: '8'
      status: eol
      released_at: '2018-06-27'
      snapshot_path: "knowledge/versions/tech-detox/8.md"
      migration_url: "https://registry.npmjs.org/detox"
    - major: '9'
      status: eol
      released_at: '2018-08-31'
      snapshot_path: "knowledge/versions/tech-detox/9.md"
      migration_url: "https://registry.npmjs.org/detox"
    - major: '10'
      status: eol
      released_at: '2019-01-14'
      snapshot_path: "knowledge/versions/tech-detox/10.md"
      migration_url: "https://registry.npmjs.org/detox"
    - major: '11'
      status: eol
      released_at: '2019-03-13'
      snapshot_path: "knowledge/versions/tech-detox/11.md"
      migration_url: "https://registry.npmjs.org/detox"
    - major: '12'
      status: eol
      released_at: '2019-03-26'
      snapshot_path: "knowledge/versions/tech-detox/12.md"
      migration_url: "https://registry.npmjs.org/detox"
    - major: '13'
      status: eol
      released_at: '2019-06-26'
      snapshot_path: "knowledge/versions/tech-detox/13.md"
      migration_url: "https://registry.npmjs.org/detox"
    - major: '14'
      status: eol
      released_at: '2019-08-05'
      snapshot_path: "knowledge/versions/tech-detox/14.md"
      migration_url: "https://registry.npmjs.org/detox"
    - major: '15'
      status: eol
      released_at: '2020-01-04'
      snapshot_path: "knowledge/versions/tech-detox/15.md"
      migration_url: "https://registry.npmjs.org/detox"
    - major: '16'
      status: eol
      released_at: '2020-03-12'
      snapshot_path: "knowledge/versions/tech-detox/16.md"
      migration_url: "https://registry.npmjs.org/detox"
    - major: '17'
      status: eol
      released_at: '2020-06-25'
      snapshot_path: "knowledge/versions/tech-detox/17.md"
      migration_url: "https://registry.npmjs.org/detox"
    - major: '18'
      status: eol
      released_at: '2020-12-29'
      snapshot_path: "knowledge/versions/tech-detox/18.md"
      migration_url: "https://registry.npmjs.org/detox"
    - major: '19'
      status: unknown
      released_at: '2021-11-04'
    - major: '20'
      status: current
      released_at: '2022-11-10'
    - major: '21'
      status: unknown
      released_at: '2022-08-09'
    - major: '22'
      status: unknown
      released_at: '2023-05-11'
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
    claim: "Official wix/Detox GitHub tag 20.51.3 exists (detox/package.json at 20.51.3); latest-stable status not asserted here."
    source_url: https://github.com/wix/Detox/releases/tag/20.51.3
    source_tier: tier1_official_primary
    version_scope: "20.51.3"
    observed_at: '2026-12-13'
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:detox: versions.tracked_majors (source: https://registry.npmjs.org/detox).'
    source_url: https://registry.npmjs.org/detox
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: "Official wix/Detox detox/package.json at tag 20.51.3 declares \"ajv\": \"^8.6.3\" in dependencies."
    source_url: https://github.com/wix/Detox/blob/20.51.3/detox/package.json
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: "Official wix/Detox detox/package.json at tag 20.51.3 declares \"bunyan\": \"^1.8.12\" in dependencies."
    source_url: https://github.com/wix/Detox/blob/20.51.3/detox/package.json
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: "Official wix/Detox detox/package.json at tag 20.51.3 declares \"chalk\": \"^4.0.0\" in dependencies."
    source_url: https://github.com/wix/Detox/blob/20.51.3/detox/package.json
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: "Official wix/Detox detox/package.json at tag 20.51.3 declares \"execa\": \"^5.1.1\" in dependencies."
    source_url: https://github.com/wix/Detox/blob/20.51.3/detox/package.json
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: "Official wix/Detox detox/package.json at tag 20.51.3 declares \"fs-extra\": \"^11.0.0\" in dependencies."
    source_url: https://github.com/wix/Detox/blob/20.51.3/detox/package.json
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: "Official wix/Detox detox/package.json at tag 20.51.3 declares \"glob\": \"^8.0.3\" in dependencies."
    source_url: https://github.com/wix/Detox/blob/20.51.3/detox/package.json
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: "Official wix/Detox detox/package.json at tag 20.51.3 declares \"ini\": \"^1.3.4\" in dependencies."
    source_url: https://github.com/wix/Detox/blob/20.51.3/detox/package.json
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: "Official wix/Detox detox/package.json at tag 20.51.3 declares \"lodash\": \"^4.17.11\" in dependencies."
    source_url: https://github.com/wix/Detox/blob/20.51.3/detox/package.json
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: "Official wix/Detox detox/package.json at tag 20.51.3 declares \"semver\": \"^7.0.0\" in dependencies."
    source_url: https://github.com/wix/Detox/blob/20.51.3/detox/package.json
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: "Official wix/Detox detox/package.json at tag 20.51.3 declares \"strip-ansi\": \"^6.0.1\" in dependencies."
    source_url: https://github.com/wix/Detox/blob/20.51.3/detox/package.json
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: "Official wix/Detox detox/package.json at tag 20.51.3 declares \"which\": \"^1.3.1\" in dependencies."
    source_url: https://github.com/wix/Detox/blob/20.51.3/detox/package.json
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: "Official wix/Detox detox/package.json at tag 20.51.3 declares \"ws\": \"^7.0.0\" in dependencies."
    source_url: https://github.com/wix/Detox/blob/20.51.3/detox/package.json
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: "Official wix/Detox detox/package.json at tag 20.51.3 declares \"yargs\": \"^17.0.0\" in dependencies."
    source_url: https://github.com/wix/Detox/blob/20.51.3/detox/package.json
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/detox). npm time: major 1 last published 2015-03-11; major 2 first published 2016-06-19; zero publishes since || npm time: major 2 last published…'
    source_url: https://registry.npmjs.org/detox
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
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
