---
schema_version: "2.0.0"
id: "resource:kernelbench"
record_revision: 2
kind: "engineering_resource"
name: "KernelBench"
aliases: ["KernelBench benchmark"]
summary: "Benchmark and toolkit requiring LLMs to write correct, faster CUDA kernels for PyTorch operators and models, scored by correctness and speedup (fast_p) on a target GPU."
primary_category: "engineering-resources"
subcategory: "curated-datasets-benchmarks"
tags: ["benchmark", "evaluation", "coding-agent", "llm", "python", "performance"]
maintainer:
  name: "ScalingIntelligence"
  type: "community"
  url: "https://github.com/ScalingIntelligence/KernelBench"
external_ids:
  github_repo: "ScalingIntelligence/KernelBench"
links:
  official_site: "https://scalingintelligence.stanford.edu/blogs/kernelbench/"
  documentation: "https://github.com/ScalingIntelligence/KernelBench/blob/main/README.md"
  repository: "https://github.com/ScalingIntelligence/KernelBench"
  changelog: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed official repository per its README Licence section; GPU and model-API costs for evaluated runs are separate."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["cross-platform"]
languages: ["Python", "CUDA"]
software_status:
  state: "active"
  note: "ICML 2025 benchmark; repository states latest stable is on main, with v0/v0.1 tags also present."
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
    - {statement: "You evaluate whether LLMs can generate GPU kernels that are both correct and faster than the PyTorch reference on a named GPU.", evidence_ids: ["ev-001", "ev-002"]}
    - {statement: "You compare kernel-generation scaffolds using a speedup-threshold metric (fast_p) instead of pass/fail alone.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You have no suitable GPU (local or cloud) to run and time generated kernels; KernelBench evaluation is GPU-bound.", evidence_ids: ["ev-001"]}
    - {statement: "You need general repository coding-agent evaluation; KernelBench tasks are single PyTorch-program-to-kernel transpilations.", evidence_ids: ["ev-001"]}
  tradeoffs:
    - {statement: "Direct correctness-plus-speedup signal for GPU kernel generation, traded against hardware-dependent timing and GPU setup cost.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:pytorch", relation: "works_with", conditions: "KernelBench tasks give PyTorch reference programs/operators that the model must reimplement as CUDA or other DSL kernels.", status: "conditional", evidence_ids: ["ev-001"]}
  - {target_id: "tech:cuda", relation: "works_with", conditions: "Generated kernels target CUDA (and other DSL backends) and are compiled and timed on the target GPU.", status: "conditional", evidence_ids: ["ev-001"]}
  - {target_id: "resource:swe-bench", relation: "alternative_to", conditions: "Both benchmark LLM code generation with execution-based scoring; KernelBench targets GPU kernels while SWE-bench targets repository issues.", status: "conditional", evidence_ids: ["ev-001"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_write", "outbound_network"]
  trust_notes: "Model-generated kernels are compiled and executed on a GPU; run them only in an isolated environment and keep provider keys out of the eval sandbox."
evidence:
  - {id: "ev-001", claim: "The official ScalingIntelligence/KernelBench repository (MIT) tasks LLMs with generating correct and efficient CUDA/DSL kernels for PyTorch programs, organised in four levels.", source_url: "https://github.com/ScalingIntelligence/KernelBench", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The KernelBench paper defines fast_p, the percentage of generated kernels that are correct and faster than baseline by an adjustable threshold, over 250 PyTorch workloads.", source_url: "https://arxiv.org/abs/2502.10517", source_tier: "tier1_official_primary", version_scope: "paper", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official KernelBench README presents KernelBench as a benchmark tasking LLMs with generating correct and efficient CUDA kernels.", source_url: "https://github.com/ScalingIntelligence/KernelBench/blob/main/README.md", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-15"}
unknowns:
  - "Exact problem counts and DSL/GPU-arch support vary between the v0 and v0.1 dataset releases and the main branch; cite the dataset version and hardware you evaluated on."
  - "Timing results are hardware-dependent even with the repository baselines; generate your own baseline times for comparability on other GPUs."
spec:
  resource_subtype: "benchmark"
  format: "PyTorch-to-CUDA/DSL kernel-generation tasks (Levels 1-4 plus Hugging Face architectures) with correctness checks and speedup scoring (fast_p)"
  intended_audience: "GPU kernel-generation researchers, LLM performance engineers, ML systems teams"
  standard_body: "ScalingIntelligence / KernelBench authors"
  spec_version: null
  last_major_update: null
---

# KernelBench
## Overview
KernelBench is a benchmark and toolkit for evaluating whether LLMs can write efficient GPU kernels. Each task presents a PyTorch operator or model and asks the model to produce a CUDA (or other DSL) kernel; evaluation checks correctness against randomized inputs and times it against the PyTorch reference. The headline metric fast_p counts only kernels that are both correct and faster than baseline by a chosen threshold. The official repository is MIT-licensed and describes its setup, levels, and evaluation scripts.

## When to use
- You evaluate whether LLMs can generate GPU kernels that are both correct and faster than the PyTorch reference on a named GPU.
- You compare kernel-generation scaffolds using a speedup-threshold metric (fast_p) instead of pass/fail alone.

## When to avoid
- You have no suitable GPU (local or cloud) to run and time generated kernels; KernelBench evaluation is GPU-bound.
- You need general repository coding-agent evaluation; KernelBench tasks are single PyTorch-program-to-kernel transpilations.

## Installation and setup
Clone the official repository and follow its README; the project uses uv/pyproject and needs a GPU for local evaluation (or a cloud GPU service such as Modal):

```bash
git clone https://github.com/ScalingIntelligence/KernelBench.git
cd KernelBench
uv sync
```

Pin the dataset version (local files, branch main, or the Hugging Face dataset) before running; v0 and v0.1 differ.

## Configuration and usage
Run a single problem first, naming level, problem id, model server, and GPU architecture, then scale to all problems and compute fast_p for your threshold:

```bash
# example shape from the README; confirm flags in scripts/ for your pinned version
uv run python scripts/generate_and_eval_single_sample.py dataset_src=huggingface level=2 problem_id=40 server_type=google model_name=gemini/gemini-2.5-flash
```

Report dataset version, GPU model/architecture, precision, backend (cuda/triton/hip), and speedup threshold with every score.

## Limitations and trade-offs
- Direct correctness-plus-speedup signal for GPU kernel generation, traded against hardware-dependent timing and GPU setup cost.
- The repository is an evaluation framework, not an agentic scaffold; you must supply the generation loop.
- Problem counts, backends, and supported GPU architectures evolve between releases; pin versions for comparable numbers.

## Security and trust
- Model-generated kernels are compiled and executed on a GPU; run them only in an isolated environment and keep provider keys out of the eval sandbox.
- Review generated kernel code and evaluation scripts before execution, and set timeouts on compilation and runs.
- The authors state they do not review or endorse individual kernels or reported results; verify numbers yourself.

## Version notes
- No numbered latest_stable is recorded in this record (null per policy); the repository says latest stable is on main and also tags v0/v0.1.
- Code in the official repository is MIT-licensed per the repository licence.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official KernelBench repository (MIT), levels and setup | github.com | 2026-12-11 |
| `ev-002` | Paper: fast_p metric over 250 PyTorch workloads | arxiv.org | 2026-12-11 |

**Unknowns:** Exact problem counts and DSL/GPU-arch support vary between the v0 and v0.1 dataset releases and the main branch; cite the dataset version and hardware you evaluated on. Timing results are hardware-dependent even with the repository baselines; generate your own baseline times for comparability on other GPUs.
