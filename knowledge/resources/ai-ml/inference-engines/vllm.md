---
schema_version: "2.0.0"
id: "tech:vllm"
record_revision: 1
kind: "runtime_toolchain"
name: "vLLM"
aliases:
  - "vllm"
  - "vLLM Engine"
summary: "High-throughput Apache-2.0 GPU inference and serving engine for open-weight LLMs using PagedAttention, continuous batching, and an OpenAI-compatible API."
primary_category: "ai-ml"
subcategory: "inference-engines"
tags:
  - "open-source"
  - "gpu-inference"
  - "local-inference"
  - "self-hosted"
  - "python"
  - "api-first"
  - "runtime"
maintainer:
  name: "vLLM Project Contributors"
  type: "community"
  url: "https://vllm.ai"
external_ids:
  purl: "pkg:pypi/vllm"
  github_repo: "vllm-project/vllm"
  pypi_package: "vllm"
  context7_id: "/vllm-project/vllm"
links:
  official_site: "https://vllm.ai"
  documentation: "https://docs.vllm.ai/"
  repository: "https://github.com/vllm-project/vllm"
  changelog: "https://github.com/vllm-project/vllm/releases"
  security_advisories: "https://github.com/vllm-project/vllm/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids:
    - "ev-001"
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 inference engine free to self-host on owned or cloud GPU infrastructure; GPU compute and model weight licenses are separate."
  status: "verified"
  evidence_ids:
    - "ev-001"
platforms:
  - "linux"
  - "cloud"
languages:
  - "Python"
  - "C++"
  - "CUDA"
software_status:
  state: "active"
  replaced_by: null
  note: "Pre-1.0 rapid release cadence supporting CUDA, ROCm, TPU, and structured decoding across major open-weight model families."
verification:
  status: "verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "0.33.0"
  tracked_majors: [{"major": "0", "status": "current", "released_at": "2023-06-19"}]
  lts: null
fit:
  use_when:
    - statement: "You serve open-weight LLMs or embedding models in production on Linux NVIDIA CUDA or AMD ROCm GPUs under high concurrent request load."
      evidence_ids:
        - "ev-002"
    - statement: "You need PagedAttention KV-cache efficiency, continuous batching, prefix caching, tensor parallelism, and guided JSON/regex decoding."
      evidence_ids:
        - "ev-002"
  avoid_when:
    - statement: "You want zero-setup desktop/laptop inference on macOS Apple Silicon or Windows consumer hardware (use Ollama or llama.cpp)."
      evidence_ids:
        - "ev-002"
    - statement: "You lack dedicated GPU servers or MLOps capacity to manage CUDA drivers, model weights, and autoscaling."
      evidence_ids:
        - "ev-002"
  tradeoffs:
    - statement: "Pre-1.0 releases evolve rapidly alongside PyTorch, CUDA, and new model architectures, requiring pinned container images in production."
      evidence_ids:
        - "ev-001"
    - statement: "Pre-allocates a configurable fraction of GPU VRAM (--gpu-memory-utilization) for the KV cache, leaving limited room for co-located GPU jobs."
      evidence_ids:
        - "ev-002"
relationships:
  - target_id: "tech:ollama"
    relation: "alternative_to"
    source_version_range: ">=0.5"
    target_version_range: ">=0.1"
    conditions: "vLLM targets high-concurrency production GPU serving; Ollama targets ergonomic single-user local execution."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "tech:python"
    relation: "works_with"
    source_version_range: ">=0.5"
    target_version_range: ">=3.10"
    conditions: "Exposes both an offline Python LLM batch API and the vllm serve HTTP server built on Python and C++/CUDA kernels."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: ">=0.5"
    target_version_range: null
    conditions: "Official vllm/vllm-openai Docker images package matched PyTorch, CUDA, and FlashAttention dependencies."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: tech:regex
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:cachetools
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:psutil
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:tqdm
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:transformers
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:huggingface-hub
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:tokenizers
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:safetensors
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:protobuf
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:fastapi
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:aiohttp
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:openai-api
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:orjson
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:prometheus-client
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:pillow
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
  - target_id: tech:tiktoken
    relation: requires
    status: unknown
    evidence_ids: ["ev-025"]
  - target_id: tech:lark
    relation: requires
    status: unknown
    evidence_ids: ["ev-026"]
  - target_id: tech:filelock
    relation: requires
    status: unknown
    evidence_ids: ["ev-027"]
  - target_id: tech:jsonschema
    relation: requires
    status: unknown
    evidence_ids: ["ev-028"]
  - target_id: tech:pyzmq
    relation: requires
    status: unknown
    evidence_ids: ["ev-029"]
  - target_id: tech:pyyaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-030"]
  - target_id: tech:setuptools
    relation: requires
    status: unknown
    evidence_ids: ["ev-031"]
