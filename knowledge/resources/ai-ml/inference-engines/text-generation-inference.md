---
schema_version: "2.0.0"
id: "tech:text-generation-inference"
record_revision: 1
kind: "library"
name: "Text Generation Inference (TGI)"
aliases: ["TGI", "text-generation-inference"]
summary: "Hugging Face production inference server for open-weight LLMs with continuous batching, quantization support, and OpenAI-compatible chat APIs via Docker."
primary_category: "ai-ml"
subcategory: "inference-engines"
tags: ["open-source", "self-hosted", "gpu-inference", "llm-api", "api-first", "rust"]
maintainer:
  name: "Hugging Face"
  type: "company"
  url: "https://huggingface.co"
external_ids:
  github_repo: "huggingface/text-generation-inference"
links:
  official_site: "https://huggingface.co/docs/text-generation-inference"
  documentation: "https://huggingface.co/docs/text-generation-inference/index"
  repository: "https://github.com/huggingface/text-generation-inference"
  changelog: "https://github.com/huggingface/text-generation-inference/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 server free to self-host; GPU infrastructure and model-weight licences are separate costs."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "cloud"]
languages: ["Rust", "Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Docker-first deployment (GPU images) with continuous batching and OpenAI-compatible endpoints."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.3.7"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2023-02-03'
    - major: '1'
      status: eol
      released_at: '2023-07-28'
    - major: '2'
      status: eol
      released_at: '2024-04-12'
    - major: '3'
      status: current
      released_at: '2024-12-09'
fit:
  use_when:
    - {"statement": "You want a production-ready Hugging Face-native server for an open-weight LLM with batching and quantization options.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You prefer a containerised inference server with Messages/Chat APIs over writing serving code.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You only need laptop-scale local chat, where Ollama or llama.cpp has far less operational overhead.", "evidence_ids": ["ev-001"]}
    - {"statement": "Your model or quantisation format is unsupported by TGI and better served by vLLM or SGLang.", "evidence_ids": ["ev-001"]}
  tradeoffs:
    - {"statement": "Turnkey HF ecosystem integration and Docker images trade against heavier GPU/container operations than local runners.", "evidence_ids": ["ev-001"]}
relationships:
  - {"target_id": "tech:vllm", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both serve open-weight LLMs in production; TGI is Hugging Face-native, vLLM emphasises PagedAttention throughput.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:sglang", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Alternative production serving engines; choose by model support, latency, and structured-generation needs.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:transformers", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "TGI serves Transformers-ecosystem checkpoints from the Hugging Face Hub.", "status": "conditional", "evidence_ids": ["ev-001"]}
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "network_socket", "model_weight_storage"]
  trust_notes: "Expose TGI only behind an authenticated gateway or localhost binding; pin image digests and model revisions and do not enable unreviewed remote code."
evidence:
  - {"id": "ev-001", "claim": "TGI repository is Apache-2.0 licensed and distributes production inference as Docker images for GPU serving.", "source_url": "https://github.com/huggingface/text-generation-inference", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Hugging Face TGI documentation describes continuous batching, quantization, and OpenAI-compatible serving endpoints.", "source_url": "https://huggingface.co/docs/text-generation-inference/index", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms huggingface/text-generation-inference latest stable version 3.3.7 (accessed 2026-12-12).","source_url":"https://github.com/huggingface/text-generation-inference/releases/tag/v3.3.7","source_tier":"tier2_registry_advisory","version_scope":"3.3.7","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:text-generation-inference: versions.tracked_majors (source: https://github.com/huggingface/text-generation-inference/releases).'
    source_url: https://github.com/huggingface/text-generation-inference/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://github.com/huggingface/text-generation-inference). GitHub repo archived (archived_at absent)'
    source_url: https://github.com/huggingface/text-generation-inference
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Supported models, quantisation formats, and hardware backends change per release; check the release notes for your model."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "Docker"
  package_name: "huggingface/text-generation-inference"
  install_command: "docker run --gpus all -p 8080:80 huggingface/text-generation-inference:latest --model-id <model-id>"
  module_formats: ["docker-image"]
  runtime_requirements: "Linux with NVIDIA GPU recommended; exact image tag must match your driver/CUDA stack"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# Text Generation Inference (TGI)

## Overview
Text Generation Inference (TGI) is Hugging Face's production server for serving open-weight language models. It packages batching, KV-cache management, and quantization-aware serving behind HTTP APIs (including OpenAI-compatible chat completions), distributed primarily as GPU Docker images.

## When to use
- Production serving of Hugging Face-ecosystem open-weight models with managed batching.
- Teams that want a containerised inference server with an HTTP API rather than custom serving code.

## When to avoid
- Desktop/local prototyping where Ollama or llama.cpp is simpler to run.
- Models or features (for example specific tool parsers) that your TGI version does not support.

## Installation and setup
Run the official GPU Docker image and point it at a model id (pin the image tag/digest for production):
```bash
docker run --gpus all -p 8080:80 huggingface/text-generation-inference:latest --model-id <model-id>
```

## Configuration and usage
Call the running server through its OpenAI-compatible chat endpoint:
```bash
curl http://localhost:8080/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{"model":"<model-id>","messages":[{"role":"user","content":"Summarise this deploy log in three bullets."}],"temperature":0.2}' 
```

## Limitations and trade-offs
- GPU container operations (drivers, image tags, model downloads) are the main overhead versus local runners.
- Model and quantization support varies by TGI release; verify support for your exact checkpoint before committing.

## Security and trust
- Bind the server to localhost or a private network and put an authenticating gateway in front for any shared use.
- Pin Docker image digests and model revisions; treat --trust-remote-code style options as code execution.

## Version notes
- Releases are versioned on GitHub; pin an exact TGI image tag compatible with your GPU driver and model at adoption.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | TGI GitHub repository | https://github.com/huggingface/text-generation-inference | 2026-12-11 |
| `ev-002` | TGI documentation | https://huggingface.co/docs/text-generation-inference/index | 2026-12-11 |

**Unknowns:** Supported models, quantisation formats, and hardware backends change per release; check the release notes for your model. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
