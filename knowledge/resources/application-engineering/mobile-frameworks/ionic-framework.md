---
schema_version: 2.0.0
id: tech:ionic-framework
record_revision: 1
kind: framework
name: Ionic Framework
aliases:
- ionic
- ionic-react
summary: Component toolkit for building cross-platform mobile (and PWA/desktop) apps with web technologies, rendering native-feeling UI on iOS/Android from one TypeScript codebase.
primary_category: application-engineering
subcategory: mobile-frameworks
tags:
- open-source
- mobile
- typescript
- react
- css
maintainer:
  name: Ionic
  type: company
  url: https://ionicframework.com
external_ids:
  github_repo: ionic-team/ionic-framework
  npm_package: '@ionic/react'
  purl: pkg:npm/%40ionic/react@9.1.0
  context7_id: /ionic-team/ionic-framework
links:
  official_site: https://ionicframework.com
  documentation: https://ionicframework.com/docs/react/quick-start
  repository: https://github.com/ionic-team/ionic-framework
  changelog: https://github.com/ionic-team/ionic-framework/releases
  security_advisories: https://github.com/ionic-team/ionic-framework/security/advisories
license:
  spdx: MIT
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: MIT-licensed open-source framework; Ionic/Capacitor enterprise services are commercial.
  status: verified
  evidence_ids:
  - ev-001
platforms:
- ios
- android
- browser
- linux
- macos
- windows
languages:
- TypeScript
- JavaScript
software_status:
  state: active
  replaced_by: null
  note: v9.1.0 verified on GitHub (ionic-team/ionic-framework) on 2026-12-11 under MIT.
verification:
  status: verified
  last_verified_at: '2026-12-11'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 9.1.0
  lts: null
  tracked_majors:
  - major: '9'
    status: current
    released_at: null
    eol_at: null
    snapshot_path: null
    migration_url: null
fit:
  use_when:
  - statement: Your team is web-first (React/Vue/Angular + TypeScript) and wants one codebase shipped to iOS/Android stores and the browser.
    evidence_ids:
    - ev-002
  - statement: You need polished mobile UI patterns (tabs,ion lists, modals, gestures) without hand-rolling native navigation chrome.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You need maximum native performance (custom rendering, heavy animation, low-level device access per-frame); React Native/Flutter/native win.
    evidence_ids:
    - ev-002
  - statement: Your product needs pixel-identical custom design systems far from mobile platform conventions; a bespoke design system on React Native fits better.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Fastest web-to-mobile path with platform-native look and feel, at the cost of WebView performance ceilings and Capacitor packaging to operate.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:react
  relation: works_with
  source_version_range: '>=9.0'
  target_version_range: null
  conditions: Ionic for React (@ionic/react) renders components inside a React app; Angular/Vue packages share the same core components.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:react-native
  relation: alternative_to
  source_version_range: '>=9.0'
  target_version_range: null
  conditions: React Native renders native views from JS; Ionic renders web UI in a WebView (usually packaged with Capacitor) for web-first teams.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:expo
  relation: alternative_to
  source_version_range: '>=9.0'
  target_version_range: null
  conditions: Expo is the managed React Native/native-module ecosystem; Ionic targets one web codebase deployed to stores via Capacitor.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:typescript
  relation: works_with
  source_version_range: '>=9.0'
  target_version_range: null
  conditions: Ionic's React/Vue/Angular packages are TypeScript-first with typed component props.
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: local_code
  osv_ecosystem: npm
  openssf_scorecard: null
  permissions_required:
  - workspace_read_write
  - device_runtime
  trust_notes: 'WebView apps run your JS with device-plugin privileges (via Capacitor): keep dependencies pinned/audited, avoid loading remote code into the WebView, and treat deep links as untrusted input.'
evidence:
- id: ev-001
  claim: Ionic Framework v9.1.0 is published on GitHub (ionic-team/ionic-framework) under MIT.
  source_url: https://github.com/ionic-team/ionic-framework/releases
  source_tier: tier1_official_primary
  version_scope: 9.1.0
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Ionic React quick-start documentation covers creating an app and the IonApp/IonContent component shell.
  source_url: https://ionicframework.com/docs/react/quick-start
  source_tier: tier1_official_primary
  version_scope: 9.x
  observed_at: '2026-12-11'
- id: ev-003
  claim: Official Ionic documentation describes cross-platform components, theming (CSS variables), and platform-specific styling.
  source_url: https://ionicframework.com/docs/
  source_tier: tier1_official_primary
  version_scope: 9.x
  observed_at: '2026-12-11'
