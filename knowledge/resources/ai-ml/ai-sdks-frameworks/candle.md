---
schema_version: "2.0.0"
id: "tech:candle"
record_revision: 2
kind: "library"
name: "Candle"
aliases: ["candle-core", "HF Candle"]
summary: "Minimal Rust ML framework from Hugging Face for running and training transformer models with CPU/GPU support and safetensors loading."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source", "rust", "local-inference", "llm", "gpu-inference", "memory-safe"]
maintainer:
  name: "Hugging Face"
  type: "company"
  url: "https://huggingface.co"
external_ids:
  github_repo: "huggingface/candle"
  crates_crate: "candle-core"
links:
  official_site: "https://huggingface.co/docs/candle"
  documentation: "https://huggingface.co/docs/candle/index"
  repository: "https://github.com/huggingface/candle"
  changelog: "https://github.com/huggingface/candle/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed Rust framework free to use; your own compute and model-weight licences are separate."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Rust"]
software_status:
  state: "active"
  replaced_by: null
  note: "Example-driven Rust framework (candle-core plus candle-transformers/nn) emphasising minimal, hackable implementations."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.11.1"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2023-08-02"
fit:
  use_when:
    - {"statement": "You want to run or study transformer inference in pure Rust, or embed ML in a Rust binary without a Python runtime.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You are building Rust-side model tooling and prefer safetensors-native loading.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need a batteries-included Python training/serving stack with the widest model and ops ecosystem.", "evidence_ids": ["ev-001"]}
    - {"statement": "You need distributed training scale-out that PyTorch-centred stacks provide.", "evidence_ids": ["ev-001"]}
  tradeoffs:
    - {"statement": "Single-language Rust deployment and memory safety trade against a smaller ecosystem and example-led APIs.", "evidence_ids": ["ev-001"]}
relationships:
  - {"target_id": "tech:llama-cpp", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both enable local inference without Python; Candle is a Rust ML framework, llama.cpp is a specialised C++ runtime.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:transformers", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Candle re-implements popular architectures in Rust instead of wrapping Python Transformers models.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - target_id: "tech:rust"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Candle is a Rust ML framework whose examples build and run with cargo."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_read"]
  trust_notes: "Pin crate versions and model safetensors revisions; loading weights is data-only with safetensors, but audit any custom Rust model code before compiling it in."
evidence:
  - {"id": "ev-001", "claim": "Candle repository (huggingface/candle) is MIT-licensed and presents a minimal Rust ML framework for transformers.", "source_url": "https://github.com/huggingface/candle", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Hugging Face Candle documentation describes candle-core tensors, devices, and model examples.", "source_url": "https://huggingface.co/docs/candle/index", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official huggingface/candle releases page publishes the Candle GitHub release history.", source_url: "https://github.com/huggingface/candle/releases", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official huggingface/candle releases page publishes the release history used for tracked majors."
    source_url: "https://github.com/huggingface/candle/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Candle README describes Candle as a minimalist ML framework for Rust and shows cargo run examples."
    source_url: "https://github.com/huggingface/candle/blob/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact crate versions for candle-core/candle-transformers and backend feature flags change per release and were not pinned here."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "Cargo"
  package_name: "candle-core"
  install_command: "cargo add candle-core"
  module_formats: ["crate"]
  runtime_requirements: "Rust toolchain; GPU features enabled per target (for example CUDA/Metal feature flags)"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# Candle

## Overview
Candle is Hugging Face's minimal Rust machine-learning framework for running (and lightly training) transformer models. It provides tensors, device abstractions for CPU/GPU, neural-network helpers, and safetensors loading, with a collection of example implementations of popular architectures.

## When to use
- Embedding ML inference into Rust applications without a Python sidecar.
- Studying or hacking transformer implementations in a single systems language.

## When to avoid
- Production training/serving platforms that depend on the Python PyTorch ecosystem.
- Teams unwilling to assemble model code from examples and crate APIs.

## Installation and setup
Add the core crate to a Rust project (pin versions in Cargo.toml/lockfile):
```bash
cargo add candle-core
```

## Configuration and usage
Create a tensor on CPU and run a tiny computation:
```python
use candle_core::{Device, Tensor};

fn main() -> candle_core::Result<()> {
    let dev = Device::Cpu;
    let x = Tensor::new(vec![1f32, 2.0, 3.0], &dev)?;
    let y = (&x * 2.0)?;
    println!("{:?}", y.to_vec1::<f32>()?);
    Ok(())
}
```

## Limitations and trade-offs
- Example-led surface: production model support means assembling and maintaining Rust model code yourself.
- Backend feature flags (CUDA/Metal) and crate version alignment add build complexity on heterogeneous hardware.

## Security and trust
- Pin candle crate versions and Cargo.lock in reproducible builds.
- Load only pinned safetensors revisions; audit community example code before adopting it into a binary.

## Version notes
- Crates are pre-1.0 versioned on crates.io/GitHub; pin candle-core and companion crate versions together at adoption.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Candle GitHub repository | https://github.com/huggingface/candle | 2026-12-11 |
| `ev-002` | Candle documentation | https://huggingface.co/docs/candle/index | 2026-12-11 |

**Unknowns:** Exact crate versions for candle-core/candle-transformers and backend feature flags change per release and were not pinned here. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