security:
  execution_model: "network_service"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required:
    - "gpu_device_access"
    - "network_socket"
    - "model_weight_storage"
  trust_notes: "Avoid --trust-remote-code on unverified Hugging Face repositories (it executes arbitrary Python), always set --api-key or place behind an authenticating gateway, and isolate multi-node distributed RPC ports."
evidence:
  - id: "ev-001"
    claim: "vLLM is Apache-2.0 licensed on GitHub with verified stable release 0.33.0."
    source_url: "https://github.com/vllm-project/vllm"
    source_tier: "tier1_official_primary"
    version_scope: "0.33.0"
    observed_at: "2026-12-01"
  - id: "ev-002"
    claim: "Official vLLM documentation confirms PagedAttention, continuous batching, tensor parallelism, quantization (FP8/AWQ/GPTQ), and OpenAI-compatible serving."
    source_url: "https://docs.vllm.ai/"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-01"
  - id: "ev-003"
    claim: "Official changelog or releases page for vLLM lists versioned releases and changes."
    source_url: "https://github.com/vllm-project/vllm/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.33.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official site for vLLM describes the product, its features, and intended use."
    source_url: "https://vllm.ai"
    source_tier: "tier1_official_primary"
    version_scope: "0.33.x"
    observed_at: "2026-12-11"
  - id: ev-005
    claim: "Tracked majors (0) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://pypi.org/pypi/vllm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-006
    claim: "Tracked majors (0) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://pypi.org/pypi/vllm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:regex for tech:vllm: PyPI requires_dist of vllm@0.35.0: regex (source: https://pypi.org/pypi/vllm/json).'
    source_url: https://pypi.org/pypi/vllm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:cachetools for tech:vllm: PyPI requires_dist of vllm@0.35.0: cachetools (source: https://pypi.org/pypi/vllm/json).'
    source_url: https://pypi.org/pypi/vllm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:psutil for tech:vllm: PyPI requires_dist of vllm@0.35.0: psutil (source: https://pypi.org/pypi/vllm/json).'
    source_url: https://pypi.org/pypi/vllm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:vllm: PyPI requires_dist of vllm@0.35.0: numpy (source: https://pypi.org/pypi/vllm/json).'
    source_url: https://pypi.org/pypi/vllm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:requests for tech:vllm: PyPI requires_dist of vllm@0.35.0: requests>=2.33.0 (source: https://pypi.org/pypi/vllm/json).'
    source_url: https://pypi.org/pypi/vllm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:tqdm for tech:vllm: PyPI requires_dist of vllm@0.35.0: tqdm (source: https://pypi.org/pypi/vllm/json).'
    source_url: https://pypi.org/pypi/vllm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:transformers for tech:vllm: PyPI requires_dist of vllm@0.35.0: transformers<5.26.0,>=5.16.1 (source: https://pypi.org/pypi/vllm/json).'
    source_url: https://pypi.org/pypi/vllm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:huggingface-hub for tech:vllm: PyPI requires_dist of vllm@0.35.0: huggingface_hub>=2.0.0 (source: https://pypi.org/pypi/vllm/json).'
    source_url: https://pypi.org/pypi/vllm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:tokenizers for tech:vllm: PyPI requires_dist of vllm@0.35.0: tokenizers>=0.23.3 (source: https://pypi.org/pypi/vllm/json).'
    source_url: https://pypi.org/pypi/vllm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:safetensors for tech:vllm: PyPI requires_dist of vllm@0.35.0: safetensors>=0.6.2 (source: https://pypi.org/pypi/vllm/json).'
    source_url: https://pypi.org/pypi/vllm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:protobuf for tech:vllm: PyPI requires_dist of vllm: protobuf!=6.30.*,!=6.31.*,!=6.32.*,!=6.33.0.*,!=6.33.1.*,!=6.33.2.*,!=6.33.3.*,!=6.33.4.*,>=5.29.6 (source: https://pypi.org/pypi/vllm/json).'
    source_url: https://pypi.org/pypi/vllm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:fastapi for tech:vllm: PyPI requires_dist of vllm@0.35.0: fastapi[standard]<0.137.0,>=0.133.0 (source: https://pypi.org/pypi/vllm/json).'
    source_url: https://pypi.org/pypi/vllm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:aiohttp for tech:vllm: PyPI requires_dist of vllm@0.35.0: aiohttp>=3.14.4 (source: https://pypi.org/pypi/vllm/json).'
    source_url: https://pypi.org/pypi/vllm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: relationship requires tech:openai-api for tech:vllm: PyPI requires_dist of vllm@0.35.0: openai>=2.25.0 (source: https://pypi.org/pypi/vllm/json).'
    source_url: https://pypi.org/pypi/vllm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: 'Staging draft evidence: relationship requires tech:pydantic for tech:vllm: PyPI requires_dist of vllm@0.35.0: pydantic>=2.12.0 (source: https://pypi.org/pypi/vllm/json).'
    source_url: https://pypi.org/pypi/vllm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-022
    claim: 'Staging draft evidence: relationship requires tech:orjson for tech:vllm: PyPI requires_dist of vllm@0.35.0: orjson>=3.11.6 (source: https://pypi.org/pypi/vllm/json).'
    source_url: https://pypi.org/pypi/vllm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-023
    claim: 'Staging draft evidence: relationship requires tech:prometheus-client for tech:vllm: PyPI requires_dist of vllm@0.35.0: prometheus_client>=0.18.0 (source: https://pypi.org/pypi/vllm/json).'
    source_url: https://pypi.org/pypi/vllm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-024
    claim: 'Staging draft evidence: relationship requires tech:pillow for tech:vllm: PyPI requires_dist of vllm@0.35.0: pillow>=13.0.0 (source: https://pypi.org/pypi/vllm/json).'
    source_url: https://pypi.org/pypi/vllm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-025
    claim: 'Staging draft evidence: relationship requires tech:tiktoken for tech:vllm: PyPI requires_dist of vllm@0.35.0: tiktoken>=0.6.0 (source: https://pypi.org/pypi/vllm/json).'
    source_url: https://pypi.org/pypi/vllm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-026
    claim: 'Staging draft evidence: relationship requires tech:lark for tech:vllm: PyPI requires_dist of vllm@0.35.0: lark==1.2.2 (source: https://pypi.org/pypi/vllm/json).'
    source_url: https://pypi.org/pypi/vllm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-027
    claim: 'Staging draft evidence: relationship requires tech:filelock for tech:vllm: PyPI requires_dist of vllm@0.35.0: filelock>=4.2.4 (source: https://pypi.org/pypi/vllm/json).'
    source_url: https://pypi.org/pypi/vllm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-028
    claim: 'Staging draft evidence: relationship requires tech:jsonschema for tech:vllm: PyPI requires_dist of vllm@0.35.0: jsonschema>=4.23.0 (source: https://pypi.org/pypi/vllm/json).'
    source_url: https://pypi.org/pypi/vllm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-029
    claim: 'Staging draft evidence: relationship requires tech:pyzmq for tech:vllm: PyPI requires_dist of vllm@0.35.0: pyzmq>=25.0.0 (source: https://pypi.org/pypi/vllm/json).'
    source_url: https://pypi.org/pypi/vllm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-030
    claim: 'Staging draft evidence: relationship requires tech:pyyaml for tech:vllm: PyPI requires_dist of vllm@0.35.0: pyyaml (source: https://pypi.org/pypi/vllm/json).'
    source_url: https://pypi.org/pypi/vllm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-031
    claim: 'Staging draft evidence: relationship requires tech:setuptools for tech:vllm: PyPI requires_dist of vllm@0.35.0: setuptools<81.0.0,>=78.1.1; python_version > "3.11" (source: https://pypi.org/pypi/vllm/json).'
    source_url: https://pypi.org/pypi/vllm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact GPU throughput and quantization accuracy vary strongly by model architecture, CUDA toolkit version, and hardware generation (H100, B200, L40S, MI300X) and must be benchmarked per workload."
