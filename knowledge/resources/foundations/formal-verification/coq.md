---
schema_version: "2.0.0"
id: "tech:coq"
record_revision: 2
kind: "language"
name: "Coq (Rocq)"
aliases: ["Coq", "Rocq", "Rocq Prover"]
summary: "Dependently typed proof assistant (now Rocq) for mechanised mathematics and verified software, with executable code extraction from checked proofs."
primary_category: "foundations"
subcategory: "formal-verification"
tags: ["typed", "cross-platform", "compiler"]
maintainer: {"name": "Rocq project", "type": "community", "url": "https://rocq-prover.org/"}
external_ids: {"github_repo": "coq/coq"}
links:
  official_site: "https://rocq-prover.org/"
  documentation: "https://rocq-prover.org/docs"
  repository: "https://github.com/coq/coq"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "LGPL-2.1", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model":"open_source_free","summary":"Coq (now Rocq) is LGPL-2.1 licensed open-source software per the official coq/coq repository LICENSE.","status":"unknown","evidence_ids":["ev-001","ev-006"],"tiers":[{"name":"Free","price_usd_month":0,"summary":"LGPL-2.1 licensed proof assistant and compiler."}]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Coq", "Gallina"]
software_status:
  state: "active"
  replaced_by: null
  note: "Coq was renamed Rocq; the coq/coq repository remains the project home and redirects to the Rocq organisation."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme": "semver", "latest_stable": "9.3.0", "lts": null, "tracked_majors": [{major: "8", status: "unknown", released_at: "2017-08-18"}, {major: "9", status: "current", released_at: "2025-03-12"}]}
fit:
  use_when:
    - statement: "You formalise mathematics or verify algorithms in dependent type theory and want executable extraction from proven code."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a general application programming language replacing OCaml or Rust for product code."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Kernel-checked proofs and extraction versus specialist proof-engineering effort and a renamed, moving ecosystem."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:lean", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Lean is the alternative dependent-type proof assistant with a large current mathematics community.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:agda", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Agda is the alternative Curry-Howard proof assistant centred on dependent programming.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:opam"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Rocq can be installed and managed with opam, including multiple Rocq Platform versions through opam."
    status: "verified"
    evidence_ids: ["ev-007"]
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "Proofs are kernel-checked, but build scripts and plugins still execute locally; re-verify theories in CI with the pinned release."}
evidence:
  - {"id": "ev-001", "claim": "The coq/coq repository is the Rocq Prover source tree; the project was renamed from Coq to Rocq.", "source_url": "https://github.com/coq/coq", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Rocq documentation presents Rocq as an interactive theorem prover and dependently typed language for mechanised reasoning and verified programs.", "source_url": "https://rocq-prover.org/docs", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official coq/coq repository page lists the Rocq Prover source tree under LGPL-2.1 license metadata.", source_url: "https://github.com/coq/coq", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-004", "claim": "Latest stable version 9.3.0 confirmed via The catalog repo coq/coq now redirects to rocq-prover/rocq (Coq renamed Rocq); its GitHub latest release tag is V9.3.0. (accessed 2026-12-12).", "source_url": "https://github.com/rocq-prover/rocq/releases/tag/V9.3.0", "source_tier": "tier1_official_primary", "version_scope": "9.3.0", "observed_at": "2026-12-12"}
  - id: "ev-005"
    claim: "Official Rocq releases page (via the coq/coq redirect to rocq-prover/rocq) publishes Rocq releases used for tracked majors."
    source_url: "https://github.com/coq/coq/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: pricing model set to open_source_free from official pricing page (source: https://github.com/coq/coq). coq/coq LICENSE fetched via GitHub MCP is the GNU Lesser General Public License Version 2.1.'
    source_url: https://github.com/coq/coq
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-007"
    claim: "Official Rocq installation page describes installing Rocq with opam, including Rocq Platform installs that abstract opam details."
    source_url: "https://rocq-prover.org/install"
    source_tier: "tier1_official_primary"
    version_scope: "current"
    observed_at: "2026-12-15"
unknowns:
  - "No SPDX identifier was recorded in this record; confirm the licence terms of your pinned Rocq release in the repository."
  - "The exact latest stable Rocq release and library versions to pin (for example Mathematical Components) were not recorded."
spec:
  paradigms: ["functional", "dependently-typed", "proof"]
  typing_discipline: "static, strong, dependent (calculus of inductive constructions)"
  memory_model: "Garbage-collected heap for Gallina values; proof terms are kernel-checked independently of execution"
  execution_modes: ["interpreted", "compiled"]
  standard_body: "Rocq project (formerly INRIA Coq team)"
  package_ecosystems: ["opam"]
  interop_targets: ["OCaml", "Haskell"]
  edition_or_spec: null
---

# Coq (Rocq)

## Overview
Coq, now named Rocq, is an interactive theorem prover and dependently typed programming language based on the calculus of inductive constructions. Definitions, statements, and proofs live in one language (Gallina), and a small kernel checks every proof term independently of the tactics that produced it. Verified programs can be extracted to OCaml or Haskell. Rocq is used for mechanised mathematics, compiler verification, and formally verified algorithms.

## When to use
- You formalise mathematics or verify algorithms in dependent type theory and want executable extraction from proven code.
- Projects needing kernel-checked proofs with a mature standard library and ecosystem packages.

## When to avoid
- You need a general application programming language replacing OCaml or Rust for product code.
- Teams expecting short proof effort on large systems without dedicated proof engineering.

## Installation and setup
Install Rocq for your platform from rocq-prover.org (opam shown for developers):
```bash
# Install Rocq from https://rocq-prover.org/ or via opam for your platform
rocq --version
```

## Configuration and usage
A minimal Gallina definition and theorem:
```coq
Definition plus_one (n : nat) : nat := n + 1.

Theorem plus_one_positive : forall n, 0 < plus_one n.
Proof.
  intros n. unfold plus_one. auto with arith.
Qed.
```

## Limitations and trade-offs
- Proof construction is expert work; automation helps but does not remove the need for proof engineering.
- The Coq-to-Rocq rename means documentation, packages, and commands span two names during transition.
- Kernel-checked proofs and extraction versus specialist proof-engineering effort and a renamed, moving ecosystem.

## Security and trust
- Kernel checking protects proof soundness, but Rocq itself and build tooling execute local code; pin releases.
- Re-run the full proof build in CI on every change so `Qed` results stay machine-checked.

## Version notes
- Rocq releases follow the former Coq numbering; the exact latest stable release was not recorded.
- Library compatibility (for example Mathematical Components) is pinned per Rocq release.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | coq/coq repository hosts the source tree, renamed to Rocq | github.com/coq/coq | 2026-12-11 |
| `ev-002` | Rocq documentation presents an interactive theorem prover and dependently typed language | rocq-prover.org/docs | 2026-12-11 |

**Unknowns:** No SPDX identifier was recorded in this record; confirm the licence terms of your pinned Rocq release in the repository. The exact latest stable Rocq release and library versions to pin (for example Mathematical Components) were not recorded.