- id: ev-004
  claim: Official Ionic tooling documentation covers the Ionic CLI for serving, building, and Capacitor integration.
  source_url: https://ionicframework.com/docs/cli
  source_tier: tier1_official_primary
  version_scope: 9.x
  observed_at: '2026-12-11'
unknowns:
- Capacitor major/version pairing with Ionic 9.x is tracked in Ionic release notes; pin @ionic/react and @capacitor/* packages together per release.
spec:
  domain: cross-platform mobile web
  primary_languages:
  - TypeScript
  - JavaScript
  rendering_or_execution_model: WebView-rendered components (Stencil core) packaged for iOS/Android via Capacitor, with platform-themed styling
  install_command: npm install @ionic/react@9.1.0
  routing_model: framework router integration (React Router/Angular Router/Vue Router)
  deployment_targets:
  - ios
  - android
  - web
  built_in_capabilities:
  - native_feeling_components
  - theming_css_variables
  - platform_detection
  - pwa_support
  starter_cli: npm init ionic --type react
---

# Ionic Framework

## Overview
Ionic Framework is the cross-platform UI toolkit from the makers of Capacitor: a Stencil-built core of mobile components (pages, tabs, lists, modals, inputs, gestures) wrapped for React, Vue, and Angular, themed per platform so one codebase looks native on iOS and Android. Apps are TypeScript web code rendered in a WebView and packaged to stores through Capacitor's native bridge. It is the standard choice when a web team's skills should ship mobile apps without rewriting in Swift/Kotlin or adopting a native-rendering framework.

## When to use
- Your team is web-first (React/Vue/Angular + TypeScript) and wants one codebase shipped to iOS/Android stores and the browser.
- You need polished mobile UI patterns (tabs,ion lists, modals, gestures) without hand-rolling native navigation chrome.
- Your app is content/forms-shaped and WebView performance is sufficient (most CRUD/line-of-business mobile apps).

## When to avoid
- You need maximum native performance (custom rendering, heavy animation, low-level device access per-frame); React Native/Flutter/native win.
- Your product needs pixel-identical custom design systems far from mobile platform conventions; a bespoke design system on React Native fits better.

## Installation and setup
Create a React Ionic app, or add Ionic to an existing Vite/React app with the pinned packages:

```bash
npm install @ionic/react@9.1.0 react-router-dom
npm install -D @ionic/cli
```

## Configuration and usage
The app shell is a handful of Ionic components around your router:

```tsx
import { IonApp, IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/react';

export default function App() {
  return (
    <IonApp>
      <IonHeader>
        <IonToolbar><IonTitle>Catalog</IonTitle></IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <p>Resources load here.</p>
      </IonContent>
    </IonApp>
  );
}
```

Serve in the browser, then add native targets with Capacitor:

```bash
ionic serve
npx cap add ios && npx cap add android && npx cap sync
```

## Limitations and trade-offs
- WebView ceiling: animation-heavy or graphics-intensive screens feel the browser engine, especially on low-end Android.
- Store submission still needs native tooling (Xcode/Android Studio, signing, review) — Ionic removes app-code duplication, not platform operations.
- Component theming is opinionated mobile UX; deeply custom brand systems fight the platform conventions.

## Security and trust
- Never load remote JavaScript/HTML into the packaged WebView and validate all deep-link/universal-link parameters as untrusted input.
- Pin @ionic/* and @capacitor/* versions with a lockfile and audit plugins: Capacitor plugins run native code inside your app.

## Version notes
`v9.1.0` (2026-12-09) is the latest verified stable release as of 2026-12-11.
Pin `@ionic/react`, framework-router integrations, and `@capacitor/*` majors together per Ionic release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Ionic Framework v9.1.0 is published on GitHub (ionic-team/ionic-framework) under MIT. | github.com | 2026-12-11 |
| `ev-002` | Official Ionic React quick-start documentation covers creating an app and the IonApp/IonContent component shell. | ionicframework.com | 2026-12-11 |
| `ev-003` | Official Ionic documentation describes cross-platform components, theming (CSS variables), and platform-specific styling. | ionicframework.com | 2026-12-11 |
| `ev-004` | Official Ionic tooling documentation covers the Ionic CLI for serving, building, and Capacitor integration. | ionicframework.com | 2026-12-11 |

**Unknowns:** Capacitor major/version pairing with Ionic 9.x is tracked in Ionic release notes; pin @ionic/react and @capacitor/* packages together per release.
