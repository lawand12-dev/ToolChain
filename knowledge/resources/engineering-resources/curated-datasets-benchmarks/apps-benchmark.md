---
schema_version: "2.0.0"
id: "resource:apps-benchmark"
record_revision: 2
kind: "engineering_resource"
name: "APPS"
aliases: ["APPS benchmark", "Automated Programming Progress Standard"]
summary: "Code-generation benchmark of 10,000 programming problems ranging from introductory exercises to algorithmic challenges, scored by executing generated Python against test cases."
primary_category: "engineering-resources"
subcategory: "curated-datasets-benchmarks"
tags: ["benchmark", "evaluation", "llm", "python"]
maintainer:
  name: "Dan Hendrycks"
  type: "individual"
  url: "https://github.com/hendrycks"
external_ids:
  github_repo: "hendrycks/apps"
links:
  official_site: null
  documentation: "https://github.com/hendrycks/apps/blob/HEAD/README.md"
  repository: "https://github.com/hendrycks/apps"
  changelog: null
license:
  spdx: "MIT"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Public benchmark repository; exact dataset access and licence terms were not pinned for this record."
  status: "unknown"
platforms: ["cross-platform"]
languages: ["Python"]
software_status:
  state: "active"
  note: "10,000-problem Python code-generation benchmark (NeurIPS 2021) scored by executing generated code on test cases."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You evaluate code generation from an arbitrary natural-language specification to satisfactory Python code.", evidence_ids: ["ev-002"]}
    - {statement: "You need problems spanning simple one-line solutions to substantial algorithmic challenges in one benchmark.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need repository-level SWE ability (issue, codebase, patch, regression tests); APPS problems are standalone specifications.", evidence_ids: ["ev-002"]}
    - {statement: "You cannot execute generated code in a sandbox; APPS scoring runs model code against test cases.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Objective test-case execution over a wide difficulty range, traded against standalone-problem format and public-set contamination risk.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:python", relation: "works_with", conditions: "APPS measures generating satisfactory Python code from a natural-language specification.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "resource:humaneval", relation: "alternative_to", conditions: "Both evaluate generated code by execution; APPS spans 10,000 problems of varied difficulty while HumanEval is a smaller function-synthesis set.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "resource:ds1000", relation: "alternative_to", conditions: "Both evaluate code generation by execution; APPS uses standalone programming problems while DS-1000 covers data-science library snippets.", status: "verified", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_write"]
  trust_notes: "Generated code is untrusted: execute it only in a sandbox with resource limits and no credentials, and pin the dataset commit you scored."
evidence:
  - {id: "ev-001", claim: "The official hendrycks/apps repository publishes the APPS benchmark (Automated Programming Progress Standard, NeurIPS 2021).", source_url: "https://github.com/hendrycks/apps", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The APPS paper introduces a 10,000-problem code-generation benchmark scored by checking generated Python on test cases.", source_url: "https://arxiv.org/abs/2105.09938", source_tier: "tier1_official_primary", version_scope: "paper", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official hendrycks/apps LICENSE file is the MIT License, copyright Dan Hendrycks.", source_url: "https://github.com/hendrycks/apps/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-004", "claim": "Official pricing page states: Official repository is listed under the MIT license, per official repo page. (accessed 2026-12-12).", "source_url": "https://github.com/hendrycks/apps", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
unknowns:
  - "Exact dataset access terms and licence expression covering problems and solutions were not pinned for this record on 2026-12-11; confirm in the repository."
  - "Latest stable dataset revision and split/difficulty subset names were not pinned for this record; cite the subset you scored."
spec:
  resource_subtype: "benchmark"
  format: "10,000 programming problems with natural-language specifications and test cases (Python code generation)"
  intended_audience: "LLM/code-model researchers, evaluation engineers"
  standard_body: "Dan Hendrycks and collaborators"
---

# APPS
## Overview
APPS is a benchmark for code generation containing 10,000 programming problems, ranging from simple one-line solutions to substantial algorithmic challenges. A model receives an arbitrary natural-language specification and must generate satisfactory Python code, which is then evaluated by checking the generated code on test cases — similar to how companies assess candidate software developers.

## When to use
- You evaluate code generation from an arbitrary natural-language specification to satisfactory Python code.
- You need problems spanning simple one-line solutions to substantial algorithmic challenges in one benchmark.

## When to avoid
- You need repository-level SWE ability (issue, codebase, patch, regression tests); APPS problems are standalone specifications.
- You cannot execute generated code in a sandbox; APPS scoring runs model code against test cases.

## Installation and setup
Clone the official repository and read its README for dataset layout/access (Python required):

```bash
git clone https://github.com/hendrycks/apps.git
cd apps
ls
```

Pin the repository commit for the dataset revision you score against.

## Configuration and usage
For each problem, prompt with the specification, sample generated Python under your fixed decoding settings, and execute it against the problem test cases in a sandbox:

```bash
# confirm exact loaders/entry points in the README for your pinned commit
ls
```

Report split/difficulty subset, sampling settings, and pass metric (per-test-case vs all-tests) alongside every score; APPS numbers are not comparable across different harnesses.

## Limitations and trade-offs
- Standalone problems measure specification-to-code synthesis, not codebase navigation, patching, or long-horizon SWE work.
- Public problems risk training-data contamination; saturated easy subsets should not be read as hard-problem competence.
- Test-case execution measures functional correctness on those cases, not code quality, efficiency, or safety.

## Security and trust
- Execute generated code only in isolated sandboxes with CPU/memory/time limits and no network or host credentials.
- Review dataset loader code before running it and pin the commit you scored.
- Keep benchmark items out of fine-tuning data unless your protocol explicitly allows and discloses it.

## Version notes
- No numbered latest_stable release is recorded; pin the repository commit and APPS subset you evaluated.
- Licence/access terms were not pinned in this record; verify them in the repository before redistributing problems.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official APPS repository (NeurIPS 2021) | github.com | 2026-12-11 |
| `ev-002` | APPS paper describing 10,000 code-generation problems | arxiv.org | 2026-12-11 |

**Unknowns:** Exact dataset access terms and licence expression covering problems and solutions were not pinned for this record on 2026-12-11; confirm in the repository. Latest stable dataset revision and split/difficulty subset names were not pinned for this record; cite the subset you scored.
