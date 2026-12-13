---
schema_version: "2.0.0"
id: "tech:tensorrt-llm"
record_revision: 1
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
  last_verified_at: '2026-12-12'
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
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_write", "network_access"]
  trust_notes: "Building engines can execute model-adjacent code during conversion in some flows; only compile checkpoints you trust and pin engine artifacts."
evidence:
  - {"id": "ev-001", "claim": "TensorRT-LLM is Apache-2.0 licensed on GitHub under NVIDIA/TensorRT-LLM.", "source_url": "https://github.com/NVIDIA/TensorRT-LLM/blob/main/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official TensorRT-LLM documentation covers building TensorRT engines and serving LLMs with the Python API and trtllm-serve.", "source_url": "https://nvidia.github.io/TensorRT-LLM/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms tensorrt-llm latest stable version 1.3.0 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/tensorrt-llm/json","source_tier":"tier2_registry_advisory","version_scope":"1.3.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:tensorrt-llm: versions.tracked_majors (source: https://pypi.org/pypi/tensorrt-llm/json).'
    source_url: https://pypi.org/pypi/tensorrt-llm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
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
