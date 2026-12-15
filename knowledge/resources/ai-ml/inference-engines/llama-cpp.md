---
schema_version: "2.0.0"
id: "tech:llama-cpp"
record_revision: 2
kind: "runtime_toolchain"
name: "llama.cpp"
aliases: ["llama-cpp", "llama.cpp"]
summary: "llama.cpp is a lightweight C/C++ LLM inference engine running GGUF-quantized models locally on CPU, Apple Silicon, and GPUs via multiple backends."
primary_category: "ai-ml"
subcategory: "inference-engines"
tags: ["open-source", "systems-programming", "local-inference", "quantization"]
maintainer:
  name: "llama.cpp Contributors (ggml-org)"
  type: "community"
  url: "https://github.com/ggml-org/llama.cpp"
external_ids:
  github_repo: "ggml-org/llama.cpp"
  purl: "pkg:github/ggml-org/llama.cpp"
  context7_id: "/ggml-org/llama.cpp"
links:
  official_site: null
  documentation: https://github.com/ggml-org/llama.cpp/tree/master/docs
  repository: "https://github.com/ggml-org/llama.cpp"
  changelog: "https://github.com/ggml-org/llama.cpp/releases"
  security_advisories: "https://github.com/ggml-org/llama.cpp/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source inference engine; you supply models and compute. Individual model weights carry their own licenses."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["C++", "C"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained with very frequent commits and release tags; v1.1.1 verified on 2026-12-11."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "1.1.1"
  lts: null
  tracked_majors:
    - major: "1"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You run LLMs locally or on edge hardware with GGUF-quantized weights on CPU, Apple Silicon, or a single GPU."
      evidence_ids: ["ev-002"]
    - statement: "You need a small embeddable C/C++ inference core or an OpenAI-compatible local server (llama-server) for development and internal tools."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You serve many concurrent users on datacenter GPUs and need continuous batching and high-throughput scheduling (use vLLM-class engines)."
      evidence_ids: ["ev-002"]
    - statement: "Your models are only available in formats other than GGUF and cannot be converted/quantized."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "GGUF quantization makes large models runnable on modest hardware, at the cost of quantization quality loss and per-device backend tuning (Metal, CUDA, Vulkan, CPU)."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:vllm"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both serve LLMs; llama.cpp optimizes single-user local/edge GGUF inference, vLLM optimizes multi-tenant datacenter GPU throughput."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:ollama"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both run models locally; Ollama packages the experience as a daemon/CLI service, llama.cpp is the low-level engine and library underneath such tools."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:huggingface"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "llama.cpp loads GGUF model files published on Hugging Face Hub."
    status: "verified"
    evidence_ids: ["ev-004"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["workspace_read_write", "local_network_bind", "gpu_access"]
  trust_notes: "Only load GGUF models from trusted sources; model files are native-code-adjacent inputs to parsers. Bind llama-server to localhost unless fronted by authenticated services."
evidence:
  - id: "ev-001"
    claim: "llama.cpp v1.1.1 is published by ggml-org on GitHub under the MIT License."
    source_url: "https://github.com/ggml-org/llama.cpp/releases/tag/v1.1.1"
    source_tier: "tier1_official_primary"
    version_scope: "1.1.1"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "The official llama.cpp repository describes LLM inference in C/C++ with GGUF models, multiple hardware backends, and CLI/server tools."
    source_url: "https://github.com/ggml-org/llama.cpp"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official llama.cpp documentation directory covers build, server, and GGUF model tooling."
    source_url: "https://github.com/ggml-org/llama.cpp/tree/master/docs"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official Hugging Face Hub documentation describes the GGUF model format used by llama.cpp."
    source_url: "https://huggingface.co/docs/hub/gguf"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Historical llama.cpp build-number tags (b####) and the current semver release tags coexist in the repo history; pin an explicit tag rather than a floating branch."
spec:
  role: "runtime"
  target_languages:
    - "C++"
    - "C"
    - "OpenAI-compatible HTTP API (llama-server)"
  install_methods:
    - "build from source with CMake"
    - "prebuilt binaries from GitHub releases"
    - "package manager / container image where available"
  lockfile_formats: []
  supported_specs:
    - "GGUF model format"
    - "llama-server HTTP API"
    - "quantized inference backends (CPU, Metal, CUDA, Vulkan)"
  native_targets:
    - "linux-x64"
    - "linux-arm64"
    - "darwin-arm64"
    - "win32-x64"
---

# llama.cpp

## Overview
llama.cpp is an MIT-licensed C/C++ inference engine for large language models, best known for running GGUF-quantized models locally on CPUs, Apple Silicon, and GPUs. It ships command-line tools (`llama-cli`, `llama-bench`), an embeddable library, and `llama-server`, an OpenAI-compatible HTTP server. Its design goal is maximum portability and efficiency per device rather than datacenter multi-tenant throughput.

## When to use
- Local and edge inference: developer laptops, offline apps, single-user chat/coding assistants.
- Embedding a small C/C++ inference core, or prototyping against a local OpenAI-compatible endpoint.

## When to avoid
- High-concurrency production serving on GPU clusters; use vLLM or a hosted provider instead.
- Models you cannot obtain or convert to GGUF.

## Installation and setup
Build the verified release from source:

```bash
git clone https://github.com/ggml-org/llama.cpp
cd llama.cpp
git checkout v1.1.1
cmake -B build -DCMAKE_BUILD_TYPE=Release
cmake --build build -j
```

Add backend flags for your hardware at configure time (for example `-DGGML_METAL=ON` on Apple Silicon or `-DGGML_CUDA=ON` for NVIDIA GPUs; see the build docs for the v1.1.1 tag).

## Configuration and usage
Run a model interactively or as a server:

```bash
./build/bin/llama-cli -m models/your-model.Q4_K_M.gguf -p "Summarize: " -n 256
./build/bin/llama-server -m models/your-model.Q4_K_M.gguf --host 127.0.0.1 --port 8080
```

```bash
curl http://127.0.0.1:8080/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{"model":"your-model","messages":[{"role":"user","content":"Hello"}]}'
```

Model filenames are placeholders: use a GGUF file whose own license permits your use.

## Limitations and trade-offs
- Quantization reduces memory footprint and increases speed but can measurably change output quality; validate quantized variants on your evals.
- Throughput features (continuous batching, paged attention, speculative decoding depth) trail datacenter engines tuned for many concurrent requests.
- Backend support and performance flags churn quickly between tags; pin a tag and re-benchmark after upgrades.

## Security and trust
- Download GGUF models only from trusted publishers and verify hashes; parsers for model files are part of your attack surface.
- `llama-server` has no inherent multi-user auth boundary: bind to localhost or put it behind an authenticated gateway, and never expose it directly to untrusted networks.

## Version notes
- `v1.1.1` is the latest verified stable GitHub release as of 2026-12-11 (2026-12-04).
- Pin an explicit release tag: llama.cpp's main branch moves extremely fast and historical tags used build numbers.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v1.1.1` and `MIT` license | GitHub release | 2026-12-11 |
| `ev-002` | C/C++ GGUF inference with CLI and server tools | github.com/ggml-org/llama.cpp | 2026-12-11 |

**Unknowns:** Per-tag backend flag names and defaults evolve; confirm them in the pinned tag's build documentation.
