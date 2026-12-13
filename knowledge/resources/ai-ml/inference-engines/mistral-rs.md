---
schema_version: "2.0.0"
id: "tech:mistral-rs"
record_revision: 1
kind: "library"
name: "mistral.rs"
aliases: ["mistralrs"]
summary: "Rust inference engine for running open-weight LLMs locally and as a server, with quantized model support, GPU acceleration, and OpenAI-compatible APIs."
primary_category: "ai-ml"
subcategory: "inference-engines"
tags: ["open-source", "self-hosted", "local-inference", "gpu-inference", "llm-api", "rust"]
maintainer:
  name: "mistral.rs contributors"
  type: "community"
  url: "https://github.com/exo-ml/mistral.rs"
external_ids:
  github_repo: "exo-ml/mistral.rs"
  crates_crate: "mistralrs"
links:
  official_site: null
  documentation: https://docs.rs/mistralrs
  repository: "https://github.com/exo-ml/mistral.rs"
  changelog: "https://github.com/exo-ml/mistral.rs/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed Rust engine free to run locally or self-host; hardware and model-weight licences are separate."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Rust"]
software_status:
  state: "active"
  replaced_by: null
  note: "Rust-native engine (name is historical; it serves many model families, not only Mistral models)."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.8.1"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2026-01-28"
fit:
  use_when:
    - {"statement": "You want a fast Rust-based local/server inference engine with OpenAI-compatible APIs and quantized GGUF-style workflows.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You are embedding LLM inference in a Rust service and want a library plus server binary.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need the highest-throughput multi-GPU datacenter serving that vLLM/SGLang target on Linux clusters.", "evidence_ids": ["ev-001"]}
    - {"statement": "Your model format or hardware backend is unsupported by the current mistral.rs release.", "evidence_ids": ["ev-001"]}
  tradeoffs:
    - {"statement": "Rust efficiency and single-binary usability trade against a smaller production-serving ecosystem than vLLM.", "evidence_ids": ["ev-001"]}
relationships:
  - {"target_id": "tech:llama-cpp", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both run quantized models locally; mistral.rs adds a Rust server/library API surface.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:ollama", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Local model-running alternative with a server API and broader library embedding story.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:mistral", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Serves Mistral-family checkpoints alongside many other open-weight model families.", "status": "conditional", "evidence_ids": ["ev-001"]}
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "network_socket", "filesystem_read"]
  trust_notes: "Bind the server to localhost by default, pin model files by hash/revision, and treat downloaded weights as untrusted code-adjacent artifacts."
evidence:
  - {"id": "ev-001", "claim": "mistral.rs repository is MIT-licensed and describes a Rust LLM inference engine with server and library usage.", "source_url": "https://github.com/exo-ml/mistral.rs", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "mistral.rs releases page lists versioned Rust server releases for local and server deployment.", "source_url": "https://github.com/exo-ml/mistral.rs/releases", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 0.8.1 confirmed via crates.io API: mistralrs crate max_stable_version = 0.8.1. (accessed 2026-12-12).", "source_url": "https://crates.io/api/v1/crates/mistralrs", "source_tier": "tier1_official_primary", "version_scope": "0.8.1", "observed_at": "2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:mistral-rs: links.documentation (source: https://crates.io/api/v1/crates/mistralrs).'
    source_url: https://crates.io/api/v1/crates/mistralrs
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:mistral-rs: versions.tracked_majors (source: https://crates.io/api/v1/crates/mistralrs/versions).'
    source_url: https://crates.io/api/v1/crates/mistralrs/versions
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Supported architectures, quantisation formats, and GPU backends change per release and were not pinned here."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "Cargo"
  package_name: "mistralrs"
  install_command: "cargo install mistralrs"
  module_formats: ["binary", "crate"]
  runtime_requirements: "Rust toolchain for Cargo installs; prebuilt binaries also published per release"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# mistral.rs

## Overview
mistral.rs is a Rust inference engine for open-weight language models, despite its name serving many model families beyond Mistral. It provides a server binary with OpenAI-compatible endpoints and a Rust library, with support for quantized weights and GPU acceleration across desktop and server hardware.

## When to use
- Running quantized open-weight models locally or on a small server through an OpenAI-compatible API.
- Embedding inference in Rust applications via the mistralrs crate/core API.

## When to avoid
- Large multi-node datacenter serving, where vLLM or SGLang ecosystems are deeper.
- Models or features not yet supported by the current mistral.rs release.

## Installation and setup
Install the server from crates.io with Cargo (or download a release binary):
```bash
cargo install mistralrs
```

## Configuration and usage
Start the OpenAI-compatible server for a model file or Hub id, then call it over HTTP:
```bash
# Start the server (replace the model argument with a file path or Hub id you have rights to run):
mistralrs server --model <model-path-or-hf-id> --port 1234

# Then query it like an OpenAI-compatible endpoint:
# curl http://localhost:1234/v1/chat/completions -H "Content-Type: application/json" \
#   -d '{"model":"<model>","messages":[{"role":"user","content":"Hello"}],"max_tokens":64}' 
```

## Limitations and trade-offs
- Model/architecture support lags the largest serving stacks; check the supported-models list for your checkpoint.
- Quantization quality and speed vary by format and hardware; benchmark on target devices.

## Security and trust
- Keep the server bound to localhost or a private network unless you add authentication in front of it.
- Verify model-file hashes/revisions before load; quantized community files are a common tampering vector.

## Version notes
- Releases are versioned on GitHub and crates.io; pin the mistralrs version matching your supported model and hardware backend.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | mistral.rs GitHub repository | https://github.com/exo-ml/mistral.rs | 2026-12-11 |
| `ev-002` | mistral.rs releases | https://github.com/exo-ml/mistral.rs/releases | 2026-12-11 |

**Unknowns:** Supported architectures, quantisation formats, and GPU backends change per release and were not pinned here. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