spec:
  role: "runtime"
  target_languages:
    - "Python"
    - "OpenAI HTTP API"
  install_methods:
    - "pip"
    - "uv"
    - "docker"
  lockfile_formats: []
  supported_specs:
    - "OpenAI Chat Completions API"
    - "OpenAI Completions API"
    - "OpenAI Embeddings API"
    - "PagedAttention"
    - "Guided Decoding"
  native_targets:
    - "linux-x64-cuda"
    - "linux-x64-rocm"
    - "linux-arm64-cuda"
---

# vLLM

## Overview
vLLM is an Apache-2.0 GPU inference engine built to serve open-weight large language models and multimodal models at high concurrency. Its core PagedAttention memory manager partitions KV-cache blocks like OS virtual memory to eliminate fragmentation, combining with continuous batching, chunked prefill, automatic prefix caching, FP8/INT4 quantization, and multi-GPU tensor parallelism behind an OpenAI-compatible HTTP server.

## When to use
- Production self-hosted serving of open-weight models (Llama, Qwen, DeepSeek, Mistral, Gemma) on dedicated NVIDIA or AMD GPU clusters.
- High-concurrency agent or RAG workloads needing shared system-prompt prefix caching (`--enable-prefix-caching`) and JSON schema constrained decoding.
- Offline high-throughput batch inference over millions of prompts in Python pipelines.

