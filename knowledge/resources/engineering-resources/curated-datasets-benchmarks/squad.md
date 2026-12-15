---
schema_version: "2.0.0"
id: "resource:squad"
record_revision: 2
kind: "engineering_resource"
name: "SQuAD"
aliases: ["Stanford Question Answering Dataset", "SQuAD 1.1", "SQuAD 2.0"]
summary: "Reading-comprehension dataset of 100,000+ questions over Wikipedia passages with extractive span answers (SQuAD 1.1), plus unanswerable questions in v2.0."
primary_category: "engineering-resources"
subcategory: "curated-datasets-benchmarks"
tags: ["benchmark", "evaluation", "llm", "python", "reference"]
maintainer:
  name: "Pranav Rajpurkar"
  type: "individual"
  url: "https://rajpurkar.github.io/SQuAD-explorer/"
external_ids:
  github_repo: "rajpurkar/SQuAD"
links:
  official_site: "https://rajpurkar.github.io/SQuAD-explorer/"
  documentation: "https://github.com/rajpurkar/SQuAD/blob/master/README.md"
  repository: "https://github.com/rajpurkar/SQuAD"
  changelog: null
license:
  spdx: CC-BY-SA-4.0
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "free"
  summary: "Public JSON downloads from the official explorer/repository; a single SPDX licence expression covering passages, questions, and code was not verified."
  status: "unknown"
platforms: ["cross-platform"]
languages: ["Python"]
software_status:
  state: "active"
  note: "Canonical extractive-QA benchmark (Rajpurkar et al. 2016); v2.0 additionally tests abstention on unanswerable questions."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  tracked_majors:
    - major: "0"
      status: "current"
      released_at: null
fit:
  use_when:
    - {statement: "You evaluate extractive question answering over a passage with exact-match and F1 span scoring.", evidence_ids: ["ev-001", "ev-002"]}
    - {statement: "You fine-tune a QA model and need the standard train/dev JSON splits (v1.1 answerable, or v2.0 with unanswerable).", evidence_ids: ["ev-001"]}
  avoid_when:
    - {statement: "You need open-domain or multi-hop QA; SQuAD supplies the gold passage and asks single-span extraction only.", evidence_ids: ["ev-002"]}
    - {statement: "You mix v1.1 and v2.0 scores; v2.0 adds unanswerable questions and changes the scoring contract.", evidence_ids: ["ev-001"]}
  tradeoffs:
    - {statement: "Large, fixed, exactly scored reading-comprehension set, traded against passage-given extraction that understates retrieval and reasoning difficulty.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:transformers", relation: "works_with", conditions: "Hugging Face datasets load_dataset('squad') mirrors the official JSON; fine-tuning uses the same passage/question/answer fields.", status: "conditional", evidence_ids: ["ev-001"]}
  - {target_id: "tech:huggingface", relation: "works_with", conditions: "Hugging Face datasets mirror SQuAD for loading with the same passage, question, and answer fields.", status: "conditional", evidence_ids: ["ev-001"]}
  - {target_id: "tech:python", relation: "works_with", conditions: "SQuAD JSON datasets are loaded and scored from Python evaluation code.", status: "conditional", evidence_ids: ["ev-001"]}
security:
  execution_model: "static_reference"
  permissions_required: ["filesystem_read", "dataset_download"]
  trust_notes: "Download JSON only from the official explorer/repository; treat any third-party scoring scripts as untrusted code and review them before running."
