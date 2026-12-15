---
schema_version: "2.0.0"
id: "tech:tensorrt-llm"
record_revision: 2
kind: "library"
name: "TensorRT-LLM"
aliases: ["NVIDIA TensorRT-LLM"]
summary: "NVIDIA Apache-2.0 library and runtime that compiles LLMs into optimized TensorRT engines for high-throughput, low-latency GPU inference."
primary_category: "ai-ml"
subcategory: "inference-engines"
tags: ["open-source", "gpu-inference", "self-hosted", "python", "runtime", "local-inference"]
maintainer:
  name: "NVIDIA"
  type: "company"
  url: "https://www.nvidia.com"
external_ids:
  github_repo: "NVIDIA/TensorRT-LLM"
  pypi_package: "tensorrt-llm"
  purl: "pkg:pypi/tensorrt-llm"
links:
  official_site: null
  documentation: "https://nvidia.github.io/TensorRT-LLM/"
  repository: "https://github.com/NVIDIA/TensorRT-LLM"
  changelog: "https://github.com/NVIDIA/TensorRT-LLM/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source library; you pay for your own NVIDIA GPU infrastructure separately."
  status: "verified"
  evidence_ids: ["ev-002"]
platforms: ["linux", "cloud"]
languages: ["Python", "C++", "CUDA"]
software_status:
  state: "active"
  replaced_by: null
  note: "Primarily optimised for NVIDIA GPUs; building engines is a compile step separate from serving."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.3.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2023-10-20"
    - major: '1'
      status: current
      released_at: "2025-09-24"
fit:
  use_when:
    - {"statement": "You serve LLMs on NVIDIA GPUs and want a compiled TensorRT engine for maximum throughput and latency on that hardware.", "evidence_ids": ["ev-002"]}
  avoid_when:
    - {"statement": "You run non-NVIDIA GPUs (AMD ROCm, Apple Silicon) or want zero-compile local inference; use vLLM, SGLang, or Ollama.", "evidence_ids": ["ev-002"]}
  tradeoffs:
    - {"statement": "Engine compilation per model/GPU adds build time and artifact management versus JIT-style serving engines.", "evidence_ids": ["ev-002"]}
