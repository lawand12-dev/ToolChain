---
schema_version: 2.0.0
id: tech:ragflow
record_revision: 1
kind: framework
name: RAGFlow
aliases:
- RAGFlow by InfinFlow
summary: Open-source RAG engine that deep-parses PDFs and office documents, indexes chunks with hybrid search, and serves chat/API retrieval applications.
primary_category: ai-ml
subcategory: rag-retrieval
tags:
- open-source
- rag
- llm
- hybrid-search
- self-hosted
maintainer:
  name: InfinFlow
  type: company
  url: https://ragflow.io
external_ids:
  github_repo: infiniflow/ragflow
  context7_id: /infiniflow/ragflow
links:
  official_site: https://ragflow.io
  documentation: https://ragflow.io/docs/dev/
  repository: https://github.com/infiniflow/ragflow
  changelog: https://github.com/infiniflow/ragflow/releases
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: freemium
  summary: Apache-2.0 self-hosted RAGFlow is free to run; hosted/commercial offerings are separate.
  status: verified
  evidence_ids:
  - ev-001
  - ev-004
  tiers:
    - name: Free
      price_usd_month: 0
      summary: $0 for evaluation with 1 seat, 100MB storage and 500 parsing pages/month.
    - name: Small team
      price_usd_month: 59
      summary: $59/month with 5 seats, 5GB storage and 5,000 parsing pages/month.
    - name: Medium team
      price_usd_month: 259
      summary: $259/month with 20 seats, 50GB storage and 20,000 parsing pages/month.
    - name: Enterprise
      price_usd_month: null
      summary: Custom seats, storage and parsing quotas; contact sales.
platforms:
- linux
- macos
- cloud
languages:
- Python
- TypeScript
- Go
software_status:
  state: active
  replaced_by: null
  note: Actively maintained by InfinFlow; v1.1.0 verified on 2026-12-11.
verification:
  status: verified
  last_verified_at: '2026-12-11'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 1.1.0
  lts: null
  tracked_majors:
  - major: '1'
    status: current
    released_at: '2026-12-07'
    eol_at: null
    snapshot_path: null
    migration_url: null
fit:
  use_when:
  - statement: You need end-to-end RAG over messy PDFs, tables, and scanned documents rather than plain text splitting.
    evidence_ids:
    - ev-002
  - statement: You want a self-hosted, UI-driven knowledge-base and chat service instead of assembling parsers, indexes, and APIs yourself.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You only need web scraping/context APIs; a hosted retrieval service avoids operating the Docker stack.
    evidence_ids:
    - ev-002
  - statement: You need code-level pipeline control (custom chunkers/retrievers) more than a batteries-included engine.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Strong document understanding out of the box, traded against operating a multi-service Docker stack and learning its dataset/chat abstractions.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:docker
  relation: requires
  source_version_range: '>=1.1'
  target_version_range: null
  conditions: RAGFlow's reference deployment runs its service stack with Docker Compose from the repository.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:llama-index
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: LlamaIndex is the code-first Python alternative when you build the pipeline yourself.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:haystack
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Haystack is the pipeline-framework alternative when custom retrieval graphs matter more than a packaged engine.
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
  - outbound_network
  - workspace_read_write
  trust_notes: RAGFlow ingests your documents into its own stores and sends chunks to configured LLM/embedding providers; review data-flow/retention, pin the v1.1.0 tag, and keep admin ports on trusted networks.
evidence:
- id: ev-001
  claim: RAGFlow v1.1.0 is published on GitHub by infiniflow under the Apache-2.0 License.
  source_url: https://github.com/infiniflow/ragflow/releases/tag/v1.1.0
  source_tier: tier1_official_primary
  version_scope: 1.1.0
  observed_at: '2026-12-11'
- id: ev-002
  claim: RAGFlow describes an open-source RAG engine that deep-parses documents and serves retrieval-augmented generation applications.
  source_url: https://ragflow.io
  source_tier: tier1_official_primary
  version_scope: 1.x
  observed_at: '2026-12-11'
- id: ev-003
  claim: The LICENSE file in the infiniflow/ragflow repository is the Apache License 2.0 text.
  source_url: https://github.com/infiniflow/ragflow/blob/main/LICENSE
  source_tier: tier1_official_primary
  version_scope: 1.1.0
  observed_at: '2026-12-11'
