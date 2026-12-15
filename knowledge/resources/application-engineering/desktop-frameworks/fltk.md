---
schema_version: "2.0.0"
id: "tech:fltk"
record_revision: 2
kind: "framework"
name: "FLTK"
aliases: ["Fast Light Toolkit"]
summary: "Cross-platform C++ GUI toolkit providing lightweight native widgets, window management, drawing, and the FLUID UI builder for desktop applications."
primary_category: "application-engineering"
subcategory: "desktop-frameworks"
tags: ["desktop", "cross-platform", "components", "systems-programming", "open-source"]
maintainer: {name: "FLTK contributors", type: "community", url: "https://www.fltk.org"}
external_ids: {github_repo: "fltk/fltk"}
links: {official_site: "https://www.fltk.org", documentation: "https://www.fltk.org/documentation.php", repository: "https://github.com/fltk/fltk", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "LGPL-2.0-or-later"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "LGPL-licensed open-source toolkit with FLTK linking exceptions described by the project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["C++"]
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: 1.4.5
  lts: null
  tracked_majors: [{"major": "1", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "Building small native C++ desktop utilities that need lightweight widgets without Qt's weight or licensing surface.", evidence_ids: ["ev-002"]}
    - {statement: "Cross-platform Linux/Windows/macOS tools where FLUID-generated layouts and simple C++ callbacks are enough.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Mobile or web applications, where FLTK has no target.", evidence_ids: ["ev-002"]}
    - {statement: "Rich QML/designer ecosystems, large component catalogs, and commercial support expectations that Qt provides.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "FLTK is small and fast to link, traded against a minimal widget ecosystem and older tooling compared with Qt.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:qt", relation: "alternative_to", status: "conditional", conditions: "Qt is a full C++ application framework with QML, tooling, and dual licensing; FLTK is a lightweight GUI toolkit under LGPL terms with exceptions.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:wxwidgets", relation: "alternative_to", status: "conditional", conditions: "wxWidgets wraps native platform widgets with a broad C++ API; FLTK draws its own lightweight widgets consistently across platforms.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:gtk", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "FLTK and GTK are both GUI toolkits for native applications; FLTK draws its own lightweight widgets while GTK provides a fuller widget set.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_access"]
  trust_notes: "FLTK is native C++ linked into your process: audit widget/input handling, keep FLTK libraries patched, and satisfy FLTK LGPL acknowledgement/linking obligations for shipped apps."
evidence:
  - {id: "ev-001", claim: "FLTK is provided under the GNU Library/Lesser General Public License terms with FLTK exceptions in the fltk/fltk repository on GitHub.", source_url: "https://github.com/fltk/fltk/blob/master/COPYING", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official FLTK documentation covers installation, widgets, window programming, drawing, OpenGL, and the FLUID UI builder.", source_url: "https://www.fltk.org/documentation.php", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official fltk/fltk release release-1.4.5 publishes FLTK 1.4.5."
    source_url: "https://github.com/fltk/fltk/releases/tag/release-1.4.5"
    source_tier: "tier1_official_primary"
    version_scope: "1.4.5"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check official FLTK releases."
  - "Current FLTK 1.4 platform and packaging specifics were not pinned here."
spec:
  domain: "desktop"
  primary_languages: ["C++"]
  rendering_or_execution_model: "Native C++ widgets drawn by FLTK across platforms"
  install_command: "sudo apt install libfltk1.3-dev"
  routing_model: null
  deployment_targets: ["linux", "macos", "windows"]
  built_in_capabilities: ["widgets", "fluid_ui_builder", "drawing", "image_handling"]
  starter_cli: null
---

# FLTK

## Overview
FLTK (Fast Light Toolkit) is a cross-platform C++ GUI toolkit for native desktop applications. It provides lightweight widgets, windows, menus, dialogs, and drawing APIs drawn consistently across Linux, Windows, and macOS, plus FLUID, a visual UI builder that generates C++ layout code.

## When to use
- Small native C++ desktop tools and internal utilities.
- Projects valuing tiny footprint and permissive linking exceptions.

## When to avoid
- iOS/Android or browser targets.
- Applications needing Qt Quick/QML or a large third-party widget ecosystem.

## Installation and setup
Install FLTK from your OS package manager (Debian/Ubuntu example):
```bash
sudo apt install libfltk1.3-dev
```

## Configuration and usage
Create a minimal FLTK window with a button:

```cpp
#include <FL/Fl_Window.H>
#include <FL/Fl_Button.H>

int main() {
  Fl_Window window(320, 180, "FLTK");
  Fl_Button button(110, 70, 100, 40, "Save");
  button.callback([](Fl_Widget*, void*) {});
  window.end();
  window.show();
  return Fl::run();
}
```

## Limitations and trade-offs
- Widget catalog and accessibility tooling are narrower than Qt or native platform toolkits.
- FLTK draws its own widgets, so look-and-feel differs from native controls on each OS.
- Native packaging/signing per platform remains your responsibility.

## Security and trust
- Native code runs with user privileges; validate file/network inputs in callbacks.
- Keep FLTK system libraries patched and include required FLTK acknowledgement in shipped apps.
- License claims are evidenced by ev-001 and product claims are evidenced by ev-002.

## Version notes
- FLTK versions on 1.x lines with platform fixes; pin a minor and rebuild/test per OS when upgrading.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | FLTK is provided under the GNU Library/Lesser General Public License terms with FLTK exceptions in the fltk/fltk repository on GitHub. | https://github.com/fltk/fltk/blob/master/COPYING | 2026-12-11 |
| `ev-002` | Official FLTK documentation covers installation, widgets, window programming, drawing, OpenGL, and the FLUID UI builder. | https://www.fltk.org/documentation.php | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check official FLTK releases. Current FLTK 1.4 platform and packaging specifics were not pinned here.
