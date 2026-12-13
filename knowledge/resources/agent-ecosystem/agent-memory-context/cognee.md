---
schema_version: "2.0.0"
id: "tech:cognee"
record_revision: 2
kind: "library"
name: "Cognee"
aliases: ["cognee-ai"]
summary: "Open-source Python AI memory layer that builds a knowledge graph plus vector store from documents so agents can search and reason over context."
primary_category: "agent-ecosystem"
subcategory: "agent-memory-context"
tags: ["open-source", "rag", "llm", "python", "graph-database", "vector-search", "agent-framework"]
maintainer:
  name: "Topoteretes"
  type: "company"
  url: "https://www.cognee.ai"
external_ids:
  github_repo: "topoteretes/cognee"
  pypi_package: "cognee"
  purl: "pkg:pypi/cognee"
links:
  official_site: "https://www.cognee.ai"
  documentation: "https://docs.cognee.ai"
  repository: "https://github.com/topoteretes/cognee"
  changelog: "https://github.com/topoteretes/cognee/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source library; hosted Cognee offerings and LLM/vector providers are separate."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Memory/knowledge-graph layer (add, cognify, search) over your choice of graph/vector stores and LLM providers."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.6.12"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2024-03-13"
    - major: '1'
      status: current
      released_at: "2026-04-11"
fit:
  use_when:
    - {"statement": "You want agent memory built from documents as a queryable knowledge graph plus vectors, without hand-wiring a RAG pipeline.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need relationship-aware retrieval over ingested content in a Python service.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need a fully managed hosted RAG/search API with zero pipeline operation.", "evidence_ids": ["ev-001"]}
    - {"statement": "Your stack requires a specific graph/vector backend Cognee does not support in your pinned version.", "evidence_ids": ["ev-001"]}
  tradeoffs:
    - {"statement": "Graph-plus-vector memory abstraction trades against operating ingestion, embeddings, and store backends yourself.", "evidence_ids": ["ev-001"]}