- id: ev-004
  claim: Official RAGFlow pricing page lists Free at $0, Small team at $59/month, Medium team at $259/month, and Enterprise at custom pricing, billed monthly in USD.
  source_url: https://ragflow.io/pricing/details
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
unknowns:
- Exact default service composition and docker/.env keys in the v1.1.0 Docker stack should be confirmed in docker/.env at that tag before automating deployment.
spec:
  domain: rag_engine_and_retrieval_service
  primary_languages:
  - Python
  - TypeScript
  rendering_or_execution_model: 'Dockerized multi-service RAG engine: document parsing and chunking, hybrid indexing, retrieval, and LLM chat APIs'
  install_command: git clone https://github.com/infiniflow/ragflow && cd ragflow/docker && docker compose up -d
  routing_model: null
  deployment_targets:
  - linux
  - docker
  - cloud
  built_in_capabilities:
  - deep_document_parsing
  - pdf_table_reading
  - hybrid_search
  - multiple_ingestion_connectors
  - chat_workflows
  - api_services
  starter_cli: docker compose up -d (from ragflow/docker)
---


# RAGFlow

## Overview
RAGFlow is InfinFlow's Apache-2.0 open-source RAG engine. It deep-parses PDFs (including tables and scanned pages), chunks content with template-aware strategies, indexes it for hybrid retrieval, and exposes dataset management, chat workflows, and APIs through a Dockerized multi-service stack.

## When to use
- Knowledge bases built on PDFs, manuals, financial reports, and other layout-heavy documents.
- Teams wanting a self-hosted RAG service with UI dataset management instead of hand-rolled ingestion pipelines.
- Prototypes-to-production chat over private documents where parsing quality is the bottleneck.

## When to avoid
- Pure web-context retrieval where hosted scraping/search APIs remove infrastructure entirely.
- Code-first RAG research needing low-level control over every pipeline stage.

## Installation and setup
Clone the pinned release and start the Docker Compose stack from the `docker` directory:

```bash
git clone --branch v1.1.0 --depth 1 https://github.com/infiniflow/ragflow.git
cd ragflow/docker && docker compose up -d
docker compose ps
```

## Configuration and usage
Deployment configuration lives in `docker/.env` (ports, doc-engine and resource choices) in the cloned release; review it before first run and keep secrets out of version control:

```bash
# ragflow/docker/.env — review at the pinned tag, then adjust locally:
# SVR_HTTP_PORT=80            # host port for the web UI/API
# DOC_ENGINE=elasticsearch     # or the bundled alternative engine in this release
# (set provider API keys for chat/embedding models in the UI or env, never commit them)
```
After `docker compose up -d`, open the web UI, add an LLM/embedding provider, create a dataset, upload documents, and attach the dataset to a chat assistant.
```bash
# verify services are up before onboarding users:
docker compose -f ragflow/docker/docker-compose.yml ps
curl -fsS http://127.0.0.1:${SVR_HTTP_PORT:-80}/ >/dev/null && echo "RAGFlow UI reachable"
```

## Limitations and trade-offs
- Operating the full stack (search engine, object storage, databases, app services) is real infrastructure work.
- Deep parsing improves recall on complex PDFs but indexing large corpora costs CPU and time; profile chunking templates.
- Version 1.x moves quickly; pin the tag and test upgrades against your document corpus.

## Security and trust
- Documents you upload may be sent to external embedding/LLM providers you configure; audit data residency and provider retention.
- Keep the admin/UI ports bound to trusted networks and change all default credentials on first boot.

## Version notes
- `v1.1.0` is the latest verified stable release as of 2026-12-11 (published 2026-12-07).
- Deploy from the matching git tag's `docker/` directory so compose and .env defaults stay consistent.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | RAGFlow v1.1.0 is published on GitHub by infiniflow under the Apache-2.0 License. | https://github.com/infiniflow/ragflow/releases/tag/v1.1.0 | 2026-12-11 |
| `ev-002` | RAGFlow describes an open-source RAG engine that deep-parses documents and serves retrieval-augmented generation applications. | https://ragflow.io | 2026-12-11 |
| `ev-003` | The LICENSE file in the infiniflow/ragflow repository is the Apache License 2.0 text. | https://github.com/infiniflow/ragflow/blob/main/LICENSE | 2026-12-11 |
| `ev-004` | RAGFlow Free, Small team, Medium team and Enterprise prices | RAGFlow pricing | 2026-12-11 |

**Unknowns:** Exact default service composition and docker/.env keys in the v1.1.0 Docker stack should be confirmed in docker/.env at that tag before automating deployment.
