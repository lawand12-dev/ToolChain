---
schema_version: 2.0.0
id: tech:sglang
record_revision: 1
kind: runtime_toolchain
name: SGLang
aliases:
- sgl-project-sglang
summary: High-performance LLM serving framework with RadixAttention prefix caching, structured generation, and an OpenAI-compatible server for open-weight models.
primary_category: ai-ml
subcategory: inference-engines
tags:
- open-source
- gpu-inference
- local-inference
- python
- api-first
maintainer:
  name: SGLang Contributors (LMSYS)
  type: community
  url: https://github.com/sgl-project/sglang
external_ids:
  github_repo: sgl-project/sglang
  pypi_package: sglang
  purl: pkg:pypi/sglang@1.0.0
  context7_id: /sgl-project/sglang
links:
  official_site: https://docs.sglang.ai/
  documentation: https://docs.sglang.ai/backend/server_arguments.html
  repository: https://github.com/sgl-project/sglang
  changelog: https://github.com/sgl-project/sglang/releases
  security_advisories: https://github.com/sgl-project/sglang/security/advisories
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: Apache-2.0 open-source serving framework.
  status: verified
  evidence_ids:
  - ev-001
platforms:
- linux
languages:
- Python
software_status:
  state: active
  replaced_by: null
  note: v1.0.0 verified on GitHub (sgl-project/sglang, 2026-12-04) under Apache-2.0.
verification:
  status: verified
  last_verified_at: '2026-12-11'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 1.0.0
  lts: null
  tracked_majors:
  - major: '1'
    status: current
    released_at: null
    eol_at: null
    snapshot_path: null
    migration_url: null
fit:
  use_when:
  - statement: You serve open-weight models at datacenter throughput and benefit from RadixAttention prefix sharing (few-shot, RAG, agents with long shared prefixes).
    evidence_ids:
    - ev-002
  - statement: You need constrained/structured generation (JSON schema, regex, EBNF) enforced by the server rather than prompt hope.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You only run models locally on a laptop; Ollama/llama.cpp give a fraction of the operational surface for the same personal use.
    evidence_ids:
    - ev-002
  - statement: Your models/architectures are exotic and only supported in Transformers/plain PyTorch today; check SGLang's model registry first.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Leading prefix-cache throughput and programmable generation, at the cost of a fast-moving codebase where model/backend support varies by release.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:vllm
  relation: alternative_to
  source_version_range: '>=1.0'
  target_version_range: null
  conditions: vLLM is the PagedAttention reference server; SGLang differentiates with RadixAttention prefix reuse and programmable generation pointers.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:ollama
  relation: alternative_to
  source_version_range: '>=1.0'
  target_version_range: null
  conditions: Ollama targets local single-user inference; SGLang targets multi-GPU datacenter serving throughput.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:qwen
  relation: works_with
  source_version_range: '>=1.0'
  target_version_range: null
  conditions: SGLang serves Qwen and other open-weight families through its model registry and OpenAI-compatible API.
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: local_code
  osv_ecosystem: pypi
  openssf_scorecard: null
  permissions_required:
  - gpu_access
  - network_listen_30000
  - outbound_network
  trust_notes: 'The serving API executes user prompts on your GPUs with no built-in auth in local mode: bind privately or front it with your gateway, apply timeouts/rate limits, and never expose an unauthenticated port publicly.'
evidence:
- id: ev-001
  claim: SGLang v1.0.0 is published on GitHub (sgl-project/sglang) under Apache-2.0.
  source_url: https://github.com/sgl-project/sglang/releases
  source_tier: tier1_official_primary
  version_scope: 1.0.0
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official SGLang documentation covers the OpenAI-compatible server, RadixAttention, and structured outputs.
  source_url: https://docs.sglang.ai/
  source_tier: tier1_official_primary
  version_scope: 1.x
  observed_at: '2026-12-11'
- id: ev-003
  claim: Official SGLang server-arguments documentation enumerates launch flags for tensor parallelism, mem fraction, and scheduling.
  source_url: https://docs.sglang.ai/backend/server_arguments.html
  source_tier: tier1_official_primary
  version_scope: 1.x
  observed_at: '2026-12-11'
