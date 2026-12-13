---
schema_version: "2.0.0"
id: "tech:wxwidgets"
record_revision: 1
kind: "framework"
name: "wxWidgets"
aliases: ["wxWidgets C++"]
summary: "Cross-platform C++ GUI library providing native-looking widgets and platform abstractions for desktop applications."
primary_category: "application-engineering"
subcategory: "desktop-frameworks"
tags: ["open-source", "desktop", "cross-platform", "components"]
maintainer: {name: "wxWidgets Contributors", type: "community", url: "https://www.wxwidgets.org"}
external_ids: {context7_id: "/wxWidgets/wxWidgets", github_repo: "wxWidgets/wxWidgets"}
links:
  official_site: "https://www.wxwidgets.org"
  documentation: "https://docs.wxwidgets.org/stable/"
  repository: "https://github.com/wxWidgets/wxWidgets"
license:
  spdx: "LGPL-2.0-or-later WITH WxWindows-exception-3.1"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "wxWidgets Library Licence (LGPL-style licence with a static-linking exception) open-source library."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["C++"]
software_status:
  state: "active"
  note: "wxWidgets 3.2 is the current stable series documented at docs.wxwidgets.org."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.3.4"
  tracked_majors:
    - major: '2'
      status: unknown
      released_at: "2015-10-25"
    - major: '3'
      status: current
      released_at: "2015-10-26"
fit:
  use_when:
    - {statement: "You are building a native C++ desktop application that wants native-looking widgets on Windows, macOS, and Linux without abandoning C++.", evidence_ids: ["ev-002"]}
    - {statement: "You need a mature, permissively-licensed-for-linking GUI library with CMake support and long platform history.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your UI is HTML/CSS/JS in a WebView shell; a native widget toolkit adds C++ build complexity for no benefit.", evidence_ids: ["ev-002"]}
    - {statement: "You need mobile targets; wxWidgets is a desktop framework.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "wxWidgets gives native widgets and a linking-friendly licence, but C++ GUI development and per-platform build/signing remain hands-on work.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:tauri", relation: "alternative_to", conditions: "wxWidgets renders native C++ widgets; Tauri renders a web frontend in the OS WebView.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_access"]
  trust_notes: "Build from trusted sources/packages, pin wxWidgets versions, and review the wxWindows licence exception for static linking."
evidence:
  - id: "ev-001"
    claim: "wxWidgets source in the wxWidgets/wxWidgets repository is distributed under the wxWidgets Library Licence."
    source_url: "https://github.com/wxWidgets/wxWidgets"
    source_tier: "tier1_official_primary"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official wxWidgets documentation describes its cross-platform C++ classes for GUI and application structure."
    source_url: "https://docs.wxwidgets.org/stable/"
    source_tier: "tier1_official_primary"
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "GitHub latest release confirms wxWidgets/wxWidgets latest stable version 3.3.4 (accessed 2026-12-12)."
    source_url: https://github.com/wxWidgets/wxWidgets/releases/tag/v3.3.4
    source_tier: tier2_registry_advisory
    version_scope: "3.3.4"
    observed_at: '2026-12-12'
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:wxwidgets: versions.tracked_majors (source: https://github.com/wxWidgets/wxWidgets/releases).'
    source_url: https://github.com/wxWidgets/wxWidgets/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns: []
spec:
  domain: "cross_platform_desktop"
  primary_languages: ["C++"]
  rendering_or_execution_model: "Native platform widgets via a common C++ API"
  install_command: "vcpkg install wxwidgets"
  routing_model: "window_and_dialog_management"
  deployment_targets: ["windows", "macos", "linux"]
  built_in_capabilities: ["native_widgets", "sizers_layout", "events", "printing", "multimedia_classes"]
---

# wxWidgets

## Overview
wxWidgets is a mature C++ library for building desktop applications with a single API mapped to native widgets on Windows, macOS, and Linux. It provides controls, sizers for layout, an event system, printing, and many non-GUI platform abstractions.

## When to use
- Native C++ desktop utilities and professional tools that should look and behave like OS apps.
- Projects needing a linking-friendly licence and CMake/vcpkg integration.

## When to avoid
- Web-technology desktop shells where HTML/CSS in a WebView is the intended UI.
- Mobile or browser targets, which wxWidgets does not address.

## Installation and setup
Install wxWidgets with vcpkg (or your OS package manager / a source build) and configure CMake:

```bash
vcpkg install wxwidgets
cmake -B build -DCMAKE_TOOLCHAIN_FILE=$VCPKG_ROOT/scripts/buildsystems/vcpkg.cmake
cmake --build build
```

## Configuration and usage
Implement the application entry point in C++:

```cpp
#include <wx/wx.h>

class MyApp : public wxApp {
public:
    bool OnInit() override {
        wxMessageBox("Hello from wxWidgets");
        return true;
    }
};

wxIMPLEMENT_APP(MyApp);
```

## Limitations and trade-offs
- C++ GUI toolchains, signing, and per-OS packaging require hands-on native build expertise.
- Design tooling and HMR-style iteration do not match web frameworks.

## Security and trust
- Use pinned, trusted wxWidgets builds and audit third-party C++ dependencies.
- Validate file/network input in C++ carefully; memory-safety discipline is the application's responsibility.

## Version notes
- wxWidgets 3.2 is the current documented stable series at docs.wxwidgets.org; exact patch not recorded here.
- Prefer CMake builds for new projects and review the migration notes between 3.x series.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | wxWidgets Library Licence in source repo | https://github.com/wxWidgets/wxWidgets | 2026-12-11 |
| `ev-002` | Official wxWidgets documentation | https://docs.wxwidgets.org/stable/ | 2026-12-11 |

**Unknowns:** Exact latest wxWidgets patch was not verified in this revision; check the official wxWidgets download page.
