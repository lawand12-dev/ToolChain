---
schema_version: "2.0.0"
id: "tech:cactus-compute"
record_revision: 3
kind: "library"
name: "Cactus Compute"
aliases: ["Cactus"]
summary: "Apache-2.0 on-device AI inference framework and small models (Needle, Whistle, Mirage) running text, voice, and vision inference locally on consumer hardware without a server."
primary_category: "ai-ml"
subcategory: "inference-engines"
tags: ["open-source", "local-inference", "python", "llm", "quantization", "y-combinator"]
maintainer:
  name: "Cactus Compute"
  type: "company"
  url: "https://cactuscompute.com"
external_ids:
  github_repo: "cactus-compute/cactus"
  pypi_package: "cactus-compute"
links:
  official_site: "https://cactuscompute.com"
  documentation: https://docs.cactuscompute.com/latest/
  repository: "https://github.com/cactus-compute/cactus"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 Python package runs locally free; model downloads are cached on first use and any hosted fine-tuning offering is separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "ios", "android"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Not the telecom company of the same name; this record covers the on-device AI framework at cactuscompute.com."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: 4.3.1
  lts: null
  tracked_majors:
    - major: '2'
      status: unknown
      released_at: "2026-07-09"
    - major: '3'
      status: unknown
      released_at: "2026-11-05"
    - major: '4'
      status: current
      released_at: "2026-11-05"
fit:
  use_when:
    - statement: "You need text, voice, or vision inference running locally on phones, wearables, or other consumer devices with no data leaving the device."
      evidence_ids: ["ev-002"]
    - statement: "You want a small-footprint on-device model/runtime that works CPU-only or offline, with optional hybrid cloud fallback."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need datacenter-scale serving of large open-weight models; use a GPU serving engine instead."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Tiny models fit consumer hardware and run offline, at the cost of capability limits versus large cloud models."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:ollama"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Cactus Compute runs on-device inference locally without a server, while Ollama is a local open-weight LLM runner with an HTTP inference server."
    status: "conditional"
    evidence_ids: ["ev-001"]
  - target_id: tech:huggingface-hub
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:pillow
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:jax
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:safetensors
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:whisper
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:moonshine
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:mlx
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:transformers
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["local_files", "model_download_on_first_use"]
  trust_notes: "Inference runs locally; opt-out of anonymous usage counts with CACTUS_TELEMETRY=0 per the README. Review downloaded model weights before production use."
