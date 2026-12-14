---
schema_version: "2.0.0"
id: "resource:swe-bench-verified"
record_revision: 1
kind: "engineering_resource"
name: "SWE-bench Verified"
aliases: ["SWE-bench Verified dataset", "SWE-bench_Verified"]
summary: "Human-validated 500-instance subset of SWE-bench pairing real GitHub issues with deterministic Docker test harnesses for coding-agent evaluation."
primary_category: "engineering-resources"
subcategory: "curated-datasets-benchmarks"
tags: ["benchmark", "evaluation", "coding-agent", "llm", "python", "containers"]
maintainer:
  name: "SWE-bench authors"
  type: "community"
  url: "https://www.swebench.com"
links:
  official_site: "https://www.swebench.com"
  documentation: https://www.swebench.com/SWE-bench/
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: MIT
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Public benchmark dataset and harness; a licence expression specific to the Verified subset was not pinned for this record."
  status: "unknown"
platforms: ["linux", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Curated, human-validated split of SWE-bench maintained alongside the main SWE-bench project and leaderboard."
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
    - {statement: "You compare coding agents or models on a smaller, human-validated real-issue subset instead of the full SWE-bench set.", evidence_ids: ["ev-001", "ev-002"]}
    - {statement: "You need a reproducible, deterministic pass/fail signal from the official Docker harness with FAIL_TO_PASS and PASS_TO_PASS tests.", evidence_ids: ["ev-001"]}
  avoid_when:
    - {statement: "You treat a public Verified score as proof of performance on proprietary non-Python codebases without private internal evals.", evidence_ids: ["ev-001"]}
    - {statement: "You need a cheap smoke test; running all Verified instances still needs substantial Docker disk and compute.", evidence_ids: ["ev-001"]}
  tradeoffs:
    - {statement: "Higher signal-to-noise per instance from human validation, traded against a smaller 500-instance surface and Python-repository bias.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "resource:swe-bench", relation: "alternative_to", conditions: "SWE-bench Verified is the curated 500-instance subset of the full SWE-bench dataset, used in place of the full set for lower-noise comparisons.", status: "conditional", evidence_ids: ["ev-001"]}
  - {target_id: "tech:docker", relation: "requires", conditions: "The SWE-bench evaluation harness runs each candidate patch inside an isolated Docker container per instance.", status: "conditional", evidence_ids: ["ev-001"]}
  - {target_id: "tech:python", relation: "works_with", conditions: "Verified instances come from Python repositories and the swebench harness is implemented in Python.", status: "conditional", evidence_ids: ["ev-001"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["docker_daemon", "filesystem_write", "outbound_network"]
  trust_notes: "Agent-generated patches run arbitrary test/build scripts inside containers; isolate networking and keep provider keys out of the eval sandbox."
evidence:
  - {id: "ev-001", claim: "The official SWE-bench site presents SWE-bench Verified as the human-validated subset evaluated through the determinate Docker test harness.", source_url: "https://www.swebench.com", source_tier: "tier1_official_primary", version_scope: "Verified", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The SWE-bench Verified dataset is published by the official SWE-bench organisation on Hugging Face as a distinct dataset.", source_url: "https://huggingface.co/datasets/SWE-bench/SWE-bench_Verified", source_tier: "tier1_official_primary", version_scope: "Verified", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official pricing page states: SWE-bench repo is MIT licensed and its Downloads table lists SWE-bench Verified, per official repo page. (accessed 2026-12-12).", "source_url": "https://github.com/princeton-nlp/SWE-bench", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to resource:swe-bench-verified: links.documentation (source: https://www.swebench.com/SWE-bench/).'
    source_url: https://www.swebench.com/SWE-bench/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to resource:swe-bench-verified: license.spdx (source: https://raw.githubusercontent.com/princeton-nlp/SWE-bench/main/LICENSE).'
    source_url: https://raw.githubusercontent.com/princeton-nlp/SWE-bench/main/LICENSE
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "A licence expression specific to the Verified dataset files was not pinned in this record; confirm terms before redistributing data."
  - "Repository link is intentionally null here: the shared SWE-bench repository is already claimed by resource:swe-bench, so this record avoids a duplicate repository claim."
spec:
  resource_subtype: "benchmark"
  format: "500 human-validated GitHub-issue instances (Python repositories) plus the SWE-bench Docker harness with FAIL_TO_PASS/PASS_TO_PASS scoring"
  intended_audience: "Coding-agent builders, LLM evaluation engineers, model-comparison teams"
  standard_body: "SWE-bench authors"
  spec_version: null
  last_major_update: null
---

# SWE-bench Verified

## Overview
SWE-bench Verified is the human-validated subset of SWE-bench: real GitHub issues paired with repository states whose tests were checked so that a gold patch resolves the issue and unrelated changes do not spuriously pass. Each instance is scored by the SWE-bench Docker harness, which applies a model-generated patch and runs FAIL_TO_PASS and PASS_TO_PASS tests inside an isolated container. It trades the full dataset's breadth for a smaller, lower-noise 500-instance surface.

## When to use
- You compare coding agents or models on a smaller, human-validated real-issue subset instead of the full SWE-bench set.
- You need a reproducible, deterministic pass/fail signal from the official Docker harness with FAIL_TO_PASS and PASS_TO_PASS tests.

## When to avoid
- You treat a public Verified score as proof of performance on proprietary non-Python codebases without private internal evals.
- You need a cheap smoke test; running all Verified instances still needs substantial Docker disk and compute.

## Installation and setup
Install the swebench harness package and ensure Docker is available:
```bash
pip install swebench
docker --version
```

## Configuration and usage
Run the official harness against the Verified dataset (example shape from the SWE-bench project):
```bash
python -m swebench.harness.run_evaluation \
  --dataset_name princeton-nlp/SWE-bench_Verified \
  --predictions_path ./predictions.jsonl \
  --max_workers 4 \
  --run_id verified-eval
```
Report the harness version, dataset name, scaffold, model, and cost per resolved instance with every score; subsetting or prompt changes make numbers incomparable.

## Limitations and trade-offs
- Higher signal-to-noise per instance from human validation, traded against a smaller 500-instance surface and Python-repository bias.
- Public instances can enter training data; complement public scores with held-out private repository evals.
- Full runs are compute- and disk-heavy because each instance builds and runs its own Docker environment.

## Security and trust
- Agent-generated patches execute arbitrary code inside containers; disable outbound container networking during evaluation.
- Keep API keys and credentials out of the eval sandbox and mount only the workspace the harness needs.
- Pin the harness and dataset revisions you report against; do not trust third-party leaderboard numbers without provenance.

## Version notes
- No numbered latest_stable is recorded in this record (null per policy); cite the dataset name and harness version used.
- The Verified subset is maintained alongside the main SWE-bench project; see resource:swe-bench for the full dataset record.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official site: Verified subset and Docker harness | swebench.com | 2026-12-11 |
| `ev-002` | Official SWE-bench Verified dataset on Hugging Face | huggingface.co | 2026-12-11 |

**Unknowns:** A licence expression specific to the Verified dataset files was not pinned in this record; confirm terms before redistributing data. Repository link is intentionally null here: the shared SWE-bench repository is already claimed by resource:swe-bench, so this record avoids a duplicate repository claim.
