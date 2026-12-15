---
schema_version: "2.0.0"
id: "tech:fastchat"
record_revision: 2
kind: "library"
name: "FastChat"
aliases: ["LMSYS FastChat", "fschat"]
summary: "Apache-2.0 LMSYS framework for training, serving, and evaluating LLMs with OpenAI-compatible APIs and distributed model workers."
primary_category: "ai-ml"
subcategory: "inference-engines"
tags: ["open-source", "python", "llm", "gpu-inference", "self-hosted", "fine-tuning"]
maintainer:
  name: "LMSYS Org"
  type: "community"
  url: "https://github.com/lm-sys"
external_ids:
  github_repo: "lm-sys/FastChat"
  pypi_package: "fschat"
  purl: "pkg:pypi/fschat"
links:
  official_site: null
  documentation: "https://github.com/lm-sys/FastChat/blob/HEAD/README.md"
  repository: "https://github.com/lm-sys/FastChat"
  changelog: "https://github.com/lm-sys/FastChat/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source framework free to self-host; GPU infrastructure and model licences are separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "FastChat is in maintenance mode; new serving deployments should evaluate vLLM/SGLang and current upstream activity first."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.2.36"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2023-03-31"
fit:
  use_when:
    - {"statement": "You need an existing FastChat deployment maintained, or its training/evaluation/chat-arena tooling beyond a plain inference server.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want distributed model workers behind an OpenAI-compatible API from one Python framework.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You are starting a new production inference deployment; vLLM/SGLang are the actively developed serving paths.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need single-file local GGUF inference on a laptop; Ollama/llama.cpp are narrower fits.", "evidence_ids": ["ev-002"]}
  tradeoffs:
    - {"statement": "All-in-one training+serving+eval tooling trades against maintenance-mode upstream and framework-version coupling.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:vllm", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Actively developed high-throughput serving alternative to FastChat model workers.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:sglang", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Modern serving-runtime alternative for new OpenAI-compatible deployments.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: tech:aiohttp
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:fastapi
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:httpx
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:prompt-toolkit
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:rich
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:tiktoken
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:uvicorn
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:openai-api
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:anthropic-api
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:ray
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:accelerate
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:peft
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:pytorch
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:transformers
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:protobuf
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:flash-attention
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:gradio
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
security:
  execution_model: "network_service"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_read_write", "network_socket"]
  trust_notes: "Bind controller/worker/API-server ports to trusted networks only, pin fschat with torch and model revision, and treat API keys as your own auth layer."
evidence:
  - {"id": "ev-001", "claim": "The lm-sys/FastChat repository is Apache-2.0 licensed and presents FastChat for training, serving, and evaluating LLMs.", "source_url": "https://github.com/lm-sys/FastChat", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The FastChat README documents launching OpenAI-compatible API servers, model workers, and training/evaluation workflows.", "source_url": "https://github.com/lm-sys/FastChat#readme", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official lm-sys/FastChat release v0.2.36 confirms FastChat latest stable version 0.2.36.", source_url: "https://github.com/lm-sys/FastChat/releases/tag/v0.2.36", source_tier: "tier1_official_primary", version_scope: "0.2.36", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official lm-sys/FastChat releases page publishes the 0.x release history used for tracked majors of FastChat."
    source_url: "https://github.com/lm-sys/FastChat/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official pyproject.toml manifest in the lm-sys/FastChat repository lists aiohttp as a FastChat dependency."
    source_url: "https://github.com/lm-sys/FastChat/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official pyproject.toml manifest in the lm-sys/FastChat repository lists fastapi as a FastChat dependency."
    source_url: "https://github.com/lm-sys/FastChat/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official pyproject.toml manifest in the lm-sys/FastChat repository lists httpx as a FastChat dependency."
    source_url: "https://github.com/lm-sys/FastChat/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official pyproject.toml manifest in the lm-sys/FastChat repository lists numpy as a FastChat dependency."
    source_url: "https://github.com/lm-sys/FastChat/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official pyproject.toml manifest in the lm-sys/FastChat repository lists prompt-toolkit as a FastChat dependency."
    source_url: "https://github.com/lm-sys/FastChat/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official pyproject.toml manifest in the lm-sys/FastChat repository lists pydantic as a FastChat dependency."
    source_url: "https://github.com/lm-sys/FastChat/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official pyproject.toml manifest in the lm-sys/FastChat repository lists requests as a FastChat dependency."
    source_url: "https://github.com/lm-sys/FastChat/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official pyproject.toml manifest in the lm-sys/FastChat repository lists rich as a FastChat dependency."
    source_url: "https://github.com/lm-sys/FastChat/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official pyproject.toml manifest in the lm-sys/FastChat repository lists tiktoken as a FastChat dependency."
    source_url: "https://github.com/lm-sys/FastChat/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official pyproject.toml manifest in the lm-sys/FastChat repository lists uvicorn as a FastChat dependency."
    source_url: "https://github.com/lm-sys/FastChat/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official pyproject.toml manifest in the lm-sys/FastChat repository lists openai as a FastChat dependency."
    source_url: "https://github.com/lm-sys/FastChat/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official pyproject.toml manifest in the lm-sys/FastChat repository lists anthropic as a FastChat dependency."
    source_url: "https://github.com/lm-sys/FastChat/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official pyproject.toml manifest in the lm-sys/FastChat repository lists ray as a FastChat dependency."
    source_url: "https://github.com/lm-sys/FastChat/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official pyproject.toml manifest in the lm-sys/FastChat repository lists accelerate as a FastChat dependency."
    source_url: "https://github.com/lm-sys/FastChat/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-019"
    claim: "Official pyproject.toml manifest in the lm-sys/FastChat repository lists peft as a FastChat dependency."
    source_url: "https://github.com/lm-sys/FastChat/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-020"
    claim: "Official pyproject.toml manifest in the lm-sys/FastChat repository lists torch as a FastChat dependency."
    source_url: "https://github.com/lm-sys/FastChat/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-021"
    claim: "Official pyproject.toml manifest in the lm-sys/FastChat repository lists transformers as a FastChat dependency."
    source_url: "https://github.com/lm-sys/FastChat/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-022"
    claim: "Official pyproject.toml manifest in the lm-sys/FastChat repository lists protobuf as a FastChat dependency."
    source_url: "https://github.com/lm-sys/FastChat/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-023"
    claim: "Official pyproject.toml manifest in the lm-sys/FastChat repository lists flash-attn as a FastChat dependency."
    source_url: "https://github.com/lm-sys/FastChat/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-024"
    claim: "Official pyproject.toml manifest in the lm-sys/FastChat repository lists gradio as a FastChat dependency."
    source_url: "https://github.com/lm-sys/FastChat/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Upstream maintenance status and supported model/torch combinations change over time; confirm activity and pin fschat with your exact model revision."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "fschat"
  install_command: "pip install fschat"
  module_formats: ["python", "wheel"]
  runtime_requirements: "Python with PyTorch/CUDA matched to your model backend build; pin torch, transformers, and model revision together"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# FastChat

## Overview
FastChat (package `fschat`) is the LMSYS framework for working with LLMs end to end: fine-tune model weights, run distributed model workers behind a controller, expose an OpenAI-compatible API server, and evaluate/compare models. It powered early LLM serving experiments and chatbot-arena infrastructure, but upstream development is now in maintenance, so new deployments usually choose vLLM or SGLang.

## When to use
- You need an existing FastChat deployment maintained, or its training/evaluation/chat-arena tooling beyond a plain inference server.
- You want distributed model workers behind an OpenAI-compatible API from one Python framework.

## When to avoid
- You are starting a new production inference deployment; vLLM/SGLang are the actively developed serving paths.
- You need single-file local GGUF inference on a laptop; Ollama/llama.cpp are narrower fits.

## Installation and setup
Install the PyPI package matched to your PyTorch/CUDA build:
```bash
pip install fschat
```

## Configuration and usage
Serve one pinned model through the OpenAI-compatible API server (controller/workers managed by the launcher):
```bash
python -m fastchat.serve.openai_api_server --model-path <pinned-model-path> --host 127.0.0.1 --port 8000
```

## Limitations and trade-offs
- Maintenance-mode upstream: new models, backends, and security fixes may land late or not at all; check recent releases first.
- The framework couples controller, workers, and training code versions, so upgrades are rarely drop-in across the whole stack.

## Security and trust
- FastChat servers have no production multi-tenant auth by default; bind to localhost/private networks and front with your own gateway.
- Pin fschat, torch, transformers, and model revision as one tested set, and load only safetensors checkpoints.

## Version notes
- Releases are versioned on GitHub/PyPI (`fschat`); pin the full serving stack and re-test chat templates per model.
- Treat new-feature expectations cautiously given maintenance status; prefer vLLM/SGLang for greenfield serving.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | FastChat repository | https://github.com/lm-sys/FastChat | 2026-12-11 |
| `ev-002` | FastChat README | https://github.com/lm-sys/FastChat#readme | 2026-12-11 |

**Unknowns:** Upstream maintenance status and supported model/torch combinations change over time; confirm activity and pin fschat with your exact model revision. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
