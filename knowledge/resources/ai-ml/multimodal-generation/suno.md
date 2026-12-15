---
schema_version: "2.0.0"
id: "tech:suno"
record_revision: 2
kind: "cloud_service"
name: "Suno"
aliases: ["Suno AI"]
summary: "Hosted Suno platform and API for prompt-based song and music generation with covers, mashups, and credit-based pricing."
primary_category: "ai-ml"
subcategory: "multimodal-generation"
tags: ["managed-saas", "api-first"]
maintainer:
  name: "Suno"
  type: "company"
  url: "https://suno.com"
links:
  official_site: "https://suno.com"
  documentation: "https://platform.suno.com"
  repository: null
  changelog: null
  pricing: "https://suno.com/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Credit- or subscription-based hosted pricing; exact rates were not pinned in this record."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Free forever; 50 song credits per day, upload up to 8 min of audio, shared creation queue; no commercial rights or monthly song downloads.
    - name: Pro
      price_usd_month: 10
      summary: $10/month subscription; 2,500 song credits and 20 song downloads per month, commercial use rights, priority queue up to 10 songs at once. Annual billing is $96/year.
    - name: Premier
      price_usd_month: 30
      summary: $30/month subscription; 10,000 song credits and 60 song downloads per month, commercial use rights, priority queue up to 10 songs at once. Annual billing is $288/year.
    - name: Platinum
      price_usd_month: 120
      summary: $120/month subscription; 15,000 song credits, 20,000 visual credits, and 120 song downloads per month, commercial use rights, priority queue up to 10 songs at once. Annual billing is $1,200/year.
platforms: ["cloud"]
languages: ["HTTP/JSON", "Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Managed music generation platform (web app plus Suno Platform REST API) for original songs, covers, and mashups from prompts."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - {"statement": "You need hosted song generation from text prompts without operating music-generation infrastructure.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want covers, mashups, or full-song generation behind a REST API with credit billing.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "Your lyrics, prompts, or source audio cannot leave your boundary; use a self-hosted audio model instead.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You only need short sound effects or speech; a dedicated audio/TTS model fits better than full-song generation.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Polished full-song generation trades against credit costs, model-version churn, and third-party processing of prompts/audio.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:audiocraft", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Hosted full-song generation versus self-hosted AudioCraft generative audio pipelines.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:bark", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Hosted music generation versus Bark, Suno's separate local generative spoken-audio model.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: "tech:stable-audio"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Stable Audio and Suno both generate audio from text prompts on hosted services with different musical outputs."
    status: "conditional"
    evidence_ids: ["ev-001", "ev-002"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access", "api_key"]
  trust_notes: "Review Suno output-use, cover/remix, and commercial licence terms per plan; keep API keys server-side and verify rights for uploaded audio."
evidence:
  - {"id": "ev-001", "claim": "Suno Platform presents a REST API for generating original songs, covers, and mashups from a prompt.", "source_url": "https://platform.suno.com", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Suno's official site presents its hosted AI music generation platform and subscription offering.", "source_url": "https://suno.com", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "Official Suno pricing page describes subscription plans for the hosted AI music generation platform."
    source_url: "https://suno.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "API endpoints, model names, credit rates, and cover/remix rights change across plans; pin the exact generation endpoint and terms from current Suno Platform docs at adoption."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST"]
  auth_methods: ["api_key"]
---

# Suno

## Overview
Suno is a hosted AI music platform that turns text prompts (and optionally lyrics or reference audio) into original songs, covers, and mashups. The web app is the primary surface, and Suno Platform exposes the same generation engine behind a REST API with account API keys, with usage billed in credits under subscription plans.

## When to use
- You need hosted song generation from text prompts without operating music-generation infrastructure.
- You want covers, mashups, or full-song generation behind a REST API with credit billing.

## When to avoid
- Your lyrics, prompts, or source audio cannot leave your boundary; use a self-hosted audio model instead.
- You only need short sound effects or speech; a dedicated audio/TTS model fits better than full-song generation.

## Installation and setup
No local service; create a Suno Platform API account and keep the key server-side:
```bash
export SUNO_API_KEY=...  # set server-side only; pin the endpoint from current Suno Platform docs
```

## Configuration and usage
Submit a generation job over REST (pin the exact endpoint and fields from current Suno Platform docs before calling):
```python
import os, requests

base = os.environ["SUNO_API_URL"]  # exact generation endpoint from current Suno Platform docs
resp = requests.post(
    base,
    headers={"Authorization": f"Bearer {os.environ['SUNO_API_KEY']}", "Content-Type": "application/json"},
    json={"prompt": "Upbeat indie-pop chorus about a coastal road trip at dawn"},
    timeout=120,
)
print(resp.status_code, resp.text[:500])
```

## Limitations and trade-offs
- Credits scale with generations and song length/features, so libraries and retries need per-job budgets.
- Song structure, vocals, and mix vary by model version; pin model/version and validate outputs before publishing.

## Security and trust
- Treat prompts, lyrics, and uploaded reference audio as third-party-processed data; secure rights/consent for covers and remixes.
- Keep SUNO_API_KEY server-side and never embed it in browser clients.

## Version notes
- Hosted service is unversioned; pin model name, endpoint, credit rates, and output-use terms from official docs/pricing at adoption.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Suno Platform API | https://platform.suno.com | 2026-12-11 |
| `ev-002` | Suno official site | https://suno.com | 2026-12-11 |

**Unknowns:** API endpoints, model names, credit rates, and cover/remix rights change across plans; pin the exact generation endpoint and terms from current Suno Platform docs at adoption. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