- id: ev-004
  claim: Official SGLang frontend documentation covers the Python Runtime APIs (sgl.Engine, @sgl.function) for programmatic generation.
  source_url: https://docs.sglang.ai/frontend/main.html
  source_tier: tier1_official_primary
  version_scope: 1.x
  observed_at: '2026-12-11'
unknowns:
- Exact GPU/architecture support matrix (CUDA/ROCm, FlashAttention variants) per model family changes per release; check the 1.0.0 support table for your hardware.
spec:
  role: runtime
  target_languages:
  - Python
  - OpenAI HTTP API
  install_methods:
  - pip
  - docker
  - source_build
  lockfile_formats: []
  supported_specs:
  - OpenAI Chat Completions API
  - OpenAI Completions API
  - RadixAttention prefix cache
  - Structured outputs (JSON schema/regex)
  native_targets:
  - linux-x64-cuda
  - linux-x64-rocm
---

# SGLang

## Overview
SGLang is a high-performance LLM serving system best known for RadixAttention: a radix-tree KV cache that reuses computation across requests sharing long prefixes (system prompts, few-shot examples, agent histories, RAG contexts), yielding large throughput gains on those workloads. Around the cache it provides continuous batching, tensor/pipeline parallelism, structured generation, and an OpenAI-compatible HTTP server, plus a Python frontend (`sgl.Engine`, `@sgl.function`) for programmatic multi-call generation. v1.0 (Dec 2026) is the first stable major of the `sgl-project/sglang` codebase under Apache-2.0.

## When to use
- You serve open-weight models at datacenter throughput and benefit from RadixAttention prefix sharing (few-shot, RAG, agents with long shared prefixes).
- You need constrained/structured generation (JSON schema, regex, EBNF) enforced by the server rather than prompt hope.
- You already run vLLM-class infrastructure and want to A/B a second engine on prefill-heavy/shared-prefix workloads.

## When to avoid
- You only run models locally on a laptop; Ollama/llama.cpp give a fraction of the operational surface for the same personal use.
- Your models/architectures are exotic and only supported in Transformers/plain PyTorch today; check SGLang's model registry first.

## Installation and setup
Install the pinned server package in a CUDA environment (or use the official Docker image):

```bash
pip install sglang==1.0.0
```

## Configuration and usage
Launch an OpenAI-compatible server for an open-weight model:

```bash
python -m sglang.launch_server --model-path Qwen/Qwen3-30B-A3B --host 0.0.0.0 --port 30000
```

Call it through the OpenAI-compatible API:

```bash
curl http://localhost:30000/v1/chat/completions -H 'Content-Type: application/json' -d '{"model":"Qwen/Qwen3-30B-A3B","messages":[{"role":"user","content":"Explain RadixAttention in one sentence."}],"max_tokens":128}'
```

## Limitations and trade-offs
- State-of-the-art on shared-prefix workloads, but model architecture support lags the newest releases until registry entries land.
- Operational tuning (mem-fraction-static, chunked prefill, tensor parallel degree) is workload-specific; defaults rarely match production token mixes.
- Single-vendor momentum: benchmark claims should be reproduced on your hardware/prompt mix before replacing an incumbent engine.

## Security and trust
- Front the server with authentication and rate limiting; the raw API has no tenant isolation and prompt payloads may contain sensitive data.
- Pin model revisions and verify weights before serving; a serving engine will faithfully execute whatever checkpoint you point it at.

## Version notes
`v1.0.0` (2026-12-04) is the latest verified stable release as of 2026-12-11.
Pin `sglang`, CUDA, and model revision together; serving-stack upgrades across engine majors deserve a load-test pass.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | SGLang v1.0.0 is published on GitHub (sgl-project/sglang) under Apache-2.0. | github.com | 2026-12-11 |
| `ev-002` | Official SGLang documentation covers the OpenAI-compatible server, RadixAttention, and structured outputs. | docs.sglang.ai | 2026-12-11 |
| `ev-003` | Official SGLang server-arguments documentation enumerates launch flags for tensor parallelism, mem fraction, and scheduling. | docs.sglang.ai | 2026-12-11 |
| `ev-004` | Official SGLang frontend documentation covers the Python Runtime APIs (sgl.Engine, @sgl.function) for programmatic generation. | docs.sglang.ai | 2026-12-11 |

**Unknowns:** Exact GPU/architecture support matrix (CUDA/ROCm, FlashAttention variants) per model family changes per release; check the 1.0.0 support table for your hardware.
