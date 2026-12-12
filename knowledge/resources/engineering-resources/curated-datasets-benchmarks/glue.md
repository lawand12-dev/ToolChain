---
schema_version: "2.0.0"
id: "resource:glue"
record_revision: 1
kind: "engineering_resource"
name: "GLUE"
aliases: ["GLUE benchmark", "General Language Understanding Evaluation"]
summary: "Multi-task natural-language-understanding benchmark of nine sentence classification and similarity/regression tasks with a diagnostic set, scored as an aggregate."
primary_category: "engineering-resources"
subcategory: "curated-datasets-benchmarks"
tags: ["benchmark", "evaluation", "llm", "python", "reference"]
maintainer:
  name: "GLUE benchmark authors"
  type: "community"
  url: "https://gluebenchmark.com/"
external_ids:
  github_repo: "nyu-mll/glue-baselines"
links:
  official_site: "https://gluebenchmark.com/"
  documentation: "https://github.com/nyu-mll/glue-baselines/blob/master/README.md"
  repository: "https://github.com/nyu-mll/glue-baselines"
  changelog: null
license:
  spdx: null
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "free"
  summary: "Public task downloads from the official site/repository; component tasks carry differing terms, so no single SPDX licence expression was pinned."
  status: "unknown"
platforms: ["cross-platform"]
languages: ["Python"]
software_status:
  state: "active"
  note: "Standard multi-task NLU aggregate (Wang et al. 2018) across nine tasks plus a diagnostic set; test labels are server-scored."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  tracked_majors: []
fit:
  use_when:
    - {statement: "You compare encoder language models on one aggregate NLU score across classification, similarity, and inference tasks.", evidence_ids: ["ev-001", "ev-002"]}
    - {statement: "You fine-tune per task (CoLA, SST-2, MRPC, STS-B, QQP, MNLI, QNLI, RTE, WNLI) and report the standard per-task metrics.", evidence_ids: ["ev-001"]}
  avoid_when:
    - {statement: "You need generative, reasoning, or knowledge evaluation; GLUE covers sentence-level understanding/classification only.", evidence_ids: ["ev-002"]}
    - {statement: "You quote only the aggregate without per-task scores; weak tasks (e.g. WNLI) are hidden by the average.", evidence_ids: ["ev-001"]}
  tradeoffs:
    - {statement: "One comparable multi-task NLU headline score, traded against heterogeneous per-task metrics, licences, and a tiny WNLI train set.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:transformers", relation: "works_with", conditions: "Hugging Face datasets load_dataset('glue', task) mirrors the official per-task TSVs for fine-tuning classification/regression heads.", status: "conditional", evidence_ids: ["ev-001"]}
  - {target_id: "resource:mmlu", relation: "alternative_to", conditions: "Both are aggregate NLP eval suites; GLUE is fine-tuned sentence-level NLU tasks, MMLU is zero/few-shot multiple-choice knowledge and reasoning.", status: "conditional", evidence_ids: ["ev-001", "ev-002"]}
security:
  execution_model: "static_reference"
  permissions_required: ["filesystem_read", "dataset_download"]
  trust_notes: "Download task data only from the official site/repository; review baseline training scripts before running them and keep them out of any credentialed environment."