evidence:
  - {id: "ev-001", claim: "The official SQuAD repository/explorer provides train and dev JSON for v1.1 (answerable) and v2.0 (adds unanswerable questions) over Wikipedia passages.", source_url: "https://github.com/rajpurkar/SQuAD", source_tier: "tier1_official_primary", version_scope: "v1.1 / v2.0 datasets", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Rajpurkar et al. (arXiv:1606.05250) introduced SQuAD as 100,000+ crowd-sourced questions on Wikipedia articles with span answers.", source_url: "https://arxiv.org/abs/1606.05250", source_tier: "tier1_official_primary", version_scope: "paper", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official pricing page states: Official SQuAD site offers dataset downloads distributed under CC BY-SA 4.0 (Training Set v2.0 40 MB, Dev Set v2.0 4 MB), per official site page. (accessed 2026-12-12).", "source_url": "https://rajpurkar.github.io/SQuAD-explorer/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official rajpurkar/squad Hugging Face dataset README states the dataset is distributed under the CC BY-SA 4.0 license."
    source_url: "https://huggingface.co/datasets/rajpurkar/squad/raw/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "A single licence expression covering Wikipedia passages, questions, answers, and repository code was not verified for this record on 2026-12-11; confirm terms in the repository before redistributing data."
  - "Cite v1.1 vs v2.0 explicitly; v2.0 includes unanswerable questions scored differently (HasAns/NoAns), so numbers are not interchangeable."
spec:
  resource_subtype: "benchmark"
  format: "extractive QA dataset (JSON: passages, questions, answer spans; v1.1 answerable, v2.0 adds unanswerable)"
  intended_audience: "NLP/QA researchers, LLM evaluation engineers, search-QA developers"
  standard_body: "Stanford (Rajpurkar et al.)"
  spec_version: "SQuAD 1.1 / 2.0"
  last_major_update: null
---

# SQuAD
## Overview
SQuAD (Stanford Question Answering Dataset) is a reading-comprehension benchmark built from crowd-sourced questions over Wikipedia articles. Each example gives a passage, a question, and the answer as a span of the passage text. Version 1.1 contains only answerable questions; version 2.0 adds questions with no answer in the passage, requiring models to abstain. Scoring uses exact match and token F1 against the gold spans.
## When to use
- You evaluate extractive question answering over a passage with exact-match and F1 span scoring.
- You fine-tune a QA model and need the standard train/dev JSON splits (v1.1 answerable, or v2.0 with unanswerable).

## When to avoid
- You need open-domain or multi-hop QA; SQuAD supplies the gold passage and asks single-span extraction only.
- You mix v1.1 and v2.0 scores; v2.0 adds unanswerable questions and changes the scoring contract.

## Installation and setup
Download the JSON files from the official explorer; there is no package service:

```bash
mkdir -p data/squad && cd data/squad
base=https://rajpurkar.github.io/SQuAD-explorer/dataset
curl -O "$base/train-v1.1.json" -O "$base/dev-v1.1.json"
# v2.0 instead/additionally:
# curl -O "$base/train-v2.0.json" -O "$base/dev-v2.0.json"
```

Alternatively, `datasets.load_dataset("rajpurkar/squad", "v2.0")` mirrors the same JSON through Hugging Face.

## Configuration and usage
```python
import json

with open("data/squad/dev-v1.1.json", encoding="utf-8") as f:
    dev = json.load(f)
articles = dev["data"]
first_qa = articles[0]["paragraphs"][0]["qas"][0]
print(first_qa["question"], first_qa["answers"][0]["text"])
```

Score predictions with the official evaluation script from the repository, and report dataset version (v1.1 vs v2.0) plus EM/F1 with every result.

## Limitations and trade-offs
- Large, fixed, exactly scored reading-comprehension set, traded against passage-given extraction that understates retrieval and reasoning difficulty.
- Wikipedia-only passages with crowd-written questions do not represent enterprise documents or conversational QA.
- Span F1 penalises valid paraphrases; it measures extraction fidelity, not answer usefulness in a product sense.

## Security and trust
- Download JSON only from the official explorer/repository; treat any third-party scoring scripts as untrusted code and review them before running.
- Keep downloaded data in a dedicated data directory and do not execute code embedded in community notebooks without review.

## Version notes
- No numbered latest_stable release is recorded (null per policy); cite SQuAD v1.1 or v2.0 and the exact JSON file used.
- Licence expression was not pinned in this record; verify terms in the repository before redistributing a derived copy.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official repo: train/dev JSON for v1.1 and v2.0 | github.com/rajpurkar | 2026-12-11 |
| `ev-002` | Rajpurkar et al. (arXiv:1606.05250) introduced SQuAD | arxiv.org | 2026-12-11 |

**Unknowns:** A single licence expression covering Wikipedia passages, questions, answers, and repository code was not verified for this record on 2026-12-11; confirm terms in the repository before redistributing data. Cite v1.1 vs v2.0 explicitly; v2.0 includes unanswerable questions scored differently (HasAns/NoAns), so numbers are not interchangeable.
