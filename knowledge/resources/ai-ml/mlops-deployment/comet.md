---
schema_version: "2.0.0"
id: "tech:comet"
record_revision: 2
kind: "cloud_service"
name: "Comet"
aliases: ["Comet ML"]
summary: "Comet hosted platform for ML experiment tracking, model registry, and LLM evaluation, with self-hosting options."
primary_category: "ai-ml"
subcategory: "mlops-deployment"
tags: ["managed-saas", "self-hosted", "observability", "evaluation", "python", "llm"]
maintainer:
  name: "Comet"
  type: "company"
  url: "https://www.comet.com"
links:
  official_site: "https://www.comet.com"
  documentation: "https://www.comet.com/docs/"
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "freemium"
  summary: "Freemium hosted Comet platform (self-hosting also offered); exact tiers were not pinned in this record."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Open Source
      price_usd_month: 0
      summary: Free; self-hosted. Full AI observability and agent testing feature set.
    - name: Free Cloud
      price_usd_month: 0
      summary: Free plan; up to 10 team members, 25k spans per month, and 60-day data retention.
    - name: Pro Cloud
      price_usd_month: 19
      summary: $19 per month; up to 50 team members, 100k spans per month, and 60-day data retention.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing; unlimited team members and custom usage plans.
    - name: Free
      price_usd_month: 0
      summary: Free plan; 1 platform user, generous free tier, and 100GB data usage.
    - name: Pro
      price_usd_month: 19
      summary: $19 per user/month; up to 10 users, 1,500 training hours included, and 500GB data usage included.
platforms: ["cloud", "linux"]
languages: ["Python", "HTTP/JSON"]
software_status:
  state: "active"
  replaced_by: null
  note: "Comet ML platform (experiments, model registry, panels) plus the Opik LLM product; hosted or self-hosted."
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
    - {"statement": "You want hosted experiment tracking/model registry with dashboards and team sharing.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need Comet's platform (experiments, models, LLM evals) via SDK instrumentation.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You only need open-source local tracking; MLflow is a narrower self-hosted fit.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "Your policy forbids sending metrics/artifacts to a hosted SaaS without self-hosting.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Hosted MLOps convenience trades against SaaS data flow, tier limits, and vendor coupling.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:mlflow", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Hosted experiment/model-registry alternative to open-source MLflow.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:opik", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Opik is Comet's LLM observability/evaluation product alongside Comet ML tracking.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:weights-and-biases", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Comet and Weights and Biases both provide experiment tracking and model management platforms for machine learning teams.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access", "api_key"]
  trust_notes: "Scope API keys per project/environment, review what metrics/artifacts leave your boundary, and restrict self-hosted consoles."
evidence:
  - {"id": "ev-001", "claim": "Comet documentation covers experiment tracking, model management, and integrations.", "source_url": "https://www.comet.com/docs/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Comet presents its ML platform and Opik LLM offering on its official site.", "source_url": "https://www.comet.com", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "Comet presents its machine learning platform and Opik offering on its official site."
    source_url: "https://www.comet.com"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:comet: pricing.tiers (source: https://www.comet.com/site/pricing/).'
    source_url: https://www.comet.com/site/pricing/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Hosted tiers, retention, limits, and self-host topology change over time; verify current terms at deployment."
  - "Latest stable version is not asserted here; hosted APIs are unversioned, pin the SDK version at adoption time."
spec:
  service_model: "saas_api"
  self_hostable: true
  api_styles: ["REST", "Python SDK"]
  auth_methods: ["api_key"]
---

# Comet

## Overview
Comet (Comet ML) is a hosted MLOps platform for experiment tracking, model registry, and visualisation, with LLM evaluation capabilities and the Opik product for LLM observability. Teams instrument training/evaluation code with the Comet SDK, compare runs in dashboards, and either use Comet's cloud or a self-hosted deployment where policy requires it.

## When to use
- You want hosted experiment tracking/model registry with dashboards and team sharing.
- You need Comet's platform (experiments, models, LLM evals) via SDK instrumentation.

## When to avoid
- You only need open-source local tracking; MLflow is a narrower self-hosted fit.
- Your policy forbids sending metrics/artifacts to a hosted SaaS without self-hosting.

## Installation and setup
Install the SDK and hold a Comet API key from the environment:
```bash
pip install comet_ml
```

## Configuration and usage
Log parameters/metrics for one experiment:
```python
import os
from comet_ml import Experiment

experiment = Experiment(api_key=os.environ["COMET_API_KEY"], project_name="mlops")
experiment.log_parameter("learning_rate", 0.01)
experiment.log_metric("loss", 0.42)
experiment.end()
```

## Limitations and trade-offs
- Hosted use sends metrics/artifacts off-box; self-hosting trades that for operating Comet infrastructure.
- Dashboards do not fix weak experiments — run comparison and data quality still depend on your logging discipline.

## Security and trust
- Scope keys per project/environment and rotate them; never ship keys in client-side code.
- Review logged artifacts/parameters for secrets or sensitive data before sending them to hosted Comet.

## Version notes
- Hosted service is unversioned; pin the comet_ml SDK version and re-test instrumentation on upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Comet documentation | https://www.comet.com/docs/ | 2026-12-11 |
| `ev-002` | Comet official site | https://www.comet.com | 2026-12-11 |

**Unknowns:** Hosted tiers, retention, limits, and self-host topology change over time; verify current terms at deployment. Latest stable version is not asserted here; hosted APIs are unversioned, pin the SDK version at adoption time.
