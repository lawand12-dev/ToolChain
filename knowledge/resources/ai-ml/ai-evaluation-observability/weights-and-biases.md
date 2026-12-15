---
schema_version: "2.0.0"
id: "tech:weights-and-biases"
record_revision: 2
kind: "cloud_service"
name: "Weights & Biases"
aliases: ["W&B", "wandb"]
summary: "Experiment-tracking and model-management platform (W&B) for logging training runs, evaluating models, and tracing LLM applications from a hosted dashboard."
primary_category: "ai-ml"
subcategory: "ai-evaluation-observability"
tags: ["managed-saas", "observability", "evaluation", "llm", "python", "api-first"]
maintainer:
  name: "Weights & Biases"
  type: "company"
  url: "https://wandb.ai"
links:
  official_site: "https://wandb.ai"
  documentation: "https://docs.wandb.ai"
  repository: "https://github.com/wandb/wandb"
  changelog: null
  pricing: "https://wandb.ai/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "paid"
  summary: "Commercial SaaS plans (seat/volume based) for the hosted platform; exact tiers are on the official pricing page and were not pinned here."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Free; no per-seat billing specified. Personal development of AI applications and models; up to 5 model seats, 5 GB/month storage, and 1 GB/month Weave data ingestion.
    - name: Pro
      price_usd_month: 60
      summary: Starts at $60/month, billed monthly; no per-seat basis specified. For professionals and early-stage teams under 50 employees; up to 10 model seats, 100 GB/month storage, and 1.5 GB/month Weave data ingestion.
    - name: Enterprise
      price_usd_month: null
      summary: Custom plans, invoiced annually upfront; no fixed monthly price. Customizable model seats and storage; additional Weave data ingestion is $0.20/MB.
    - name: Academic
      price_usd_month: 0
      summary: Free Pro license; no per-seat billing specified. Up to 100 seats, 200 GB cloud storage, up to 25 GB/month Weave data ingestion, and unlimited tracked hours.
platforms: ["cloud", "browser"]
languages: ["Python", "HTTP/JSON"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted platform spanning experiment tracking, model registry, and newer LLM tracing/evaluation features."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - {"statement": "You track ML training experiments (metrics, artifacts, lineage) and want a hosted dashboard/registry.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You also want managed LLM run tracing/evaluation alongside traditional experiment tracking.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need fully self-hosted experiment tracking inside your VPC without an enterprise arrangement.", "evidence_ids": ["ev-001"]}
    - {"statement": "Your only need is lightweight local logging where a simpler tool suffices.", "evidence_ids": ["ev-001"]}
  tradeoffs:
    - {"statement": "Broad tracked-run and registry features trade against SaaS pricing/governance and richer-feature lock-in.", "evidence_ids": ["ev-001"]}
relationships:
  - {"target_id": "tech:mlflow", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both track experiments and model lifecycle; W&B is a commercial SaaS, MLflow is open-source/self-hostable.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:pytorch", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "W&B commonly logs PyTorch training runs, metrics, and artifacts during development.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:langfuse", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "W&B covers training tracking plus LLM features; Langfuse focuses on open-source LLM tracing/evaluation.", "status": "conditional", "evidence_ids": ["ev-001"]}
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access", "api_key"]
  trust_notes: "Run logs and artifacts may contain sensitive data; scrub configs/secrets before logging, scope API keys, and review the platform data-processing terms."
evidence:
  - {"id": "ev-001", "claim": "Weights & Biases documentation describes experiment tracking, artifacts, model registry, and LLM tracing integrations.", "source_url": "https://docs.wandb.ai", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Weights & Biases pricing page lists commercial plans for its hosted experiment-tracking platform.", "source_url": "https://wandb.ai/pricing", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "Weights & Biases pricing page lists commercial plans for its hosted experiment-tracking platform."
    source_url: "https://wandb.ai/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official Weights & Biases pricing page lists plans for hosted experiment tracking, artifacts, and model registry."
    source_url: "https://wandb.ai/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact plan tiers, seat/volume pricing, retention, and enterprise deployment options were not pinned here."
  - "The wandb client library's licence is separate from this hosted-service record; confirm terms for your deployment."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST"]
  auth_methods: ["api_key"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: null
---

# Weights & Biases

## Overview
Weights & Biases (W&B) is a hosted machine-learning platform centred on experiment tracking: SDKs log parameters, metrics, charts, and artifacts from training runs into a shared dashboard, with model registry/lineage features and newer tracing/evaluation tooling for LLM applications.

## When to use
- Team experiment tracking for training runs with charts, artifacts, and run comparison.
- LLM evaluation/tracing workloads that benefit from W&B's hosted dashboards.

## When to avoid
- Strict self-hosting requirements without an enterprise deployment agreement.
- Simple projects where local logging or a minimal tracker is enough.

## Installation and setup
Install the Python client and authenticate with an API key from your environment:
```bash
pip install wandb
```

## Configuration and usage
Log a minimal training run (keep the API key in the environment):
```python
import wandb

run = wandb.init(project="demo-training", config={"lr": 1e-3, "epochs": 3})
for step in range(3):
    run.log({"loss": 1.0 / (step + 1)}, step=step)
run.finish()
```

## Limitations and trade-offs
- Hosted dashboards incur seat/volume pricing and governance review at scale; model costs before rollout.
- Logged configs/artifacts can leak secrets if you log raw environment data; curate what the SDK captures.

## Security and trust
- Keep WANDB_API_KEY server-side/CI-only and scrub logged configs for credentials and PII.
- Review retention and who can access projects before logging customer-derived artifacts.

## Version notes
- Hosted service is unversioned; pin the wandb client version and confirm plan terms on the official pricing page.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | W&B documentation | https://docs.wandb.ai | 2026-12-11 |
| `ev-002` | W&B pricing | https://wandb.ai/pricing | 2026-12-11 |

**Unknowns:** Exact plan tiers, seat/volume pricing, retention, and enterprise deployment options were not pinned here. The wandb client library's licence is separate from this hosted-service record; confirm terms for your deployment. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
