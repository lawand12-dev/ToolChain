---
schema_version: "2.0.0"
id: "tech:gtk"
record_revision: 2
kind: "framework"
name: "GTK"
aliases: ["GTK 4", "GIMP Toolkit"]
summary: "GNOME multi-platform widget toolkit for C and other languages providing native desktop windows, controls, layouts, and accessibility support."
primary_category: "application-engineering"
subcategory: "desktop-frameworks"
tags: ["open-source", "desktop", "cross-platform", "components", "accessibility"]
maintainer: {name: "GNOME", type: "foundation", url: "https://www.gtk.org"}
external_ids: {}
links: {official_site: "https://www.gtk.org", documentation: "https://docs.gtk.org/gtk4/getting-started.html", repository: "https://gitlab.gnome.org/GNOME/gtk", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "LGPL-2.1-or-later"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "LGPL-2.1-or-later licensed open-source toolkit; applications can keep their own license under LGPL terms."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["C"]
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "major_minor"
  latest_stable: 4.24.2
  lts: null
  tracked_majors: [{"major": "4", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You build native Linux/GNOME desktop apps in C (or bindings) and want the platform widget toolkit.", evidence_ids: ["ev-002"]}
    - {statement: "You need accessible native controls, settings, and file dialogs consistent with GNOME.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You build web-technology desktop apps where Electron/Tauri sharing a web frontend matters more.", evidence_ids: ["ev-002"]}
    - {statement: "Your app targets mobile platforms GTK does not cover.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "GTK gives authentic native desktop integration, at the cost of C/bindings development and platform packaging work.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:qt", relation: "alternative_to", status: "conditional", conditions: "Qt is a cross-platform toolkit including mobile/embedded; GTK focuses on desktop (GNOME) platforms.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:wxwidgets", relation: "alternative_to", status: "conditional", conditions: "wxWidgets wraps native controls per platform; GTK draws its own consistent widget set.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:c", relation: "works_with", status: "verified", conditions: "GTK's primary API is C, with bindings for other languages.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "GTK is a native local library; sandbox untrusted input files and keep system GTK libraries patched with OS updates."
evidence:
  - {id: "ev-001", claim: "GTK is distributed under the LGPL-2.1-or-later license (COPYING file) in the GNOME/gtk repository on GitLab.", source_url: "https://gitlab.gnome.org/GNOME/gtk/-/blob/main/COPYING", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official GTK 4 getting-started documentation covers building a first application with GtkApplication.", source_url: "https://docs.gtk.org/gtk4/getting-started.html", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official GNOME download archive provides the GTK 4.24.2 source tarball."
    source_url: "https://download.gnome.org/sources/gtk/4.24/gtk-4.24.2.tar.xz"
    source_tier: "tier1_official_primary"
    version_scope: "4.24.2"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official GTK releases on GitLab."
  - "Exact distro package names/versions for GTK development packages vary by distribution and were not pinned."
spec:
  domain: "desktop_gui"
  primary_languages: ["C"]
  rendering_or_execution_model: "Native desktop windows with GTK widgets rendered by the toolkit (Cairo/GL/GDK backends)"
  install_command: "sudo apt install libgtk-4-dev"
  routing_model: "window_navigation"
  deployment_targets: ["linux", "macos", "windows"]
  built_in_capabilities: ["widgets", "accessibility", "file_dialogs", "settings"]
  starter_cli: null
---

# GTK

## Overview
GTK is the GNOME multi-language toolkit for creating graphical user interfaces. Version 4 provides windows, widgets, layouts, styling, and accessibility on Linux and other desktops, primarily through a C API with bindings for languages such as Python and Rust.

## When to use
- Native GNOME/Linux desktop applications.
- C or bindings-based GUIs needing standard accessible widgets.

## When to avoid
- Web-frontend desktop apps (Electron/Tauri territory).
- Mobile applications.

## Installation and setup
Install GTK 4 development files (Debian/Ubuntu example; use your distro's package manager or Meson build):

```bash
sudo apt install libgtk-4-dev
```

## Configuration and usage
A minimal GTK 4 application:

```c
#include <gtk/gtk.h>

static void activate(GtkApplication *app, gpointer user_data) {
    GtkWidget *window = gtk_application_window_new(app);
    GtkWidget *label = gtk_label_new("Hello from GTK");
    gtk_window_set_child(GTK_WINDOW(window), label);
    gtk_window_present(GTK_WINDOW(window));
}

int main(int argc, char **argv) {
    GtkApplication *app = gtk_application_new("org.example.Hello", G_APPLICATION_DEFAULT_FLAGS);
    g_signal_connect(app, "activate", G_CALLBACK(activate), NULL);
    return g_application_run(G_APPLICATION(app), argc, argv);
}
```

## Limitations and trade-offs
- GTK gives authentic native desktop integration, at the cost of C/bindings development and platform packaging work.
- Packaging native libraries per distro/OS is ongoing work.
- C development (or bindings) is slower than web stacks for many teams.

## Security and trust
- GTK is a native local library; sandbox untrusted input files and keep system GTK libraries patched with OS updates.
- Keep system GTK libraries updated and treat opened documents/files as untrusted input.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- GTK 4 is the current major line; GTK versions by major.minor with API/ABI stability within a major.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | GTK is distributed under the LGPL-2.1-or-later license (COPYING file) in the GNOME/gtk repository on GitLab. | https://gitlab.gnome.org/GNOME/gtk/-/blob/main/COPYING | 2026-12-11 |
| `ev-002` | Official GTK 4 getting-started documentation covers building a first application with GtkApplication. | https://docs.gtk.org/gtk4/getting-started.html | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official GTK releases on GitLab. Exact distro package names/versions for GTK development packages vary by distribution and were not pinned.
