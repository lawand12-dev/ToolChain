---
schema_version: "2.0.0"
id: "resource:multipl-e"
record_revision: 2
kind: "engineering_resource"
name: "MultiPL-E"
aliases: ["MultiPL-E benchmark", "multi-programming language evaluation"]
summary: "Multilingual code-generation benchmark translating HumanEval and MBPP unit-test tasks into 18 programming languages for parallel cross-language LLM evaluation."
primary_category: "engineering-resources"
subcategory: "curated-datasets-benchmarks"
tags: ["benchmark", "evaluation", "llm", "python", "testing"]
maintainer:
  name: "NUPRL (Northeastern programming languages group)"
  type: "community"
  url: "https://github.com/nuprl/MultiPL-E"
external_ids:
  github_repo: "nuprl/MultiPL-E"
links:
  official_site: "https://nuprl.github.io/MultiPL-E/"
  documentation: "https://github.com/nuprl/MultiPL-E/blob/HEAD/README.md"
  repository: "https://github.com/nuprl/MultiPL-E"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "BSD-3-Clause"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Public benchmark repository and datasets; a single licence expression covering code, translated prompts, and tests was not pinned here."
  status: "unknown"
platforms: ["cross-platform"]
languages: ["Python", "Rust"]
software_status:
  state: "active"
  replaced_by: null
  note: "System for translating Python unit-test benchmarks (HumanEval, MBPP) into parallel benchmarks in 18 other languages."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  tracked_majors:
    - major: "0"
      status: "current"
      released_at: null
fit:
  use_when:
    - {statement: "You compare the same code-generation tasks across many languages with parallel translated prompts and tests.", evidence_ids: ["ev-001", "ev-002"]}
    - {statement: "You need HumanEval/MBPP coverage beyond Python, using the project's compilers for signatures, doctests, and unit tests.", evidence_ids: ["ev-001"]}
  avoid_when:
    - {statement: "You need repository-level or library-heavy tasks; MultiPL-E problems remain small translated function-synthesis exercises.", evidence_ids: ["ev-002"]}
    - {statement: "You cannot install the per-language compilers and runtimes for your target languages; evaluation is toolchain-bound.", evidence_ids: ["ev-001", "ev-002"]}
  tradeoffs:
    - {statement: "Consistent cross-language comparison from one source benchmark, traded against machine-translated prompts and per-language toolchain setup.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "resource:humaneval", relation: "works_with", conditions: "MultiPL-E translates the Python HumanEval benchmark into parallel benchmarks in 18 other languages.", status: "conditional", evidence_ids: ["ev-001"]}
  - {target_id: "resource:mbpp", relation: "works_with", conditions: "MultiPL-E also translates the Python MBPP benchmark into the same multilingual parallel task sets.", status: "conditional", evidence_ids: ["ev-001"]}
  - {target_id: "tech:rust", relation: "works_with", conditions: "The MultiPL-E tutorial demonstrates generating completions for HumanEval translated to Rust.", status: "conditional", evidence_ids: ["ev-001"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_write", "code_execution_sandbox"]
  trust_notes: "Evaluation compiles and executes model-generated code in each target language; run completions in a sandbox per language with no credentials."
evidence:
  - {id: "ev-001", claim: "The official nuprl/MultiPL-E repository translates HumanEval and MBPP to 18 other programming languages and ships translated datasets on Hugging Face.", source_url: "https://github.com/nuprl/MultiPL-E", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official MultiPL-E site describes a suite of compilers translating Python benchmarks into parallel benchmarks in 18 programming languages.", source_url: "https://nuprl.github.io/MultiPL-E/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official LICENSE file in the nuprl/MultiPL-E repository states the license terms governing the MultiPL-E project.", source_url: "https://github.com/nuprl/MultiPL-E/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-004", "claim": "Official pricing page states: LICENSE is BSD 3-Clause License with Machine Learning Restriction, per official repo LICENSE file. (accessed 2026-12-12).", "source_url": "https://raw.githubusercontent.com/nuprl/MultiPL-E/main/LICENSE", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
unknowns:
  - "A licence expression covering benchmark code, translated prompts, and tests was not pinned in this record; confirm terms before redistributing data."
  - "Exact per-language compiler/runtime requirements and supported language list vary by release; check the pinned repository version for your targets."
spec:
  resource_subtype: "benchmark"
  format: "Translated HumanEval/MBPP tasks in 18 programming languages (prompts, signatures, doctests, and unit tests) with per-language compile-and-run scoring"
  intended_audience: "Multilingual code-model researchers, evaluation engineers, programming-language researchers"
  standard_body: "NUPRL / MultiPL-E authors"
  spec_version: null
  last_major_update: null
---

# MultiPL-E

## Overview
MultiPL-E is a multi-programming-language benchmark for evaluating code generation by large language models of code. It is a system for translating unit-test-driven neural code generation benchmarks to new languages: a suite of compilers translates the Python HumanEval and MBPP benchmarks — function signatures, doctests, and unit tests — into parallel benchmarks in 18 other programming languages. That gives one consistent problem set across languages, so cross-language differences reflect the model rather than different tasks. Translated datasets are published on the Hugging Face Hub.

## When to use
- You compare the same code-generation tasks across many languages with parallel translated prompts and tests.
- You need HumanEval/MBPP coverage beyond Python, using the project's compilers for signatures, doctests, and unit tests.

## When to avoid
- You need repository-level or library-heavy tasks; MultiPL-E problems remain small translated function-synthesis exercises.
- You cannot install the per-language compilers and runtimes for your target languages; evaluation is toolchain-bound.

## Installation and setup
Clone the official repository and follow its tutorial for your target languages; translated datasets are also on the Hugging Face Hub:
```bash
git clone https://github.com/nuprl/MultiPL-E.git
cd MultiPL-E
```

## Configuration and usage
The easiest path runs MultiPL-E through the BigCode Code Generation LM Harness; the repository tutorial also shows generating completions for a single translated benchmark, for example HumanEval translated to Rust, then scoring them by compiling and running the translated unit tests in that language. Pin the translated dataset revision and record per-language toolchain versions with every score.

## Limitations and trade-offs
- Consistent cross-language comparison from one source benchmark, traded against machine-translated prompts and per-language toolchain setup.
- Translated prompts and tests can carry translation artefacts; a language's score partly measures the translator for that language.
- Small function-synthesis problems do not represent repository-level or library-heavy engineering work.

## Security and trust
- Evaluation compiles and executes model-generated code in many languages; sandbox each language run with no network and no credentials.
- Install only the compilers/runtimes you evaluate; every extra toolchain is local code execution surface during scoring.
- Treat downloaded datasets and completion files as untrusted input to the harness.

## Version notes
- No numbered latest_stable is recorded in this record (null per policy); cite the dataset revision and repository version used.
- The 18-language coverage and compilers evolve in the repository; confirm the language list for your pinned version.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official repository: HumanEval/MBPP translated to 18 languages | github.com | 2026-12-11 |
| `ev-002` | Official site: compiler suite and parallel benchmarks | nuprl.github.io | 2026-12-11 |

**Unknowns:** A licence expression covering benchmark code, translated prompts, and tests was not pinned in this record; confirm terms before redistributing data. Exact per-language compiler/runtime requirements and supported language list vary by release; check the pinned repository version for your targets.
