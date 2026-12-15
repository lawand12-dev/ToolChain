---
schema_version: "2.0.0"
id: "tech:isabelle"
record_revision: 2
kind: "language"
name: "Isabelle/HOL"
aliases: ["Isabelle"]
summary: "Generic proof assistant built around Isabelle/HOL higher-order logic for formalising mathematics and verifying software and hardware correctness."
primary_category: "foundations"
subcategory: "formal-verification"
tags: ["typed", "cross-platform", "compiler"]
maintainer: {"name": "Isabelle project (TU München and University of Cambridge)", "type": "community", "url": "https://isabelle.in.tum.de/"}
links:
  official_site: "https://isabelle.in.tum.de/"
  documentation: "https://isabelle.in.tum.de/documentation.html"
  repository: "https://isabelle.in.tum.de/repos/isabelle"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "BSD-3-Clause", "status": "unknown", "evidence_ids": ["ev-001"]}
pricing: {"model":"open_source_free","summary":"Isabelle/HOL is distributed for free under BSD-style open-source licenses per the official site.","status":"unknown","evidence_ids":["ev-001","ev-004"],"tiers":[{"name":"Free","price_usd_month":0,"summary":"Free distribution under a conglomerate of open-source licenses, mainly BSD-style."}]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Isabelle/HOL"]
software_status:
  state: "active"
  replaced_by: null
  note: "Isabelle releases continue annually from TU München, with Isabelle2026 noted on the project site."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme": "date_based", "latest_stable": "2026", "lts": null, "tracked_majors": [{"major": "2026", "status": "current", "released_at": null}]}
fit:
  use_when:
    - statement: "You formalise mathematics or verify programs and protocols in higher-order logic with a large existing theory library."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a dependently typed programming language whose extracted code is the primary product; Lean or Coq fits better there."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Mature HOL library and automation versus a proof-engineering learning curve and dated yearly release cadence."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:lean", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Lean is the dependently typed alternative proof assistant with a programming language at its core.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:agda", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Agda is the alternative dependent-type proof assistant centred on Curry-Howard programming.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:coq", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Coq (Rocq) is another interactive proof assistant based on dependent types and a constructive logical calculus.", "status": "verified", "evidence_ids": ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "Isabelle theories and ML extensions execute locally; review third-party theories and ML code before loading them into a build."}
evidence:
  - {"id": "ev-001", "claim": "The Isabelle project site presents weekly development and yearly Isabelle releases distributed for Linux, Windows, and macOS.", "source_url": "https://isabelle.in.tum.de/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The Isabelle site describes Isabelle as a generic proof assistant expressing mathematical formulas in a formal language for proving in a logical calculus.", "source_url": "https://isabelle.in.tum.de/documentation.html", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 2026 confirmed via Official Isabelle download page: current distribution is Isabelle2026 (Isabelle2026_linux.tar.gz, Isabelle2026.exe, docker makarius/isabelle:Isabelle2026). (accessed 2026-12-12).", "source_url": "https://isabelle.in.tum.de/download.html", "source_tier": "tier1_official_primary", "version_scope": "2026", "observed_at": "2026-12-12"}
  - {"id":"ev-004","claim":"Staging draft evidence: pricing model set to open_source_free from official pricing page (source: https://isabelle.in.tum.de/). The official Isabelle distribution page states Isabelle is distributed for free under open-source licenses, mainly BSD-style regu…","source_url":"https://isabelle.in.tum.de/","source_tier":"tier1_official_primary","version_scope":null,"observed_at":"2026-12-14"}
  - id: "ev-005"
    claim: "The official Isabelle COPYRIGHT file in the Isabelle repository states BSD-style redistribution terms for Isabelle."
    source_url: "https://isabelle.in.tum.de/repos/isabelle/raw-file/default/COPYRIGHT"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "No single SPDX identifier was recorded: Isabelle licensing is a mixture varying by component and library."
  - "The exact Isabelle release to pin for a project and the library theories it needs were not recorded."
spec:
  paradigms: ["functional", "proof", "higher-order-logic"]
  typing_discipline: "static, strong, simple type theory over higher-order logic (HOL)"
  memory_model: "Garbage-collected heap provided by the Poly/ML runtime hosting Isabelle"
  execution_modes: ["interpreted", "compiled"]
  standard_body: "Isabelle project (TU München and University of Cambridge)"
  package_ecosystems: []
  interop_targets: ["ML", "Scala"]
  edition_or_spec: "Isabelle/HOL"
---

# Isabelle/HOL

## Overview
Isabelle is a generic proof assistant developed at the University of Cambridge and Technische Universität München. Its main logic, Isabelle/HOL, provides higher-order logic with a large library of formalised mathematics and automation tactics such as `simp` and `auto`. Engineers use it to verify software, hardware, protocols, and mathematical results, and to generate checked code in ML, Scala, and other targets. Releases are distributed yearly for Linux, Windows, and macOS.

## When to use
- You formalise mathematics or verify programs and protocols in higher-order logic with a large existing theory library.
- Projects needing mature HOL automation and code generation from verified theories.

## When to avoid
- You need a dependently typed programming language whose extracted code is the primary product; Lean or Coq fits better there.
- Teams without proof-engineering experience expecting push-button verification of large systems.

## Installation and setup
Download an Isabelle release for your platform from isabelle.in.tum.de, unpack it, and confirm the build tool:
```bash
# Download Isabelle for your platform from https://isabelle.in.tum.de/
isabelle --version
```

## Configuration and usage
A minimal Isabelle theory with a solved lemma:
```isabelle
theory Hello
  imports Main
begin

lemma trivial: "True"
  by simp

end
```
Build it in batch mode with your pinned release, for example `isabelle build -D .` inside the theory directory.

## Limitations and trade-offs
- Proof engineering in HOL is a specialist skill; large verifications take sustained expert effort.
- Yearly releases and ML-based extensibility mean upgrade and library compatibility need per-project testing.
- Mature HOL library and automation versus a proof-engineering learning curve and dated yearly release cadence.

## Security and trust
- Isabelle theories can load ML code that executes with your privileges; review third-party theories before trusting them.
- Re-check all proofs in CI with the pinned Isabelle release so kernel verification covers every change.

## Version notes
- Isabelle ships dated releases such as Isabelle2026; exact pin per project was not recorded.
- Library theories evolve between releases; pin release plus theory dependencies together.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Isabelle site presents yearly releases for Linux, Windows, and macOS | isabelle.in.tum.de | 2026-12-11 |
| `ev-002` | Isabelle site describes a generic proof assistant for formalising and proving formulas | isabelle.in.tum.de/documentation.html | 2026-12-11 |

**Unknowns:** No single SPDX identifier was recorded: Isabelle licensing is a mixture varying by component and library. The exact Isabelle release to pin for a project and the library theories it needs were not recorded.