relationships:
  - {"target_id": "tech:llama-index", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both support document-grounded LLM apps; Cognee emphasises persistent graph memory, LlamaIndex emphasises indexing/query engines.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:ragflow", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Open-source RAG product alternative focused on end-to-end retrieval apps rather than an embeddable memory library.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - target_id: tech:aiofiles
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:aiohttp
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:aiosqlite
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:alembic
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:cbor2
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:cryptography
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:dlt
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:fastapi
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:filelock
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:gunicorn
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:huggingface-hub
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:jinja2
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:litellm
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:networkx
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:onnx-runtime
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:openai-api
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:pydantic-settings
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-025"]
  - target_id: tech:pypdf
    relation: requires
    status: unknown
    evidence_ids: ["ev-026"]
  - target_id: tech:python-dotenv
    relation: requires
    status: unknown
    evidence_ids: ["ev-027"]
  - target_id: tech:python-multipart
    relation: requires
    status: unknown
    evidence_ids: ["ev-028"]
  - target_id: tech:sqlalchemy
    relation: requires
    status: unknown
    evidence_ids: ["ev-029"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_read_write", "network_outbound"]
  trust_notes: "Ingested documents become prompt context; isolate tenants in separate stores/datasets, scrub secrets before cognify, and keep provider keys in environment variables."
evidence:
  - {"id": "ev-001", "claim": "Cognee repository is Apache-2.0 licensed and describes an open-source AI memory layer building knowledge graphs from data.", "source_url": "https://github.com/topoteretes/cognee", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Cognee documentation describes adding data, cognifying into a knowledge graph, and searching the resulting memory.", "source_url": "https://docs.cognee.ai", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms cognee latest stable version 1.6.12 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/cognee/json","source_tier":"tier2_registry_advisory","version_scope":"1.6.12","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:cognee: versions.tracked_majors (source: https://pypi.org/pypi/cognee/json).'
    source_url: https://pypi.org/pypi/cognee/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:aiofiles for tech:cognee: PyPI requires_dist of cognee@1.6.12: aiofiles>=23.2.1 (source: https://pypi.org/pypi/cognee/json).'
    source_url: https://pypi.org/pypi/cognee/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:aiohttp for tech:cognee: PyPI requires_dist of cognee@1.6.12: aiohttp<4.0.0,>=3.13.5 (source: https://pypi.org/pypi/cognee/json).'
    source_url: https://pypi.org/pypi/cognee/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:aiosqlite for tech:cognee: PyPI requires_dist of cognee@1.6.12: aiosqlite<1.0.0,>=0.20.0 (source: https://pypi.org/pypi/cognee/json).'
    source_url: https://pypi.org/pypi/cognee/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:alembic for tech:cognee: PyPI requires_dist of cognee@1.6.12: alembic<2,>=1.13.3 (source: https://pypi.org/pypi/cognee/json).'
    source_url: https://pypi.org/pypi/cognee/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:cbor2 for tech:cognee: PyPI requires_dist of cognee@1.6.12: cbor2>=5.8.0 (source: https://pypi.org/pypi/cognee/json).'
    source_url: https://pypi.org/pypi/cognee/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:cryptography for tech:cognee: PyPI requires_dist of cognee@1.6.12: cryptography<51,>=43.0.0 (source: https://pypi.org/pypi/cognee/json).'
    source_url: https://pypi.org/pypi/cognee/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:dlt for tech:cognee: PyPI requires_dist of cognee@1.6.12: dlt[sqlalchemy]<1.31,>=1.9.0 (source: https://pypi.org/pypi/cognee/json).'
    source_url: https://pypi.org/pypi/cognee/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:fastapi for tech:cognee: PyPI requires_dist of cognee@1.6.12: fastapi<1.0.0,>=0.116.2 (source: https://pypi.org/pypi/cognee/json).'
    source_url: https://pypi.org/pypi/cognee/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:filelock for tech:cognee: PyPI requires_dist of cognee@1.6.12: filelock>=3.12.0 (source: https://pypi.org/pypi/cognee/json).'
    source_url: https://pypi.org/pypi/cognee/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:gunicorn for tech:cognee: PyPI requires_dist of cognee@1.6.12: gunicorn<24,>=20.1.0 (source: https://pypi.org/pypi/cognee/json).'
    source_url: https://pypi.org/pypi/cognee/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:huggingface-hub for tech:cognee: PyPI requires_dist of cognee@1.6.12: huggingface-hub<1,>=0.34 (source: https://pypi.org/pypi/cognee/json).'
    source_url: https://pypi.org/pypi/cognee/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:jinja2 for tech:cognee: PyPI requires_dist of cognee@1.6.12: jinja2<4,>=3.1.3 (source: https://pypi.org/pypi/cognee/json).'
    source_url: https://pypi.org/pypi/cognee/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:litellm for tech:cognee: PyPI requires_dist of cognee@1.6.12: litellm<2.0.0,>=1.102.2 (source: https://pypi.org/pypi/cognee/json).'
    source_url: https://pypi.org/pypi/cognee/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:networkx for tech:cognee: PyPI requires_dist of cognee@1.6.12: networkx<4,>=3.4.2 (source: https://pypi.org/pypi/cognee/json).'
    source_url: https://pypi.org/pypi/cognee/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:cognee: PyPI requires_dist of cognee@1.6.12: numpy<=4.0.0,>=1.26.4 (source: https://pypi.org/pypi/cognee/json).'
    source_url: https://pypi.org/pypi/cognee/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: relationship requires tech:onnx-runtime for tech:cognee: PyPI requires_dist of cognee: onnxruntime<=1.23.2 (source: https://pypi.org/pypi/cognee/json).'
    source_url: https://pypi.org/pypi/cognee/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: 'Staging draft evidence: relationship requires tech:openai-api for tech:cognee: PyPI requires_dist of cognee@1.6.12: openai>=1.80.1 (source: https://pypi.org/pypi/cognee/json).'
    source_url: https://pypi.org/pypi/cognee/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-022
    claim: 'Staging draft evidence: relationship requires tech:packaging for tech:cognee: PyPI requires_dist of cognee@1.6.12: packaging>=24.0 (source: https://pypi.org/pypi/cognee/json).'
    source_url: https://pypi.org/pypi/cognee/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-023
    claim: 'Staging draft evidence: relationship requires tech:pandas for tech:cognee: PyPI requires_dist of cognee@1.6.12: pandas<4.0.0,>=2.2.2 (source: https://pypi.org/pypi/cognee/json).'
    source_url: https://pypi.org/pypi/cognee/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-024
    claim: 'Staging draft evidence: relationship requires tech:pydantic-settings for tech:cognee: PyPI requires_dist of cognee@1.6.12: pydantic-settings!=2.12.*,!=2.13.*,!=2.14.0,!=2.14.1,<3,>=2.7.0 (source: https://pypi.org/pypi/cognee/json).'
    source_url: https://pypi.org/pypi/cognee/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-025
    claim: 'Staging draft evidence: relationship requires tech:pydantic for tech:cognee: PyPI requires_dist of cognee@1.6.12: pydantic>=2.13 (source: https://pypi.org/pypi/cognee/json).'
    source_url: https://pypi.org/pypi/cognee/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-026
    claim: 'Staging draft evidence: relationship requires tech:pypdf for tech:cognee: PyPI requires_dist of cognee@1.6.12: pypdf<7.0.0,>=6.6.2 (source: https://pypi.org/pypi/cognee/json).'
    source_url: https://pypi.org/pypi/cognee/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-027
    claim: 'Staging draft evidence: relationship requires tech:python-dotenv for tech:cognee: PyPI requires_dist of cognee@1.6.12: python-dotenv<2.0.0,>=1.0.1 (source: https://pypi.org/pypi/cognee/json).'
    source_url: https://pypi.org/pypi/cognee/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-028
    claim: 'Staging draft evidence: relationship requires tech:python-multipart for tech:cognee: PyPI requires_dist of cognee@1.6.12: python-multipart<1.0.0,>=0.0.22 (source: https://pypi.org/pypi/cognee/json).'
    source_url: https://pypi.org/pypi/cognee/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-029
    claim: 'Staging draft evidence: relationship requires tech:sqlalchemy for tech:cognee: PyPI requires_dist of cognee@1.6.12: sqlalchemy<3.0.0,>=2.0.39 (source: https://pypi.org/pypi/cognee/json).'
    source_url: https://pypi.org/pypi/cognee/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Default graph/vector backends, embedding/LLM provider defaults, and search APIs evolve across releases; pin versions and check docs."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "cognee"
  install_command: "pip install cognee"
  module_formats: ["python", "wheel"]
  runtime_requirements: "Python service with configured LLM and graph/vector backends (environment variables); defaults vary by version"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# Cognee

## Overview
Cognee is an open-source AI memory layer for agents: you add documents or data, Cognee extracts entities and relationships into a knowledge graph alongside vector embeddings (cognify), and applications search that combined memory when answering. It is a library you operate inside your Python service, with pluggable LLM and store backends.

## When to use
- Agent memory over document corpora where relationships between entities matter.
- Python RAG services that want graph-plus-vector retrieval behind one add/search API.

## When to avoid
- Zero-operations hosted RAG/search, where a managed service fits better.
- Stacks that cannot run Cognee's required backends for their data-residency constraints.

## Installation and setup
Install the Python package and configure LLM/store providers via environment per the docs:
```bash
pip install cognee
```

## Configuration and usage
Ingest text, build the graph memory, then search it (check the current search signature in docs for your pinned version):
```python
import asyncio
import cognee


async def main() -> None:
    await cognee.add("Our billing service retries payments three times with backoff.")
    await cognee.cognify()
    results = await cognee.search(query_text="How does billing retry failed payments?")
    print(results)


asyncio.run(main())
```

## Limitations and trade-offs
- You operate data quality: noisy documents produce noisy graphs and misleading retrieval.
- Backend and API defaults move between releases; pin cognee and store/provider versions together.

## Security and trust
- Treat ingested content as untrusted prompt input and enforce tenant separation in datasets/stores.
- Keep LLM and database credentials in environment/secret manager; never commit them with ingested corpora.

## Version notes
- Releases are versioned on GitHub/PyPI; pin cognee with its graph/vector backends from that release's docs.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Cognee GitHub repository | https://github.com/topoteretes/cognee | 2026-12-11 |
| `ev-002` | Cognee documentation | https://docs.cognee.ai | 2026-12-11 |

**Unknowns:** Default graph/vector backends, embedding/LLM provider defaults, and search APIs evolve across releases; pin versions and check docs. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
