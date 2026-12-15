---
schema_version: "2.0.0"
id: "resource:agentbench"
record_revision: 2
kind: "engineering_resource"
name: "AgentBench"
aliases: ["AgentBench benchmark", "AGENTBENCH"]
summary: "Multi-environment benchmark evaluating LLMs as agents across eight interactive environments including operating systems, databases, games, and web tasks."
primary_category: "engineering-resources"
subcategory: "curated-datasets-benchmarks"
tags: ["benchmark", "evaluation", "llm", "python", "open-source"]
maintainer:
  name: "THUDM"
  type: "community"
  url: "https://github.com/THUDM/AgentBench"
external_ids:
  github_repo: "THUDM/AgentBench"
links:
  official_site: null
  documentation: "https://github.com/THUDM/AgentBench/blob/main/README.md"
  repository: "https://github.com/THUDM/AgentBench"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0-licensed official repository per its LICENSE; model-API and compute costs for evaluated runs are separate."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["cross-platform"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Official repository remains active; the original benchmark and newer function-calling variant material coexist there."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You evaluate LLMs as agents across multiple interactive environments instead of a single task type.", evidence_ids: ["ev-001", "ev-002"]}
    - {statement: "You compare API-based and open-sourced models on agent reasoning and decision-making using a released evaluation package.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need coding-agent evaluation on real repositories only; AgentBench spans general agent environments, not repository issue resolution.", evidence_ids: ["ev-001"]}
    - {statement: "You cannot run the benchmark environments locally or in Docker with a pinned Python dependency set.", evidence_ids: ["ev-001"]}
  tradeoffs:
    - {statement: "Broad multi-environment agent signal in one suite, traded against heterogeneous environments and version differences between releases.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "resource:webarena", relation: "alternative_to", conditions: "WebArena is a web-navigation agent benchmark; AgentBench spans multiple environment types, so choose by whether web tasks alone meet your need.", status: "conditional", evidence_ids: ["ev-001", "ev-002"]}
  - {target_id: "resource:tau-bench", relation: "alternative_to", conditions: "tau-bench evaluates tool-using agents in simulated user domains; AgentBench uses fixed interactive environments, so scores are not directly comparable.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:python", relation: "works_with", conditions: "The AgentBench evaluation package is Python-based; the official README recommends Python 3.9 for dependency install.", status: "conditional", evidence_ids: ["ev-001"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_write", "outbound_network"]
  trust_notes: "Agent actions execute in benchmark environments; run them isolated, keep provider keys out of the sandbox, and set timeouts per episode."
evidence:
  - {id: "ev-001", claim: "The official THUDM/AgentBench repository (Apache-2.0) releases datasets, environments, and an integrated evaluation package; its README recommends Python 3.9 for dependency install.", source_url: "https://github.com/THUDM/AgentBench", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The AgentBench paper presents a multi-dimensional benchmark of 8 distinct environments and reports evaluation of 29 API-based and open-sourced LLMs as agents.", source_url: "https://arxiv.org/abs/2308.03688", source_tier: "tier1_official_primary", version_scope: "paper", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official THUDM/AgentBench README documents the benchmark datasets, environments, and evaluation package with Python 3.9 install guidance.", source_url: "https://github.com/THUDM/AgentBench/blob/main/README.md", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-15"}
unknowns:
  - "The repository also carries function-calling (agentbench_fc) material alongside the original benchmark; cite the exact branch and dataset version used."
  - "Exact environment composition, task counts, and scoring details differ by version; pin dataset, branch, and model/API settings when reporting scores."
spec:
  resource_subtype: "benchmark"
  format: "Multi-environment LLM-as-agent benchmark: 8 interactive environments with released datasets, environments, and integrated evaluation package"
  intended_audience: "LLM agent researchers, agent-framework builders, model evaluation engineers"
  standard_body: "THUDM / AgentBench authors"
  spec_version: null
  last_major_update: null
---
# AgentBench
## Overview
AgentBench is a multi-dimensional benchmark for evaluating LLMs as agents in interactive environments. The paper describes 8 distinct environments used to assess reasoning and decision-making, and reports results over 29 API-based and open-sourced LLMs. The official THUDM repository releases the datasets, environments, and an integrated evaluation package under Apache-2.0.

## When to use
- You evaluate LLMs as agents across multiple interactive environments instead of a single task type.
- You compare API-based and open-sourced models on agent reasoning and decision-making using a released evaluation package.

## When to avoid
- You need coding-agent evaluation on real repositories only; AgentBench spans general agent environments, not repository issue resolution.
- You cannot run the benchmark environments locally or in Docker with a pinned Python dependency set.

## Installation and setup
Clone the official repository and install its Python dependencies; confirm the exact steps in the README for your pinned branch, since the README recommends Python 3.9 for dependency install:
```bash
git clone https://github.com/THUDM/AgentBench.git
cd AgentBench
pip install -r requirements.txt
```

## Configuration and usage
Run a single environment first with one model, then scale to the full suite. Confirm entry points in `configs/` and `scripts/` for your pinned version before a full run:
```bash
# shape only: one environment config + one model -> its evaluation entry point
```

Report the dataset/branch version, environment list, model and API settings, and scaffold/prompt with every score.

## Limitations and trade-offs
- Broad multi-environment agent signal in one suite, traded against heterogeneous environments and version differences between releases.
- Poor long-term reasoning, decision-making, and instruction following were identified by the authors as typical failure causes; a single aggregate score hides those per-environment failures.
- The repository now also carries function-calling variant material, so numbers from different variants are not comparable without pinning.

## Security and trust
- Agent actions execute in benchmark environments; run them isolated, keep provider keys out of the sandbox, and set timeouts per episode.
- Review environment code and any downloaded data before execution, as with any evaluation harness that runs model-driven actions.
- Apache-2.0 covers the released code; check terms for any individual environment data you redistribute.

## Version notes
- No numbered latest_stable is recorded in this record (null per policy); cite the exact branch/dataset version used.
- The original 8-environment benchmark and the function-calling variant in the same repository are distinct surfaces; do not mix their scores.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official THUDM repository (Apache-2.0), evaluation package, Python 3.9 note | github.com | 2026-12-11 |
| `ev-002` | Paper: 8 environments, 29 LLMs evaluated as agents | arxiv.org | 2026-12-11 |

**Unknowns:** The repository also carries function-calling (agentbench_fc) material alongside the original benchmark; cite the exact branch and dataset version used. Exact environment composition, task counts, and scoring details differ by version; pin dataset, branch, and model/API settings when reporting scores.
