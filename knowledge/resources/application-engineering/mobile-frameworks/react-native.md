---
schema_version: "2.0.0"
id: "tech:react-native"
record_revision: 1
kind: "framework"
name: "React Native"
aliases: ["react-native", "RN"]
summary: "React Native is Meta's open-source framework for building native iOS and Android apps with React and TypeScript, using native UI components and APIs."
primary_category: "application-engineering"
subcategory: "mobile-frameworks"
tags: ["open-source", "react", "typescript", "mobile", "cross-platform"]
maintainer:
  name: "Meta Open Source"
  type: "company"
  url: "https://reactnative.dev"
external_ids:
  github_repo: "react/react-native"
  purl: "pkg:npm/react-native"
  npm_package: "react-native"
  context7_id: "/react/react-native"
links:
  official_site: "https://reactnative.dev"
  documentation: "https://reactnative.dev/docs/getting-started"
  repository: "https://github.com/react/react-native"
  changelog: "https://github.com/react/react-native/releases"
  security_advisories: "https://github.com/react/react-native/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source framework; Expo Application Services and other hosted build/update services are separate optional offerings."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["ios", "android", "macos", "windows"]
languages: ["TypeScript", "JavaScript", "Kotlin", "Swift", "Objective-C", "Java", "C++"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained New Architecture line; v0.89.0 verified on 2026-12-11. Canonical repo is react/react-native."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "0.89.0"
  lts: null
  tracked_majors:
    - major: "0"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You build iOS and Android apps in React/TypeScript and want native UI components with access to platform APIs and native modules."
      evidence_ids: ["ev-002"]
    - statement: "Your team already builds React web apps and wants to share application logic and components into native mobile apps."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need deep custom native rendering, game-engine graphics, or platform-perfect widgets that a cross-platform UI layer obstructs."
      evidence_ids: ["ev-002"]
    - statement: "Your ecosystem is Dart/Flutter or Apple/Google native toolchains-first and React Native adds an unfamiliar bridge layer."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "One React codebase renders native views on iOS/Android, at the cost of native build toolchains (Xcode, Android SDK/Gradle) and upgrade friction across 0.x releases."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:react"
    relation: "works_with"
    source_version_range: ">=0.89"
    target_version_range: null
    conditions: "React Native apps are authored as React components using React APIs, hooks, and the paired React version required by the RN release."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:flutter"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both build cross-platform mobile apps from one codebase; React Native renders native views from React/TS, Flutter renders to its own canvas from Dart."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:expo"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Expo is a platform/toolchain built on React Native providing managed native builds, OTA updates, and batteries-included modules."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: tech:memoize-one
    relation: requires
    status: unknown
    evidence_ids: ["ev-003"]
  - target_id: tech:semver
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:ws
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:yargs
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security:
  execution_model: "mixed"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["native_toolchains", "outbound_network", "device_emulator_access", "app_store_signing"]
  trust_notes: "Native modules execute arbitrary native code; audit dependencies, pin the React/RN pairing per release, and review autolinking changes before shipping store builds."
evidence:
  - id: "ev-001"
    claim: "React Native v0.89.0 is published by Meta on GitHub under the MIT License (canonical repo react/react-native)."
    source_url: "https://github.com/react/react-native/releases/tag/v0.89.0"
    source_tier: "tier1_official_primary"
    version_scope: "0.89.0"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official React Native getting-started documentation describes building native apps for iOS and Android with React components and platform APIs."
    source_url: "https://reactnative.dev/docs/getting-started"
    source_tier: "tier1_official_primary"
    version_scope: "0.89.x"
    observed_at: "2026-12-11"
  - id: ev-003
    claim: 'Staging draft evidence: relationship requires tech:memoize-one for tech:react-native: npm registry dependencies of react-native@0.89.0: memoize-one ^6.0.0 (source: https://registry.npmjs.org/react-native).'
    source_url: https://registry.npmjs.org/react-native
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:semver for tech:react-native: npm registry dependencies of react-native@0.89.0: semver ^7.1.3 (source: https://registry.npmjs.org/react-native).'
    source_url: https://registry.npmjs.org/react-native
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:ws for tech:react-native: npm registry dependencies of react-native@0.89.0: ws ^7.5.10 (source: https://registry.npmjs.org/react-native).'
    source_url: https://registry.npmjs.org/react-native
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:yargs for tech:react-native: npm registry dependencies of react-native@0.89.0: yargs ^17.6.2 (source: https://registry.npmjs.org/react-native).'
    source_url: https://registry.npmjs.org/react-native
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "The exact React version paired with each React Native 0.x release is specified per release; confirm it in the 0.89.0 release notes before pinning dependencies."
spec:
  domain: "mobile_application_framework"
  primary_languages: ["TypeScript", "JavaScript"]
  rendering_or_execution_model: "React Native New Architecture (Fabric renderer + TurboModules) rendering native views on iOS and Android"
  install_command: "npm install react-native@0.89.0 (add the React version paired per the 0.89.0 release notes)"
  routing_model: null
  deployment_targets: ["ios", "android", "macos", "windows"]
  built_in_capabilities: ["native_components", "native_modules_turbomodules", "gesture_animation_primitives", "metro_bundler_integration", "autolinking"]
  starter_cli: "npx @react-native-community/cli init"
---

# React Native

## Overview
React Native is Meta's MIT-licensed framework for building native mobile applications with React and TypeScript. The same component code renders native views on iOS and Android (Fabric renderer), calling platform functionality through TurboModules and a maintained ecosystem of autolinked native modules. The current New Architecture replaces the legacy bridge with direct, synchronous JSI-based communication. Canonical repository: `react/react-native` (`facebook/react-native` redirects there).

## When to use
- iOS/Android products built by React/TypeScript teams who want native look, feel, and store presence without two native codebases.
- Apps that need platform APIs (camera, notifications, biometrics) alongside a shared React UI/logic layer. Expo builds on React Native for managed tooling.

## When to avoid
- Deep custom rendering, games, or pixel-perfect platform widgets where Flutter's canvas or fully native development fits better.
- Teams without capacity to maintain Xcode/Gradle native builds; React Native still requires native toolchains per store release.

## Installation and setup
```bash
npx @react-native-community/cli@latest init MyApp --version 0.89.0
cd MyApp
npm install react-native@0.89.0
```

The scaffolder installs the React version paired with React Native 0.89.0; confirm that pairing in the 0.89.0 release notes before changing either package. Native prerequisites (Node, JDK, Android SDK, Xcode on macOS) follow the environment setup guide.

## Configuration and usage
A minimal screen and Metro configuration:

```tsx
// App.tsx
import React from "react";
import { Button, Text, View } from "react-native";

export default function App(): React.JSX.Element {
  const [count, setCount] = React.useState(0);
  return (
    <View>
      <Text>React Native {count}</Text>
      <Button title="Increment" onPress={() => setCount(count + 1)} />
    </View>
  );
}
```

```js
// metro.config.js
const { getDefaultConfig } = require("@react-native/metro-config");

module.exports = getDefaultConfig(__dirname);
```

## Limitations and trade-offs
- 0.x release cadence means frequent minor upgrades with native autolinking/dependency churn; budget upgrade time per release.
- Native module quality varies across the ecosystem; some modules lag new-architecture (TurboModule/Fabric) support.
- Debugging spans three worlds (JS, native Kotlin/Swift/ObjC, and build tooling), so mobile platform skills remain necessary.

## Security and trust
- Audit every native dependency: autolinking compiles third-party native code into your store binaries.
- Keep signing keys/store credentials in CI secret storage, review permission manifests per release, and treat deep links as untrusted input.

## Version notes
- `v0.89.0` is the latest verified stable GitHub release as of 2026-12-11 (2026-12-09).
- Confirm the exact paired React version and New Architecture requirements in the 0.89.0 release notes before production pinning.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v0.89.0` and `MIT` license, canonical `react/react-native` | GitHub release | 2026-12-11 |
| `ev-002` | Native iOS/Android apps with React components and APIs | reactnative.dev/docs | 2026-12-11 |

**Unknowns:** Exact React pairing for 0.89.0 is per-release-notes and should be confirmed at install time (install snippet shows the pin to verify).
