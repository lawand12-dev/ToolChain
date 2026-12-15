---
schema_version: "2.0.0"
id: "tech:lmdeploy"
record_revision: 2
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
  last_verified_at: '2026-12-15'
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
  - target_id: tech:cloudpickle
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:fastapi
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:fire
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:openai-api
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:pillow
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:protobuf
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:pyzmq
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:ray
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:rdkit
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:safetensors
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:tiktoken
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:transformers
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:uvicorn
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:accelerate
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:aiohttp
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:peft
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:prometheus-client
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:pytorch
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
  - target_id: tech:setuptools
    relation: requires
    status: unknown
    evidence_ids: ["ev-025"]
  - target_id: tech:datasets
    relation: requires
    status: unknown
    evidence_ids: ["ev-026"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_read", "network_outbound"]
  trust_notes: "Pin lmdeploy, backend, and model revision together, load safetensors where available, and verify checkpoint hashes."
evidence:
  - {"id": "ev-001", "claim": "The InternLM/lmdeploy repository is Apache-2.0 licensed and presents LMDeploy for LLM/VLM deployment.", "source_url": "https://github.com/InternLM/lmdeploy", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "LMDeploy documentation covers quantization, deployment, and serving models.", "source_url": "https://lmdeploy.readthedocs.io", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official InternLM/lmdeploy release v0.18.0 confirms version 0.18.0.", source_url: "https://github.com/InternLM/lmdeploy/releases/tag/v0.18.0", source_tier: "tier1_official_primary", version_scope: "0.18.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official InternLM/lmdeploy releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/InternLM/lmdeploy/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official lmdeploy requirements file lists cloudpickle as a dependency."
    source_url: "https://raw.githubusercontent.com/InternLM/lmdeploy/v0.18.0/requirements/common.txt"
    source_tier: "tier1_official_primary"
    version_scope: "0.18.0"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official lmdeploy requirements file lists fastapi as a dependency."
    source_url: "https://raw.githubusercontent.com/InternLM/lmdeploy/v0.18.0/requirements/common.txt"
    source_tier: "tier1_official_primary"
    version_scope: "0.18.0"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official lmdeploy requirements file lists fire as a dependency."
    source_url: "https://raw.githubusercontent.com/InternLM/lmdeploy/v0.18.0/requirements/common.txt"
    source_tier: "tier1_official_primary"
    version_scope: "0.18.0"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official lmdeploy requirements file lists numpy as a dependency."
    source_url: "https://raw.githubusercontent.com/InternLM/lmdeploy/v0.18.0/requirements/common.txt"
    source_tier: "tier1_official_primary"
    version_scope: "0.18.0"
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official lmdeploy requirements file lists openai >= 2.45.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/InternLM/lmdeploy/v0.18.0/requirements/common.txt"
    source_tier: "tier1_official_primary"
    version_scope: "0.18.0"
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official lmdeploy requirements file lists pillow as a dependency."
    source_url: "https://raw.githubusercontent.com/InternLM/lmdeploy/v0.18.0/requirements/common.txt"
    source_tier: "tier1_official_primary"
    version_scope: "0.18.0"
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official lmdeploy requirements file lists protobuf as a dependency."
    source_url: "https://raw.githubusercontent.com/InternLM/lmdeploy/v0.18.0/requirements/common.txt"
    source_tier: "tier1_official_primary"
    version_scope: "0.18.0"
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official lmdeploy requirements file lists pydantic>2.0.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/InternLM/lmdeploy/v0.18.0/requirements/common.txt"
    source_tier: "tier1_official_primary"
    version_scope: "0.18.0"
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official lmdeploy requirements file lists pyzmq as a dependency."
    source_url: "https://raw.githubusercontent.com/InternLM/lmdeploy/v0.18.0/requirements/common.txt"
    source_tier: "tier1_official_primary"
    version_scope: "0.18.0"
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official lmdeploy requirements file lists ray as a dependency."
    source_url: "https://raw.githubusercontent.com/InternLM/lmdeploy/v0.18.0/requirements/common.txt"
    source_tier: "tier1_official_primary"
    version_scope: "0.18.0"
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official lmdeploy requirements file lists rdkit as a dependency."
    source_url: "https://raw.githubusercontent.com/InternLM/lmdeploy/v0.18.0/requirements/common.txt"
    source_tier: "tier1_official_primary"
    version_scope: "0.18.0"
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official lmdeploy requirements file lists safetensors as a dependency."
    source_url: "https://raw.githubusercontent.com/InternLM/lmdeploy/v0.18.0/requirements/common.txt"
    source_tier: "tier1_official_primary"
    version_scope: "0.18.0"
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official lmdeploy requirements file lists tiktoken as a dependency."
    source_url: "https://raw.githubusercontent.com/InternLM/lmdeploy/v0.18.0/requirements/common.txt"
    source_tier: "tier1_official_primary"
    version_scope: "0.18.0"
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official lmdeploy requirements file lists transformers >= 4.56.0, != 5.0.*, != 5.1.*, != 5.2.*, != 5.3.*, != 5.4.*, != 5.5.0, !=5.7.*, !=5.8.*, !=5.9.* as a dependency."
    source_url: "https://raw.githubusercontent.com/InternLM/lmdeploy/v0.18.0/requirements/common.txt"
    source_tier: "tier1_official_primary"
    version_scope: "0.18.0"
    observed_at: "2026-12-15"
  - id: "ev-019"
    claim: "Official lmdeploy requirements file lists uvicorn as a dependency."
    source_url: "https://raw.githubusercontent.com/InternLM/lmdeploy/v0.18.0/requirements/common.txt"
    source_tier: "tier1_official_primary"
    version_scope: "0.18.0"
    observed_at: "2026-12-15"
  - id: "ev-020"
    claim: "Official lmdeploy requirements file lists accelerate>=0.29.3 as a dependency."
    source_url: "https://raw.githubusercontent.com/InternLM/lmdeploy/v0.18.0/requirements/runtime_cuda.txt"
    source_tier: "tier1_official_primary"
    version_scope: "0.18.0"
    observed_at: "2026-12-15"
  - id: "ev-021"
    claim: "Official lmdeploy requirements file lists aiohttp as a dependency."
    source_url: "https://raw.githubusercontent.com/InternLM/lmdeploy/v0.18.0/requirements/runtime_cuda.txt"
    source_tier: "tier1_official_primary"
    version_scope: "0.18.0"
    observed_at: "2026-12-15"
  - id: "ev-022"
    claim: "Official lmdeploy requirements file lists peft<=0.14.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/InternLM/lmdeploy/v0.18.0/requirements/runtime_cuda.txt"
    source_tier: "tier1_official_primary"
    version_scope: "0.18.0"
    observed_at: "2026-12-15"
  - id: "ev-023"
    claim: "Official lmdeploy requirements file lists prometheus_client as a dependency."
    source_url: "https://raw.githubusercontent.com/InternLM/lmdeploy/v0.18.0/requirements/runtime_cuda.txt"
    source_tier: "tier1_official_primary"
    version_scope: "0.18.0"
    observed_at: "2026-12-15"
  - id: "ev-024"
    claim: "Official lmdeploy requirements file lists torch<=2.12.1,>=2.0.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/InternLM/lmdeploy/v0.18.0/requirements/runtime_cuda.txt"
    source_tier: "tier1_official_primary"
    version_scope: "0.18.0"
    observed_at: "2026-12-15"
  - id: "ev-025"
    claim: "Official lmdeploy requirements file lists setuptools as a dependency."
    source_url: "https://raw.githubusercontent.com/InternLM/lmdeploy/v0.18.0/requirements/build.txt"
    source_tier: "tier1_official_primary"
    version_scope: "0.18.0"
    observed_at: "2026-12-15"
  - id: "ev-026"
    claim: "Official lmdeploy requirements file lists datasets as a dependency."
    source_url: "https://raw.githubusercontent.com/InternLM/lmdeploy/v0.18.0/requirements/lite.txt"
    source_tier: "tier1_official_primary"
    version_scope: "0.18.0"
    observed_at: "2026-12-15"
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
