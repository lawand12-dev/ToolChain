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
  - target_id: tech:beautifulsoup4
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:filelock
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:lxml
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:numba
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:psutil
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:rapidfuzz
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:regex
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:spacy
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:tqdm
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:markdown
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:whisper
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:openpyxl
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:pdfminer-six
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:pypdf
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:python-docx
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:python-pptx
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:xlrd
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
  - target_id: tech:tiktoken
    relation: requires
    status: unknown
    evidence_ids: ["ev-025"]
  - target_id: tech:pytorch
    relation: requires
    status: unknown
    evidence_ids: ["ev-026"]
  - target_id: tech:transformers
    relation: requires
    status: unknown
    evidence_ids: ["ev-027"]
  - target_id: tech:paddlepaddle
    relation: requires
    status: unknown
    evidence_ids: ["ev-028"]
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
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:beautifulsoup4 for tech:unstructured: PyPI requires_dist of unstructured@0.27.39: beautifulsoup4<5.0.0,>=4.14.3 (source: https://pypi.org/pypi/unstructured/json).'
    source_url: https://pypi.org/pypi/unstructured/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:filelock for tech:unstructured: PyPI requires_dist of unstructured@0.27.39: filelock<5.0.0,>=4.2.1 (source: https://pypi.org/pypi/unstructured/json).'
    source_url: https://pypi.org/pypi/unstructured/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:lxml for tech:unstructured: PyPI requires_dist of unstructured@0.27.39: lxml<7.0.0,>=5.0.0 (source: https://pypi.org/pypi/unstructured/json).'
    source_url: https://pypi.org/pypi/unstructured/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:numba for tech:unstructured: PyPI requires_dist of unstructured@0.27.39: numba<1.0.0,>=0.60.0 (source: https://pypi.org/pypi/unstructured/json).'
    source_url: https://pypi.org/pypi/unstructured/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:unstructured: PyPI requires_dist of unstructured@0.27.39: numpy<3.0.0,>=1.26.0 (source: https://pypi.org/pypi/unstructured/json).'
    source_url: https://pypi.org/pypi/unstructured/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:psutil for tech:unstructured: PyPI requires_dist of unstructured@0.27.39: psutil<8.0.0,>=7.2.2 (source: https://pypi.org/pypi/unstructured/json).'
    source_url: https://pypi.org/pypi/unstructured/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:rapidfuzz for tech:unstructured: PyPI requires_dist of unstructured@0.27.39: rapidfuzz<4.0.0,>=3.14.3 (source: https://pypi.org/pypi/unstructured/json).'
    source_url: https://pypi.org/pypi/unstructured/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:regex for tech:unstructured: PyPI requires_dist of unstructured@0.27.39: regex<2027.0.0,>=2024.0.0 (source: https://pypi.org/pypi/unstructured/json).'
    source_url: https://pypi.org/pypi/unstructured/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:requests for tech:unstructured: PyPI requires_dist of unstructured@0.27.39: requests<3.0.0,>=2.32.5 (source: https://pypi.org/pypi/unstructured/json).'
    source_url: https://pypi.org/pypi/unstructured/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:spacy for tech:unstructured: PyPI requires_dist of unstructured@0.27.39: spacy<4.0.0,>=3.7.0 (source: https://pypi.org/pypi/unstructured/json).'
    source_url: https://pypi.org/pypi/unstructured/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:tqdm for tech:unstructured: PyPI requires_dist of unstructured@0.27.39: tqdm<5.0.0,>=4.67.3 (source: https://pypi.org/pypi/unstructured/json).'
    source_url: https://pypi.org/pypi/unstructured/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:markdown for tech:unstructured: PyPI requires_dist of unstructured@0.27.39: markdown<4.0.0,>=3.10.1; extra == "all-docs" (source: https://pypi.org/pypi/unstructured/json).'
    source_url: https://pypi.org/pypi/unstructured/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:whisper for tech:unstructured: PyPI requires_dist of unstructured@0.27.39: openai-whisper<20270000,>=20231117; extra == "all-docs" (source: https://pypi.org/pypi/unstructured/json).'
    source_url: https://pypi.org/pypi/unstructured/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:openpyxl for tech:unstructured: PyPI requires_dist of unstructured@0.27.39: openpyxl<4.0.0,>=3.1.5; extra == "all-docs" (source: https://pypi.org/pypi/unstructured/json).'
    source_url: https://pypi.org/pypi/unstructured/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:pandas for tech:unstructured: PyPI requires_dist of unstructured@0.27.39: pandas<3.0.0,>=2.0.0; extra == "all-docs" (source: https://pypi.org/pypi/unstructured/json).'
    source_url: https://pypi.org/pypi/unstructured/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: relationship requires tech:pdfminer-six for tech:unstructured: PyPI requires_dist of unstructured@0.27.39: pdfminer-six<20270000,>=20251230; extra == "all-docs" (source: https://pypi.org/pypi/unstructured/json).'
    source_url: https://pypi.org/pypi/unstructured/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: 'Staging draft evidence: relationship requires tech:pypdf for tech:unstructured: PyPI requires_dist of unstructured@0.27.39: pypdf<7.0.0,>=6.9.1; extra == "all-docs" (source: https://pypi.org/pypi/unstructured/json).'
    source_url: https://pypi.org/pypi/unstructured/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-022
    claim: 'Staging draft evidence: relationship requires tech:python-docx for tech:unstructured: PyPI requires_dist of unstructured@0.27.39: python-docx<2.0.0,>=1.2.0; extra == "all-docs" (source: https://pypi.org/pypi/unstructured/json).'
    source_url: https://pypi.org/pypi/unstructured/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-023
    claim: 'Staging draft evidence: relationship requires tech:python-pptx for tech:unstructured: PyPI requires_dist of unstructured@0.27.39: python-pptx<2.0.0,>=1.0.2; extra == "all-docs" (source: https://pypi.org/pypi/unstructured/json).'
    source_url: https://pypi.org/pypi/unstructured/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-024
    claim: 'Staging draft evidence: relationship requires tech:xlrd for tech:unstructured: PyPI requires_dist of unstructured@0.27.39: xlrd<3.0.0,>=2.0.1; extra == "all-docs" (source: https://pypi.org/pypi/unstructured/json).'
    source_url: https://pypi.org/pypi/unstructured/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-025
    claim: 'Staging draft evidence: relationship requires tech:tiktoken for tech:unstructured: PyPI requires_dist of unstructured@0.27.39: tiktoken<1.0.0,>=0.12.0; extra == "chunking-tokens" (source: https://pypi.org/pypi/unstructured/json).'
    source_url: https://pypi.org/pypi/unstructured/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-026
    claim: 'Staging draft evidence: relationship requires tech:pytorch for tech:unstructured: PyPI requires_dist of unstructured@0.27.39: torch<3.0.0,>=2.10.0; platform_system != "Windows" and extra == "huggingface" (source: https://pypi.org/pypi/unstructured/json).'
    source_url: https://pypi.org/pypi/unstructured/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-027
    claim: 'Staging draft evidence: relationship requires tech:transformers for tech:unstructured: PyPI requires_dist of unstructured@0.27.39: transformers<6.0.0,>=5.2.0; extra == "huggingface" (source: https://pypi.org/pypi/unstructured/json).'
    source_url: https://pypi.org/pypi/unstructured/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-028
    claim: 'Staging draft evidence: relationship requires tech:paddlepaddle for tech:unstructured: PyPI requires_dist of unstructured: paddlepaddle<4.0.0,>=3.3.0 (source: https://pypi.org/pypi/unstructured/json).'
    source_url: https://pypi.org/pypi/unstructured/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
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
