---
schema_version: 2.0.0
id: tech:flutter
record_revision: 3
kind: framework
name: Flutter
aliases:
  - Flutter SDK
summary: Google-backed open-source Dart UI toolkit compiling ahead-of-time to native ARM/x64 code with its own Impeller graphics rendering engine.
primary_category: application-engineering
subcategory: mobile-frameworks
tags:
  - open-source
  - mobile
  - desktop
  - dart
  - local-first
maintainer:
  name: Google
  type: company
  url: https://flutter.dev
external_ids:
  github_repo: flutter/flutter
  context7_id: /flutter/website
links:
  official_site: https://flutter.dev
  documentation: https://docs.flutter.dev
  repository: https://github.com/flutter/flutter
  changelog: https://docs.flutter.dev/release/release-notes
  pricing: null
  security_advisories: https://github.com/flutter/flutter/security
license:
  spdx: BSD-3-Clause
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: open_source_free
  summary: BSD-3-Clause open-source SDK with zero runtime licensing fees.
  status: verified
  evidence_ids:
    - ev-001
platforms:
  - ios
  - android
  - linux
  - macos
  - windows
  - browser
languages:
  - Dart
software_status:
  state: active
  replaced_by: null
  note: Actively maintained by Google and community with Impeller rendering across iOS and Android.
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 3.x
  lts: null
  tracked_majors:
    - major: '3'
      status: current
      released_at: '2022-05-09'
fit:
  use_when:
    - statement: You want high-frame-rate custom UI rendering that looks and behaves consistently across iOS, Android, and desktop from one Dart codebase.
      evidence_ids:
        - ev-002
    - statement: You want AOT-compiled native binaries with stateful hot reload and strong typed widget composition.
      evidence_ids:
        - ev-002
  avoid_when:
    - statement: Your organization is heavily invested in TypeScript/React and wants to share components and packages with a web app (consider Expo).
      evidence_ids:
        - ev-002
    - statement: You are building a content/SEO-driven web site where native HTML DOM semantics and tiny initial bundles matter.
      evidence_ids:
        - ev-002
  tradeoffs:
    - statement: Requires adopting Dart and ships its own rendering engine inside each binary, increasing baseline app download size.
      evidence_ids:
        - ev-002
relationships:
  - target_id: tech:expo
    relation: alternative_to
    source_version_range: null
    target_version_range: null
    conditions: Expo uses TypeScript and native platform views; Flutter uses Dart and the Impeller renderer.
    status: verified
    evidence_ids:
      - ev-002
  - target_id: tech:tauri
    relation: alternative_to
    source_version_range: null
    target_version_range: null
    conditions: Flutter desktop apps and Tauri desktop apps are alternative cross-platform desktop choices.
    status: verified
    evidence_ids:
      - ev-002
  - target_id: tech:github-actions
    relation: integrates_with
    source_version_range: null
    target_version_range: null
    conditions: Flutter apps are built and tested in GitHub Actions CI workflows.
    status: verified
    evidence_ids:
      - ev-002
security:
  execution_model: local_code
  osv_ecosystem: Pub
  openssf_scorecard: 7
  permissions_required:
    - filesystem_read
    - filesystem_write
  trust_notes: Audit pub.dev dependencies and store credentials in platform secure storage plugins.
evidence:
  - id: ev-001
    claim: Flutter is released under the BSD-3-Clause license on GitHub.
    source_url: https://github.com/flutter/flutter/blob/master/LICENSE
    source_tier: tier1_official_primary
    version_scope: 3.x
    observed_at: 2026-12-01
  - id: ev-002
    claim: Official Flutter docs describe AOT native compilation, Impeller rendering, and multi-platform targets.
    source_url: https://docs.flutter.dev
    source_tier: tier1_official_primary
    version_scope: 3.x
    observed_at: 2026-12-01
  - id: ev-003
    claim: Official changelog or releases page for Flutter lists versioned releases and changes.
    source_url: https://docs.flutter.dev/release/release-notes
    source_tier: tier1_official_primary
    version_scope: 3.x
    observed_at: 2026-12-11
  - id: ev-004
    claim: Official site for Flutter describes the product, its features, and intended use.
    source_url: https://flutter.dev
    source_tier: tier1_official_primary
    version_scope: 3.x
    observed_at: 2026-12-11
unknowns:
  - Exact latest stable patch number on the stable channel should be checked via `flutter --version` or release notes.
spec:
  domain: cross-platform mobile, desktop, and web
  primary_languages:
    - Dart
  rendering_or_execution_model: AOT native ARM/x64 compilation with Impeller GPU renderer
  install_command: flutter create my_app
  routing_model: Navigator 2.0 / go_router
  deployment_targets:
    - ios
    - android
    - macos
    - windows
    - linux
    - web
  built_in_capabilities:
    - hot-reload
    - material-cupertino-widgets
    - devtools
    - testing
  starter_cli: flutter create
---

# Flutter

## Overview
Flutter is an open-source multi-platform UI toolkit written in Dart and maintained by Google. Instead of wrapping OS UI widgets, Flutter draws pixels directly through its Impeller graphics engine and compiles ahead-of-time to native machine code.

## When to use
- Consumer mobile apps with rich custom animations, brand-specific design systems, and 60-120fps targets across iOS and Android.
- Teams building unified mobile plus desktop apps who prefer a single strongly typed language (Dart) and integrated widget/test tooling.

## When to avoid
- SEO-first public websites where semantic HTML and small initial JS bundles are required.
- Teams that need maximum code sharing with an existing React/Next.js TypeScript frontend.

## Installation and setup
```bash
flutter doctor
flutter create my_app
cd my_app && flutter run
```

## Configuration and usage
```dart
import 'package:flutter/material.dart';

void main() => runApp(const MaterialApp(home: Scaffold(body: Center(child: Text('Hello Flutter')))));
```

## Limitations and trade-offs
- Larger baseline app binary footprint because the Flutter engine ships inside the app.
- Platform-specific native features (Bluetooth, widgets, background tasks) still require platform channels or community plugins.

## Security and trust
- Follow OWASP mobile guidance: avoid hardcoding API secrets in Dart code and use platform Keychain/Keystore via `flutter_secure_storage`.

## Version notes
- `3.x` stable series (verified 2026-12-01): Impeller is the default renderer on modern iOS and Android targets.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | BSD-3-Clause license | Flutter GitHub | 2026-12-01 |
| `ev-002` | AOT compilation and Impeller renderer | Official Flutter docs | 2026-12-01 |
| `ev-003` | Releases and changelog | Official changelog | 2026-12-11 |
| `ev-004` | Official site | Official site | 2026-12-11 |

**Unknowns:** Exact latest stable patch number on the stable channel should be checked via `flutter --version` or release notes.
