---
schema_version: "2.0.0"
id: "tech:nltk"
record_revision: 1
kind: "library"
name: "NLTK"
aliases: ["Natural Language Toolkit"]
summary: "Apache-2.0 Python toolkit for natural-language processing: tokenizers, corpora, taggers, parsers, and classic NLP algorithms."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source", "python", "local-inference", "self-hosted"]
maintainer:
  name: "NLTK Contributors"
  type: "community"
  url: "https://www.nltk.org"
external_ids:
  context7_id: "/nltk/nltk"
  github_repo: "nltk/nltk"
  pypi_package: "nltk"
  purl: "pkg:pypi/nltk"
links:
  official_site: "https://www.nltk.org"
  documentation: "https://www.nltk.org/book/"
  repository: "https://github.com/nltk/nltk"
  changelog: "https://github.com/nltk/nltk/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source toolkit free to self-host; separately downloaded corpora carry their own terms."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Classic/research NLP toolkit (tokenize/stem/parse/classify) with downloadable corpora packages."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.10.4"
  lts: null
  tracked_majors: [{"major": "3", "status": "current", "released_at": "2015-01-12"}]
fit:
  use_when:
    - {"statement": "You need classic NLP building blocks: tokenization, stemming, corpora, parsers in Python.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You are teaching/prototyping NLP algorithms that NLTK's corpora and examples cover.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need production-speed pipelines with statistical models; spaCy is built for that path.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need generative/LLM NLP; use a language-model stack instead of classic toolkit methods.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Broad classic NLP coverage trades against slower, research-grade ergonomics versus production pipelines.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:spacy", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Research/teaching toolkit alternative to spaCy's production pipeline focus.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:scikit-learn", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "NLTK tokenizers/features commonly feed scikit-learn text classifiers.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["filesystem_read", "network_outbound"]
  trust_notes: "Pin nltk and corpus packages, review corpus licences, and treat downloaded data files as untrusted inputs."
evidence:
  - {"id": "ev-001", "claim": "The nltk/nltk repository is Apache-2.0 licensed and presents NLTK for natural language processing.", "source_url": "https://github.com/nltk/nltk", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The NLTK book/site introduces NLTK tokenizers, corpora, and NLP techniques.", "source_url": "https://www.nltk.org/book/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms nltk latest stable version 3.10.4 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/nltk/json","source_tier":"tier2_registry_advisory","version_scope":"3.10.4","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Tracked majors (3) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/nltk/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
unknowns:
  - "Corpus/data packages are downloaded separately with per-corpus licences; pin nltk_data contents explicitly."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "nltk"
  install_command: "pip install nltk"
  module_formats: ["python", "wheel"]
  runtime_requirements: "Python; nltk_data corpora/tokenizers downloaded separately at setup"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# NLTK

## Overview
NLTK (Natural Language Toolkit) is an Apache-2.0 Python library for working with human language data — tokenizers, stemmers, taggers, parsers, corpora readers, and classic algorithms — distributed with the NLTK Book. It remains the teaching/research default for classical NLP, with corpora downloaded separately via nltk_data.

## When to use
- You need classic NLP building blocks: tokenization, stemming, corpora, parsers in Python.
- You are teaching/prototyping NLP algorithms that NLTK's corpora and examples cover.

## When to avoid
- You need production-speed pipelines with statistical models; spaCy is built for that path.
- You need generative/LLM NLP; use a language-model stack instead of classic toolkit methods.

## Installation and setup
Install the library and download the data packages you need:
```bash
pip install nltk
python -c "import nltk; nltk.download('punkt_tab')"
```

## Configuration and usage
Tokenize and stem a short text with classic components:
```python
from nltk.tokenize import word_tokenize
from nltk.stem import PorterStemmer

tokens = word_tokenize("NLTK tokenizers handle classic NLP tasks.")
print([PorterStemmer().stem(t) for t in tokens])
```

## Limitations and trade-offs
- Pure-Python classic algorithms are slower and less accurate than modern pipeline/LLM stacks on hard tasks.
- Many useful components fail until matching nltk_data packages are downloaded and pinned.

## Security and trust
- Pin nltk and the exact nltk_data packages; review each corpus licence before redistribution.
- Treat downloaded corpora and any processed text as sensitive local inputs in shared environments.

## Version notes
- Releases are versioned on GitHub/PyPI; pin nltk with nltk_data contents, since data packages version independently.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | NLTK repository | https://github.com/nltk/nltk | 2026-12-11 |
| `ev-002` | NLTK Book | https://www.nltk.org/book/ | 2026-12-11 |

**Unknowns:** Corpus/data packages are downloaded separately with per-corpus licences; pin nltk_data contents explicitly. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
