---
schema_version: "2.0.0"
id: "tech:nuklear"
record_revision: 2
kind: "library"
name: "Nuklear"
aliases: []
summary: "Single-header ANSI C immediate-mode GUI library for building tooling and application interfaces without a separate widget toolkit or backend dependency."
primary_category: "application-engineering"
subcategory: "desktop-frameworks"
tags: ["open-source", "desktop", "cross-platform", "embedded"]
maintainer: {name: "Nuklear contributors", type: "community", url: "https://github.com/Immediate-Mode-UI/Nuklear"}
external_ids: {github_repo: "Immediate-Mode-UI/Nuklear"}
links: {official_site: null, documentation: "https://immediate-mode-ui.github.io/Nuklear/md_src_2HEADER.html", repository: "https://github.com/Immediate-Mode-UI/Nuklear", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed single-header open-source library."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["C"]
software_status:
  state: "active"
  replaced_by: null
  note: "Nuklear is a vendored single-header library; pin the header version in your repository."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "4.13.4"
  lts: null
  tracked_majors:
    - major: '4'
      status: current
      released_at: "2026-03-16"
fit:
  use_when:
    - {statement: "You build C tooling or embedded/desktop panels and want a single-header immediate-mode GUI.", evidence_ids: ["ev-002"]}
    - {statement: "Your app needs widgets without adopting a larger retained-mode toolkit.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need platform-native accessibility widgets or a full desktop framework.", evidence_ids: ["ev-002"]}
    - {statement: "Your application is web-based and should use DOM UI instead.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Nuklear minimises vendoring friction in one header, traded against immediate-mode limits and custom backend wiring.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:c", relation: "requires", status: "verified", conditions: "Nuklear is an ANSI C library included in C or C++ applications.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:electron", relation: "alternative_to", status: "conditional", conditions: "Electron builds desktop apps in a browser shell; Nuklear builds lightweight native tool UIs in-process.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:qt", relation: "alternative_to", status: "conditional", conditions: "Nuklear is a single-header immediate-mode GUI library as an alternative to widget-toolkit approaches such as Qt for small C interfaces.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_access"]
  trust_notes: "Nuklear runs in-process: treat tool UI code as trusted local code, keep secrets out of panels, and pin the vendored header hash."
evidence:
  - {id: "ev-001", claim: "The Immediate-Mode-UI/Nuklear repository distributes Nuklear under MIT terms as a single-header library.", source_url: "https://github.com/Immediate-Mode-UI/Nuklear", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official Nuklear repository describes Nuklear as a single-header ANSI C immediate-mode GUI library.", source_url: "https://github.com/Immediate-Mode-UI/Nuklear", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"Official Immediate-Mode-UI/Nuklear release v4.13.4 confirms latest stable version 4.13.4.","source_url":"https://github.com/Immediate-Mode-UI/Nuklear/releases/tag/v4.13.4","source_tier":"tier1_official_primary","version_scope":"4.13.4","observed_at":"2026-12-15"}
  - id: ev-004
    claim: 'Official Immediate-Mode-UI/Nuklear releases page publishes the 4.x release history used for tracked majors.'
    source_url: https://github.com/Immediate-Mode-UI/Nuklear/releases
    source_tier: tier1_official_primary
    version_scope: 4.x
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest Nuklear release was not pinned in this revision; check the official repository."
  - "Exact backend example paired with your renderer was not pinned in this revision."
spec:
  package_ecosystem: "source"
  package_name: "nuklear"
  install_command: "git clone https://github.com/Immediate-Mode-UI/Nuklear.git"
  module_formats: ["single-header", "c-library"]
  runtime_requirements: "C application providing its own windowing and rendering backend integration"
  typescript_types: null
---
# Nuklear

## Overview
Nuklear is a single-header ANSI C GUI library.
Widgets are declared in immediate-mode style each frame.
It targets tools and compact application interfaces.
The host application provides windowing and rendering.
No separate widget toolkit dependency is required.
You vendor one header into your own build.

For evaluation, compare Nuklear against the fit, licence, and platform conditions recorded in the frontmatter.
Recorded platforms are ["linux", "macos", "windows"], with languages ["C"].
The decision usually turns on fit and operating cost rather than feature lists alone.

## When to use
- C or C++ tools needing lightweight panels.
- Embedded and desktop utilities with custom renderers.
- Debug interfaces inside existing native applications.
- Projects avoiding a large GUI framework dependency.
- See the fit evidence IDs in the frontmatter for the documented basis.

- Recorded licence position: spdx: "MIT" (see the licence evidence in the frontmatter).
- Platform fit: ["linux", "macos", "windows"] environments matching the languages listed above.

## When to avoid
- Consumer apps needing native accessibility widgets.
- Web applications that should render DOM interfaces.
- Teams wanting a retained-mode widget framework.
- Products with no native windowing host to integrate.

- Environments outside the recorded platforms need a different record or companion tooling.
- Teams that cannot accept the unknowns listed at the end of this record should verify them first.

## Installation and setup
Vendor the single header from source:

```bash
git clone https://github.com/Immediate-Mode-UI/Nuklear.git
```

Pin the exact version you deploy and record it with your lockfile or deployment manifest.
Verify downloads or packages come from the official source linked in the frontmatter.
Test the pinned build in staging before promoting it to production.
- Record the installation source and version in your project documentation.
- Keep a clean-environment reinstall in your release checklist.

## Configuration and usage
Include the header and declare a window:

```c
#define NK_INCLUDE_DEFAULT_ALLOCATOR
#define NK_IMPLEMENTATION
#include "nuklear.h"

struct nk_context ctx;
if (nk_begin(&ctx, "Demo", nk_rect(50, 50, 220, 160),
             NK_WINDOW_BORDER | NK_WINDOW_TITLE)) {
  nk_layout_row_static(&ctx, 30, 120, 1);
  if (nk_button_label(&ctx, "Click")) {
    /* Handle click. */
  }
}
nk_end(&ctx);
```
Feed input events into the context from your host backend.
Render the generated draw commands with your renderer.

- Keep secrets and credentials out of examples copied into production configuration.
- Re-test the pinned version after framework or runtime upgrades.
- Document the local setup so a second operator can reproduce the build.
Keep this example aligned with the pinned major documented in Version notes.

## Limitations and trade-offs
- Immediate mode limits platform accessibility support.
- Backend and font integration are your responsibility.
- Styling polished consumer UI takes custom work.
- Single-header vendoring means manual version bumps.

- Exact latest Nuklear release was not pinned in this revision; check the official repository.
- Exact backend example paired with your renderer was not pinned in this revision.

## Security and trust
- Nuklear executes in-process inside your native binary.
- Gate debug panels so they cannot expose runtime secrets.
- Pin the exact header content you vendor and review updates.
- License claims are evidenced by ev-001; product claims by ev-002.

- Review the evidence links in the frontmatter before trusting licence or pricing claims.
- Re-check upstream advisories for the pinned version before each release.
- Treat the unknowns below as open checks, not as confirmed negatives.

## Version notes
- Nuklear follows the vendored header you pin in-tree.
- Record the upstream commit for each header bump.
- Exact latest releases are not pinned where unverified; see Unknowns.
- Rebuild and retest backends after header updates.

- Review this record before the 180-day verification interval elapses.
- Major migrations should be rehearsed on a copy of real configuration first.
- Exact latest-stable versions are intentionally not invented where unverified.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Nuklear is MIT-licensed single-header C in Immediate-Mode-UI/Nuklear. | https://github.com/Immediate-Mode-UI/Nuklear | 2026-12-11 |
| `ev-002` | Nuklear is a single-header ANSI C immediate-mode GUI library. | https://github.com/Immediate-Mode-UI/Nuklear | 2026-12-11 |

**Unknowns:** Exact latest Nuklear release was not pinned in this revision; check the official repository.
Exact backend example paired with your renderer was not pinned in this revision.
