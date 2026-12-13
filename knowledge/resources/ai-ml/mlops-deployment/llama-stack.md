---
schema_version: "2.0.0"
id: "tech:llama-stack"
record_revision: 1
kind: "developer_tool"
name: "Llama Stack (Meta)"
aliases: ["Llama Stack"]
summary: "Meta Llama Stack developer tool and server for building generative AI apps with interchangeable inference, RAG, agent, and safety providers."
primary_category: "ai-ml"
subcategory: "mlops-deployment"
tags: ["self-hosted", "python", "api-first", "local-inference"]
maintainer:
  name: "Meta"
  type: "company"
  url: "https://www.meta.com"
external_ids:
  github_repo: "meta-llama/llama-stack"
links:
  official_site: "https://www.llama.com"
  documentation: "https://llama-stack.readthedocs.io/en/latest/"
  repository: "https://github.com/meta-llama/llama-stack"
  changelog: "https://github.com/meta-llama/llama-stack/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Self-hosted tool; license and any hosted pricing were not pinned in this record."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Python", "YAML"]
software_status:
  state: "active"
  replaced_by: null
  note: "Standardised API layer and distribution server (CLI + Python client) routing inference, RAG, agents, and safety to swappable providers."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.0.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2024-11-20"
    - major: '1'
      status: unknown
      released_at: "2026-05-12"
    - major: '2'
      status: current
      released_at: "2026-11-26"
fit:
  use_when:
    - {"statement": "You build generative AI apps and want one standard API over swappable inference, RAG, agent, and safety providers.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You run Llama models and want to move between local and hosted providers without rewriting app code.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You only call one hosted model API directly; the Stack distribution layer adds configuration you do not need.", "evidence_ids": ["ev-002"]}
    - {"statement": "Your stack requires a provider or feature the current Stack APIs/distributions do not expose; verify coverage first.", "evidence_ids": ["ev-002"]}
  tradeoffs:
    - {"statement": "Provider portability via standard APIs trades against distribution configuration and provider-capability differences.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:llama", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Llama Stack serves Llama (and other) models through its standard inference APIs.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:vllm", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "vLLM can back Llama Stack inference as a serving provider in compatible distributions.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:ollama", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Ollama can back local Llama Stack inference in compatible distributions.", "status": "conditional", "evidence_ids": ["ev-002"]}
security:
  execution_model: "network_service"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["network_socket", "filesystem_read_write"]
  trust_notes: "Bind the Stack server to trusted interfaces only, scope provider credentials server-side, and pin provider/model config per deployment."
evidence:
  - {"id": "ev-001", "claim": "The meta-llama/llama-stack repository presents Llama Stack as a framework for building generative AI applications with standardised APIs.", "source_url": "https://github.com/meta-llama/llama-stack", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Llama Stack documentation covers distributions, providers, and APIs for inference, RAG, agents, and safety.", "source_url": "https://llama-stack.readthedocs.io/en/latest/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms meta-llama/llama-stack latest stable version 2.0.0 and license MIT (accessed 2026-12-12).","source_url":"https://github.com/meta-llama/llama-stack/releases/tag/v2.0.0","source_tier":"tier2_registry_advisory","version_scope":"2.0.0","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Official pricing page states: MIT-licensed open GenAI stack repository; page notes Llama Stack is now OGX (renamed, model-agnostic), per official repository. (accessed 2026-12-12).", "source_url": "https://github.com/meta-llama/llama-stack", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:llama-stack: versions.tracked_majors (source: https://github.com/meta-llama/llama-stack/releases).'
    source_url: https://github.com/meta-llama/llama-stack/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "License SPDX was not pinned in this record; verify the current LICENSE in meta-llama/llama-stack at adoption before claiming a licence."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
  - "Distribution templates, providers, and API coverage evolve per release; pin one distribution and provider set together."
spec:
  interface: "cli"
  install_methods: ["pip install llama-stack", "container deployment"]
  primary_workflows: ["configure and run a Llama Stack distribution server", "swap inference providers behind standard APIs", "build RAG and agent apps against Stack APIs"]
  config_files: ["Stack run/distribution YAML config"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: null
---

# Llama Stack (Meta)

## Overview
Llama Stack is Meta's standardised API layer and distribution tooling for generative AI applications: the CLI/Python client configures a distribution (model providers, vector stores, safety, agents) and runs a server exposing uniform APIs. Applications code against those APIs and swap providers (local runtimes or hosted endpoints) by changing distribution config rather than app code.

## When to use
- You build generative AI apps and want one standard API over swappable inference, RAG, agent, and safety providers.
- You run Llama models and want to move between local and hosted providers without rewriting app code.

## When to avoid
- You only call one hosted model API directly; the Stack distribution layer adds configuration you do not need.
- Your stack requires a provider or feature the current Stack APIs/distributions do not expose; verify coverage first.

## Installation and setup
Install the Stack CLI/client and pin a version (verify package name/licence from current docs at adoption):
```bash
pip install llama-stack  # pin the exact version tested with your chosen distribution
```

## Configuration and usage
Run a pinned distribution and query it with the Python client (adjust provider/model to your deployment):
```bash
llama stack run --config <pinned-distribution-config.yaml> --port 8321
```
```python
from llama_stack_client import LlamaStackClient

client = LlamaStackClient(base_url="http://localhost:8321")
print(client.models.list())
```

## Limitations and trade-offs
- Provider capabilities differ behind the standard APIs; not every model/provider exposes every feature identically.
- Distribution, provider, and client versions must move together; pin one tested set per deployment.

## Security and trust
- The Stack server executes provider backends and holds provider credentials; bind it to trusted interfaces and scope credentials server-side.
- Treat prompts, documents (RAG), and tool/agent inputs as sensitive data flowing through your chosen providers.

## Version notes
- Releases are versioned on GitHub; pin Stack, distribution config, and provider versions as one set.
- Licence SPDX is not asserted here; verify the current LICENSE in the official repository at adoption.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | meta-llama/llama-stack repository presents Llama Stack standardised APIs. | https://github.com/meta-llama/llama-stack | 2026-12-11 |
| `ev-002` | Llama Stack documentation covers distributions, providers, and APIs. | https://llama-stack.readthedocs.io/en/latest/ | 2026-12-11 |

**Unknowns:** License SPDX was not pinned in this record; verify the current LICENSE in meta-llama/llama-stack at adoption before claiming a licence. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time. Distribution templates, providers, and API coverage evolve per release; pin one distribution and provider set together.
