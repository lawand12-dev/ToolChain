---
schema_version: "2.0.0"
id: "tech:kivy"
record_revision: 1
kind: "framework"
name: "Kivy"
aliases: []
summary: "Python framework for building multitouch and cross-platform desktop/mobile applications with a custom widget toolkit and event-driven UI."
primary_category: "application-engineering"
subcategory: "game-development"
tags: ["open-source", "python", "mobile", "desktop", "cross-platform", "components", "frontend"]
maintainer: {name: "Kivy contributors", type: "community", url: "https://kivy.org"}
external_ids: {pypi_package: "kivy", purl: "pkg:pypi/kivy", github_repo: "kivy/kivy"}
links: {official_site: "https://kivy.org", documentation: "https://kivy.org/doc/stable", repository: "https://github.com/kivy/kivy", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "android", "ios"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.3.2"
  lts: null
  tracked_majors:
    - major: '1'
      status: unknown
      released_at: "2011-04-15"
    - major: '2'
      status: current
      released_at: "2020-12-09"
fit:
  use_when:
    - {statement: "You are building a multitouch or cross-platform application in Python for desktop and mobile.", evidence_ids: ["ev-002"]}
    - {statement: "You want a custom widget toolkit with KV language layouts and OpenGL rendering in Python.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need native OS widgets and platform conventions rather than Kivy's custom-rendered widgets.", evidence_ids: ["ev-002"]}
    - {statement: "Your project is a browser game or web app where a JavaScript engine fits better.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Kivy gives Python teams one multitouch UI codebase, but packaging for Android/iOS is the hard part.", evidence_ids: ["ev-002"]}
    - {statement: "Custom-rendered widgets look consistent everywhere but may feel non-native on each platform.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:python", relation: "requires", status: "verified", conditions: "Kivy applications are written in Python.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:flutter", relation: "alternative_to", status: "conditional", conditions: "Flutter builds Dart applications with its own engine; Kivy builds Python applications with custom OpenGL widgets.", evidence_ids: ["ev-002"]}
  - target_id: tech:docutils
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:pygments
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:pillow
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:pytest-cov
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:pytest-asyncio
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:pytest-timeout
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:sphinx
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:responses
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["filesystem_access"]
  trust_notes: "Kivy apps run local Python with user privileges; pin kivy and packaging tool versions and review native extensions."
evidence:
  - {id: "ev-001", claim: "Kivy is distributed under the MIT License in the kivy/kivy repository on GitHub.", source_url: "https://github.com/kivy/kivy/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Kivy documentation describes installation, widgets, KV language, multitouch input, and packaging.", source_url: "https://kivy.org/doc/stable", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms kivy latest stable version 2.3.2 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/kivy/json","source_tier":"tier2_registry_advisory","version_scope":"2.3.2","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:kivy: versions.tracked_majors (source: https://pypi.org/pypi/kivy/json).'
    source_url: https://pypi.org/pypi/kivy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:docutils for tech:kivy: PyPI requires_dist of kivy@2.3.2: docutils (source: https://pypi.org/pypi/kivy/json).'
    source_url: https://pypi.org/pypi/kivy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:pygments for tech:kivy: PyPI requires_dist of kivy@2.3.2: pygments (source: https://pypi.org/pypi/kivy/json).'
    source_url: https://pypi.org/pypi/kivy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:requests for tech:kivy: PyPI requires_dist of kivy@2.3.2: requests (source: https://pypi.org/pypi/kivy/json).'
    source_url: https://pypi.org/pypi/kivy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:pillow for tech:kivy: PyPI requires_dist of kivy@2.3.2: pillow<11,>=9.5.0; python_version < "3.14" and extra == "base" (source: https://pypi.org/pypi/kivy/json).'
    source_url: https://pypi.org/pypi/kivy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:kivy: PyPI requires_dist of kivy@2.3.2: pytest<9.2,>=3.6; extra == "dev" (source: https://pypi.org/pypi/kivy/json).'
    source_url: https://pypi.org/pypi/kivy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:pytest-cov for tech:kivy: PyPI requires_dist of kivy@2.3.2: pytest-cov; extra == "dev" (source: https://pypi.org/pypi/kivy/json).'
    source_url: https://pypi.org/pypi/kivy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:pytest-asyncio for tech:kivy: PyPI requires_dist of kivy@2.3.2: pytest-asyncio!=0.11.0; extra == "dev" (source: https://pypi.org/pypi/kivy/json).'
    source_url: https://pypi.org/pypi/kivy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:pytest-timeout for tech:kivy: PyPI requires_dist of kivy@2.3.2: pytest-timeout; extra == "dev" (source: https://pypi.org/pypi/kivy/json).'
    source_url: https://pypi.org/pypi/kivy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:sphinx for tech:kivy: PyPI requires_dist of kivy@2.3.2: sphinx~=6.2.1; extra == "dev" (source: https://pypi.org/pypi/kivy/json).'
    source_url: https://pypi.org/pypi/kivy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:responses for tech:kivy: PyPI requires_dist of kivy@2.3.2: responses; extra == "dev" (source: https://pypi.org/pypi/kivy/json).'
    source_url: https://pypi.org/pypi/kivy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official Kivy releases."
  - "Android/iOS packaging toolchain versions (Buildozer and related) were not pinned in this revision."
spec:
  domain: "cross_platform_app"
  primary_languages: ["Python"]
  rendering_or_execution_model: "OpenGL-rendered widget tree with event loop"
  install_command: "pip install kivy"
  routing_model: "screen_navigation"
  deployment_targets: ["windows", "macos", "linux", "android", "ios"]
  built_in_capabilities: ["multitouch_input", "widgets", "kv_language", "windowing"]
---

# Kivy

## Overview
Kivy is a Python framework for building multitouch and cross-platform applications. It renders its own widget tree with OpenGL, uses the KV language for declarative layouts, and runs the same Python code on desktop, Android, and iOS.

## When to use
- Python applications needing multitouch gestures and custom widgets on desktop and mobile.
- Prototypes and kiosk-style interfaces where one Python codebase must ship everywhere.

## When to avoid
- Browser-first games and web apps; a JavaScript engine or web framework fits better.
- Products that must look and behave like native OS widgets on every platform.

## Installation and setup
```bash
pip install kivy
```

Follow platform-specific installation guidance for SDL2, GStreamer, and mobile packaging toolchains.

## Configuration and usage
Build a small Kivy application:

```python
from kivy.app import App
from kivy.uix.label import Label

class HelloApp(App):
    def build(self):
        return Label(text="Hello from Kivy")

if __name__ == "__main__":
    HelloApp().run()
```

## Limitations and trade-offs
- Mobile packaging (Buildozer, Xcode) is substantially heavier than desktop runs.
- Custom rendering means accessibility and native conventions need extra attention.
- Performance depends on avoiding excessive per-frame widget work in Python.

## Security and trust
- Kivy executes local Python with full user privileges; only run trusted code and assets.
- Keep kivy and its native dependencies patched, especially on mobile builds.
- License claims are evidenced by ev-001 and product claims by ev-002.

## Version notes
- Kivy versions semantically on the 2.x line; window and input providers change between releases.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Kivy is distributed under the MIT License in the kivy/kivy repository on GitHub. | https://github.com/kivy/kivy/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Kivy documentation describes installation, widgets, KV language, multitouch input, and packaging. | https://kivy.org/doc/stable | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Kivy releases. Android/iOS packaging toolchain versions (Buildozer and related) were not pinned in this revision.
