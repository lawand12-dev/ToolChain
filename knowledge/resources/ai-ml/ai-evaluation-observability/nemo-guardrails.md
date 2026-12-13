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
  - target_id: tech:aiohttp
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:aiohttp-retry
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:onnx-runtime
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:httpx
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:jinja2
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:jsonschema
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:lark
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:prompt-toolkit
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:protobuf
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:pyyaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:rich
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:typer
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:tqdm
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:streamlit
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:tornado
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:openai-api
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:aiofiles
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
  - target_id: tech:fastapi
    relation: requires
    status: unknown
    evidence_ids: ["ev-025"]
  - target_id: tech:uvicorn
    relation: requires
    status: unknown
    evidence_ids: ["ev-026"]
  - target_id: tech:watchdog
    relation: requires
    status: unknown
    evidence_ids: ["ev-027"]
  - target_id: tech:prometheus-client
    relation: requires
    status: unknown
    evidence_ids: ["ev-028"]
  - target_id: tech:nest-asyncio
    relation: requires
    status: unknown
    evidence_ids: ["ev-029"]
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
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:aiohttp for tech:nemo-guardrails: PyPI requires_dist of nemoguardrails@0.25.0: aiohttp>=3.14.4 (source: https://pypi.org/pypi/nemoguardrails/json).'
    source_url: https://pypi.org/pypi/nemoguardrails/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:aiohttp-retry for tech:nemo-guardrails: PyPI requires_dist of nemoguardrails@0.25.0: aiohttp-retry>=2.9.0 (source: https://pypi.org/pypi/nemoguardrails/json).'
    source_url: https://pypi.org/pypi/nemoguardrails/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:onnx-runtime for tech:nemo-guardrails: PyPI requires_dist of nemoguardrails@0.25.0: onnxruntime>=1.17.0 (source: https://pypi.org/pypi/nemoguardrails/json).'
    source_url: https://pypi.org/pypi/nemoguardrails/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:httpx for tech:nemo-guardrails: PyPI requires_dist of nemoguardrails@0.25.0: httpx>=0.24.1 (source: https://pypi.org/pypi/nemoguardrails/json).'
    source_url: https://pypi.org/pypi/nemoguardrails/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:jinja2 for tech:nemo-guardrails: PyPI requires_dist of nemoguardrails@0.25.0: jinja2>=3.1.6 (source: https://pypi.org/pypi/nemoguardrails/json).'
    source_url: https://pypi.org/pypi/nemoguardrails/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:jsonschema for tech:nemo-guardrails: PyPI requires_dist of nemoguardrails@0.25.0: jsonschema<5.0.0,>=4.26.0 (source: https://pypi.org/pypi/nemoguardrails/json).'
    source_url: https://pypi.org/pypi/nemoguardrails/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:lark for tech:nemo-guardrails: PyPI requires_dist of nemoguardrails@0.25.0: lark>=1.1.7 (source: https://pypi.org/pypi/nemoguardrails/json).'
    source_url: https://pypi.org/pypi/nemoguardrails/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:nemo-guardrails: PyPI requires_dist of nemoguardrails@0.25.0: numpy>=1.21; python_full_version < "3.12" (source: https://pypi.org/pypi/nemoguardrails/json).'
    source_url: https://pypi.org/pypi/nemoguardrails/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:prompt-toolkit for tech:nemo-guardrails: PyPI requires_dist of nemoguardrails@0.25.0: prompt-toolkit>=3.0 (source: https://pypi.org/pypi/nemoguardrails/json).'
    source_url: https://pypi.org/pypi/nemoguardrails/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:protobuf for tech:nemo-guardrails: PyPI requires_dist of nemoguardrails@0.25.0: protobuf>=5.29.5 (source: https://pypi.org/pypi/nemoguardrails/json).'
    source_url: https://pypi.org/pypi/nemoguardrails/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:pydantic for tech:nemo-guardrails: PyPI requires_dist of nemoguardrails@0.25.0: pydantic<3.0,>=2.5 (source: https://pypi.org/pypi/nemoguardrails/json).'
    source_url: https://pypi.org/pypi/nemoguardrails/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:pyyaml for tech:nemo-guardrails: PyPI requires_dist of nemoguardrails@0.25.0: pyyaml>=6.0 (source: https://pypi.org/pypi/nemoguardrails/json).'
    source_url: https://pypi.org/pypi/nemoguardrails/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:rich for tech:nemo-guardrails: PyPI requires_dist of nemoguardrails@0.25.0: rich>=13.5.2 (source: https://pypi.org/pypi/nemoguardrails/json).'
    source_url: https://pypi.org/pypi/nemoguardrails/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:typer for tech:nemo-guardrails: PyPI requires_dist of nemoguardrails@0.25.0: typer>=0.8 (source: https://pypi.org/pypi/nemoguardrails/json).'
    source_url: https://pypi.org/pypi/nemoguardrails/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:tqdm for tech:nemo-guardrails: PyPI requires_dist of nemoguardrails@0.25.0: tqdm<5.0,>=4.65; extra == "all" (source: https://pypi.org/pypi/nemoguardrails/json).'
    source_url: https://pypi.org/pypi/nemoguardrails/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: relationship requires tech:streamlit for tech:nemo-guardrails: PyPI requires_dist of nemoguardrails@0.25.0: streamlit<2.0.0,>=1.37.0; extra == "all" (source: https://pypi.org/pypi/nemoguardrails/json).'
    source_url: https://pypi.org/pypi/nemoguardrails/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: 'Staging draft evidence: relationship requires tech:tornado for tech:nemo-guardrails: PyPI requires_dist of nemoguardrails@0.25.0: tornado>=6.6; extra == "all" (source: https://pypi.org/pypi/nemoguardrails/json).'
    source_url: https://pypi.org/pypi/nemoguardrails/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-022
    claim: 'Staging draft evidence: relationship requires tech:pandas for tech:nemo-guardrails: PyPI requires_dist of nemoguardrails@0.25.0: pandas<3.0.0,>=1.4.0; extra == "all" (source: https://pypi.org/pypi/nemoguardrails/json).'
    source_url: https://pypi.org/pypi/nemoguardrails/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-023
    claim: 'Staging draft evidence: relationship requires tech:openai-api for tech:nemo-guardrails: PyPI requires_dist of nemoguardrails@0.25.0: openai<3.0.0,>=1.0.0; extra == "all" (source: https://pypi.org/pypi/nemoguardrails/json).'
    source_url: https://pypi.org/pypi/nemoguardrails/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-024
    claim: 'Staging draft evidence: relationship requires tech:aiofiles for tech:nemo-guardrails: PyPI requires_dist of nemoguardrails@0.25.0: aiofiles>=24.1.0; extra == "all" (source: https://pypi.org/pypi/nemoguardrails/json).'
    source_url: https://pypi.org/pypi/nemoguardrails/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-025
    claim: 'Staging draft evidence: relationship requires tech:fastapi for tech:nemo-guardrails: PyPI requires_dist of nemoguardrails@0.25.0: fastapi>=0.103.0; extra == "all" (source: https://pypi.org/pypi/nemoguardrails/json).'
    source_url: https://pypi.org/pypi/nemoguardrails/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-026
    claim: 'Staging draft evidence: relationship requires tech:uvicorn for tech:nemo-guardrails: PyPI requires_dist of nemoguardrails@0.25.0: uvicorn>=0.23; extra == "all" (source: https://pypi.org/pypi/nemoguardrails/json).'
    source_url: https://pypi.org/pypi/nemoguardrails/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-027
    claim: 'Staging draft evidence: relationship requires tech:watchdog for tech:nemo-guardrails: PyPI requires_dist of nemoguardrails@0.25.0: watchdog>=3.0.0; extra == "all" (source: https://pypi.org/pypi/nemoguardrails/json).'
    source_url: https://pypi.org/pypi/nemoguardrails/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-028
    claim: 'Staging draft evidence: relationship requires tech:prometheus-client for tech:nemo-guardrails: PyPI requires_dist of nemoguardrails@0.25.0: prometheus-client<2.0.0,>=0.20.0; extra == "all" (source: https://pypi.org/pypi/nemoguardrails/json).'
    source_url: https://pypi.org/pypi/nemoguardrails/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-029
    claim: 'Staging draft evidence: relationship requires tech:nest-asyncio for tech:nemo-guardrails: PyPI requires_dist of nemoguardrails@0.25.0: nest-asyncio>=1.5.6; extra == "nest-asyncio" (source: https://pypi.org/pypi/nemoguardrails/json).'
    source_url: https://pypi.org/pypi/nemoguardrails/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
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
