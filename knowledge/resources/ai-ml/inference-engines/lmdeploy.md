---
schema_version: "2.0.0"
id: "tech:lmdeploy"
record_revision: 1
kind: "library"
name: "LMDeploy"
aliases: ["LMDeploy (InternLM)"]
summary: "Apache-2.0 toolkit for compressing, deploying, and serving LLMs/VLMs with quantization and high-throughput inference backends."
primary_category: "ai-ml"
subcategory: "inference-engines"
tags: ["open-source", "gpu-inference", "local-inference", "python", "llm", "quantization"]
maintainer:
  name: "InternLM"
  type: "community"
  url: "https://github.com/InternLM"
external_ids:
  github_repo: "InternLM/lmdeploy"
  pypi_package: "lmdeploy"
  purl: "pkg:pypi/lmdeploy"
links:
  official_site: null
  documentation: "https://lmdeploy.readthedocs.io"
  repository: "https://github.com/InternLM/lmdeploy"
  changelog: "https://github.com/InternLM/lmdeploy/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source toolkit free to self-host; your GPU infrastructure and model licences are separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python", "C++"]
software_status:
  state: "active"
  replaced_by: null
  note: "Compression + deployment toolkit (quantization, TurboMind/vLLM backends, OpenAI-compatible serving)."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.18.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2023-09-26"
fit:
  use_when:
    - {"statement": "You need to quantize and serve LLMs/VLMs locally or on GPUs through one toolkit.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want an OpenAI-compatible serving server without operating a cluster stack.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need multi-GPU datacenter serving at maximum throughput; vLLM/SGLang target that path.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You only run GGUF models on CPU; llama.cpp/Ollama are narrower and faster to adopt.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "End-to-end compression+serving trades against backend/version coupling and per-model tuning.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:vllm", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "GPU serving alternative integrating multiple inference backends including vLLM.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:llama-cpp", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Local LLM serving alternative emphasising quantization and deployment tooling.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_read", "network_outbound"]
  trust_notes: "Pin lmdeploy, backend, and model revision together, load safetensors where available, and verify checkpoint hashes."
evidence:
  - {"id": "ev-001", "claim": "The InternLM/lmdeploy repository is Apache-2.0 licensed and presents LMDeploy for LLM/VLM deployment.", "source_url": "https://github.com/InternLM/lmdeploy", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "LMDeploy documentation covers quantization, deployment, and serving models.", "source_url": "https://lmdeploy.readthedocs.io", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms lmdeploy latest stable version 0.18.0 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/lmdeploy/json","source_tier":"tier2_registry_advisory","version_scope":"0.18.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:lmdeploy: versions.tracked_majors (source: https://pypi.org/pypi/lmdeploy/json).'
    source_url: https://pypi.org/pypi/lmdeploy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Supported models, backends, and quantization formats vary by release; pin lmdeploy with model revision and backend build."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "lmdeploy"
  install_command: "pip install lmdeploy"
  module_formats: ["python", "wheel", "native"]
  runtime_requirements: "Python with a matching GPU/backend build (CUDA/TensorRT-LLM/vLLM as pinned); pin driver and model revision"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# LMDeploy

## Overview
LMDeploy is an Apache-2.0 toolkit from InternLM for compressing, deploying, and serving large language and vision-language models. It combines weight/activation quantization, multiple inference backends, and an OpenAI-compatible API server, so a downloaded checkpoint can be compressed and served locally or on GPUs without hand-building a serving stack.

## When to use
- You need to quantize and serve LLMs/VLMs locally or on GPUs through one toolkit.
- You want an OpenAI-compatible serving server without operating a cluster stack.

## When to avoid
- You need multi-GPU datacenter serving at maximum throughput; vLLM/SGLang target that path.
- You only run GGUF models on CPU; llama.cpp/Ollama are narrower and faster to adopt.

## Installation and setup
Install the PyPI wheel for your platform/backend:
```bash
pip install lmdeploy
```

## Configuration and usage
Serve a pinned model through the OpenAI-compatible API server:
```bash
lmdeploy serve api_server <pinned-model-id> --server-port 23333
```

## Limitations and trade-offs
- Backend support (TurboMind, TensorRT-LLM, vLLM) and quantization quality vary by model and GPU generation.
- Compression is lossy; benchmark the quantised artefact, not just the original checkpoint.

## Security and trust
- Load only models from pinned revisions and verify hashes; treat native backend binaries as privileged code.
- Bind the API server to trusted networks; OpenAI-compatible endpoints have no built-in multi-tenant controls.

## Version notes
- Releases are versioned on GitHub/PyPI; pin lmdeploy with backend build and model revision as one tested set.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | LMDeploy repository | https://github.com/InternLM/lmdeploy | 2026-12-11 |
| `ev-002` | LMDeploy documentation | https://lmdeploy.readthedocs.io | 2026-12-11 |

**Unknowns:** Supported models, backends, and quantization formats vary by release; pin lmdeploy with model revision and backend build. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
