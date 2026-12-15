---
schema_version: "2.0.0"
id: "tech:petals"
record_revision: 2
kind: "library"
name: "Petals"
aliases: ["Petals.dev"]
summary: "MIT library for running large language models collaboratively over the internet by splitting layers across volunteer GPUs."
primary_category: "ai-ml"
subcategory: "mlops-deployment"
tags: ["open-source", "python", "local-inference", "llm", "distributed-systems"]
maintainer:
  name: "Petals Contributors"
  type: "community"
  url: "https://github.com/bigscience-workshop"
external_ids:
  github_repo: "bigscience-workshop/petals"
  pypi_package: "petals"
  purl: "pkg:pypi/petals"
links:
  official_site: "https://petals.dev"
  documentation: "https://github.com/bigscience-workshop/petals/blob/HEAD/README.md"
  repository: "https://github.com/bigscience-workshop/petals"
  changelog: "https://github.com/bigscience-workshop/petals/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "MIT open-source library free to run/serve from; volunteer network capacity and your own GPU are separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Collaborative inference/fine-tuning swarm (DHT layer pipeline over public peers); pin model and peer configuration."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.2.0.post1"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: '2022-12-27'
    - major: '1'
      status: unknown
      released_at: '2022-12-30'
    - major: '2'
      status: current
      released_at: '2023-07-19'
fit:
  use_when:
    - {"statement": "You want to run a 100B+ model without owning enough GPU memory by using the Petals swarm.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You can donate GPU capacity to serve model layers for collaborative inference/fine-tuning.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need production latency, privacy, or availability guarantees; data traverses volunteer peers.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need a single-host serving stack; vLLM/llama.cpp are predictable local alternatives.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Swarm-scale models on small GPUs trade against peer latency, availability, and data-trust limits.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:vllm", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Single-host/cluster GPU serving alternative to volunteer swarm inference.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:transformers", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Petals exposes Hugging Face Transformers-compatible models over its DHT pipeline.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: tech:pytorch
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:accelerate
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:huggingface-hub
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:tokenizers
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:transformers
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:async-timeout
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:peft
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:safetensors
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:pytest-asyncio
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:psutil
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "network_socket", "filesystem_read"]
  trust_notes: "Never send confidential prompts through public swarms, pin model/peer configs, and treat peer-served layers as untrusted compute."
