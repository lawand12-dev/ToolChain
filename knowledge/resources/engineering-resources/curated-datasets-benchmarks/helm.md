---
schema_version: "2.0.0"
id: "resource:helm"
record_revision: 2
kind: "engineering_resource"
name: "Stanford HELM"
aliases: ["HELM", "crfm-helm", "Holistic Evaluation of Language Models"]
summary: "Apache-2.0 open-source framework from Stanford CRFM for transparent, multi-metric evaluation of foundation models across accuracy, robustness, fairness, bias, and toxicity."
primary_category: "engineering-resources"
subcategory: "curated-datasets-benchmarks"
tags: ["open-source", "benchmark", "evaluation", "python", "evidence-first"]
maintainer:
  name: "Stanford CRFM (Center for Research on Foundation Models)"
  type: "foundation"
  url: "https://crfm.stanford.edu"
external_ids:
  github_repo: "stanford-crfm/helm"
  purl: "pkg:pypi/crfm-helm"
  pypi_package: "crfm-helm"
  context7_id: "/stanford-crfm/helm"
links:
  official_site: "https://crfm.stanford.edu/helm/"
  documentation: "https://crfm-helm.readthedocs.io/"
  repository: "https://github.com/stanford-crfm/helm"
  changelog: "https://github.com/stanford-crfm/helm/releases"
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source evaluation framework and public benchmark suites; model API usage for evaluated endpoints is billed by each provider."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Maintained by Stanford CRFM and contributors; v0.5.16 verified on 2026-12-11 via GitHub releases and PyPI crfm-helm 0.5.16."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 120
versions:
  scheme: "semver"
  latest_stable: "0.5.16"
  lts: null
  tracked_majors:
    - major: "0"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You need multi-dimensional model comparisons (accuracy plus robustness, fairness, bias, toxicity, calibration) instead of a single leaderboard number."
      evidence_ids: ["ev-002"]
    - statement: "You want reproducible, scenario-based evaluation configs you can rerun identically on your own models/endpoints."
      evidence_ids: ["ev-001", "ev-002"]
  avoid_when:
    - statement: "You need a coding-agent pass/fail benchmark with containerized test oracles (use SWE-bench instead)."
      evidence_ids: ["ev-002"]
    - statement: "You only need quick prompt-level regression tests in CI, where a lighter eval CLI is faster to wire."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Transparent, standardized scenarios improve comparability, at the cost of heavyweight runs (many scenarios x metrics x models) and academic config complexity."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "resource:swe-bench"
    relation: "alternative_to"
    source_version_range: ">=0.5"
    target_version_range: null
    conditions: "Both are public benchmarks; HELM evaluates foundation models across many scenarios/metrics, SWE-bench scores coding agents on repo issues."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "resource:webarena"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both benchmark autonomous agents, with HELM evaluating broad model capabilities and WebArena evaluating web navigation tasks."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:openai-api"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "HELM evaluates hosted models through provider APIs including OpenAI endpoints."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["filesystem_write", "outbound_https", "model_provider_api_keys"]
  trust_notes: "HELM runs call external model APIs with benchmark prompts from your environment; keep provider keys scoped and be aware some scenarios probe sensitive/bias-related content."
evidence:
  - id: "ev-001"
    claim: "Stanford HELM v0.5.16 is published on GitHub under Apache-2.0, matching PyPI crfm-helm 0.5.16."
    source_url: "https://github.com/stanford-crfm/helm/releases/tag/v0.5.16"
    source_tier: "tier1_official_primary"
    version_scope: "0.5.16"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official HELM site documents the holistic evaluation scenarios, metrics (accuracy, robustness, fairness, bias, toxicity), and run configurations."
    source_url: "https://crfm.stanford.edu/helm/"
    source_tier: "tier1_official_primary"
    version_scope: "0.5.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official changelog or releases page for Stanford HELM lists versioned releases and changes."
    source_url: "https://github.com/stanford-crfm/helm/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.5.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official repository for Stanford HELM contains source code, README, and project documentation."
    source_url: "https://github.com/stanford-crfm/helm"
    source_tier: "tier1_official_primary"
    version_scope: "0.5.x"
    observed_at: "2026-12-11"
