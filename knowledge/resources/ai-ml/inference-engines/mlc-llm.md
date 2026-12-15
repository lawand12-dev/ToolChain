---
schema_version: "2.0.0"
id: "tech:mlc-llm"
record_revision: 2
kind: "library"
name: "MLC LLM"
aliases: ["MLC"]
summary: "Apache-2.0 universal LLM inference engine compiling models via TVM to run fast across GPU, CPU, and mobile backends."
primary_category: "ai-ml"
subcategory: "inference-engines"
tags: ["open-source", "gpu-inference", "local-inference", "python", "llm"]
maintainer:
  name: "MLC Team"
  type: "community"
  url: "https://github.com/mlc-ai"
external_ids:
  github_repo: "mlc-ai/mlc-llm"
  pypi_package: "mlc-llm"
  purl: "pkg:pypi/mlc-llm"
links:
  official_site: "https://llm.mlc.ai"
  documentation: "https://llm.mlc.ai/docs"
  repository: "https://github.com/mlc-ai/mlc-llm"
  changelog: "https://github.com/mlc-ai/mlc-llm/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source engine free to self-host; your GPU/mobile infrastructure is separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "ios", "android", "cloud"]
languages: ["Python", "C++"]
software_status:
  state: "active"
  replaced_by: null
  note: "TVM-compiled universal inference runtime (MLC chat, REST server, mobile runtimes); pin model + runtime builds together."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.20.0"
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - {"statement": "You want one inference engine compiling LLMs to many backends including phones and browsers-adjacent runtimes.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need a pip-installable local chat/REST runtime with prebuilt quantized models.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need multi-GPU datacenter serving throughput; vLLM/SGLang are built for that cluster path.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want the simplest CPU-first GGUF workflow; llama.cpp/Ollama are narrower and faster to adopt.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Backend universality via TVM compilation trades against build complexity and per-backend tuning surface.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:vllm", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Datacenter GPU serving alternative to this universal compiled runtime.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:llama-cpp", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "GGUF CPU/GPU local inference alternative with a different backend strategy.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {target_id: "tech:sglang", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "Both serve large language models, with MLC LLM compiling models through TVM across backends and SGLang providing a high-throughput serving framework.", status: "conditional", evidence_ids: ["ev-001", "ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_read", "network_outbound"]
  trust_notes: "Use prebuilt models from pinned revisions, verify hashes, and treat native/runtime builds as privileged code pinned per environment."
evidence:
  - {"id": "ev-001", "claim": "The mlc-ai/mlc-llm repository is Apache-2.0 licensed and presents MLC LLM as a universal LLM inference engine.", "source_url": "https://github.com/mlc-ai/mlc-llm", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "MLC LLM documentation covers compiling/running models with its Python API and serve commands.", "source_url": "https://llm.mlc.ai/docs", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 0.20.0 confirmed via Highest stable v-prefixed tag (v0.20.0) in official mlc-ai/mlc-llm repo; no GitHub Releases and PyPI mlc-llm returns no version. v0.26.dev0 dev tag excluded. (accessed 2026-12-12).", "source_url": "https://github.com/mlc-ai/mlc-llm/tree/v0.20.0", "source_tier": "tier1_official_primary", "version_scope": "0.20.0", "observed_at": "2026-12-12"}
unknowns:
  - "Supported models, backends, and quantization formats vary by release; pin mlc-llm, model revision, and backend build together."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "mlc-llm"
  install_command: "pip install mlc-llm"
  module_formats: ["python", "wheel", "native"]
  runtime_requirements: "Python with a matching GPU/mobile backend build; pin CUDA/driver and model revision per deployment"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# MLC LLM

## Overview
MLC LLM is a universal LLM inference engine that compiles models with TVM into optimized runtimes for many backends — Nvidia/AMD GPUs, Apple silicon, CPUs, phones, and web-adjacent targets. It ships a Python API, a chat CLI, and an OpenAI-compatible REST server over prebuilt quantized models, trading datacenter-serving specialization for deploy-anywhere reach.

## When to use
- You want one inference engine compiling LLMs to many backends including phones and browsers-adjacent runtimes.
- You need a pip-installable local chat/REST runtime with prebuilt quantized models.

## When to avoid
- You need multi-GPU datacenter serving throughput; vLLM/SGLang are built for that cluster path.
- You want the simplest CPU-first GGUF workflow; llama.cpp/Ollama are narrower and faster to adopt.

## Installation and setup
Install the PyPI wheel for your platform/backend:
```bash
pip install mlc-llm
```

## Configuration and usage
Chat with a prebuilt model through the bundled CLI (pin the model id/revision):
```bash
mlc_llm chat <pinned-model-id> --device cuda
```

## Limitations and trade-offs
- TVM compilation adds build/backend complexity; performance tuning differs per target device.
- Prebuilt catalogue lags the newest open releases; custom compilation is a build project, not a download.

## Security and trust
- Load only models from pinned official revisions and verify hashes before compiling/running them.
- Treat GPU/mobile runtime binaries as privileged code; pin mlc-llm and backend builds per environment.

## Version notes
- Releases are versioned on GitHub/PyPI; pin mlc-llm with the model revision and backend build as one set.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MLC LLM repository | https://github.com/mlc-ai/mlc-llm | 2026-12-11 |
| `ev-002` | MLC LLM documentation | https://llm.mlc.ai/docs | 2026-12-11 |

**Unknowns:** Supported models, backends, and quantization formats vary by release; pin mlc-llm, model revision, and backend build together. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
