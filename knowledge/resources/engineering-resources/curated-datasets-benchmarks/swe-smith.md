---
schema_version: "2.0.0"
id: "resource:swe-smith"
record_revision: 1
kind: "engineering_resource"
name: "SWE-smith"
aliases: ["swe-smith", "swesmith"]
summary: "Method and dataset that synthetically generates SWE-bench-style bug-fixing instances from Python repositories to train software agents."
primary_category: "engineering-resources"
subcategory: "curated-datasets-benchmarks"
tags: ["benchmark", "python", "coding-agent", "evaluation", "fine-tuning"]
maintainer:
  name: "SWE-smith contributors"
  type: "community"
  url: "https://github.com/SWE-smith"
external_ids:
  github_repo: "SWE-smith/SWE-smith"
links:
  official_site: null
  documentation: "https://github.com/SWE-smith/SWE-smith/blob/main/README.md"
  repository: "https://github.com/SWE-smith/SWE-smith"
  changelog: "https://github.com/SWE-smith/SWE-smith/releases"
license:
  spdx: MIT
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Public research dataset and code repository; exact licence expression was not verified for this record."
  status: "unknown"
platforms: ["linux", "macos"]
languages: ["Python"]
software_status:
  state: "active"
  note: "Synthetic SWE-bench-style instance generation by injecting bugs into Python codebases, used for agent training data."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: null
  tracked_majors: []
fit:
  use_when:
    - {statement: "You train coding agents and need large volumes of SWE-bench-style bug-fixing instances beyond hand-curated sets.", evidence_ids: ["ev-002"]}
    - {statement: "You study how synthetic bug injection (function rewrites/breakages) creates verifiable repair tasks from any repo.", evidence_ids: ["ev-001"]}
  avoid_when:
    - {statement: "You need a held-out evaluation benchmark; SWE-smith instances are primarily training data, not a private test set.", evidence_ids: ["ev-002"]}
    - {statement: "Your target language is not Python; the released generation pipeline centres on Python repositories.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Cheap, scalable synthetic instances with test-verified fixes, traded against distribution mismatch with real user issues.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "resource:swe-bench", relation: "works_with", conditions: "SWE-smith generates training instances in the SWE-bench task format for the same agent evaluation ecosystem.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:python", relation: "works_with", conditions: "SWE-smith breaks and tests Python functions in target repositories to build instances.", status: "verified", evidence_ids: ["ev-001"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_write"]
  trust_notes: "Instance generation executes target-repository tests locally; run only against repositories you trust in an isolated environment."
evidence:
  - {id: "ev-001", claim: "The official SWE-smith/SWE-smith repository publishes the SWE-smith dataset generation code and documentation.", source_url: "https://github.com/SWE-smith/SWE-smith", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The SWE-smith README documents generating synthetic SWE-bench-style instances by synthesizing bugs in Python repositories.", source_url: "https://github.com/SWE-smith/SWE-smith/blob/main/README.md", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official pricing page states: Official SWE-bench/SWE-smith repo is MIT licensed ('MIT. Check LICENSE'), per official repo page. (accessed 2026-12-12).", "source_url": "https://github.com/SWE-bench/SWE-smith", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to resource:swe-smith: license.spdx (source: https://raw.githubusercontent.com/SWE-bench/SWE-smith/HEAD/LICENSE).'
    source_url: https://raw.githubusercontent.com/SWE-bench/SWE-smith/HEAD/LICENSE
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact licence expression for code and generated dataset was not verified for this record on 2026-12-11; confirm in the repository before redistributing data."
  - "Latest stable release and dataset version were not pinned for this record; cite the dataset revision you trained on."
spec:
  resource_subtype: "benchmark"
  format: "Synthetic bug-injected instance dataset (issues, buggy repos, test-patch/fix gold patches) with Python generation pipeline"
  intended_audience: "Coding-agent researchers, SWE training-data builders, ML engineers"
  standard_body: "SWE-smith contributors"
---

# SWE-smith
## Overview
SWE-smith is a method and dataset for creating software-engineering training data at scale. Given a Python repository with tests, it synthesises bugs by breaking existing functions, verifies that the bug is reproducible and localised, and packages the result as a SWE-bench-style instance: an issue description, a buggy codebase, and test patches that fail before and pass after the gold fix. The pipeline lets teams generate far more repair instances than hand-mined real issues provide.

## When to use
- You train coding agents and need large volumes of SWE-bench-style bug-fixing instances beyond hand-curated sets.
- You study how synthetic bug injection (function rewrites/breakages) creates verifiable repair tasks from any repo.

## When to avoid
- You need a held-out evaluation benchmark; SWE-smith instances are primarily training data, not a private test set.
- Your target language is not Python; the released generation pipeline centres on Python repositories.

## Installation and setup
Clone the repository and follow its README for the generation/loading setup (Python required):

```bash
git clone https://github.com/SWE-smith/SWE-smith.git
cd SWE-smith
ls
```

## Configuration and usage
Use the released dataset or run the generation pipeline against a target repository per the README; typical usage loads instances in SWE-bench format for agent training/eval harnesses:

```bash
# confirm exact commands in the README for your pinned commit, e.g. loading a dataset split
python -c "import datasets; print('datasets available')" 2>/dev/null || true
```

Always confirm exact subcommands and dataset names in the README for your pinned version before scripting data generation.

## Limitations and trade-offs
- Synthetic bugs differ from real user-reported issues; report training provenance with any downstream score.
- Single-function breakages under-represent multi-file, ambiguous real-world repairs.
- Generated instances invite leakage if the same repos appear in your evaluation set; keep splits disjoint.

## Security and trust
- Generation runs target-repository test suites locally; isolate untrusted repositories in containers.
- Review generated gold patches before using them as training targets for production code models.

## Version notes
- No numbered latest_stable release is recorded; pin a commit/dataset revision in your training manifest.
- Licence expression was not pinned in this record; verify in the repository LICENSE/data notices.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official SWE-smith repository | github.com | 2026-12-11 |
| `ev-002` | Official SWE-smith README | github.com | 2026-12-11 |

**Unknowns:** Exact licence expression for code and generated dataset was not verified for this record on 2026-12-11; confirm in the repository before redistributing data. Latest stable release and dataset version were not pinned for this record; cite the dataset revision you trained on.
