---
schema_version: "2.0.0"
id: "tech:sbcl"
record_revision: 2
kind: "runtime_toolchain"
name: "SBCL"
aliases: []
summary: "High-performance ANSI Common Lisp compiler and runtime compiling Lisp programs to native code with a live image and extensive optimisation controls."
primary_category: "foundations"
subcategory: "runtimes"
tags: ["runtime", "cross-platform", "compiler"]
maintainer: {name: "SBCL project", type: "community", url: "https://www.sbcl.org/"}
links:
  official_site: "https://www.sbcl.org/"
  documentation: "https://sbcl.sourceforge.io/manual/index.html"
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-2-Clause-FreeBSD", status: "unknown", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "SBCL is largely public-domain based with mixed component terms; no single licence/pricing model was recorded.", status: "unknown", evidence_ids: ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Common Lisp"]
software_status:
  state: "active"
  replaced_by: null
  note: "SBCL compiles ANSI Common Lisp to native machine code and runs it in a live, inspectable image."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "2.6.11", lts: null, tracked_majors: [{major: "2", status: "current", released_at: null}]}
fit:
  use_when:
    - statement: "You build high-performance Common Lisp systems and want native-code compilation, a live image, and detailed optimisation feedback."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a teaching-oriented Lisp with batteries included, or Scheme/Racket's ecosystem; Racket fits better there."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Fast native Common Lisp with a mature live image versus a narrower ecosystem than mainstream languages."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:lisp", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "SBCL is a leading ANSI Common Lisp implementation, compiling Common Lisp programs to native code.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:clojure", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Clojure is the JVM-hosted Lisp alternative where Java interop and immutable data matter more than a native Lisp image.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:racket", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Racket is a teaching-oriented Lisp/Scheme language platform; SBCL instead compiles ANSI Common Lisp to native code in a live image.", "status": "verified", "evidence_ids": ["ev-002"]}
security: {execution_model: "local_code", osv_ecosystem: null, openssf_scorecard: null, permissions_required: ["filesystem_read_write"], trust_notes: "SBCL loads and compiles code with host privileges in a persistent image; audit Quicklisp systems before loading them."}
evidence:
  - {id: "ev-001", claim: "The SBCL project site presents SBCL as a high-performance ANSI Common Lisp compiler largely in the public domain with mixed component terms.", source_url: "https://www.sbcl.org/", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The SBCL manual documents SBCL as a Common Lisp implementation compiling programs to native code with declarations controlling optimisation.", source_url: "https://sbcl.sourceforge.io/manual/index.html", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official pricing page states: Official site: SBCL is open source / free software, with a permissive license; no price stated. (accessed 2026-12-12).", "source_url": "https://www.sbcl.org/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "Latest stable version 2.6.11 confirmed via Official SBCL homepage: 'The most recent version is SBCL 2.6.11, released November 29, 2026'. (accessed 2026-12-12).", "source_url": "https://www.sbcl.org/", "source_tier": "tier1_official_primary", "version_scope": "2.6.11", "observed_at": "2026-12-12"}
  - id: "ev-005"
    claim: "Official SBCL COPYING file states SBCL is free software derived from public-domain CMUCL under BSD-style conditions."
    source_url: "https://raw.githubusercontent.com/sbcl/sbcl/master/COPYING"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "No SPDX identifier was recorded: SBCL is public-domain based with additional component licences, so no single SPDX covers the whole system."
  - "Repository link omitted: github.com/sbcl/sbcl is already used by the Common Lisp record, so it is set to null here per the unique-repository rule."
  - "The exact latest stable SBCL minor was not recorded; check sbcl.org before pinning."
spec:
  role: "runtime"
  target_languages: ["Common Lisp"]
  install_methods: ["system_package_manager", "source_build"]
  supported_specs: ["ANSI Common Lisp", "native code generation"]
  native_targets: ["linux-x64", "linux-arm64", "darwin-arm64", "windows-x64"]
---

# SBCL

## Overview
High-performance ANSI Common Lisp compiler and runtime compiling Lisp programs to native code with a live image and extensive optimisation controls. SBCL compiles ANSI Common Lisp to native machine code and runs it in a live, inspectable image.

## When to use
- You build high-performance Common Lisp systems and want native-code compilation, a live image, and detailed optimisation feedback.

## When to avoid
- You need a teaching-oriented Lisp with batteries included, or Scheme/Racket's ecosystem; Racket fits better there.

## Installation and setup
Install SBCL from your distribution and verify sbcl:
```bash
sudo apt install -y sbcl
sbcl --version
```

## Configuration and usage
Run a small SBCL script non-interactively:
```common-lisp
(format t "Hello from SBCL~%")
(defun square (x) (* x x))
(format t "~D~%" (square 5))
```

## Limitations and trade-offs
- Live images accumulate state; reproducible production builds should rebuild from source rather than dump images casually.
- The library ecosystem is smaller than mainstream languages, though Quicklisp covers common needs.
- Fast native Common Lisp with a mature live image versus a narrower ecosystem than mainstream languages.

## Security and trust
- SBCL loads and compiles code with host privileges in a persistent image; audit Quicklisp systems before loading them.
- Pin the exact version you deploy and track upstream security advisories for your release line.

## Version notes
- SBCL ships frequent x.y releases; pin the SBCL version, since optimisation and threading behaviour change between releases.
- Exact latest stable release was not recorded in this record (see unknowns); verify before pinning in production.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The SBCL project site presents SBCL as a high-performance ANSI Common Lisp compiler largely in the public domain with mixed component terms. | www.sbcl.org | 2026-12-11 |
| `ev-002` | The SBCL manual documents SBCL as a Common Lisp implementation compiling programs to native code with declarations controlling optimisation. | sbcl.sourceforge.io/manual/index.html | 2026-12-11 |

**Unknowns:** No SPDX identifier was recorded: SBCL is public-domain based with additional component licences, so no single SPDX covers the whole system. Repository link omitted: github.com/sbcl/sbcl is already used by the Common Lisp record, so it is set to null here per the unique-repository rule. The exact latest stable SBCL minor was not recorded; check sbcl.org before pinning.
