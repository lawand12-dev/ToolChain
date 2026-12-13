---
schema_version: "2.0.0"
id: "tech:spacy"
record_revision: 1
kind: "library"
name: "spaCy"
aliases: ["spaCy NLP"]
summary: "MIT industrial-strength Python NLP library providing tokenization, tagging, parsing, NER, and text pipelines."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source", "python", "local-inference", "self-hosted", "llm"]
maintainer:
  name: "Explosion"
  type: "company"
  url: "https://explosion.ai"
external_ids:
  context7_id: "/explosion/spaCy"
  github_repo: "explosion/spaCy"
  pypi_package: "spacy"
  purl: "pkg:pypi/spacy"
links:
  official_site: "https://spacy.io"
  documentation: "https://spacy.io/usage"
  repository: "https://github.com/explosion/spaCy"
  changelog: "https://github.com/explosion/spaCy/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "MIT open-source library free to self-host; pretrained pipeline packages carry their own terms."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python", "Cython"]
software_status:
  state: "active"
  replaced_by: null
  note: "Production NLP pipelines (tok2vec/textcat trainable components); language models are separate downloads."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.8.21"
  lts: null
  tracked_majors: [{"major": "3", "status": "current", "released_at": "2021-02-01"}]
fit:
  use_when:
    - {"statement": "You need fast rule/statistical NLP pipelines: tokenization, POS, parsing, NER in Python.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want trainable textcat/tok2vec components processed locally without a hosted API.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need generative LLM behaviour; use a language-model stack instead of spaCy pipelines.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You cannot review separate licences for downloaded pretrained language models.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Fast local structured NLP trades against rule/statistical accuracy ceilings and model-pack terms.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:nltk", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Production pipeline NLP alternative to NLTK's toolkit/research-oriented approach.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:scikit-learn", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "spaCy features/textcat outputs commonly feed scikit-learn classifiers.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: tech:typer
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:click
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:tqdm
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:jinja2
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:setuptools
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["filesystem_read", "network_outbound"]
  trust_notes: "Pin spacy and each language-model package, download models only from official releases, and treat loaded pipelines as code."
evidence:
  - {"id": "ev-001", "claim": "The explosion/spaCy repository is MIT licensed and presents spaCy for industrial NLP pipelines.", "source_url": "https://github.com/explosion/spaCy", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "spaCy usage documentation covers loading pipelines and running linguistic annotation.", "source_url": "https://spacy.io/usage", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms spacy latest stable version 3.8.21 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/spacy/json","source_tier":"tier2_registry_advisory","version_scope":"3.8.21","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Tracked majors (3) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/spacy/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:typer for tech:spacy: PyPI requires_dist of spacy@3.8.21: typer<1.0.0,>=0.3.0 (source: https://pypi.org/pypi/spacy/json).'
    source_url: https://pypi.org/pypi/spacy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:click for tech:spacy: PyPI requires_dist of spacy@3.8.21: click<9.0.0,>=8.2.1 (source: https://pypi.org/pypi/spacy/json).'
    source_url: https://pypi.org/pypi/spacy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:tqdm for tech:spacy: PyPI requires_dist of spacy@3.8.21: tqdm<5.0.0,>=4.38.0 (source: https://pypi.org/pypi/spacy/json).'
    source_url: https://pypi.org/pypi/spacy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:spacy: PyPI requires_dist of spacy@3.8.21: numpy>=1.15.0; python_version < "3.9" (source: https://pypi.org/pypi/spacy/json).'
    source_url: https://pypi.org/pypi/spacy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:requests for tech:spacy: PyPI requires_dist of spacy@3.8.21: requests<3.0.0,>=2.13.0 (source: https://pypi.org/pypi/spacy/json).'
    source_url: https://pypi.org/pypi/spacy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:pydantic for tech:spacy: PyPI requires_dist of spacy@3.8.21: pydantic<3.0.0,>=2.0.0 (source: https://pypi.org/pypi/spacy/json).'
    source_url: https://pypi.org/pypi/spacy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:jinja2 for tech:spacy: PyPI requires_dist of spacy@3.8.21: jinja2 (source: https://pypi.org/pypi/spacy/json).'
    source_url: https://pypi.org/pypi/spacy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:setuptools for tech:spacy: PyPI requires_dist of spacy@3.8.21: setuptools (source: https://pypi.org/pypi/spacy/json).'
    source_url: https://pypi.org/pypi/spacy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:packaging for tech:spacy: PyPI requires_dist of spacy@3.8.21: packaging>=20.0 (source: https://pypi.org/pypi/spacy/json).'
    source_url: https://pypi.org/pypi/spacy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Pretrained language-model package names, sizes, and licences are separate from the MIT library; pin each model package."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "spacy"
  install_command: "pip install spacy"
  module_formats: ["python", "wheel", "native"]
  runtime_requirements: "Python with compiled spaCy wheels; pretrained pipeline packages downloaded separately"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# spaCy

## Overview
spaCy is an MIT-licensed Python library for production NLP: tokenization, part-of-speech tagging, dependency parsing, named-entity recognition, and trainable text classification, composed as configurable pipelines. Teams load a pretrained language model (or train their own tok2vec/textcat components) and process text locally at speed.

## When to use
- You need fast rule/statistical NLP pipelines: tokenization, POS, parsing, NER in Python.
- You want trainable textcat/tok2vec components processed locally without a hosted API.

## When to avoid
- You need generative LLM behaviour; use a language-model stack instead of spaCy pipelines.
- You cannot review separate licences for downloaded pretrained language models.

## Installation and setup
Install the library, then download a pinned language model package:
```bash
pip install spacy
python -m spacy download en_core_web_sm
```

## Configuration and usage
Load a small English pipeline and inspect entities:
```python
import spacy

nlp = spacy.load("en_core_web_sm")
doc = nlp("Apple is building a car in California.")
print([(ent.text, ent.label_) for ent in doc.ents])
```

## Limitations and trade-offs
- Statistical pipelines plateau below LLM quality on hard extraction/reasoning tasks; pair or replace accordingly.
- Accuracy depends heavily on the chosen model package size and language, not just the library version.

## Security and trust
- Pin spacy plus model packages; downloaded pipelines are executable artefacts from official releases only.
- Treat processed text as local data, but review model licences before redistributing outputs/models.

## Version notes
- Releases are versioned on GitHub/PyPI; model packages version separately, so pin library and model together.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | spaCy repository | https://github.com/explosion/spaCy | 2026-12-11 |
| `ev-002` | spaCy usage documentation | https://spacy.io/usage | 2026-12-11 |

**Unknowns:** Pretrained language-model package names, sizes, and licences are separate from the MIT library; pin each model package. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