unknowns:
  - "HELM Lite vs full scenario lists and available model adapters change per release; confirm the scenario set in the v0.5.16 release notes before comparing scores across versions."
spec:
  resource_subtype: "benchmark"
  format: "Python evaluation framework + scenario suite (HELM Lite/full) with published run tables"
  intended_audience: "ML researchers, model evaluators, AI engineers"
  standard_body: "Stanford Center for Research on Foundation Models (CRFM) and HELM contributors"
  spec_version: "0.5.16"
---

# Stanford HELM

## Overview
HELM (Holistic Evaluation of Language Models) is Stanford CRFM's Apache-2.0 framework for evaluating foundation models transparently across many scenarios and metrics at once — accuracy, robustness to perturbations, fairness across demographic groups, bias, toxicity, calibration, and efficiency — rather than collapsing quality into a single score. Scenarios are declarative configs executed against model adapters (hosted APIs or local models); every run emits structured tables, and CRFM publishes the standard HELM Lite and full-benchmark results for dozens of models. Teams use HELM either by reading its public tables for model selection or by running the same scenario configs on their own endpoints for apples-to-apples comparisons.

## When to use
- Selecting foundation models where fairness/robustness/toxicity matter alongside accuracy (procurement, docs, compliance reviews).
- Publishing or auditing internal model evaluations with reproducible, versioned scenario configs.
- Research needing standardized prompting/decoding conditions across providers.

## When to avoid
- Coding-agent capability measurement (SWE-bench-style test-oracle tasks).
- Fast CI prompt regression gates (too heavyweight; use a lightweight eval runner).

## Installation and setup
Install the pinned framework from PyPI:

```bash
pip install crfm-helm==0.5.16
```

Configure provider API keys via environment variables for the model adapters you run (never in committed run configs).

## Configuration and usage
Run a suite from a scenario config and summarize results into a table:

```bash
helm-run --run-entries "model=openai/gpt-4.1-mini,scenario=simple_qa:input,metric_set=helm_lite" \
  --output-path benchmark_output/runs

helm-summarize --suite-output-path benchmark_output/runs/suite.yaml \
  --output-path benchmark_output/summary.yaml
```

Pin model revisions and decoding parameters in the run entries so reruns are comparable; store raw outputs for audit. For a quick smoke check, run the smallest HELM Lite scenarios on one model before scheduling a full multi-model sweep.

## Limitations and trade-offs
- Cost/scale: full HELM means many scenarios × perturbations × models — API bills and runtime grow fast.
- Scores are not comparable across HELM versions when scenarios/metrics change; always record the HELM version with results.
- Benchmark suites saturate and invite overfitting; treat HELM as one input among task-specific evals.

## Security and trust
- Scenario prompts sent to third-party model APIs leave your environment; avoid putting secrets/internal data into custom scenarios sent to external providers.
- Keep provider keys least-privilege and spend-capped for large sweeps.
- Review custom scenario code: HELM adapters and metric code run locally with your credentials.

## Version notes
- `v0.5.16` is the latest verified stable release as of 2026-12-11 (GitHub `releases/latest`, Apache-2.0; PyPI `crfm-helm` 0.5.16).
- HELM remains pre-1.0: scenario lists and adapter APIs can change in minors; pin versions when publishing comparisons.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v0.5.16` and `Apache-2.0` license | GitHub release + license | 2026-12-11 |
| `ev-002` | Scenarios/metrics: accuracy, robustness, fairness, bias, toxicity | crfm.stanford.edu/helm | 2026-12-11 |
| `ev-003` | Releases and changelog | GitHub releases | 2026-12-11 |
| `ev-004` | Official repository | GitHub repository | 2026-12-11 |

**Unknowns:** Scenario/adapters sets change per release; confirm for v0.5.16 before cross-version comparisons.
