---
schema_version: 2.0.0
id: tech:txtai
record_revision: 1
kind: library
name: txtai
aliases:
- txtai by NeuML
summary: Python library for semantic search, embeddings pipelines, and LLM workflows with scalable indexing, databases, and API building blocks.
primary_category: ai-ml
subcategory: rag-retrieval
tags:
- open-source
- rag
- embeddings
- vector-search
- python
- llm
maintainer:
  name: NeuML
  type: company
  url: https://neuml.github.io/txtai
external_ids:
  pypi_package: txtai
  purl: pkg:pypi/txtai
  github_repo: neuml/txtai
  context7_id: /neuml/txtai
links:
  official_site: https://neuml.github.io/txtai
  documentation: https://neuml.github.io/txtai/api/
  repository: https://github.com/neuml/txtai
  changelog: https://github.com/neuml/txtai/releases
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: Apache-2.0 open-source library; model downloads and LLM providers are separate.
  status: verified
  evidence_ids:
  - ev-001
platforms:
- linux
- macos
- windows
- cloud
languages:
- Python
software_status:
  state: active
  replaced_by: null
  note: Actively maintained by NeuML; v9.15.0 verified on 2026-12-11.
verification:
  status: verified
  last_verified_at: '2026-12-11'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 9.15.0
  lts: null
  tracked_majors:
  - major: '9'
    status: current
    released_at: '2026-11-23'
    eol_at: null
    snapshot_path: null
    migration_url: null
fit:
  use_when:
  - statement: You build Python semantic search or RAG and want embeddings, indexing, SQL, and LLM plumbing in one library.
    evidence_ids:
    - ev-002
  - statement: You need scalable local indexing (ANN backends, sharding patterns) without operating a separate vector database.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You need a managed vector database service or multi-tenant hosted search; a dedicated engine fits better.
    evidence_ids:
    - ev-002
  - statement: You only need web scraping/context retrieval APIs, not an embeddings pipeline you run yourself.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Unified embeddings-to-LLM building blocks in-process, traded against running model downloads, indexes, and upgrades yourself.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:python
  relation: requires
  source_version_range: '>=9.15'
  target_version_range: null
  conditions: txtai is a Python library installed from PyPI.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:qdrant
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Qdrant is the dedicated-vector-database alternative when search is served as its own scalable service.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:haystack
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Haystack is the pipeline alternative when composable retrieval pipelines matter more than txtai's batteries-included modules.
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: local_code
  osv_ecosystem: PyPI
  openssf_scorecard: null
  permissions_required:
  - outbound_network
  - workspace_read_write
  trust_notes: txtai downloads embedding models and indexes your documents locally (or sends text to configured LLM providers); pin model revisions, keep corpora access-controlled, and review optional API exposure.
evidence:
- id: ev-001
  claim: txtai v9.15.0 is published on GitHub by neuml under the Apache-2.0 License.
  source_url: https://github.com/neuml/txtai/releases/tag/v9.15.0
  source_tier: tier1_official_primary
  version_scope: 9.15.0
  observed_at: '2026-12-11'
- id: ev-002
  claim: txtai documentation describes an all-in-one framework for semantic search, LLM orchestration, and language-model workflows.
  source_url: https://neuml.github.io/txtai
  source_tier: tier1_official_primary
  version_scope: 9.x
  observed_at: '2026-12-11'
- id: ev-003
  claim: The LICENSE file in the neuml/txtai repository is the Apache License 2.0 text.
  source_url: https://github.com/neuml/txtai/blob/master/LICENSE
  source_tier: tier1_official_primary
  version_scope: 9.15.0
  observed_at: '2026-12-11'
unknowns:
- Exact Embeddings configuration keys for txtai 9.15.0 should be confirmed in the pinned release documentation before copying older examples.
spec:
  package_ecosystem: PyPI
  package_name: txtai
  install_command: pip install txtai==9.15.0
  module_formats:
  - sdist
  - wheel
  runtime_requirements: Python 3.10+; embedding model backends (transformers/sentence-transformers) downloaded per configuration
  tree_shakeable: false
  typescript_types: none
  zero_dependencies: false
---


# txtai

## Overview
txtai is NeuML's Apache-2.0 Python library that bundles the pieces of semantic search and LLM applications: embedding pipelines, ANN indexing, optional SQL storage, extractive QA, and LLM orchestration utilities. It is designed to run in-process for applications and to scale indexing strategies as corpora grow.

## When to use
- Python semantic-search features embedded directly in your application process.
- RAG prototypes needing embeddings, chunking, storage, and retrieval without separate services.
- Offline/local deployments where documents must not leave your infrastructure except through providers you choose.

## When to avoid
- Multi-tenant hosted search where a dedicated vector database's operations model fits better.
- Pure web-context fetching; txtai indexes content you supply rather than crawling the web for you.

## Installation and setup
Install the pinned library (model backends download on first use per your configuration):

```bash
pip install txtai==9.15.0
```

## Configuration and usage
Build embeddings over a document corpus and search them; verify config keys against the 9.15.0 docs:

```python
from txtai.embeddings import Embeddings

embeddings = Embeddings(
    {
        "method": "transformers",
        "path": "sentence-transformers/all-MiniLM-L6-v2",
        "writable": True,
    }
)

documents = [
    (0, "Elasticsearch powers full-text search in many stacks.", None),
    (1, "Vector databases index embeddings for similarity search.", None),
    (2, "txtai can build embeddings and search them in-process.", None),
]
embeddings.index(documents)
print(embeddings.search("search documents by meaning", 2))
```
Persist the index for reuse and load it in serving processes:
```python
embeddings.save("index")
# in a serving process:
# embeddings.load("index")
```

## Limitations and trade-offs
- Model choice dominates quality and download/run cost; budget for embedding-model evaluation like any ML component.
- In-process indexing simplifies deployment but serving scale-out is your architecture work.
- txtai's broad surface (search, QA, LLM, workflows) means upgrades need regression tests over your pipelines.

## Security and trust
- Keep indexed corpora access-controlled like any search index containing private documents.
- Confirm save/load argument names in the 9.15.0 documentation before scripting index persistence.

## Version notes
- `v9.15.0` is the latest verified stable release as of 2026-12-11 (published 2026-11-23).
- Pin both the txtai version and the embedding model revision your indexes were built with.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | txtai v9.15.0 is published on GitHub by neuml under the Apache-2.0 License. | https://github.com/neuml/txtai/releases/tag/v9.15.0 | 2026-12-11 |
| `ev-002` | txtai documentation describes an all-in-one framework for semantic search, LLM orchestration, and language-model workflows. | https://neuml.github.io/txtai | 2026-12-11 |
| `ev-003` | The LICENSE file in the neuml/txtai repository is the Apache License 2.0 text. | https://github.com/neuml/txtai/blob/master/LICENSE | 2026-12-11 |

**Unknowns:** Exact Embeddings configuration keys for txtai 9.15.0 should be confirmed in the pinned release documentation before copying older examples.
