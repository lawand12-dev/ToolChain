---
schema_version: "2.0.0"
id: "tech:tcl"
record_revision: 2
kind: "language"
name: "Tcl"
aliases: []
summary: "Embeddable dynamic scripting language with Tcl/Tk GUI bindings used for test automation, EDA tooling, and rapid prototyping in long-lived applications."
primary_category: "foundations"
subcategory: "languages"
tags: ["runtime", "extensible", "cross-platform"]
maintainer: {name: "Tcl core team", type: "community", url: "https://www.tcl-lang.org/"}
external_ids: {github_repo: "tcltk/tcl"}
links:
  official_site: "https://www.tcl-lang.org/"
  documentation: "https://www.tcl-lang.org/doc/"
  repository: "https://github.com/tcltk/tcl"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-3-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-3-Clause licensed open-source Tcl core.", status: "verified", evidence_ids: ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Tcl"]
software_status:
  state: "active"
  replaced_by: null
  note: "Tcl is designed to be embedded in C applications; Tk adds GUI widgets, and Expect builds on Tcl for interactive test automation."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "unversioned", latest_stable: null, lts: null, tracked_majors: [{major: "0", status: "current", released_at: null}]}
fit:
  use_when:
    - statement: "You embed a scripting engine in a C application, automate EDA/test hardware flows, or need Tk GUIs with a long-lived, stable interpreter."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You are starting a greenfield application needing a large modern ecosystem and hiring pool; Python is usually the better default there."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Small embeddable core with decades of stability in niches versus a smaller community and library ecosystem than Python."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:python", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Python is the common alternative embeddable/scripting choice where Tcl's installed base and Tk integration are not required.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:c", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Tcl is embedded through its C API, with C applications registering Tcl commands and variables.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:gtk", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Tcl pairs with Tk for desktop GUIs, while GTK provides GNOME desktop interfaces.", "status": "conditional", "evidence_ids": ["ev-002"]}
security: {execution_model: "local_code", osv_ecosystem: null, openssf_scorecard: null, permissions_required: ["filesystem_read_write"], trust_notes: "Tcl interpreters execute scripts with host privileges, and safe-interpreter restrictions must be used for untrusted input; audit loaded packages."}
evidence:
  - {id: "ev-001", claim: "The tcltk/tcl repository licence terms state the Tcl core is distributed under the BSD 3-Clause license.", source_url: "https://github.com/tcltk/tcl/blob/master/license.terms", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Tcl/Tk documentation describes Tcl as an embeddable scripting language with manual pages for all commands in every distribution.", source_url: "https://www.tcl-lang.org/doc/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official tcltk/tcl releases page publishes versioned Tcl releases from the official Tcl repository.", source_url: "https://github.com/tcltk/tcl/releases", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-15"}
unknowns:
  - "The exact latest stable Tcl minor (8.6/9.0 line) was not recorded; check tcl-lang.org before pinning extensions."
spec:
  paradigms: ["imperative", "functional", "embeddable"]
  typing_discipline: "dynamic (everything is a string with typed internal representations)"
  memory_model: "Reference-counted Tcl objects with dual string/internal representations"
  execution_modes: ["interpreted", "compiled"]
  standard_body: null
  package_ecosystems: ["Tcllib"]
  interop_targets: ["C embedding API", "Tk widget toolkit"]
  edition_or_spec: null
---

# Tcl

## Overview
Embeddable dynamic scripting language with Tcl/Tk GUI bindings used for test automation, EDA tooling, and rapid prototyping in long-lived applications. Tcl is designed to be embedded in C applications; Tk adds GUI widgets, and Expect builds on Tcl for interactive test automation.

## When to use
- You embed a scripting engine in a C application, automate EDA/test hardware flows, or need Tk GUIs with a long-lived, stable interpreter.

## When to avoid
- You are starting a greenfield application needing a large modern ecosystem and hiring pool; Python is usually the better default there.

## Installation and setup
Install Tcl from your distribution and verify tclsh:
```bash
sudo apt install -y tcl
tclsh <<< 'puts [info patchlevel]'
```

## Configuration and usage
A minimal Tcl script using a procedure and string manipulation:
```tcl
proc greet {name} {
  return "Hello, $name!"
}
puts [greet "Tcl"]
puts [string toupper "shipped"]
```

## Limitations and trade-offs
- Everything-is-a-string semantics surprise newcomers: numbers and lists are strings with dual representations under the hood.
- The mainstream library ecosystem is far smaller than Python's, and Tk looks dated next to modern web UIs.
- Small embeddable core with decades of stability in niches versus a smaller community and library ecosystem than Python.

## Security and trust
- Tcl interpreters execute scripts with host privileges, and safe-interpreter restrictions must be used for untrusted input; audit loaded packages.
- Pin the exact version you deploy and track upstream security advisories for your release line.

## Version notes
- Tcl 9.0 is the current major line after 8.6; Tk and extension compatibility must be checked per version you pin.
- Exact latest stable release was not recorded in this record (see unknowns); verify before pinning in production.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The tcltk/tcl repository licence terms state the Tcl core is distributed under the BSD 3-Clause license. | github.com/tcltk/tcl/blob/master/license.terms | 2026-12-11 |
| `ev-002` | Official Tcl/Tk documentation describes Tcl as an embeddable scripting language with manual pages for all commands in every distribution. | www.tcl-lang.org/doc | 2026-12-11 |

**Unknowns:** The exact latest stable Tcl minor (8.6/9.0 line) was not recorded; check tcl-lang.org before pinning extensions.
