---
schema_version: "2.0.0"
id: "tech:fastchat"
record_revision: 1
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
  documentation: null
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
  last_verified_at: '2026-12-12'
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
  - {"id":"ev-003","claim":"PyPI registry confirms fschat latest stable version 0.2.36 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/fschat/json","source_tier":"tier2_registry_advisory","version_scope":"0.2.36","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:fastchat: versions.tracked_majors (source: https://pypi.org/pypi/fschat/json).'
    source_url: https://pypi.org/pypi/fschat/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:aiohttp for tech:fastchat: PyPI requires_dist of fschat@0.2.36: aiohttp (source: https://pypi.org/pypi/fschat/json).'
    source_url: https://pypi.org/pypi/fschat/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:fastapi for tech:fastchat: PyPI requires_dist of fschat@0.2.36: fastapi (source: https://pypi.org/pypi/fschat/json).'
    source_url: https://pypi.org/pypi/fschat/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:httpx for tech:fastchat: PyPI requires_dist of fschat@0.2.36: httpx (source: https://pypi.org/pypi/fschat/json).'
    source_url: https://pypi.org/pypi/fschat/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:fastchat: PyPI requires_dist of fschat@0.2.36: numpy (source: https://pypi.org/pypi/fschat/json).'
    source_url: https://pypi.org/pypi/fschat/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:prompt-toolkit for tech:fastchat: PyPI requires_dist of fschat@0.2.36: prompt-toolkit >=3.0.0 (source: https://pypi.org/pypi/fschat/json).'
    source_url: https://pypi.org/pypi/fschat/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:pydantic for tech:fastchat: PyPI requires_dist of fschat@0.2.36: pydantic (source: https://pypi.org/pypi/fschat/json).'
    source_url: https://pypi.org/pypi/fschat/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:requests for tech:fastchat: PyPI requires_dist of fschat@0.2.36: requests (source: https://pypi.org/pypi/fschat/json).'
    source_url: https://pypi.org/pypi/fschat/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:rich for tech:fastchat: PyPI requires_dist of fschat@0.2.36: rich >=10.0.0 (source: https://pypi.org/pypi/fschat/json).'
    source_url: https://pypi.org/pypi/fschat/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:tiktoken for tech:fastchat: PyPI requires_dist of fschat@0.2.36: tiktoken (source: https://pypi.org/pypi/fschat/json).'
    source_url: https://pypi.org/pypi/fschat/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:uvicorn for tech:fastchat: PyPI requires_dist of fschat@0.2.36: uvicorn (source: https://pypi.org/pypi/fschat/json).'
    source_url: https://pypi.org/pypi/fschat/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:openai-api for tech:fastchat: PyPI requires_dist of fschat@0.2.36: openai <1 ; extra == ''llm_judge'' (source: https://pypi.org/pypi/fschat/json).'
    source_url: https://pypi.org/pypi/fschat/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:anthropic-api for tech:fastchat: PyPI requires_dist of fschat@0.2.36: anthropic >=0.3 ; extra == ''llm_judge'' (source: https://pypi.org/pypi/fschat/json).'
    source_url: https://pypi.org/pypi/fschat/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:ray for tech:fastchat: PyPI requires_dist of fschat@0.2.36: ray ; extra == ''llm_judge'' (source: https://pypi.org/pypi/fschat/json).'
    source_url: https://pypi.org/pypi/fschat/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:accelerate for tech:fastchat: PyPI requires_dist of fschat@0.2.36: accelerate >=0.21 ; extra == ''model_worker'' (source: https://pypi.org/pypi/fschat/json).'
    source_url: https://pypi.org/pypi/fschat/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:peft for tech:fastchat: PyPI requires_dist of fschat@0.2.36: peft ; extra == ''model_worker'' (source: https://pypi.org/pypi/fschat/json).'
    source_url: https://pypi.org/pypi/fschat/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: relationship requires tech:pytorch for tech:fastchat: PyPI requires_dist of fschat@0.2.36: torch ; extra == ''model_worker'' (source: https://pypi.org/pypi/fschat/json).'
    source_url: https://pypi.org/pypi/fschat/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: 'Staging draft evidence: relationship requires tech:transformers for tech:fastchat: PyPI requires_dist of fschat@0.2.36: transformers >=4.31.0 ; extra == ''model_worker'' (source: https://pypi.org/pypi/fschat/json).'
    source_url: https://pypi.org/pypi/fschat/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-022
    claim: 'Staging draft evidence: relationship requires tech:protobuf for tech:fastchat: PyPI requires_dist of fschat@0.2.36: protobuf ; extra == ''model_worker'' (source: https://pypi.org/pypi/fschat/json).'
    source_url: https://pypi.org/pypi/fschat/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-023
    claim: 'Staging draft evidence: relationship requires tech:flash-attention for tech:fastchat: PyPI requires_dist of fschat@0.2.36: flash-attn >=2.0 ; extra == ''train'' (source: https://pypi.org/pypi/fschat/json).'
    source_url: https://pypi.org/pypi/fschat/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-024
    claim: 'Staging draft evidence: relationship requires tech:gradio for tech:fastchat: PyPI requires_dist of fschat@0.2.36: gradio >=4.10 ; extra == ''webui'' (source: https://pypi.org/pypi/fschat/json).'
    source_url: https://pypi.org/pypi/fschat/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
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
