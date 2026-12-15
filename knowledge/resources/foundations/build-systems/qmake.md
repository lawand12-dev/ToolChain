---
schema_version: "2.0.0"
id: "tech:qmake"
record_revision: 2
kind: "runtime_toolchain"
name: "qmake"
aliases: []
summary: "Qt project-file build tool reading .pro/.pri files to generate Makefiles and IDE projects for Qt C++ applications across platforms."
primary_category: "foundations"
subcategory: "build-systems"
tags: ["cross-platform", "ci-cd", "compiler", "cli-first"]
maintainer: {"name": "The Qt Company", "type": "company", "url": "https://www.qt.io"}
links:
  official_site: "https://www.qt.io"
  documentation: "https://doc.qt.io/qt-6/qmake-manual.html"
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "LicenseRef-Qt-Commercial OR GPL-3.0-only WITH Qt-GPL-exception-1.0", "status": "unknown", "evidence_ids": ["ev-001"]}
pricing: {"model": "freemium", "summary": null, "status": "verified", "evidence_ids": ["ev-002"], "tiers": [{name: "Qt for Application Development Enterprise (ADE-SB)", price_usd_month: null, summary: "$618 per year (546 EUR) for eligible small businesses; term-based (12 months), max 3 small business licenses per company."}, {name: "Qt for Device Creation Professional (DCP-SB)", price_usd_month: null, summary: "$1090 per year (1090 EUR) for eligible small businesses; term-based (12 months), create both applications and devices."}]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["C++", "Qt"]
software_status:
  state: "active"
  replaced_by: null
  note: "Part of Qt; repository omitted because qmake lives inside the wider Qt source tree. New Qt work generally prefers CMake."
verification: {"status": "partially_verified", "last_verified_at": "2026-12-15", "review_interval_days": 180}
versions: {"scheme": "unversioned", "latest_stable": null, "lts": null, "tracked_majors": [{"major": "0", "status": "current", "released_at": null}]}
fit:
  use_when:
    - statement: "You maintain existing Qt C++ applications using .pro files and need cross-platform Makefile/IDE generation from Qt installs."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You are starting new Qt/C++ projects; Qt's own guidance steers new work to CMake over qmake."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Tight Qt integration and simple .pro files versus deprecation direction toward CMake and Qt-edition licensing complexity."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:cmake", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "CMake is Qt's recommended modern build generator; qmake is the legacy Qt-native project-file tool it supersedes.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:make", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "qmake generates Makefiles (and IDE projects) that GNU-compatible make then executes to build Qt applications.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:meson", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Meson is a modern build-system generator; qmake is the legacy Qt-native project-file tool used for Qt applications.", "status": "verified", "evidence_ids": ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": ".pro/.pri files and qmake configure hooks execute at build time; review third-party .pri includes before building untrusted projects."}
evidence:
  - {"id": "ev-001", "claim": "qmake ships with Qt, whose components are offered under GPL/LGPL/commercial terms depending on module and edition.", "source_url": "https://www.qt.io/licensing", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Qt documentation describes qmake as reading .pro project files and generating makefiles or IDE projects for Qt applications.", "source_url": "https://doc.qt.io/qt-6/qmake-manual.html", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Official pricing page states: Qt pricing page sells Qt commercial license subscriptions online (e.g. Qt for Small Business, 12-month term-based subscriptions in FAQ); no qmake-specific amount in highlights. (accessed 2026-12-12).", "source_url": "https://www.qt.io/pricing", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official qt/qtbase REUSE.toml records licensing metadata for the Qt source tree containing qmake."
    source_url: "https://raw.githubusercontent.com/qt/qtbase/HEAD/REUSE.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:qmake: pricing.tiers (source: https://www.qt.io/development/qt-for-small-business).'
    source_url: https://www.qt.io/development/qt-for-small-business
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Qt/qmake licensing varies by module and edition (GPL/LGPL/commercial); verify terms for your Qt distribution before redistributing."
  - "qmake versions track Qt releases rather than an independent scheme; no separate latest_stable is recorded."
spec:
  role: "task_runner"
  target_languages: ["C++", "Qt"]
  install_methods: ["qt_installer", "system_package_manager"]
  supported_specs: ["qmake .pro/.pri project files", "Qt modules (core/gui/widgets)"]
  native_targets: ["linux-x64", "darwin-arm64", "windows-x64"]
---

# qmake

## Overview
qmake is Qt's project-file build tool: it reads declarative `.pro` (and included `.pri`) files describing sources, headers, forms, and Qt modules, then generates platform Makefiles or Visual Studio/Xcode projects. It ships with every Qt installation and has built Qt applications for decades. Qt now recommends CMake for new projects, so qmake is principally a maintenance tool for existing Qt codebases, but it remains widely encountered in legacy builds.

## When to use
- You maintain existing Qt C++ applications using .pro files and need cross-platform Makefile/IDE generation from Qt installs.
- Legacy Qt Widgets/Quick applications and libraries produced from .pro files across desktop platforms.

## When to avoid
- You are starting new Qt/C++ projects; Qt's own guidance steers new work to CMake over qmake.
- New Qt projects (use CMake) and non-Qt C++ builds, where Meson/CMake offer broader generator ecosystems.

## Installation and setup
qmake arrives with the Qt installer or your distribution's Qt6 packages, then verify:
```bash
qmake --version
qmake -v
```

## Configuration and usage
A minimal Qt `.pro` file (`hello.pro`) generating a console build:
```qmake
QT += core
TARGET = hello
TEMPLATE = app
SOURCES += main.cpp
```

## Limitations and trade-offs
- Qt's roadmap directs new projects to CMake; qmake features and examples lag that guidance.
- Licensing depends on Qt edition/modules (GPL/LGPL/commercial), which complicates redistribution decisions.
- Tight Qt integration and simple .pro files versus deprecation direction toward CMake and Qt-edition licensing complexity.

## Security and trust
- `.pro`/`.pri` processing executes build logic locally; pin Qt version and review included .pri files from dependencies.
- Keep generated Makefiles out of trust decisions — rebuild from .pro sources in CI with a pinned Qt install.

## Version notes
- qmake releases ride Qt version trains (Qt 6 present); no independent latest_stable is recorded (see unknowns).
- When migrating legacy projects, budget for .pro-to-CMake conversion including custom qmake scopes/functions.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | qmake ships with Qt, whose components are offered under GPL/LGPL/commercial terms depending on module and edition. | Qt licensing by edition/module (GPL/LGPL/commercial) | 2026-12-11 |
| `ev-002` | Qt documentation describes qmake as reading .pro project files and generating makefiles or IDE projects for Qt applications. | doc.qt.io qmake manual | 2026-12-11 |

**Unknowns:** Qt/qmake licensing varies by module and edition (GPL/LGPL/commercial); verify terms for your Qt distribution before redistributing. qmake versions track Qt releases rather than an independent scheme; no separate latest_stable is recorded.
