---
schema_version: "2.0.0"
id: "tech:ollama"
record_revision: 1
kind: "developer_tool"
name: "Ollama"
aliases: ["ollama-cli"]
summary: "Local open-weight LLM runner and HTTP inference server packaging model downloads, quantization management, and OpenAI-compatible APIs."
primary_category: "ai-ml"
subcategory: "inference-engines"
tags: ["open-source", "local-inference", "local-first", "cli-first", "api-first", "self-hosted"]
maintainer:
  name: "Ollama Inc."
  type: "company"
  url: "https://ollama.com"
external_ids:
  github_repo: "ollama/ollama"
links:
  official_site: "https://ollama.com"
  documentation: "https://github.com/ollama/ollama/tree/main/docs"
  repository: "https://github.com/ollama/ollama"
  changelog: "https://github.com/ollama/ollama/releases"
  security_advisories: "https://github.com/ollama/ollama/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed local runtime; free to run on personal or self-hosted hardware."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["Go", "C++"]
software_status:
  state: "active"
  replaced_by: null
  note: "Frequent release cadence supporting Apple Silicon, CUDA, and ROCm acceleration."
verification:
  status: "verified"
  last_verified_at: "2026-12-01"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "0.40.19"
  lts: null
  tracked_majors: []
fit:
  use_when:
    - statement: "You want zero-friction local execution of open-weight models on developer laptops or single-GPU workstations."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need high-concurrency multi-GPU continuous-batching production inference throughput (evaluate vLLM or SGLang)."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Prioritizes developer ergonomics over high-concurrency multi-tenant serving throughput."
      evidence_ids: ["ev-002"]
relationships: []
security:
  execution_model: "network_service"
  osv_ecosystem: "Go"
  openssf_scorecard: null
  permissions_required: ["gpu_access", "local_http_port_11434"]
  trust_notes: "Bind strictly to 127.0.0.1 unless behind an authenticated reverse proxy; port 11434 ships without auth by default."
evidence:
  - id: "ev-001"
    claim: "GitHub release v0.40.19 published 2026-11-26 under MIT license."
    source_url: "https://github.com/ollama/ollama/releases/tag/v0.40.19"
    source_tier: "tier1_official_primary"
    version_scope: "0.40.19"
    observed_at: "2026-12-01"
  - id: "ev-002"
    claim: "Official Ollama repository documents local model pulls, Modelfiles, and localhost REST/OpenAI-compatible API."
    source_url: "https://github.com/ollama/ollama"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-01"
unknowns:
  - "Exact model weight licenses vary per downloaded model family and are separate from Ollama's MIT runtime license."
spec:
  interface: "daemon"
  install_methods: ["installer", "homebrew", "docker", "curl"]
  primary_workflows: ["local_llm_inference", "embeddings", "offline_testing"]
  config_files: ["Modelfile"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# Ollama

## Overview
Ollama is an MIT-licensed local model runner and HTTP daemon that simplifies pulling, quantizing, and running open-weight language and embedding models on macOS, Linux, and Windows.

## When to use
- Local offline coding assistance, private RAG prototyping, and laptop experimentation without external API keys.

## When to avoid
- Production multi-user GPU clusters needing continuous batching and tensor parallelism (evaluate vLLM or SGLang).

## Installation and setup
```bash
curl -fsSL https://ollama.com/install.sh | sh
```

## Configuration and usage
```bash
ollama pull qwen2.5-coder
ollama run qwen2.5-coder
```

## Limitations and trade-offs
- Individual model licenses (Llama, Qwen, Mistral) are separate from Ollama's MIT runtime license.

## Security and trust
- Never expose `0.0.0.0:11434` directly to the internet without an authenticating proxy.

## Version notes
- `v0.40.19` released 2026-11-26.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v0.40.19` & MIT license | GitHub release | 2026-12-01 |
| `ev-002` | Local runner & API docs | Ollama GitHub | 2026-12-01 |

**Unknowns:** Third-party model weights carry their own upstream licenses.
