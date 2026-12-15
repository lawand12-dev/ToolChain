---
schema_version: "2.0.0"
id: "tech:cvc5"
record_revision: 2
kind: "developer_tool"
name: "cvc5"
aliases: ["cvc5 SMT Solver"]
summary: "SMT solver for deciding satisfiability over arithmetic, arrays, bit-vectors, strings, and datatypes via SMT-LIB and programming APIs."
primary_category: "foundations"
subcategory: "formal-verification"
tags: ["cli-first", "open-source", "cross-platform"]
maintainer: {"name": "cvc5 Contributors", "type": "community", "url": "https://cvc5.github.io/"}
external_ids: {"github_repo": "cvc5/cvc5"}
links:
  official_site: "https://cvc5.github.io/"
  documentation: "https://cvc5.github.io/docs/latest/"
  repository: "https://github.com/cvc5/cvc5"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "BSD-3-Clause", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "BSD-3-Clause licensed open-source SMT solver per the cvc5/cvc5 LICENSE file.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["SMT-LIB", "C++", "Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively developed SMT solver (successor to the CVC4 line) used in verification and synthesis tools."
verification: {"status": "partially_verified", "last_verified_at": "2026-12-15", "review_interval_days": 180}
versions: {"scheme": "semver", "latest_stable": "1.5.0", "lts": null, "tracked_majors": [{"major": "1", "status": "current", "released_at": null}]}
fit:
  use_when:
    - statement: "You need to decide satisfiability of logical constraints, generate models, or produce unsat cores for verification and testing tools."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need interactive theorem proving with dependent types; use a proof assistant such as Lean or Rocq instead."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Decidable fragments solved automatically versus undecidable logics where cvc5 returns unknown or times out."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:z3", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Z3 and cvc5 are both SMT solvers driven by SMT-LIB; cvc5 emphasises string theories, finite fields, and synthesis extensions.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:lean", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "cvc5 and Lean both support formal verification, with cvc5 focused on SMT solving and Lean on interactive theorem proving.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:coq", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "cvc5 and Coq both address formal verification, with cvc5 deciding SMT-LIB satisfiability while Coq is an interactive proof assistant.", "status": "conditional", "evidence_ids": ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "Solvers consume CPU and memory heavily on hard formulas; bound resources for untrusted inputs and pin the solver release."}
evidence:
  - {"id": "ev-001", "claim": "The cvc5/cvc5 repository LICENSE states cvc5 is distributed under the BSD 3-Clause License.", "source_url": "https://github.com/cvc5/cvc5/blob/main/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official cvc5 documentation describes cvc5 as an SMT solver for SMT-LIB input and C++, Java, and Python APIs checking satisfiability of theories including strings and finite fields.", "source_url": "https://cvc5.github.io/docs/latest/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "Official cvc5/cvc5 release cvc5-1.5.0 confirms latest stable version 1.5.0."
    source_url: "https://github.com/cvc5/cvc5/releases/tag/cvc5-1.5.0"
    source_tier: "tier1_official_primary"
    version_scope: "1.5.0"
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest stable cvc5 release minor was not recorded; check the repository releases before pinning a version."
  - "Which SMT logics your formulas need and whether they stay decidable was not recorded."
spec:
  interface: "cli"
  install_methods: ["release_archive", "system_package_manager", "source_build"]
  primary_workflows: ["satisfiability_checking", "model_generation", "unsat_core_generation"]
  config_files: []
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: null
---

# cvc5

## Overview
cvc5 is a satisfiability modulo theories (SMT) solver developed by Stanford, Iowa State, and contributors, building on the CVC4 line. Given a logical formula over theories such as linear arithmetic, arrays, bit-vectors, strings, datatypes, and finite fields, cvc5 decides satisfiability, produces models, or reports unsatisfiability with cores. It is driven from the command line with SMT-LIB input or through C++, Java, and Python APIs, and is a common Z3 alternative in verification pipelines.

## When to use
- You need to decide satisfiability of logical constraints, generate models, or produce unsat cores for verification and testing tools.
- String-heavy or synthesis-adjacent verification where cvc5's theory coverage fits better than alternatives.

## When to avoid
- You need interactive theorem proving with dependent types; use a proof assistant such as Lean or Rocq instead.
- Formulas in undecidable logics or far beyond solver timeouts, where results degrade to unknown.

## Installation and setup
Download a cvc5 release archive from the repository releases, unpack it, add its `bin` directory to PATH, and confirm:
```bash
cvc5 --version
```

## Configuration and usage
A minimal SMT-LIB script asking for a model:
```smtlib
(declare-const x Int)
(assert (> x 5))
(assert (< x 8))
(check-sat)
(get-model)
```
Run it with `cvc5 script.smt2`; cvc5 prints `sat` and a model assigning `x`.

## Limitations and trade-offs
- Nonlinear and quantified problems can time out or return unknown; models must stay in tractable fragments.
- Solver performance is sensitive to encoding choices, so formulation work is part of integration cost.
- Decidable fragments solved automatically versus undecidable logics where cvc5 returns unknown or times out.

## Security and trust
- Bound CPU and memory for solver invocations on untrusted formulas to avoid denial-of-service in CI.
- Pin the cvc5 release per toolchain, since solver answers and models can change between releases.

## Version notes
- cvc5 releases are frequent semver lines; the exact latest stable release was not recorded.
- Record the solver version beside verification results, since proofs are relative to solver behaviour.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | cvc5 distributed under BSD 3-Clause License | cvc5/cvc5 LICENSE | 2026-12-11 |
| `ev-002` | SMT-LIB and API satisfiability checking incl. strings/finite fields | cvc5.github.io/docs | 2026-12-11 |

**Unknowns:** The exact latest stable cvc5 release minor was not recorded; check the repository releases before pinning a version. Which SMT logics your formulas need and whether they stay decidable was not recorded.
