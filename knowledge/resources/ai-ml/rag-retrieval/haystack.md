---
schema_version: 2.0.0
id: tech:haystack
record_revision: 3
kind: library
name: Haystack
aliases:
- deepset-haystack
- haystack-ai
summary: Open-source Python AI orchestration framework by deepset for building production RAG and agent pipelines from composable components (loaders, retrievers, LLM generators, routers).
primary_category: ai-ml
subcategory: rag-retrieval
tags:
- open-source
- rag
- llm
- python
- workflows
- agent-framework
maintainer:
  name: deepset
  type: company
  url: https://www.deepset.ai
external_ids:
  pypi_package: haystack-ai
  purl: pkg:pypi/haystack-ai
  github_repo: deepset-ai/haystack
  context7_id: /deepset-ai/haystack
links:
  official_site: https://haystack.deepset.ai
  documentation: https://docs.haystack.deepset.ai
  repository: https://github.com/deepset-ai/haystack
  changelog: https://github.com/deepset-ai/haystack/releases
  security_advisories: https://github.com/deepset-ai/haystack/security/advisories
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: Apache-2.0 open-source framework; deepset Cloud hosted deployments are a separate commercial offering.
  status: verified
  evidence_ids:
  - ev-001
platforms:
- linux
- macos
- cloud
languages:
- Python
software_status:
  state: active
  replaced_by: null
  note: Haystack v3.6.0 verified on 2026-12-11 from GitHub releases/latest; Apache-2.0 confirmed via GitHub license endpoint.
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 3.6.0
  lts: null
  tracked_majors:
  - major: '3'
    status: current
    released_at: null
    eol_at: null
    snapshot_path: null
    migration_url: null
fit:
  use_when:
  - statement: You are building a production RAG/agent pipeline in Python and want explicit, testable component graphs (ingest, embed, retrieve, generate) you can deploy anywhere.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You need a hosted scraping/RAG API with zero pipeline code (use Context.dev/Firecrawl-style services instead).
    evidence_ids:
    - ev-002
  - statement: Your stack is TypeScript-first; Haystack is Python-native (JS ports are separate projects).
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Composable, observable pipelines with a large integration ecosystem, traded against Python-only deployment and framework-version churn (2.x to 3.x).
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:context-dev
  relation: alternative_to
  source_version_range: '>=3.0'
  target_version_range: null
  conditions: Hosted web-context/RAG APIs when you do not want to operate ingestion and retrieval pipelines yourself.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:qdrant
  relation: works_with
  source_version_range: '>=3.0'
  target_version_range: '>=1.0'
  conditions: QdrantVectorStore is a first-class Haystack document store/retriever integration.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:python
  relation: works_with
  source_version_range: '>=3.0'
  target_version_range: '>=3.10'
  conditions: Python-native framework; pipelines run in standard Python services/containers.
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: local_code
  osv_ecosystem: pypi
  openssf_scorecard: 9.4
  permissions_required:
  - filesystem_read_write
  - network_outbound
  trust_notes: Haystack components fetch documents and call LLM APIs with your credentials; treat retrieved document content as untrusted prompt input and keep API keys in environment variables.
evidence:
- id: ev-001
  claim: Haystack v3.6.0 is the latest GitHub release of deepset-ai/haystack (2026-12-10) and the repository is Apache-2.0 licensed.
  source_url: https://github.com/deepset-ai/haystack/releases
  source_tier: tier1_official_primary
  version_scope: 3.6.0
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Haystack docs describe component/pipeline architecture, retrievers, generators, agents, and document stores for RAG.
  source_url: https://docs.haystack.deepset.ai
  source_tier: tier1_official_primary
  version_scope: 3.x
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official deepset-ai/haystack release v3.6.0 confirms Haystack version 3.6.0."
  source_url: "https://github.com/deepset-ai/haystack/releases/tag/v3.6.0"
  source_tier: "tier1_official_primary"
  version_scope: "3.6.0"
  observed_at: "2026-12-15"
unknowns:
- Integration package versions (haystack-integrations) track their own releases; pin framework + integrations together.
spec:
  package_ecosystem: PyPI
  package_name: haystack-ai
  install_command: pip install haystack-ai
  module_formats:
  - sdist
  - wheel
  runtime_requirements: Python >=3.10; provider SDKs installed via haystack-integrations packages
  tree_shakeable: false
  typescript_types: none
  zero_dependencies: false
---

# Haystack

## Overview
Haystack by deepset is an Apache-2.0 Python framework for building production LLM applications — primarily RAG and agents — from composable components wired into explicit pipelines. A pipeline declares nodes (document converters, splitters, embedders, retrievers, LLM generators, routers) and typed connections between them, so ingestion and query paths are testable, observable, and portable across model/vector-store providers. Haystack 3.x refines the component model with agents and tool calling built in.

## When to use
- Production RAG in Python where you own the pipeline: ingest PDFs/web docs, chunk, embed, hybrid-retrieve, generate.
- Agent workflows needing deterministic routing/guardrails between LLM calls rather than a single prompt chain.
- Teams wanting provider-swappable components (OpenAI/Anthropic/cohere, Qdrant/pgvector/Elasticsearch stores).

## When to avoid
- Zero-code hosted extraction/RAG (Context.dev, Firecrawl) — Haystack is a framework you operate.
- TypeScript-only stacks.

## Installation and setup
```bash
pip install "haystack-ai==3.6.0"
pip install "qdrant-haystack"   # example integration package (pin per Haystack 3.x)
```

## Configuration and usage
Assemble a minimal RAG pipeline in code:

```python
from haystack import Pipeline
from haystack.components.retrievers import InMemoryRetriever
from haystack.components.generators import OpenAIGenerator
from haystack_integrations.components.retrievers.qdrant import QdrantRetriever

pipe = Pipeline()
pipe.add_component("retriever", QdrantRetriever(document_store=store, top_k=5))
pipe.add_component("llm", OpenAIGenerator(model="gpt-5-mini"))
pipe.connect("retriever.documents", "llm.documents")
result = pipe.run({"retriever": {"query": "What is our refund policy?", "filters": {"field": "tenant", "operator": "==", "value": "acme"}},
                   "llm": {"generation_kwargs": {"temperature": 0.0}}})
```

Serialize pipelines to YAML (`pipe.dump()`) for deployment and diff pipeline changes in review.

## Limitations and trade-offs
- Framework churn: 2.x to 3.x changed component APIs; pin `haystack-ai` and integration packages together.
- You own ingestion quality (chunking, metadata, hybrid weights) — garbage in, garbage out.
- Python-only runtime; scale-out means packaging pipelines into your own services.

## Security and trust
- Retrieved documents are untrusted prompt content: isolate tenants with filters, and never interpolate document text into system prompts unchecked.
- Keep provider API keys in environment/secret manager; pipelines commonly log prompts — scrub before shipping logs.

## Version notes
- `3.6.0` is the latest verified stable release (2026-12-10, observed 2026-12-11).
- Track `haystack-integrations` releases separately; framework and integration versions interlock.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v3.6.0` and `Apache-2.0` license | GitHub deepset-ai/haystack releases + license | 2026-12-11 |
| `ev-002` | Component/pipeline RAG architecture and integrations | docs.haystack.deepset.ai | 2026-12-11 |

**Unknowns:** Pin framework + integration package versions together; their release trains differ.
