---
schema_version: "2.0.0"
id: "tech:llama-index"
record_revision: 1
kind: "library"
name: "LlamaIndex"
aliases: ["llama_index", "LlamaIndex framework"]
summary: "MIT-licensed Python framework for building RAG and LLM applications over private data, with data connectors, index/query abstractions, agents, and workflows."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source", "llm-sdk", "rag", "python", "agent-framework", "vector-search"]
maintainer:
  name: "LlamaIndex (Run) team"
  type: "company"
  url: "https://www.llamaindex.ai"
external_ids:
  github_repo: "run-llama/llama_index"
  purl: "pkg:pypi/llama-index"
  pypi_package: "llama-index"
  context7_id: "/run-llama/llama_index"
links:
  official_site: "https://www.llamaindex.ai"
  documentation: "https://docs.llamaindex.ai/en/stable/"
  repository: "https://github.com/run-llama/llama_index"
  changelog: "https://github.com/run-llama/llama_index/releases"
  security_advisories: "https://github.com/run-llama/llama_index/security/adversories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source library; managed LlamaCloud services and underlying LLM/embedding provider APIs are billed separately."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained monorepo (llama-index-core tracks the umbrella version); v0.14.26 verified on 2026-12-11 via GitHub releases and PyPI."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "0.14.26"
  lts: null
  tracked_majors:
    - major: "0"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You are building RAG/agent applications over private documents and want connectors, ingestion, indexing, and query engines behind one Python API."
      evidence_ids: ["ev-002"]
    - statement: "You need pluggable vector stores, embedding models, and node parsers without wiring each integration by hand."
      evidence_ids: ["ev-001", "ev-002"]
  avoid_when:
    - statement: "Your app is a simple hosted-LLM chat with no private-data retrieval; a provider SDK or Vercel AI SDK is leaner."
      evidence_ids: ["ev-002"]
    - statement: "You need a TypeScript-first stack, where the Python-centric ecosystem is a poor fit."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "A large integration surface (hundreds of connector/store packages) trades off against dependency weight and fast 0.x API churn — pin versions."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:python"
    relation: "requires"
    source_version_range: ">=0.14"
    target_version_range: ">=3.10"
    conditions: "LlamaIndex is a Python library; run it on a supported CPython 3.10+ interpreter."
    status: "verified"
    evidence_ids: ["ev-001"]
  - target_id: "tech:langgraph"
    relation: "works_with"
    source_version_range: ">=0.14"
    target_version_range: ">=0.2"
    conditions: "LlamaIndex retrieval/agents can be exposed as tools inside LangGraph agent graphs."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:qdrant"
    relation: "integrates_with"
    source_version_range: null
    target_version_range: null
    conditions: "LlamaIndex indexes documents in Qdrant as a vector store for retrieval workloads."
    status: "verified"
    evidence_ids: ["ev-004"]
  - target_id: tech:nltk
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["outbound_https", "llm_provider_api_keys", "filesystem_read"]
  trust_notes: "Ingested documents and retrieved chunks become model context; treat untrusted corpora as prompt-injection surface and keep provider keys in environment variables."