evidence:
  - {id: "ev-001", claim: "The official GLUE tasks page lists the nine tasks (CoLA, SST-2, MRPC, STS-B, QQP, MNLI, QNLI, RTE, WNLI) with per-task metrics and download links.", source_url: "https://gluebenchmark.com/tasks/", source_tier: "tier1_official_primary", version_scope: "current task list", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Wang et al. (arXiv:1810.03830) define GLUE as a multi-task benchmark for general language understanding with a diagnostic evaluation set.", source_url: "https://arxiv.org/abs/1810.03830", source_tier: "tier1_official_primary", version_scope: "paper", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official pricing page states: Official GLUE site offers a public leaderboard, paper and starter code with no price stated, per official site page. (accessed 2026-12-12).", "source_url": "https://gluebenchmark.com/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
unknowns:
  - "Component tasks originate from separate corpora with differing licence terms; no single SPDX expression covering all nine tasks and the baseline code was pinned for this record."
  - "Always name the tasks, metrics, and dev-vs-test split behind any GLUE aggregate; WNLI has only 634 train examples and unstable dev behaviour."
spec:
  resource_subtype: "benchmark"
  format: "multi-task NLU dataset collection (TSV per task: CoLA, SST-2, MRPC, STS-B, QQP, MNLI, QNLI, RTE, WNLI plus diagnostic)"
  intended_audience: "NLP researchers, encoder-model developers, LLM evaluation engineers"
  standard_body: "GLUE authors (NYU et al.)"
  spec_version: "GLUE (Wang et al. 2018)"
  last_major_update: null
---

# GLUE
## Overview
GLUE (General Language Understanding Evaluation) is a multi-task benchmark for sentence-level natural language understanding. It bundles nine datasets — CoLA (acceptability), SST-2 (sentiment), MRPC (paraphrase), STS-B (similarity regression), QQP (duplicate questions), MNLI (inference), QNLI (question inference), RTE (entailment), and WNLI (pronoun resolution) — plus a diagnostic set. Each task has its own metric (accuracy, F1, correlation, Matthews correlation); the headline score averages them for model comparison, and test labels are scored server-side.
## When to use
- You compare encoder language models on one aggregate NLU score across classification, similarity, and inference tasks.
- You fine-tune per task (CoLA, SST-2, MRPC, STS-B, QQP, MNLI, QNLI, RTE, WNLI) and report the standard per-task metrics.

## When to avoid
- You need generative, reasoning, or knowledge evaluation; GLUE covers sentence-level understanding/classification only.
- You quote only the aggregate without per-task scores; weak tasks (e.g. WNLI) are hidden by the average.

## Installation and setup
Clone the official baselines repository and download the task data zip linked from its README; there is no package service:

```bash
git clone https://github.com/nyu-mll/glue-baselines.git
cd glue-baselines
# Download glue_data.zip from the README link (dl.fbaipublicfiles.com/glue/glue_data.zip)
# and unzip per task under data/ following the repository instructions.
```

Alternatively, load a single task through Hugging Face: `load_dataset("nyu-mll/glue", "sst2")`.

## Configuration and usage
Fine-tune one head per task on each task's train split, evaluate on dev with that task's metric, and only then average:

```python
from datasets import load_dataset

for task in ["cola", "sst2", "mrpc", "sts-b", "qqp", "mnli", "qnli", "rte", "wnli"]:
    ds = load_dataset("nyu-mll/glue", task)
    print(task, {k: len(v) for k, v in ds.items()})
```

Report every per-task score with its metric alongside any GLUE aggregate, and state dev vs server-scored test.

## Limitations and trade-offs
- One comparable multi-task NLU headline score, traded against heterogeneous per-task metrics, licences, and a tiny WNLI train set.
- Fine-tuning per task measures adaptability of a pretrained encoder, not zero-shot LLM ability.
- Several tasks are small or noisy (CoLA, RTE, WNLI), so single-seed aggregate differences are often within noise.

## Security and trust
- Download task data only from the official site/repository; review baseline training scripts before running them and keep them out of any credentialed environment.
- Treat per-task TSVs as untrusted data input to loaders, and pin the data zip revision you used.

## Version notes
- No numbered latest_stable release is recorded (null per policy); cite the task list and data revision behind any aggregate score.
- Licence expression was not pinned in this record; component-task terms differ, so verify each task before redistributing data.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official tasks page: nine GLUE tasks and metrics | gluebenchmark.com | 2026-12-11 |
| `ev-002` | Wang et al. (arXiv:1810.03830) define the GLUE benchmark | arxiv.org | 2026-12-11 |

**Unknowns:** Component tasks originate from separate corpora with differing licence terms; no single SPDX expression covering all nine tasks and the baseline code was pinned for this record. Always name the tasks, metrics, and dev-vs-test split behind any GLUE aggregate; WNLI has only 634 train examples and unstable dev behaviour.
