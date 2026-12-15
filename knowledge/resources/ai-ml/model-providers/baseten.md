---
schema_version: "2.0.0"
id: "tech:baseten"
record_revision: 2
kind: "cloud_service"
name: "Baseten"
aliases: ["Baseten AI"]
summary: "Baseten hosted model inference platform for deploying custom and open-weight models behind production APIs."
primary_category: "ai-ml"
subcategory: "model-providers"
tags: ["managed-saas", "api-first", "gpu-inference", "llm-api", "python"]
maintainer:
  name: "Baseten"
  type: "company"
  url: "https://www.baseten.co"
links:
  official_site: "https://www.baseten.co"
  documentation: "https://docs.baseten.co"
  repository: "https://github.com/basetenlabs/baseten-python"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "usage_based"
  summary: "Usage-based billing for deployed model inference; exact rates were not pinned in this record."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Pay as you go
      price_usd_month: null
      summary: Usage-based pricing; no contracts or capacity planning, with access across Baseten platform products.
platforms: ["cloud"]
languages: ["Python", "HTTP/JSON"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted model deployment and inference platform (Truss-based deployments); pricing and catalogue evolve."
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
    - {"statement": "You want to deploy your own or open-weight models behind hosted production inference APIs.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need managed GPU serving with autoscaling instead of running a Kubernetes inference stack.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You only need a fixed hosted model catalogue; a plain model-provider API is a narrower fit.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You must keep weights and traffic entirely on your own infrastructure; self-host the serving stack.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Managed custom-model serving trades against platform lock-in, remote processing, and usage-based cost.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:replicate", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Hosted custom-model deployment alternative with a different deployment workflow.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:fireworks", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Hosted inference platform alternative for serving open-weight models at production scale.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:together-ai", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Baseten and Together AI both provide hosted inference for custom and open-weight models.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access", "api_key"]
  trust_notes: "Keep API keys server-side and scoped per environment; review what model code and data your deployments send to the platform."
evidence:
  - {"id": "ev-001", "claim": "Baseten documentation describes deploying models and calling hosted inference endpoints.", "source_url": "https://docs.baseten.co", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Baseten presents its model inference platform for production deployments on its official site.", "source_url": "https://www.baseten.co", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "Official Baseten Python SDK repository presents the Python SDK for Baseten."
    source_url: "https://github.com/basetenlabs/baseten-python"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:baseten: pricing.tiers (source: https://www.baseten.co/pricing/).'
    source_url: https://www.baseten.co/pricing/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Supported frameworks, hardware options, rate limits, and prices vary by plan and change over time; verify at adoption."
  - "Latest stable version is not asserted here; hosted APIs are unversioned, pin the SDK and deployment revision at adoption time."
spec:
  service_model: "paas"
  self_hostable: false
  api_styles: ["REST", "Python SDK"]
  auth_methods: ["api_key"]
---

# Baseten

## Overview
Baseten is a hosted model inference platform for deploying custom and open-weight models behind production APIs, typically packaged with Truss and served on managed GPU infrastructure with autoscaling. Teams bring their own model code or pick catalogue models, then call the deployed endpoint instead of operating a serving cluster themselves.

## When to use
- You want to deploy your own or open-weight models behind hosted production inference APIs.
- You need managed GPU serving with autoscaling instead of running a Kubernetes inference stack.

## When to avoid
- You only need a fixed hosted model catalogue; a plain model-provider API is a narrower fit.
- You must keep weights and traffic entirely on your own infrastructure; self-host the serving stack.

## Installation and setup
No local service to install; install the Baseten client and hold an API key from the environment.
```bash
pip install baseten
```

## Configuration and usage
Deploy and call a model through the official client (pin your deployment revision):
```python
import os
from baseten import Predictor

predictor = Predictor(key=os.environ["BASETEN_API_KEY"], model_id="<pinned-model-id>")
print(predictor.run({"inputs": "Summarize this release note in one line."}))
```

## Limitations and trade-offs
- Managed serving abstracts GPUs but couples deployments to Baseten packaging, limits, and pricing.
- Remote processing replaces local GPU cost and data-boundary control for anything you host there.

## Security and trust
- Scope keys per environment and rotate them; never ship keys in client-side code.
- Review deployment packaging so secrets and private data are not baked into hosted model artifacts.

## Version notes
- Hosted service is unversioned; pin the exact model/deployment identifier and client SDK version at adoption.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Baseten docs (model deployment) | https://docs.baseten.co | 2026-12-11 |
| `ev-002` | Baseten official site | https://www.baseten.co | 2026-12-11 |

**Unknowns:** Supported frameworks, hardware options, rate limits, and prices vary by plan and change over time; verify at adoption. Latest stable version is not asserted here; hosted APIs are unversioned, pin the SDK and deployment revision at adoption time.
