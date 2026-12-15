---
schema_version: "2.0.0"
id: "tech:guile"
record_revision: 2
kind: "language"
name: "Guile"
aliases: []
summary: "GNU implementation of Scheme and the GNU extension language, embedding in C applications and providing a compiler, VM, and large standard library."
primary_category: "foundations"
subcategory: "languages"
tags: ["gpl", "open-source", "runtime", "extensible", "cross-platform"]
maintainer: {"name": "GNU Project", "type": "foundation", "url": "https://www.gnu.org/software/guile/"}
links:
  official_site: "https://www.gnu.org/software/guile/"
  documentation: "https://www.gnu.org/software/guile/manual/"
  repository: "https://git.savannah.gnu.org/git/guile.git"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "GPL-3.0-or-later", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "GPL-3.0-or-later licensed free software from the GNU Project.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Scheme", "C"]
software_status:
  state: "active"
  replaced_by: null
  note: "Guile 3.x is the current line; it is the official extension language of the GNU project."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme": "major_minor", "latest_stable": "3.0.12", "lts": null, "tracked_majors": [{"major": "3", "status": "current", "released_at": null}]}
fit:
  use_when:
    - statement: "You embed a Scheme extension language in a C application or write GNU system tools in Scheme."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a mainstream scripting ecosystem for web services or data work; Python or Lua reaches there faster."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Full Scheme with C embedding and a large library versus copyleft licensing and a niche hiring pool."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:c", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Guile embeds in C programs and C code can call into Guile facilities through its API.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:python", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both serve as embeddable extension languages; Guile embeds Scheme into C, Python embeds into many hosts.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {target_id: "tech:racket", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "Guile and Racket are both Lisp/Scheme-family implementations used as embeddable extension languages.", status: "conditional", evidence_ids: ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "Interpreters execute local code; review third-party libraries before loading them into an interpreter or embedded host."}
evidence:
  - {"id": "ev-001", "claim": "The GNU Guile site presents Guile as GNU free software distributed under the GNU General Public License version 3 or later.", "source_url": "https://www.gnu.org/software/guile/", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "GNU describes Guile as an implementation of Scheme supporting R5RS and most of R6RS, with an efficient compiler and virtual machine and C/C++ integration.", "source_url": "https://www.gnu.org/software/guile/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "Official GNU ftp directory for Guile lists the guile-3.0.12 release tarball."
    source_url: "https://ftp.gnu.org/gnu/guile/"
    source_tier: "tier1_official_primary"
    version_scope: "3.0.12"
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest stable Guile 3.x minor was not recorded; check gnu.org/software/guile before pinning."
  - "Which parts of R6RS and R7RS your workload needs beyond R5RS was not recorded."
spec:
  paradigms: ["functional", "procedural"]
  typing_discipline: "dynamic"
  memory_model: "Garbage-collected heap with lexical closures and Cffi-style C interop"
  execution_modes: ["interpreted", "compiled", "vm"]
  standard_body: "RnRS (R5RS core; R6RS/R7RS largely)"
  package_ecosystems: []
  interop_targets: ["C", "C++"]
  edition_or_spec: "R5RS core with Scheme extensions"
---

# Guile

## Overview
Guile is the GNU implementation of the programming language Scheme and the official extension language of the GNU project. It fully implements R5RS and much of R6RS/R7RS, compiles to an efficient virtual machine, and integrates with C and C++ programs so applications can embed Scheme scripting. Its library adds modules for HTTP, XML, and object-oriented programming, and it also offers front-ends for ECMAScript and Emacs Lisp.

## When to use
- You embed a Scheme extension language in a C application or write GNU system tools in Scheme.
- GNU-style system tools and C applications that need an embedded Scheme extension language.

## When to avoid
- You need a mainstream scripting ecosystem for web services or data work; Python or Lua reaches there faster.
- General web backends or data pipelines where Python, Node.js, or Go libraries are the default.

## Installation and setup
Install Guile from your distribution:
```bash
sudo apt install -y guile-3.0
guile --version
```

## Configuration and usage
Run a Scheme expression from the command line:
```scheme
(display "Hello from Guile")
(newline)
(display (+ 20 22))
(newline)
```

## Limitations and trade-offs
- Copyleft licensing can constrain how Guile parts are combined into proprietary products; check the exact component licences.
- As a Scheme dialect, hiring and third-party library depth are far smaller than Python or JavaScript ecosystems.
- Full Scheme with C embedding and a large library versus copyleft licensing and a niche hiring pool.

## Security and trust
- Embedded Guile runs with host privileges; expose only reviewed modules and never evaluate untrusted input as code.
- Keep the interpreter version pinned in embedded products so library behaviour does not drift silently.

## Version notes
- Guile ships major.minor releases (3.x current); exact latest minor was not recorded.
- Guile 3 replaced the older VM with a new compiler; code relying on 2.x internals needs porting checks.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The GNU Guile site presents Guile as GNU free software distributed under the GNU General Public License version 3 or later. | www.gnu.org/software/guile/ | 2026-12-11 |
| `ev-002` | GNU describes Guile as an implementation of Scheme supporting R5RS and most of R6RS, with an efficient compiler and virtual machine and C/C++ integration. | www.gnu.org/software/guile/ | 2026-12-11 |

**Unknowns:** The exact latest stable Guile 3.x minor was not recorded; check gnu.org/software/guile before pinning. Which parts of R6RS and R7RS your workload needs beyond R5RS was not recorded.
