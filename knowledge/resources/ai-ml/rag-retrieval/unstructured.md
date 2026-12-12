---
schema_version: "2.0.0"
id: "tech:unstructured"
record_revision: 1
kind: "library"
name: "Unstructured"
aliases: ["unstructured-io"]
summary: "Apache-2.0 open-source library for converting PDFs, Office docs, HTML, and email into structured elements for LLM/RAG pipelines."
primary_category: "ai-ml"
subcategory: "rag-retrieval"
tags: ["open-source", "python", "rag", "documentation", "llm"]
maintainer:
  name: "Unstructured Technologies"
  type: "company"
  url: "https://unstructured.io"
external_ids:
  github_repo: "Unstructured-IO/unstructured"
  pypi_package: "unstructured"
  purl: "pkg:pypi/unstructured"
links:
  official_site: "https://unstructured.io"
  documentation: "https://docs.unstructured.io"
  repository: "https://github.com/Unstructured-IO/unstructured"
  changelog: "https://github.com/Unstructured-IO/unstructured/releases"
  pricing: "https://unstructured.io/pricing"
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source library; optional Unstructured API/platform services are billed separately."
  status: "verified"
  evidence_ids: ["ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Open-source core library with optional partitioning extras per file type; exact latest version not asserted here."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.27.39"
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": "2022-09-26"}]
fit:
  use_when:
    - {"statement": "You need to turn messy documents (PDF/Word/HTML/email) into typed, chunkable elements before embedding in a RAG pipeline.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You want a fully managed hosted parsing API with SLAs and no local dependencies; evaluate the commercial Unstructured API instead.", "evidence_ids": ["ev-002"]}
  tradeoffs:
    - {"statement": "High-fidelity PDF partitioning pulls heavy optional dependencies (OCR, layout models) that complicate installs.", "evidence_ids": ["ev-002"]}
relationships:
  - {"target_id": "tech:llama-index", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "LlamaIndex loads Unstructured's structured elements as documents/nodes for indexing.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:haystack", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "Haystack converters accept structured document output for RAG pipelines.", "status": "conditional", "evidence_ids": ["ev-001"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["filesystem_read", "network_access", "api_key"]
  trust_notes: "Documents are untrusted input: partition locally where possible, pin optional extras, and treat extracted text as prompt-injection surface downstream."
evidence:
  - {"id": "ev-001", "claim": "Unstructured is an Apache-2.0 open-source library on GitHub for ingesting and pre-processing documents for LLMs.", "source_url": "https://github.com/Unstructured-IO/unstructured/blob/main/LICENSE.md", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official Unstructured documentation covers partitioning strategies for PDF, HTML, Office, and email document types.", "source_url": "https://docs.unstructured.io", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms unstructured latest stable version 0.27.39 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/unstructured/json","source_tier":"tier2_registry_advisory","version_scope":"0.27.39","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Tracked majors (0) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/unstructured/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
unknowns: ["No exact latest-stable version is asserted here; pin the unstructured wheel plus the extras (e.g. [pdf]) for your file types.", "Partition quality varies with OCR/layout-model choices; benchmark extraction on your own document corpus."]
spec:
  package_ecosystem: "PyPI"
  package_name: "unstructured"
  install_command: "pip install unstructured"
  module_formats: ["wheel"]
  runtime_requirements: "Python >=3.9; optional extras per file type (e.g. unstructured[pdf])"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# Unstructured

## Overview
Unstructured is an open-source (Apache-2.0) library for ETL of unstructured documents: `partition_*` functions ingest PDFs, Word/Office files, HTML, email, images, and more, emitting typed elements (Title, NarrativeText, Table, Image) with metadata. RAG frameworks such as LlamaIndex and Haystack commonly consume this output, chunking elements before embedding.

## When to use
- Building RAG ingestion pipelines over heterogeneous document corpora where structure (headers/tables) matters.
- Normalising many source formats into one element stream before chunking/embedding.

## When to avoid
- Simple text/Markdown files that need no partitioning, or single-format PDFs where a lighter parser suffices.
- Air-gapped installs that cannot accommodate optional OCR/layout dependencies for scanned PDFs.

## Installation and setup
```bash
pip install "unstructured[pdf]"
# Add extras per file type: unstructured[docx] unstructured[pptx] unstructured[all-docs]
```

## Configuration and usage
```python
from unstructured.partition.auto import partition

elements = partition(filename="report.pdf")
for el in elements[:5]:
    print(type(el).__name__, el.metadata.page_number, el.text[:80])
```

## Limitations and trade-offs
- Fidelity on scanned/complex PDFs depends on OCR and layout-model extras, with large optional dependency trees.
- Element-stream quality still needs per-corpus evaluation: chunking mistakes propagate into retrieval.

## Security and trust
- Partition untrusted files in a sandbox; parsers are a classic malformed-input crash surface.
- Extracted text becomes model context — treat it as untrusted content in downstream RAG/agent flows.

## Version notes
- No exact latest-stable version is asserted here. Apache-2.0 licence per the official LICENSE file; pin extras per file type.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | LICENSE file | https://github.com/Unstructured-IO/unstructured/blob/main/LICENSE.md | 2026-12-11 |
| `ev-002` | Official documentation | https://docs.unstructured.io | 2026-12-11 |

**Unknowns:** No exact latest-stable version is asserted here; pin the unstructured wheel plus the extras (e.g. [pdf]) for your file types. Partition quality varies with OCR/layout-model choices; benchmark extraction on your own document corpus.
