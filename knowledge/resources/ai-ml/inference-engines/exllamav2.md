---
schema_version: "2.0.0"
id: "tech:exllamav2"
record_revision: 2
kind: "library"
name: "ExLlamaV2"
aliases: ["ExLlama"]
summary: "MIT Python inference library for fast local LLM generation on a single GPU using EXL2 quantized weights and custom kernels."
primary_category: "ai-ml"
subcategory: "inference-engines"
tags: ["open-source", "self-hosted", "gpu-inference", "python", "quantization", "local-inference"]
maintainer:
  name: "Turboderp"
  type: "community"
  url: "https://github.com/turboderp"
external_ids:
  github_repo: "turboderp/exllamav2"
links:
  official_site: null
  documentation: "https://github.com/turboderp-org/exllamav2/blob/HEAD/README.md"
  repository: "https://github.com/turboderp/exllamav2"
  changelog: "https://github.com/turboderp/exllamav2/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "MIT open-source library free to self-host; GPU infrastructure is separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "windows"]
languages: ["Python", "CUDA"]
software_status:
  state: "active"
  replaced_by: null
  note: "Single-GPU local inference library for quantized (EXL2/GGUF) checkpoints; pin model and library revisions together."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.3.2"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2023-09-26"
fit:
  use_when:
    - {"statement": "You want the fastest practical single-GPU local LLM inference for a quantized checkpoint you can load yourself.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You are comfortable managing CUDA/PyTorch builds to squeeze latency out of one GPU.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need multi-GPU production serving; vLLM or SGLang are built for cluster throughput.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want a packaged desktop app; use LM Studio, Jan, or Ollama instead of a library.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Single-GPU speed and EXL2 quants trade against build complexity and a narrower model-format surface.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:llama-cpp", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "llama.cpp-style CPU/GPU local inference alternative with a different kernel and format focus.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:vllm", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Production multi-GPU serving alternative to this single-GPU local library.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:ollama", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both run LLMs locally; ExLlamaV2 targets Python-API inference while Ollama targets packaged local model serving.", "status": "conditional", "evidence_ids": ["ev-001"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_read", "network_outbound"]
  trust_notes: "Build from the pinned upstream commit, load only trusted quantized repositories, and verify checkpoint hashes."
evidence:
  - {"id": "ev-001", "claim": "The turboderp/exllamav2 repository is MIT licensed and presents ExLlamaV2 for fast local LLM inference.", "source_url": "https://github.com/turboderp/exllamav2", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The ExLlamaV2 README documents loading quantized models and generating text with its Python API.", "source_url": "https://github.com/turboderp/exllamav2#readme", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"Official turboderp-org/exllamav2 release v0.3.2 confirms latest stable version 0.3.2.","source_url":"https://github.com/turboderp-org/exllamav2/releases/tag/v0.3.2","source_tier":"tier1_official_primary","version_scope":"0.3.2","observed_at":"2026-12-15"}
  - id: ev-004
    claim: 'Official turboderp-org/exllamav2 releases page publishes the 0.x release history used for tracked majors.'
    source_url: https://github.com/turboderp-org/exllamav2/releases
    source_tier: tier1_official_primary
    version_scope: 0.x
    observed_at: "2026-12-15"
unknowns:
  - "Supported architectures, quant formats (EXL2/GGUF), and CUDA/PyTorch pairings vary by release; pin them together."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "source"
  package_name: "exllamav2"
  install_command: "git clone https://github.com/turboderp/exllamav2 && pip install -r requirements.txt"
  module_formats: ["python", "cuda"]
  runtime_requirements: "NVIDIA GPU with matching CUDA and PyTorch builds; pin the pair per release"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# ExLlamaV2

## Overview
ExLlamaV2 is a Python/CUDA inference library tuned for running quantized LLMs quickly on a single consumer or workstation GPU. It loads EXL2 (and GGUF) checkpoints, builds its own attention/KV-cache machinery, and exposes a Python API for generation, targeting low-latency local use rather than multi-GPU serving clusters.

## When to use
- You want the fastest practical single-GPU local LLM inference for a quantized checkpoint you can load yourself.
- You are comfortable managing CUDA/PyTorch builds to squeeze latency out of one GPU.

## When to avoid
- You need multi-GPU production serving; vLLM or SGLang are built for cluster throughput.
- You want a packaged desktop app; use LM Studio, Jan, or Ollama instead of a library.

## Installation and setup
Build from a pinned upstream clone with a matching CUDA/PyTorch pair:
```bash
git clone https://github.com/turboderp/exllamav2
pip install -r requirements.txt
```

## Configuration and usage
Load a local quantized checkpoint directory and generate:
```python
from exllamav2 import ExLlamaV2, ExLlamaV2Config, ExLlamaV2Tokenizer

config = ExLlamaV2Config("models/<pinned-checkpoint>")
model = ExLlamaV2(config)
tokenizer = ExLlamaV2Tokenizer(config)
print(tokenizer.model_name if hasattr(tokenizer, "model_name") else "loaded")
```

## Limitations and trade-offs
- Builds are sensitive to CUDA/driver/PyTorch combinations; source builds fail more often than wheels from packaged runtimes.
- Single-GPU focus: no built-in multi-node serving, autoscaling, or tenancy layer.

## Security and trust
- Load only quantized checkpoints from sources you trust, pinned by revision/hash.
- Treat native CUDA extension builds as privileged code; build in a pinned environment.

## Version notes
- Releases are versioned on GitHub; pin the library commit with its CUDA/PyTorch pair and the checkpoint revision.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | ExLlamaV2 repository | https://github.com/turboderp/exllamav2 | 2026-12-11 |
| `ev-002` | ExLlamaV2 README | https://github.com/turboderp/exllamav2#readme | 2026-12-11 |

**Unknowns:** Supported architectures, quant formats (EXL2/GGUF), and CUDA/PyTorch pairings vary by release; pin them together. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
