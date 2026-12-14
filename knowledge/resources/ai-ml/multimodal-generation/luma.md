---
schema_version: "2.0.0"
id: "tech:luma"
record_revision: 1
kind: "cloud_service"
name: "Luma AI"
aliases: ["Luma AI", "Dream Machine"]
summary: "Hosted Luma AI Dream Machine platform and API for text-to-video and image-to-video generation billed by credits."
primary_category: "ai-ml"
subcategory: "multimodal-generation"
tags: ["managed-saas", "api-first"]
maintainer:
  name: "Luma AI"
  type: "company"
  url: "https://lumalabs.ai"
links:
  official_site: "https://lumalabs.ai"
  documentation: null
  repository: null
  changelog: null
  pricing: "https://lumalabs.ai/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Usage- or credit-based hosted pricing; exact rates were not pinned in this record."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Plus
      price_usd_month: 30
      summary: $30/month; 10,000 credits; includes Luma and third-party image and video models, guest collaborator edit access, and commercial use. Yearly billing is $300 ($25/month).
    - name: Pro
      price_usd_month: 90
      summary: $90/month; 40,000 credits and 4x usage with Luma Agents, plus everything in Plus. Yearly billing is $900 ($75/month).
    - name: Ultra
      price_usd_month: 300
      summary: $300/month; 150,000 credits and 15x usage with Luma Agents, plus everything in Pro. Yearly billing is $3,000 ($250/month).
    - name: Team
      price_usd_month: null
      summary: Contact us for pricing; includes everything in regular plans, plus team member management, projects and team-wide sharing, usage analytics, shared team credits, and SSO.
    - name: Enterprise
      price_usd_month: null
      summary: Contact us for pricing; includes everything in Team, plus enterprise commitments, dedicated education and training, and custom fine-tuning.
platforms: ["cloud"]
languages: ["HTTP/JSON", "Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Managed Dream Machine/Ray video generation service via web app and API with per-generation credit pricing."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: []
fit:
  use_when:
    - {"statement": "You need hosted text-to-video or image-to-video generation without running diffusion infrastructure.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want credit-metered video generation behind a simple REST API.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "Your media cannot leave your boundary or you need offline generation; use self-hosted open-weight models instead.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need avatar presenter videos from scripts; HeyGen/Synthesia target that workflow.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Hosted Ray/Dream Machine video quality with zero GPU ops trades against credit costs and sending media to a third-party processor.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:stable-diffusion", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Hosted Dream Machine video generation versus self-hosted Stable Diffusion image pipelines.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:flux", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Hosted video-first generation versus FLUX still-image model workflows.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access", "api_key"]
  trust_notes: "Review Luma retention and commercial-use terms per plan; keep API keys server-side and verify rights for uploaded media."
evidence:
  - {"id": "ev-001", "claim": "Luma pricing page describes credit costs per video generation by model, duration, and resolution.", "source_url": "https://lumalabs.ai/pricing", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Luma AI official site presents its Dream Machine generative video platform.", "source_url": "https://lumalabs.ai", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:luma: license.spdx (source: https://lumalabs.ai/pricing).'
    source_url: https://lumalabs.ai/pricing
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Model names (Ray family), credit-per-second rates, and API fields change across releases; pin model and rates from current Luma docs/pricing at adoption."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST"]
  auth_methods: ["api_key"]
---

# Luma AI

## Overview
Luma AI (Dream Machine) is a hosted generative video platform built on its Ray model family. The API accepts text or image prompts, runs generation jobs server-side, and returns downloadable video, billed by credits that vary with model, duration, and resolution rather than by self-operated GPUs.

## When to use
- You need hosted text-to-video or image-to-video generation without running diffusion infrastructure.
- You want credit-metered video generation behind a simple REST API.

## When to avoid
- Your media cannot leave your boundary or you need offline generation; use self-hosted open-weight models instead.
- You need avatar presenter videos from scripts; HeyGen/Synthesia target that workflow.

## Installation and setup
No local service; obtain an API key and call the REST API server-side:
```bash
export LUMA_API_KEY=...  # set server-side only
```

## Configuration and usage
Create a text-to-video generation job (pin the current model name from Luma API docs):
```python
import os, requests

resp = requests.post(
    "https://api.lumalabs.ai/dreammachine/api/v1/generations",
    headers={"Authorization": f"Bearer {os.environ['LUMA_API_KEY']}", "Content-Type": "application/json"},
    json={"prompt": "Paper boats drifting down a rainy Bangkok canal at dusk", "model": "ray-2"},
    timeout=60,
)
print(resp.status_code, resp.json().get("id"))
```

## Limitations and trade-offs
- Per-second credit pricing varies sharply by model settings; estimate finished-video cost before batch jobs.
- Generation is asynchronous and model behaviour changes between Ray releases, so pin model names for reproducibility.

## Security and trust
- Prompts and reference images are processed by Luma; only upload media you have rights to use.
- Keep LUMA_API_KEY server-side and scope keys per environment; check plan terms for commercial output rights.

## Version notes
- Hosted service is unversioned; pin model name, resolution/duration, and credit rates from official pricing at adoption.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Luma pricing | https://lumalabs.ai/pricing | 2026-12-11 |
| `ev-002` | Luma AI official site | https://lumalabs.ai | 2026-12-11 |

**Unknowns:** Model names (Ray family), credit-per-second rates, and API fields change across releases; pin model and rates from current Luma docs/pricing at adoption. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