relationships:
  - {"target_id": "tech:vllm", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "vLLM offers JIT GPU serving without per-model TensorRT compilation.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:sglang", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "SGLang offers structured-generation serving as an alternative GPU engine.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:transformers", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Imports and converts Hugging Face model checkpoints into TensorRT engines.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - target_id: tech:accelerate
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:build
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:diffusers
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:safetensors
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:lark
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:openai-api
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:psutil
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:h5py
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:pytorch
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:transformers
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:prometheus-client
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:pydantic-settings
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:omegaconf
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:pillow
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:datasets
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:click
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:pyzmq
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
  - target_id: tech:fastapi
    relation: requires
    status: unknown
    evidence_ids: ["ev-025"]
  - target_id: tech:uvicorn
    relation: requires
    status: unknown
    evidence_ids: ["ev-026"]
  - target_id: tech:setuptools
    relation: requires
    status: unknown
    evidence_ids: ["ev-027"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-028"]
  - target_id: tech:peft
    relation: requires
    status: unknown
    evidence_ids: ["ev-029"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_write", "network_access"]
  trust_notes: "Building engines can execute model-adjacent code during conversion in some flows; only compile checkpoints you trust and pin engine artifacts."
evidence:
  - {"id": "ev-001", "claim": "TensorRT-LLM is Apache-2.0 licensed on GitHub under NVIDIA/TensorRT-LLM.", "source_url": "https://github.com/NVIDIA/TensorRT-LLM/blob/main/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official TensorRT-LLM documentation covers building TensorRT engines and serving LLMs with the Python API and trtllm-serve.", "source_url": "https://nvidia.github.io/TensorRT-LLM/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official NVIDIA/TensorRT-LLM release v1.3.0 confirms version 1.3.0.", source_url: "https://github.com/NVIDIA/TensorRT-LLM/releases/tag/v1.3.0", source_tier: "tier1_official_primary", version_scope: "1.3.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official NVIDIA/TensorRT-LLM releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/NVIDIA/TensorRT-LLM/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official NVIDIA/TensorRT-LLM requirements.txt at v1.3.0 declares accelerate for tensorrt-llm@1.3.0."
    source_url: "https://github.com/NVIDIA/TensorRT-LLM/blob/v1.3.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official NVIDIA/TensorRT-LLM setup.py at v1.3.0 declares build for tensorrt-llm@1.3.0."
    source_url: "https://github.com/NVIDIA/TensorRT-LLM/blob/v1.3.0/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official NVIDIA/TensorRT-LLM requirements.txt at v1.3.0 declares diffusers for tensorrt-llm@1.3.0."
    source_url: "https://github.com/NVIDIA/TensorRT-LLM/blob/v1.3.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official NVIDIA/TensorRT-LLM requirements.txt at v1.3.0 declares safetensors for tensorrt-llm@1.3.0."
    source_url: "https://github.com/NVIDIA/TensorRT-LLM/blob/v1.3.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official NVIDIA/TensorRT-LLM requirements.txt at v1.3.0 declares lark for tensorrt-llm@1.3.0."
    source_url: "https://github.com/NVIDIA/TensorRT-LLM/blob/v1.3.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official NVIDIA/TensorRT-LLM requirements.txt at v1.3.0 declares numpy for tensorrt-llm@1.3.0."
    source_url: "https://github.com/NVIDIA/TensorRT-LLM/blob/v1.3.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official NVIDIA/TensorRT-LLM requirements.txt at v1.3.0 declares openai for tensorrt-llm@1.3.0."
    source_url: "https://github.com/NVIDIA/TensorRT-LLM/blob/v1.3.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official NVIDIA/TensorRT-LLM requirements.txt at v1.3.0 declares psutil for tensorrt-llm@1.3.0."
    source_url: "https://github.com/NVIDIA/TensorRT-LLM/blob/v1.3.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official NVIDIA/TensorRT-LLM requirements.txt at v1.3.0 declares pandas for tensorrt-llm@1.3.0."
    source_url: "https://github.com/NVIDIA/TensorRT-LLM/blob/v1.3.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official NVIDIA/TensorRT-LLM requirements.txt at v1.3.0 declares h5py for tensorrt-llm@1.3.0."
    source_url: "https://github.com/NVIDIA/TensorRT-LLM/blob/v1.3.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official NVIDIA/TensorRT-LLM requirements.txt at v1.3.0 declares torch for tensorrt-llm@1.3.0."
    source_url: "https://github.com/NVIDIA/TensorRT-LLM/blob/v1.3.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official NVIDIA/TensorRT-LLM requirements.txt at v1.3.0 declares transformers for tensorrt-llm@1.3.0."
    source_url: "https://github.com/NVIDIA/TensorRT-LLM/blob/v1.3.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official NVIDIA/TensorRT-LLM requirements.txt at v1.3.0 declares prometheus_client for tensorrt-llm@1.3.0."
    source_url: "https://github.com/NVIDIA/TensorRT-LLM/blob/v1.3.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official NVIDIA/TensorRT-LLM requirements.txt at v1.3.0 declares pydantic for tensorrt-llm@1.3.0."
    source_url: "https://github.com/NVIDIA/TensorRT-LLM/blob/v1.3.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-019"
    claim: "Official NVIDIA/TensorRT-LLM requirements.txt at v1.3.0 declares pydantic-settings[yaml] for tensorrt-llm@1.3.0."
    source_url: "https://github.com/NVIDIA/TensorRT-LLM/blob/v1.3.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-020"
    claim: "Official NVIDIA/TensorRT-LLM requirements.txt at v1.3.0 declares omegaconf for tensorrt-llm@1.3.0."
    source_url: "https://github.com/NVIDIA/TensorRT-LLM/blob/v1.3.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-021"
    claim: "Official NVIDIA/TensorRT-LLM requirements.txt at v1.3.0 declares pillow for tensorrt-llm@1.3.0."
    source_url: "https://github.com/NVIDIA/TensorRT-LLM/blob/v1.3.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-022"
    claim: "Official NVIDIA/TensorRT-LLM requirements.txt at v1.3.0 declares datasets for tensorrt-llm@1.3.0."
    source_url: "https://github.com/NVIDIA/TensorRT-LLM/blob/v1.3.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-023"
    claim: "Official NVIDIA/TensorRT-LLM requirements.txt at v1.3.0 declares click for tensorrt-llm@1.3.0."
    source_url: "https://github.com/NVIDIA/TensorRT-LLM/blob/v1.3.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-024"
    claim: "Official NVIDIA/TensorRT-LLM requirements.txt at v1.3.0 declares pyzmq for tensorrt-llm@1.3.0."
    source_url: "https://github.com/NVIDIA/TensorRT-LLM/blob/v1.3.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-025"
    claim: "Official NVIDIA/TensorRT-LLM requirements.txt at v1.3.0 declares fastapi for tensorrt-llm@1.3.0."
    source_url: "https://github.com/NVIDIA/TensorRT-LLM/blob/v1.3.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-026"
    claim: "Official NVIDIA/TensorRT-LLM requirements.txt at v1.3.0 declares uvicorn for tensorrt-llm@1.3.0."
    source_url: "https://github.com/NVIDIA/TensorRT-LLM/blob/v1.3.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-027"
    claim: "Official NVIDIA/TensorRT-LLM requirements.txt at v1.3.0 declares setuptools for tensorrt-llm@1.3.0."
    source_url: "https://github.com/NVIDIA/TensorRT-LLM/blob/v1.3.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-028"
    claim: "Official NVIDIA/TensorRT-LLM requirements.txt at v1.3.0 declares packaging for tensorrt-llm@1.3.0."
    source_url: "https://github.com/NVIDIA/TensorRT-LLM/blob/v1.3.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-029"
    claim: "Official NVIDIA/TensorRT-LLM requirements.txt at v1.3.0 declares peft for tensorrt-llm@1.3.0."
    source_url: "https://github.com/NVIDIA/TensorRT-LLM/blob/v1.3.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns: ["No exact latest-stable version is asserted here; pin the pip/container version your driver and CUDA stack require.", "Throughput and quantization quality vary by GPU generation, model, and precision; benchmark on target hardware."]
spec:
  package_ecosystem: "PyPI"
  package_name: "tensorrt-llm"
  install_command: "pip install tensorrt-llm"
  module_formats: ["wheel"]
  runtime_requirements: "Linux with NVIDIA GPU, matching CUDA/TensorRT stack"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# TensorRT-LLM

## Overview
TensorRT-LLM is NVIDIA's open-source library for compiling large language models into TensorRT inference engines optimised for NVIDIA GPUs, with in-flight batching, KV-cache management, quantization, and an OpenAI-compatible serving entry point (`trtllm-serve`). The workflow is compile-then-serve: a converted checkpoint produces an engine artifact per model and GPU target.

## When to use
- Production NVIDIA GPU fleets where squeezing latency/throughput per GPU matters more than build simplicity.
- Teams already standardised on NVIDIA's software stack (CUDA, TensorRT).

## When to avoid
- AMD/ROCm, Apple Silicon, or CPU-only targets, where vLLM/SGLang/Ollama are supported and simpler.
- Rapid iteration across many models, where per-model engine compilation slows experimentation.

## Installation and setup
```bash
pip install tensorrt-llm
# Or use the official NVIDIA container matched to your CUDA/driver stack.
```

## Configuration and usage
```bash
# Build a TensorRT engine for a Hugging Face checkpoint, then serve it:
trtllm-build --checkpoint_dir ./llama-3.1-8b --output_dir ./engines/llama-3.1-8b
trtllm-serve --model_path ./engines/llama-3.1-8b --port 8000
```

## Limitations and trade-offs
- Optimised for NVIDIA GPUs only; engine artifacts are tied to model, precision, and GPU architecture.
- Compilation is a distinct build step with its own failure modes (operator coverage, quantization calibration).

## Security and trust
- Compile only checkpoints from trusted sources; conversion may execute model-adjacent code paths.
- Pin engine artifacts with your lockfile/container digest and re-benchmark after driver updates.

## Version notes
- No exact latest-stable version is asserted here; pin the release matched to your CUDA/driver stack from official releases.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | LICENSE file | https://github.com/NVIDIA/TensorRT-LLM/blob/main/LICENSE | 2026-12-11 |
| `ev-002` | Official documentation | https://nvidia.github.io/TensorRT-LLM/ | 2026-12-11 |

**Unknowns:** No exact latest-stable version is asserted here; pin the pip/container version your driver and CUDA stack require. Throughput and quantization quality vary by GPU generation, model, and precision; benchmark on target hardware.