## When to avoid
- Developer laptops, macOS Apple Silicon desktops, or CPU-only boxes where Ollama or llama.cpp installs and runs with far less friction.
- Low-volume sporadic inference where paying for idle dedicated GPUs costs more than serverless per-token model APIs.

## Installation and setup
Using the official Docker image avoids CUDA/PyTorch ABI mismatches:

```bash
docker run --runtime nvidia --gpus all \
  -p 127.0.0.1:8000:8000 \
  -v ~/.cache/huggingface:/root/.cache/huggingface \
  -e HUGGING_FACE_HUB_TOKEN="$HF_TOKEN" \
  vllm/vllm-openai:v0.33.0 \
  --model Qwen/Qwen2.5-Coder-32B-Instruct \
  --tensor-parallel-size 2 \
  --enable-prefix-caching \
  --api-key "$VLLM_API_KEY"
```

Or install into a clean Linux Python environment with `uv`:

```bash
uv venv --python 3.12
source .venv/bin/activate
uv pip install "vllm==0.33.0"
```

## Configuration and usage
Start an OpenAI-compatible server with tool calling and explicit KV-cache memory bounds:

```bash
vllm serve Qwen/Qwen2.5-Coder-7B-Instruct \
  --host 127.0.0.1 \
  --port 8000 \
  --gpu-memory-utilization 0.90 \
  --max-model-len 32768 \
  --enable-auto-tool-choice \
  --tool-call-parser hermes \
  --api-key "$VLLM_API_KEY"
```

Query the running server via any OpenAI-compatible client:

```python
import os
from openai import OpenAI

client = OpenAI(
    base_url="http://127.0.0.1:8000/v1",
    api_key=os.environ["VLLM_API_KEY"],
)

resp = client.chat.completions.create(
    model="Qwen/Qwen2.5-Coder-7B-Instruct",
    messages=[{"role": "user", "content": "Write a pytest fixture for a temporary SQLite DB."}],
    temperature=0.2,
)
print(resp.choices[0].message.content)
```

## Limitations and trade-offs
- **Linux GPU focus:** Native high-throughput support targets Linux with NVIDIA CUDA or AMD ROCm; macOS and Windows are not primary production targets.
- **Cold-start latency:** Loading multi-tens-of-gigabytes weights onto GPUs and capturing CUDA graphs takes tens of seconds to minutes, making rapid scale-from-zero challenging without pre-warmed image/weight caches.
- **Breaking flags across 0.x releases:** CLI flags and internal engine APIs evolve rapidly; always pin container digests and test upgrades in staging.

## Security and trust
- Never pass `--trust-remote-code` unless you have audited the exact commit SHA of the Hugging Face repository; remote model scripts execute arbitrary Python on the host.
- Protect `--api-key` and restrict network access to vLLM HTTP ports and multi-node Ray/NCCL/ZMQ RPC ports inside private VPC subnets.
- Check model weight licenses independently from vLLM's Apache-2.0 engine license.
- Track advisories at `https://github.com/vllm-project/vllm/security/advisories`.

## Version notes
- **v0.33.0 (verified 2026-12-01):** Part of vLLM's active 0.x line featuring the V1 engine architecture, prefix caching, speculative decoding, and broad multimodal and tool-parser support.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Apache-2.0 license and `0.33.0` release | vLLM GitHub | 2026-12-01 |
| `ev-002` | PagedAttention, continuous batching, OpenAI API | vLLM official docs | 2026-12-01 |
| `ev-003` | Releases and changelog | GitHub releases | 2026-12-11 |
| `ev-004` | Official site | Official site | 2026-12-11 |

**Unknowns:** Hardware-specific tokens-per-second throughput and quantization degradation depend on target GPU generation and model weights and must be benchmarked locally.
