---
schema_version: "2.0.0"
id: "tech:xinference"
record_revision: 1
kind: "developer_tool"
name: "Xinference"
aliases: []
summary: "Apache-2.0 platform for serving and managing multiple LLM, embedding, rerank, and multimodal models on your own GPUs."
primary_category: "ai-ml"
subcategory: "inference-engines"
tags: ["open-source", "self-hosted", "gpu-inference", "llm", "python"]
maintainer:
  name: "Xinference Contributors"
  type: "community"
  url: "https://github.com/xinferenceio"
external_ids:
  github_repo: "xinferenceio/xinference"
  pypi_package: "xinference"
  purl: "pkg:pypi/xinference"
links:
  official_site: null
  documentation: null
  repository: "https://github.com/xinferenceio/xinference"
  changelog: "https://github.com/xinferenceio/xinference/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source platform free to self-host; GPU infrastructure is separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Multi-model serving/management layer over engines such as vLLM, SGLang, llama.cpp, and Transformers."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "5.0.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2023-07-07"
    - major: '1'
      status: unknown
      released_at: "2024-11-15"
    - major: '2'
      status: unknown
      released_at: "2026-01-31"
    - major: '3'
      status: unknown
      released_at: "2026-07-18"
    - major: '4'
      status: unknown
      released_at: "2026-10-09"
    - major: '5'
      status: current
      released_at: "2026-12-05"
fit:
  use_when:
    - {"statement": "You want one self-hosted control plane launching many model types on different inference engines.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need OpenAI-compatible serving plus embeddings/reranking/multimodal endpoints managed together.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You serve a single model at maximum throughput; run vLLM/SGLang directly instead.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You only need local laptop chat; Ollama/LM Studio are lighter packaged runtimes.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Multi-model/multi-engine management trades against an extra platform layer and version coupling.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:vllm", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Xinference can launch vLLM as one of its underlying inference engines.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:ollama", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Lightweight local model runtime alternative to this multi-model management platform.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
security:
  execution_model: "network_service"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "network_socket", "filesystem_read_write"]
  trust_notes: "Authenticate the management/API surface before exposing it, pin model revisions, and keep engine builds patched."
evidence:
  - {"id": "ev-001", "claim": "The xinferenceio/xinference repository is Apache-2.0 licensed and presents Xinference for serving multiple models.", "source_url": "https://github.com/xinferenceio/xinference", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The Xinference README documents launching the server and managing models with its CLI/API.", "source_url": "https://github.com/xinferenceio/xinference#readme", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms xinference latest stable version 5.0.0 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/xinference/json","source_tier":"tier2_registry_advisory","version_scope":"5.0.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:xinference: versions.tracked_majors (source: https://pypi.org/pypi/xinference/json).'
    source_url: https://pypi.org/pypi/xinference/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Supported models/engines and engine pairings vary by release; pin xinference with each engine build and model revision."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  interface: "daemon"
  install_methods: ["pip_install"]
  primary_workflows: ["multi-model-serving", "model-management", "openai-compatible-api"]
  config_files: ["xinference launch flags", "model registration configs"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Xinference

## Overview
Xinference is a self-hosted platform for serving and managing many AI models — LLMs, embeddings, rerankers, image and audio models — behind one API, launching each on a suitable underlying engine (vLLM, SGLang, llama.cpp, Transformers, and others). A local daemon plus CLI/API gives teams a small model-serving control plane without Kubernetes.

## When to use
- You want one self-hosted control plane launching many model types on different inference engines.
- You need OpenAI-compatible serving plus embeddings/reranking/multimodal endpoints managed together.

## When to avoid
- You serve a single model at maximum throughput; run vLLM/SGLang directly instead.
- You only need local laptop chat; Ollama/LM Studio are lighter packaged runtimes.

## Installation and setup
Install the PyPI package and launch the local server:
```bash
pip install xinference
xinference-local --host 127.0.0.1 --port 9997
```

## Configuration and usage
Launch a model replica through the CLI (pin the model name for your Xinference version):
```bash
xinference launch --model-name <pinned-model-name>
```

## Limitations and trade-offs
- The management layer couples Xinference releases to each engine build it launches; upgrades need coordinated testing.
- No built-in cluster tenancy/billing layer; production exposure needs your own gateway and auth.

## Security and trust
- Bind the daemon to localhost/VPN and add auth before any shared deployment; model servers are privileged compute.
- Pin xinference, engine builds, and model revisions together; scan/pull only trusted model repositories.

## Version notes
- Releases are versioned on GitHub/PyPI; pin xinference with its engine builds and model revisions as one set.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Xinference repository | https://github.com/xinferenceio/xinference | 2026-12-11 |
| `ev-002` | Xinference README | https://github.com/xinferenceio/xinference#readme | 2026-12-11 |

**Unknowns:** Supported models/engines and engine pairings vary by release; pin xinference with each engine build and model revision. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