evidence:
  - {"id": "ev-001", "claim": "The bigscience-workshop/petals repository is MIT licensed and presents collaborative LLM inference.", "source_url": "https://github.com/bigscience-workshop/petals", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Petals presents running large models collaboratively over the internet on its official site.", "source_url": "https://petals.dev", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official bigscience-workshop/petals pyproject.toml describes the Petals package configuration.", source_url: "https://github.com/bigscience-workshop/petals/blob/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official bigscience-workshop/petals releases page publishes the Petals release history, including the 2.x line."
    source_url: "https://github.com/bigscience-workshop/petals/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official bigscience-workshop/petals setup.cfg lists torch in its dependency declarations for Petals."
    source_url: "https://github.com/bigscience-workshop/petals/blob/HEAD/setup.cfg"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official bigscience-workshop/petals setup.cfg lists accelerate in its dependency declarations for Petals."
    source_url: "https://github.com/bigscience-workshop/petals/blob/HEAD/setup.cfg"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official bigscience-workshop/petals setup.cfg lists huggingface-hub in its dependency declarations for Petals."
    source_url: "https://github.com/bigscience-workshop/petals/blob/HEAD/setup.cfg"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official bigscience-workshop/petals setup.cfg lists tokenizers in its dependency declarations for Petals."
    source_url: "https://github.com/bigscience-workshop/petals/blob/HEAD/setup.cfg"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official bigscience-workshop/petals setup.cfg lists transformers in its dependency declarations for Petals."
    source_url: "https://github.com/bigscience-workshop/petals/blob/HEAD/setup.cfg"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official bigscience-workshop/petals setup.cfg at v2.2.0 lists pydantic in its dependency declarations for Petals."
    source_url: "https://github.com/bigscience-workshop/petals/blob/v2.2.0/setup.cfg"
    source_tier: "tier1_official_primary"
    version_scope: "2.2.0.post1"
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official bigscience-workshop/petals setup.cfg lists async-timeout in its dependency declarations for Petals."
    source_url: "https://github.com/bigscience-workshop/petals/blob/HEAD/setup.cfg"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official bigscience-workshop/petals setup.cfg lists packaging in its dependency declarations for Petals."
    source_url: "https://github.com/bigscience-workshop/petals/blob/HEAD/setup.cfg"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official bigscience-workshop/petals setup.cfg lists peft in its dependency declarations for Petals."
    source_url: "https://github.com/bigscience-workshop/petals/blob/HEAD/setup.cfg"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official bigscience-workshop/petals setup.cfg lists safetensors in its dependency declarations for Petals."
    source_url: "https://github.com/bigscience-workshop/petals/blob/HEAD/setup.cfg"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official bigscience-workshop/petals setup.cfg lists pytest in its dependency declarations for Petals."
    source_url: "https://github.com/bigscience-workshop/petals/blob/HEAD/setup.cfg"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official bigscience-workshop/petals setup.cfg lists pytest-asyncio in its dependency declarations for Petals."
    source_url: "https://github.com/bigscience-workshop/petals/blob/HEAD/setup.cfg"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official bigscience-workshop/petals setup.cfg lists psutil in its dependency declarations for Petals."
    source_url: "https://github.com/bigscience-workshop/petals/blob/HEAD/setup.cfg"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official bigscience-workshop/petals releases page lists versioned Petals releases across its release history."
    source_url: "https://github.com/bigscience-workshop/petals/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
unknowns:
  - "Supported models, swarm availability, and latency vary by peer population; benchmark your exact model before relying on it."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "petals"
  install_command: "pip install petals"
  module_formats: ["python", "wheel"]
  runtime_requirements: "Python with PyTorch (GPU recommended) and outbound network to the Petals DHT swarm"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# Petals

## Overview
Petals is an MIT-licensed library for running large language models collaboratively over the internet: model layers are hosted by volunteer peers and assembled via a DHT pipeline, so a client with modest hardware can inference (and fine-tune) models far larger than its own GPU memory. It trades single-host predictability for swarm scale.

## When to use
- You want to run a 100B+ model without owning enough GPU memory by using the Petals swarm.
- You can donate GPU capacity to serve model layers for collaborative inference/fine-tuning.

## When to avoid
- You need production latency, privacy, or availability guarantees; data traverses volunteer peers.
- You need a single-host serving stack; vLLM/llama.cpp are predictable local alternatives.

## Installation and setup
Install the PyPI wheel:
```bash
pip install petals
```

## Configuration and usage
Load a swarm-hosted model through the Transformers-compatible interface (pin the model):
```python
from transformers import AutoTokenizer, AutoModelForCausalLM

model_id = "<pinned-petals-model-id>"
tokenizer = AutoTokenizer.from_pretrained(model_id)
model = AutoModelForCausalLM.from_pretrained(model_id, torch_dtype="auto")
print(tokenizer.decode(model.generate(**tokenizer("Hello", return_tensors="pt")).tolist()[0]))
```

## Limitations and trade-offs
- Latency and throughput depend on volunteer peers and internet paths; no SLA or determinism guarantees.
- Prompts/activations traverse untrusted peer hardware, ruling out confidential workloads on public swarms.

## Security and trust
- Treat the public swarm as untrusted compute: no secrets, private prompts, or proprietary data through it.
- Pin petals, model revision, and DHT/peer configuration; serving peers should run in isolated environments.

## Version notes
- Releases are versioned on GitHub/PyPI; pin petals with the model revision and re-benchmark swarm latency on upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Petals repository | https://github.com/bigscience-workshop/petals | 2026-12-11 |
| `ev-002` | Petals official site | https://petals.dev | 2026-12-11 |

**Unknowns:** Supported models, swarm availability, and latency vary by peer population; benchmark your exact model before relying on it. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
