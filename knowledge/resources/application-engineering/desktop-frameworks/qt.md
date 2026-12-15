---
schema_version: "2.0.0"
id: "tech:qt"
record_revision: 2
kind: "framework"
name: "Qt"
aliases: ["Qt Framework", "Qt 6"]
summary: "Cross-platform C++ application framework providing GUI widgets/QML, networking, threading, and tooling for desktop and embedded/mobile apps."
primary_category: "application-engineering"
subcategory: "desktop-frameworks"
tags: ["desktop", "mobile", "cross-platform", "components", "open-source"]
maintainer: {name: "The Qt Company", type: "company", url: "https://www.qt.io"}
external_ids: {context7_id: "/qt/qtbase", github_repo: "qt/qtbase"}
links:
  official_site: "https://www.qt.io"
  documentation: "https://doc.qt.io/qt-6/"
  repository: "https://github.com/qt/qtbase"
  pricing: "https://www.qt.io/pricing"
license:
  spdx: (LGPL-3.0-only OR GPL-2.0-only OR GPL-3.0-only)
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Qt offers open-source (GPL/LGPL) licensing for modules under those terms and separate commercial licensing; terms vary by module and use."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Qt for Application Development Enterprise (ADE-SB)
      price_usd_month: null
      summary: $618 per year (546 EUR) for eligible small businesses; term-based (12 months), max 3 small business licenses per company.
    - name: Qt for Device Creation Professional (DCP-SB)
      price_usd_month: null
      summary: $1090 per year (1090 EUR) for eligible small businesses; term-based (12 months), create both applications and devices.
platforms: ["linux", "macos", "windows", "ios", "android"]
languages: ["C++", "QML"]
software_status:
  state: "active"
  note: "Qt 6 is the current major line; licensing terms differ between open-source modules and commercial offerings."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "6.12.1"
  tracked_majors:
    - major: "6"
      status: "current"
      released_at: null
fit:
  use_when:
    - {statement: "You are building a high-performance C++ desktop/embedded application that needs native widgets or QML, networking, and multithreading in one framework.", evidence_ids: ["ev-002"]}
    - {statement: "You need one codebase deployed across Linux, Windows, macOS, and embedded/mobile variants with mature tooling.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your app is a web frontend in a desktop WebView shell; a GUI toolkit in C++ adds a heavier native build than Tauri/Electron-style approaches.", evidence_ids: ["ev-002"]}
    - {statement: "Your licensing constraints forbid the GPL/LGPL terms that apply to modules you need and a commercial license is not budgeted.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Qt provides deep native integration and performance, but its dual licensing model and module-by-module terms must be reviewed before distribution.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:flutter", relation: "alternative_to", conditions: "Qt builds native C++/QML applications; Flutter builds Dart applications rendered by its own engine.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:tauri", relation: "alternative_to", conditions: "Qt is a native GUI framework; Tauri pairs a web frontend with a Rust backend and OS WebView.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:electron", relation: "alternative_to", conditions: "Both build cross-platform desktop apps; Qt uses native C++ widgets or QML while Electron packages web apps with Chromium.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_access", "network_socket"]
  trust_notes: "Confirm the licence for every Qt module you ship (open-source vs commercial), patch Qt security releases, and validate network parsers."
evidence:
  - id: "ev-001"
    claim: "The Qt project publishes source repositories such as qtbase on GitHub; Qt licensing varies by module between open-source and commercial terms."
    source_url: "https://github.com/qt/qtbase"
    source_tier: "tier1_official_primary"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Qt 6 documentation describes widgets, QML, networking, and deployment across supported platforms."
    source_url: "https://doc.qt.io/qt-6/"
    source_tier: "tier1_official_primary"
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "Latest stable version 6.12.1 confirmed via Official Qt download archive: highest series directory 6.12/, newest patch directory 6.12.1/ (23-Nov-2026). (accessed 2026-12-12)."
    source_url: https://download.qt.io/archive/qt/6.12/
    source_tier: tier1_official_primary
    version_scope: "6.12.1"
    observed_at: '2026-12-12'
  - id: ev-004
    claim: "Official pricing page states: Open-source GPL/LGPL modules are separate from paid commercial licence subscriptions sold via Qt pricing page; terms vary by module and use, so a single model is partial. (accessed 2026-12-12)."
    source_url: https://www.qt.io/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-12'
  - id: "ev-005"
    claim: "Official Qt licensing page compares Qt commercial, open-source, and educational licensing options."
    source_url: "https://www.qt.io/licensing/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: context draft applied to tech:qt: pricing.tiers (source: https://www.qt.io/development/qt-for-small-business).'
    source_url: https://www.qt.io/development/qt-for-small-business
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns: []
spec:
  domain: "cross_platform_desktop_and_embedded"
  primary_languages: ["C++", "QML"]
  rendering_or_execution_model: "Native widgets or QML scene graph rendered per platform"
  install_command: "Install via Qt Online Installer or your OS package manager (e.g. apt install qt6-base-dev)"
  routing_model: "widget_window_and_qml_navigation"
  deployment_targets: ["linux", "macos", "windows", "android", "ios", "embedded"]
  built_in_capabilities: ["widgets", "qml_quick", "networking", "multithreading", "sql_models", "qt_creator_ide"]
---

# Qt

## Overview
Qt is a long-lived cross-platform C++ application framework. It provides native-widget and QML/Quick interfaces, networking, concurrency, SQL models, and build tooling (qmake/CMake) for desktop, mobile, and embedded applications from one codebase.

## When to use
- Performance-sensitive native desktop/embedded apps in C++ needing a full GUI and systems toolkit.
- Products shipping the same codebase to Linux, Windows, and macOS with deep OS integration.

## When to avoid
- Web-frontend desktop apps where a WebView shell (Tauri/Electron) is sufficient.
- Projects that cannot reconcile Qt's per-module open-source/commercial licensing before distribution.

## Installation and setup
Install Qt via the Qt Online Installer or your OS package manager, for example on Debian/Ubuntu:

```bash
sudo apt install qt6-base-dev qt6-tools-dev
qmake6 --version  # or configure with CMake using Qt6 packages
```

## Configuration and usage
Start a minimal Qt Widgets/console application in C++:

```cpp
#include <QCoreApplication>
#include <QDebug>

int main(int argc, char *argv[]) {
    QCoreApplication app(argc, argv);
    qDebug() << "Qt app ready";
    return app.exec();
}
```

## Limitations and trade-offs
- Licensing is module-specific: open-source GPL/LGPL terms or a commercial licence must be chosen per module and use case.
- Native builds/CI per platform (compilers, signing, deployment) are heavier than a web-only stack.

## Security and trust
- Audit which Qt modules you link and satisfy their licence obligations; consider commercial licensing where required.
- Patch Qt and platform libraries promptly, especially network and parsing modules handling untrusted input.

## Version notes
- Qt 6 is the current major line; exact patch not recorded here — check doc.qt.io for your minor release.
- Plan CMake-based builds; qmake support varies by module and is in maintenance for Qt 6 workflows.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Qt source repositories; licensing varies by module | https://github.com/qt/qtbase | 2026-12-11 |
| `ev-002` | Official Qt 6 documentation | https://doc.qt.io/qt-6/ | 2026-12-11 |

**Unknowns:** Exact latest Qt 6 patch was not verified in this revision; per-module licensing must be checked in Qt documentation and licence files.