evidence:
  - id: "ev-001"
    claim: "LlamaIndex v0.14.26 is published on GitHub under MIT, matching PyPI llama-index 0.14.26."
    source_url: "https://github.com/run-llama/llama_index/releases/tag/v0.14.26"
    source_tier: "tier1_official_primary"
    version_scope: "0.14.26"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official LlamaIndex documentation covers data connectors, indexes, query engines, agents, workflows, and vector-store integrations."
    source_url: "https://docs.llamaindex.ai/en/stable/"
    source_tier: "tier1_official_primary"
    version_scope: "0.14.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official changelog or releases page for LlamaIndex lists versioned releases and changes."
    source_url: "https://github.com/run-llama/llama_index/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.14.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official site for LlamaIndex describes the product, its features, and intended use."
    source_url: "https://www.llamaindex.ai"
    source_tier: "tier1_official_primary"
    version_scope: "0.14.x"
    observed_at: "2026-12-11"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:nltk for tech:llama-index: PyPI requires_dist of llama-index@0.14.26: nltk>=3.9.3 (source: https://pypi.org/pypi/llama-index/json).'
    source_url: https://pypi.org/pypi/llama-index/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Integration packages (llama-index-*) version independently of the core 0.14.26 release; pin each integration package you install."
spec:
  package_ecosystem: "PyPI"
  package_name: "llama-index"
  install_command: "pip install llama-index==0.14.26"
  module_formats: ["sdist", "wheel"]
  runtime_requirements: "Python >=3.10; provider SDKs installed per integration package"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# LlamaIndex

## Overview
LlamaIndex is an MIT-licensed Python framework for connecting LLMs to private data. Its core abstractions — documents/nodes, indexes (vector store, summary, keyword), storage contexts, query engines, and chat engines — let you ingest data from 100+ sources (PDFs, databases, APIs, SaaS tools), chunk and embed it, and query it with retrieval-augmented prompts or multi-step agents. A companion ecosystem of integration packages (`llama-index-vector-stores-*`, `llama-index-llms-*`, `llama-index-embeddings-*`) and higher-level Workflows/AgentWorkflow patterns build on the small `llama-index-core` package.

## When to use
- RAG over internal docs/notes/tickets where ingestion + retrieval quality is the product.
- Prototyping agents that must ground answers in your corpus before moving to a heavier orchestration stack.
- Swapping vector stores (Chroma, pgvector, Qdrant, in-memory) or embedding providers behind one API.

## When to avoid
- Simple chat completions without retrieval; use a provider SDK directly.
- TypeScript-only teams unwilling to run a Python service for the retrieval layer.

## Installation and setup
Install the pinned umbrella package plus the integrations you need:

```bash
pip install llama-index==0.14.26
export OPENAI_API_KEY="sk-..."   # or configure your chosen LLM/embedding provider
```

## Configuration and usage
Index a handful of documents and query them with citations-ready responses:

```python
from llama_index.core import Document, VectorStoreIndex

documents = [
    Document(text="Deploy runbook: roll back via `kubectl rollout undo deployment/api`."),
    Document(text="The API MUST emit OpenTelemetry traces for every request."),
]
index = VectorStoreIndex.from_documents(documents)
query_engine = index.as_query_engine(similarity_top_k=2)
response = query_engine.query("How do I roll back a bad API deploy?")
print(response)
```

Scale the same pattern by replacing `Document` lists with readers (`SimpleDirectoryReader`, database/API loaders), persisting the index to a vector store, and adding router/query-transformation strategies from `llama_index.core`.

## Limitations and trade-offs
- Pre-1.0 (`0.14.x`) API churn: pin `llama-index` and every `llama-index-*` integration version in lockfiles.
- The umbrella install pulls a large dependency graph; production services often depend on `llama-index-core` plus only needed integrations.
- Retrieval quality still depends on chunking/embedding choices — the framework does not remove the need for evals.

## Security and trust
- Treat ingested content as untrusted instructions: retrieved text can carry prompt injection aimed at your agent.
- Keep provider API keys in environment/secret managers; embedding a corpus sends text to your chosen embedding provider.
- Scope vector-store credentials per environment; a leaked store leaks the corpus.

## Version notes
- `v0.14.26` is the latest verified stable release as of 2026-12-11 (GitHub `releases/latest`, MIT; PyPI `llama-index` / `llama-index-core` 0.14.26).
- Integration packages version separately; record their exact versions alongside core in lockfiles.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v0.14.26` and `MIT` license | GitHub release + license | 2026-12-11 |
| `ev-002` | Connectors, indexes, query/chat engines, agents | docs.llamaindex.ai | 2026-12-11 |
| `ev-003` | Releases and changelog | GitHub releases | 2026-12-11 |
| `ev-004` | Official site | Official site | 2026-12-11 |

**Unknowns:** Integration-package versions are independent of core; pin each `llama-index-*` package separately.
