---
schema_version: "2.0.0"
id: "tech:openllm"
record_revision: 1
kind: "developer_tool"
name: "OpenLLM"
aliases: []
summary: "Apache-2.0 open platform for operating LLMs in production, serving models via BentoML-backed APIs with a CLI workflow."
primary_category: "ai-ml"
subcategory: "inference-engines"
tags: ["open-source", "self-hosted", "gpu-inference", "llm", "python"]
maintainer:
  name: "BentoML"
  type: "company"
  url: "https://www.bentoml.com"
external_ids:
  github_repo: "bentoml/OpenLLM"
  pypi_package: "openllm"
  purl: "pkg:pypi/openllm"
links:
  official_site: null
  documentation: null
  repository: "https://github.com/bentoml/OpenLLM"
  changelog: "https://github.com/bentoml/OpenLLM/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source serving layer free to self-host; GPU infrastructure and BentoCloud are separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "LLM serving/operations layer on BentoML packaging popular models behind OpenAI-compatible endpoints."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.6.30"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2023-05-29"
fit:
  use_when:
    - {"statement": "You want a CLI-first way to serve a popular open LLM behind an OpenAI-compatible API on your GPUs.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You value BentoML packaging, containerization, and deployment workflows around model serving.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need raw maximum-throughput serving only; vLLM/TGI under the hood are the direct path.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You only need local chat on a laptop; Ollama/LM Studio are lighter packaged runtimes.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Packaged operations layer trades against an extra abstraction over the underlying inference engines.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:bentoml", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "OpenLLM packages and serves models using BentoML as its serving/deployment layer.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:vllm", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "OpenLLM can back served models with vLLM-style high-throughput inference.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: tech:attrs
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:bentoml
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:huggingface-hub
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:openai-api
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:psutil
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:questionary
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:tabulate
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:typer
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:uv
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
security:
  execution_model: "network_service"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "network_socket", "filesystem_read_write"]
  trust_notes: "Authenticate served endpoints before exposing them, pin model revisions and container images, and keep GPU hosts patched."
evidence:
  - {"id": "ev-001", "claim": "The bentoml/OpenLLM repository is Apache-2.0 licensed and presents OpenLLM for operating LLMs in production.", "source_url": "https://github.com/bentoml/OpenLLM", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The OpenLLM README documents installing OpenLLM and serving models with its CLI.", "source_url": "https://github.com/bentoml/OpenLLM#readme", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms openllm latest stable version 0.6.30 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/openllm/json","source_tier":"tier2_registry_advisory","version_scope":"0.6.30","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:openllm: versions.tracked_majors (source: https://pypi.org/pypi/openllm/json).'
    source_url: https://pypi.org/pypi/openllm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:attrs for tech:openllm: PyPI requires_dist of openllm@0.6.30: attrs (source: https://pypi.org/pypi/openllm/json).'
    source_url: https://pypi.org/pypi/openllm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:bentoml for tech:openllm: PyPI requires_dist of openllm@0.6.30: bentoml==1.4.8 (source: https://pypi.org/pypi/openllm/json).'
    source_url: https://pypi.org/pypi/openllm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:huggingface-hub for tech:openllm: PyPI requires_dist of openllm@0.6.30: huggingface-hub (source: https://pypi.org/pypi/openllm/json).'
    source_url: https://pypi.org/pypi/openllm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:openai-api for tech:openllm: PyPI requires_dist of openllm@0.6.30: openai==1.73.0 (source: https://pypi.org/pypi/openllm/json).'
    source_url: https://pypi.org/pypi/openllm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:psutil for tech:openllm: PyPI requires_dist of openllm@0.6.30: psutil (source: https://pypi.org/pypi/openllm/json).'
    source_url: https://pypi.org/pypi/openllm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:questionary for tech:openllm: PyPI requires_dist of openllm@0.6.30: questionary (source: https://pypi.org/pypi/openllm/json).'
    source_url: https://pypi.org/pypi/openllm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:tabulate for tech:openllm: PyPI requires_dist of openllm@0.6.30: tabulate (source: https://pypi.org/pypi/openllm/json).'
    source_url: https://pypi.org/pypi/openllm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:typer for tech:openllm: PyPI requires_dist of openllm@0.6.30: typer (source: https://pypi.org/pypi/openllm/json).'
    source_url: https://pypi.org/pypi/openllm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:uv for tech:openllm: PyPI requires_dist of openllm@0.6.30: uv (source: https://pypi.org/pypi/openllm/json).'
    source_url: https://pypi.org/pypi/openllm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Supported models/backends and BentoML pairing vary by release; pin openllm, bentoml, and the engine build together."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  interface: "cli"
  install_methods: ["pip_install"]
  primary_workflows: ["llm-serving", "model-deployment", "openai-compatible-api"]
  config_files: ["openllm serve flags", "BentoML service definitions"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# OpenLLM

## Overview
OpenLLM is an open platform for operating LLMs in production: it packages popular open models as BentoML services with an OpenAI-compatible API, driven by a CLI for starting, configuring, and containerizing servers. Teams get deployment workflows around engines like vLLM/TGI instead of wiring model serving by hand.

## When to use
- You want a CLI-first way to serve a popular open LLM behind an OpenAI-compatible API on your GPUs.
- You value BentoML packaging, containerization, and deployment workflows around model serving.

## When to avoid
- You need raw maximum-throughput serving only; vLLM/TGI under the hood are the direct path.
- You only need local chat on a laptop; Ollama/LM Studio are lighter packaged runtimes.

## Installation and setup
Install the PyPI package (GPU builds pin CUDA/PyTorch alongside it):
```bash
pip install openllm
```

## Configuration and usage
Serve a model locally with the CLI (pin the exact model id shown by your OpenLLM version):
```bash
openllm serve <pinned-model-id>
```

## Limitations and trade-offs
- The operations layer adds BentoML concepts and version coupling on top of the inference engine.
- Model/backend support follows OpenLLM releases; newest checkpoints may lag the engine catalogue.

## Security and trust
- Put authentication/TLS in front of served endpoints; never expose raw model servers on shared networks.
- Pin openllm, bentoml, engine, and model revisions as one deployment set and scan built images.

## Version notes
- Releases are versioned on GitHub/PyPI; pin openllm with bentoml and the serving engine for your model.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | OpenLLM repository | https://github.com/bentoml/OpenLLM | 2026-12-11 |
| `ev-002` | OpenLLM README | https://github.com/bentoml/OpenLLM#readme | 2026-12-11 |

**Unknowns:** Supported models/backends and BentoML pairing vary by release; pin openllm, bentoml, and the engine build together. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
