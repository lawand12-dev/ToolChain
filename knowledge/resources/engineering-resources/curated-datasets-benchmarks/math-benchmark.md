---
schema_version: "2.0.0"
id: "resource:math-benchmark"
record_revision: 2
kind: "engineering_resource"
name: "MATH"
aliases: ["MATH benchmark", "Hendrycks MATH"]
summary: "Benchmark of challenging competition-style mathematics problems across subjects such as algebra and geometry, scored by final answer."
primary_category: "engineering-resources"
subcategory: "curated-datasets-benchmarks"
tags: ["benchmark", "evaluation", "llm"]
maintainer:
  name: "MATH authors"
  type: "community"
  url: "https://github.com/hendrycks"
external_ids:
  github_repo: "hendrycks/math"
links:
  official_site: null
  documentation: "https://github.com/hendrycks/math/blob/HEAD/README.md"
  repository: "https://github.com/hendrycks/math"
  changelog: null
license:
  spdx: "MIT"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Public research benchmark repository/dataset; exact licence expression was not pinned for this record."
  status: "unknown"
platforms: ["cross-platform"]
software_status:
  state: "active"
  note: "Competition-level problem-solving benchmark widely used for mathematical reasoning evaluation of LLMs."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You evaluate LLM mathematical problem solving on difficult contest-style problems with verifiable final answers.", evidence_ids: ["ev-001"]}
    - {statement: "You need subject/difficulty breakdowns beyond a single aggregate score for math reasoning experiments.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need proof grading or open-ended derivation review; MATH scoring centres on final answers such as boxed results.", evidence_ids: ["ev-001"]}
    - {statement: "Your items are elementary arithmetic; MATH is intentionally competition-difficult and will understate basic numeracy.", evidence_ids: ["ev-001"]}
  tradeoffs:
    - {statement: "Hard, human-authored problems with clean answer checking, traded against format-sensitive answer extraction.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:python", relation: "works_with", conditions: "MATH dataset loading and answer scoring are typically scripted in Python evaluation harnesses.", status: "conditional", evidence_ids: ["ev-002"]}
  - target_id: "resource:big-bench"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "MATH and BIG-bench are both capability benchmarks; MATH focuses on mathematical problem solving while BIG-bench spans many task types."
    status: "conditional"
    evidence_ids: ["ev-001", "ev-005"]
  - target_id: "tech:huggingface"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The MATH benchmark problems are mirrored as a Hugging Face dataset for use in evaluation harnesses."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_write"]
  trust_notes: "Load problems as data, not executable code; keep benchmark items out of training data and protect model API keys during evaluation."
evidence:
  - {id: "ev-001", claim: "The official hendrycks/math repository publishes the MATH benchmark of challenging mathematics problems.", source_url: "https://github.com/hendrycks/math", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The EleutherAI/hendrycks_math dataset mirrors the Hendrycks MATH benchmark problems for evaluation use.", source_url: "https://huggingface.co/datasets/EleutherAI/hendrycks_math", source_tier: "tier1_official_primary", version_scope: "current dataset", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official hendrycks/math LICENSE file is the MIT License text.", source_url: "https://raw.githubusercontent.com/hendrycks/math/main/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-004", "claim": "Official pricing page states: Official repository is listed under the MIT license, per official repo page. (accessed 2026-12-12).", "source_url": "https://github.com/hendrycks/math", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-005", claim: "Official google/BIG-bench repository publishes the Beyond the Imitation Game benchmark for measuring language-model capabilities.", source_url: "https://github.com/google/BIG-bench", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
unknowns:
  - "Exact licence expression for code and dataset was not pinned for this record on 2026-12-11; confirm in the repository before redistributing problems."
  - "Latest stable dataset revision and split sizes were not pinned for this record; cite the revision and split you scored."
spec:
  resource_subtype: "benchmark"
  format: "Problem dataset (competition mathematics with reference solutions/final answers) with evaluation scripts"
  intended_audience: "LLM researchers, evaluation engineers, mathematics-education researchers"
  standard_body: "MATH authors"
---

# MATH
## Overview
MATH is a benchmark of challenging competition-style mathematics problems spanning subjects such as prealgebra, algebra, geometry, number theory, counting/probability, and calculus-style topics. Problems come with reference solutions and final answers, making exact-answer scoring practical for evaluating LLM mathematical reasoning at contest difficulty rather than school arithmetic level.

## When to use
- You evaluate LLM mathematical problem solving on difficult contest-style problems with verifiable final answers.
- You need subject/difficulty breakdowns beyond a single aggregate score for math reasoning experiments.

## When to avoid
- You need proof grading or open-ended derivation review; MATH scoring centres on final answers such as boxed results.
- Your items are elementary arithmetic; MATH is intentionally competition-difficult and will understate basic numeracy.

## Installation and setup
Clone the official repository (or load the mirrored dataset) and follow its instructions for the test split:

```bash
git clone https://github.com/hendrycks/math.git
cd math
ls
```

## Configuration and usage
Load problems in your evaluation harness, require a parseable final answer (for example a boxed expression), and score against the reference answer with the repository's normalisation rules:

```bash
# confirm exact loader/scorer entry points in the repository for your pinned commit
ls
```

Fix decoding, prompt, and extraction settings across compared models; MATH scores are highly sensitive to answer-format handling.

## Limitations and trade-offs
- Final-answer scoring can reward correct guesses with flawed reasoning and penalise correct reasoning with formatting errors.
- Contest style differs from applied/business mathematics; do not generalise scores to workplace numeracy.
- Public problems invite contamination; report training-exposure controls with headline scores.

## Security and trust
- Treat problem/solution files as untrusted data: inert text only, never execute fetched content.
- Keep items out of fine-tuning corpora for held-out evaluation, and safeguard API keys used by remote model calls.

## Version notes
- No numbered latest_stable release is recorded; pin the dataset revision and split you scored.
- Licence expression was not pinned in this record; verify it in the repository before redistributing problems.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official MATH benchmark repository | github.com | 2026-12-11 |
| `ev-002` | EleutherAI/hendrycks_math mirrored dataset | huggingface.co | 2026-12-11 |

**Unknowns:** Exact licence expression for code and dataset was not pinned for this record on 2026-12-11; confirm in the repository before redistributing problems. Latest stable dataset revision and split sizes were not pinned for this record; cite the revision and split you scored.