evidence:
  - id: "ev-001"
    claim: "cactus-compute/cactus LICENSE is the Apache License 2.0, including prebuilt runtime binaries per the README."
    source_url: "https://raw.githubusercontent.com/cactus-compute/cactus/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "GitHub README describes sub-50MB on-device text/voice/vision models, pip install -U cactus-compute, Python 3.9+, tool calling, transcription, and image understanding."
    source_url: "https://github.com/cactus-compute/cactus"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official site links its Y Combinator company page (Summer 2025 batch per task record); site describes sub-30MB foundation models for mobile and wearables."
    source_url: "https://www.ycombinator.com/companies/cactus"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-004"
    claim: "Official cactus-compute/cactus release v4.3.1 confirms latest stable version 4.3.1."
    source_url: "https://github.com/cactus-compute/cactus/releases/tag/v4.3.1"
    source_tier: "tier1_official_primary"
    version_scope: "4.3.1"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Cactus documentation describes the cactus-compute Python framework, installation, and on-device model usage."
    source_url: "https://docs.cactuscompute.com/latest/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official cactus-compute/cactus pyproject.toml at v4.3.1 declares huggingface_hub as a dependency of cactus-compute@4.3.1."
    source_url: "https://github.com/cactus-compute/cactus/blob/v4.3.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official cactus-compute/cactus pyproject.toml at v4.3.1 declares Pillow as a dependency of cactus-compute@4.3.1."
    source_url: "https://github.com/cactus-compute/cactus/blob/v4.3.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official cactus-compute/cactus pyproject.toml at v4.3.1 declares pydantic as a dependency of cactus-compute@4.3.1."
    source_url: "https://github.com/cactus-compute/cactus/blob/v4.3.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official cactus-compute/cactus pyproject.toml at v4.3.1 declares numpy as a dependency of cactus-compute@4.3.1."
    source_url: "https://github.com/cactus-compute/cactus/blob/v4.3.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official cactus-compute/cactus pyproject.toml at v4.3.1 declares jax as a dependency of cactus-compute@4.3.1."
    source_url: "https://github.com/cactus-compute/cactus/blob/v4.3.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official cactus-compute/cactus pyproject.toml at v4.3.1 declares safetensors as a dependency of cactus-compute@4.3.1."
    source_url: "https://github.com/cactus-compute/cactus/blob/v4.3.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official cactus-compute/cactus pyproject.toml at v4.3.1 declares openai-whisper as a dependency of cactus-compute@4.3.1."
    source_url: "https://github.com/cactus-compute/cactus/blob/v4.3.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official cactus-compute/cactus pyproject.toml at v4.3.1 declares moonshine-voice as a dependency of cactus-compute@4.3.1."
    source_url: "https://github.com/cactus-compute/cactus/blob/v4.3.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official cactus-compute/cactus pyproject.toml at v4.3.1 declares pytest as a dependency of cactus-compute@4.3.1."
    source_url: "https://github.com/cactus-compute/cactus/blob/v4.3.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official cactus-compute/cactus pyproject.toml at v4.3.1 declares mlx as a dependency of cactus-compute@4.3.1."
    source_url: "https://github.com/cactus-compute/cactus/blob/v4.3.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official cactus-compute/cactus pyproject.toml at v4.3.1 declares transformers as a dependency of cactus-compute@4.3.1."
    source_url: "https://github.com/cactus-compute/cactus/blob/v4.3.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable PyPI version was not pinned here; check PyPI/releases before budgeting an upgrade."
spec:
  package_ecosystem: "pypi"
  package_name: "cactus-compute"
  install_command: "pip install -U cactus-compute"
  module_formats: ["python-wheel"]
  runtime_requirements: "Python 3.9 or later"
  tree_shakeable: null
  typescript_types: null
  zero_dependencies: false
---

# Cactus Compute

## Overview
Cactus Compute is an on-device AI inference framework (not the telecom company of the same name). It runs small text, speech, and vision models such as Needle, Whistle, and Mirage locally on consumer hardware including phones, wearables, and laptops. The Python package downloads and caches the engine and model weights on first use, then inference runs locally without requiring JAX or a server.

## When to use
- You need text, voice, or vision inference running locally on phones, wearables, or other consumer devices with no data leaving the device.
- You want a small-footprint on-device model/runtime that works CPU-only or offline, with optional hybrid cloud fallback.

## When to avoid
- You need datacenter-scale serving of large open-weight models; use a GPU serving engine instead.

## Installation and setup
Install the Python package (Python 3.9 or later):

```bash
pip install -U cactus-compute
```

## Configuration and usage
Run a local agent with tool calling, or transcribe/describe media locally:

```python
import cactus

@cactus.tool
def get_weather(city: str):
    "Get the current weather for a city."
    return {"city": city, "temp_c": 27}

with cactus.Cactus(tools=[get_weather]) as agent:
    print(agent.run("What's the weather in Lagos?")["results"])
```

## Limitations and trade-offs
- Tiny models fit consumer hardware and run offline, at the cost of capability limits versus large cloud models.
- Model weights download on first use and are cached locally; device storage and per-device performance vary.

## Security and trust
- Inference runs locally; opt-out of anonymous usage counts with `CACTUS_TELEMETRY=0` per the README.
- Review downloaded model weights and local data handling before production use.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check PyPI or repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | cactus-compute/cactus is Apache-2.0 | GitHub LICENSE | 2026-12-12 |
| `ev-002` | On-device models, pip install, Python 3.9+ | github.com/cactus-compute/cactus | 2026-12-12 |
| `ev-003` | Y Combinator company page | ycombinator.com/companies/cactus | 2026-12-12 |

**Unknowns:** Exact latest stable PyPI version was not pinned here; check PyPI or repository releases.
