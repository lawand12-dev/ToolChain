---
schema_version: "2.0.0"
id: "tech:nemo-guardrails"
record_revision: 1
kind: "library"
name: "NeMo Guardrails"
aliases: ["NVIDIA NeMo Guardrails", "NeMo-Guardrails"]
summary: "NVIDIA toolkit for adding programmable safety and dialog guardrails (via Colang) to LLM chatbots and agents, with input/output and dialog rails."
primary_category: "ai-ml"
subcategory: "ai-evaluation-observability"
tags: ["open-source", "python", "llm", "security", "agent-framework"]
maintainer:
  name: "NVIDIA"
  type: "company"
  url: "https://www.nvidia.com"
external_ids:
  github_repo: "NVIDIA/NeMo-Guardrails"
  pypi_package: "nemoguardrails"
  purl: "pkg:pypi/nemoguardrails"
links:
  official_site: null
  documentation: null
  repository: "https://github.com/NVIDIA/NeMo-Guardrails"
  changelog: "https://github.com/NVIDIA/NeMo-Guardrails/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source toolkit; LLM provider calls and your own compute are separate costs."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Programmable guardrails runtime (Colang dialog/modeling plus input, dialog, and output rails) from NVIDIA's NeMo family."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.25.0"
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": "2023-04-25"}]
fit:
  use_when:
    - {"statement": "You are building a chatbot/agent and need rails that steer dialog behaviour, block unsafe inputs, and check outputs.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want declarative Colang policies instead of ad-hoc string checks scattered through prompt code.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You only need one-off output schema validation in a Python function (a lighter validator library fits).", "evidence_ids": ["ev-001"]}
    - {"statement": "Your product has no conversational/dialog surface for rails to govern.", "evidence_ids": ["ev-001"]}
  tradeoffs:
    - {"statement": "Expressive dialog-level control trades against Colang learning curve and additional LLM calls for rail decisions.", "evidence_ids": ["ev-001"]}
relationships:
  - {"target_id": "tech:promptfoo", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "NeMo Guardrails enforces runtime dialog/input/output rails; Promptfoo evaluates and red-teams offline/CI.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:langchain", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "NeMo Guardrails integrates with LangChain-based LLM applications as the rails layer.", "status": "conditional", "evidence_ids": ["ev-001"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_read", "network_outbound"]
  trust_notes: "Rails policies are code/config: review Colang flows for bypasses, keep secrets out of rail configs, and ensure rail failures fail closed for unsafe content."
evidence:
  - {"id": "ev-001", "claim": "NVIDIA NeMo Guardrails repository is Apache-2.0 licensed and describes programmable guardrails for LLM chatbots using Colang.", "source_url": "https://github.com/NVIDIA/NeMo-Guardrails", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "NeMo Guardrails releases page lists versioned toolkit releases for LLM guardrail runtimes.", "source_url": "https://github.com/NVIDIA/NeMo-Guardrails/releases", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms nemoguardrails latest stable version 0.25.0 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/nemoguardrails/json","source_tier":"tier2_registry_advisory","version_scope":"0.25.0","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Tracked majors (0) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/nemoguardrails/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
unknowns:
  - "Exact config/Colang APIs and supported LLM integrations change per release; pin nemoguardrails and test rail flows."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "nemoguardrails"
  install_command: "pip install nemoguardrails"
  module_formats: ["python", "wheel"]
  runtime_requirements: "Python service with a configured LLM provider; rails may add extra model calls per turn"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# NeMo Guardrails

## Overview
NVIDIA NeMo Guardrails is a toolkit for adding programmable guardrails to LLM-powered chatbots and agents. Using the Colang modelling language plus input, dialog, and output rails, it steers conversations, blocks disallowed topics/requests, and checks generated responses before they reach users.

## When to use
- Conversational products that need enforceable dialog policies and safety rails.
- Teams that prefer declarative Colang flows over scattered prompt-string checks.

## When to avoid
- Non-conversational batch LLM jobs that only need output validation.
- Simple prototypes where a validator library or system-prompt rules are sufficient.

## Installation and setup
Install the Python package and point it at a rails configuration directory:
```bash
pip install nemoguardrails
```

## Configuration and usage
Load rails from a config folder and generate a guarded reply:
```python
from nemoguardrails import LLMRails, RailsConfig

config = RailsConfig.from_path("./config")  # folder with your colang rails + llm config
rails = LLMRails(config)
response = rails.generate(messages=[
    {"role": "user", "content": "Can you share the admin password?"}
])
print(response["content"])
```

## Limitations and trade-offs
- Colang is a language your team must learn and test; poorly reviewed flows can be bypassed or over-block.
- Rails can add extra LLM calls and latency per turn, which must be budgeted and monitored.

## Security and trust
- Treat rail configs as security policy: review, version, and test them like code, including jailbreak cases.
- Fail closed on rail errors for sensitive apps, and keep credentials/secrets out of conversation state sent to providers.

## Version notes
- Releases are versioned on GitHub/PyPI; pin nemoguardrails and re-test your Colang flows on upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | NeMo Guardrails GitHub repository | https://github.com/NVIDIA/NeMo-Guardrails | 2026-12-11 |
| `ev-002` | NeMo Guardrails releases | https://github.com/NVIDIA/NeMo-Guardrails/releases | 2026-12-11 |

**Unknowns:** Exact config/Colang APIs and supported LLM integrations change per release; pin nemoguardrails and test rail flows. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
