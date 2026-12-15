---
schema_version: "2.0.0"
id: "tech:moonshot"
record_revision: 2
kind: "cloud_service"
name: "Moonshot AI (Kimi API)"
aliases: ["Moonshot Open Platform", "Kimi API"]
summary: "Moonshot AI hosted Kimi API (Open Platform) for Kimi long-context chat models with OpenAI-compatible endpoints and tool calling."
primary_category: "ai-ml"
subcategory: "model-providers"
tags: ["managed-saas", "api-first", "llm-api", "llm", "python"]
maintainer:
  name: "Moonshot AI"
  type: "company"
  url: "https://www.moonshot.ai"
links:
  official_site: "https://platform.moonshot.ai"
  documentation: "https://platform.moonshot.ai/docs"
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "usage_based"
  summary: "Usage-based per-token billing on the Moonshot Open Platform; exact rates were not pinned in this record."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Usage
      price_usd_month: null
      summary: 'Pay-as-you-go per-token pricing: K3 listed at $0.30/MTok and K3.1 Pro at $0.20/MTok on the official Moonshot platform; flexible usage-based billing with tiered rate-limit benefits.'
platforms: ["cloud"]
languages: ["Python", "HTTP/JSON"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted Kimi API surface from Moonshot's Open Platform; distinct from downloadable Kimi weights."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors:
    - major: "0"
      status: "current"
      released_at: null
fit:
  use_when:
    - {"statement": "You want hosted Kimi long-context models through Moonshot's official OpenAI-compatible API.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need Kimi chat/tool-calling endpoints without operating multi-GPU inference yourself.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You must keep data on your own infrastructure; self-host open-weight alternatives instead.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need a model identifier or region the Moonshot Open Platform does not currently offer.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Official hosted Kimi access trades against per-token cost, remote data flow, and platform catalogue churn.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:openai-api", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "OpenAI-compatible hosted API alternative to the direct OpenAI API.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:kimi", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "The Open Platform serves Kimi models whose checkpoints are also published as open weights.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:deepseek", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both provide OpenAI-compatible hosted model APIs; Moonshot serves Kimi models while DeepSeek serves its own model family.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access", "api_key"]
  trust_notes: "Keep Moonshot API keys server-side; confirm regional availability and data terms before sending sensitive prompts."
evidence:
  - {"id": "ev-001", "claim": "Moonshot's Open Platform documentation describes the hosted Kimi API and its chat endpoints.", "source_url": "https://platform.moonshot.ai/docs", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Moonshot AI presents the Kimi API / Open Platform offering on its official platform site.", "source_url": "https://platform.moonshot.ai", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "The official Moonshot Open Platform presents the hosted Kimi API under commercial platform terms."
    source_url: "https://platform.moonshot.ai"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:moonshot: pricing.tiers (source: https://platform.moonshot.ai/api-keys).'
    source_url: https://platform.moonshot.ai/api-keys
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Hosted Kimi model identifiers, context limits, and per-token rates were not pinned; verify on the platform at adoption."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST", "OpenAI-compatible"]
  auth_methods: ["api_key"]
---

# Moonshot AI (Kimi API)

## Overview
Moonshot AI (Kimi API) is the hosted Open Platform API for Moonshot's Kimi long-context chat models. It exposes OpenAI-compatible chat completions with tool calling and usage-based per-token billing, so applications can use Kimi models through an API key instead of serving the large open-weight checkpoints themselves.

## When to use
- You want hosted Kimi long-context models through Moonshot's official OpenAI-compatible API.
- You need Kimi chat/tool-calling endpoints without operating multi-GPU inference yourself.

## When to avoid
- You must keep data on your own infrastructure; self-host open-weight alternatives instead.
- You need a model identifier or region the Moonshot Open Platform does not currently offer.

## Installation and setup
No local service to install; use an OpenAI-compatible client pointed at the Moonshot base URL.
```bash
pip install openai
```

## Configuration and usage
Call a hosted Kimi model with an environment-pinned model identifier:
```python
import os
from openai import OpenAI

client = OpenAI(api_key=os.environ["MOONSHOT_API_KEY"], base_url="https://api.moonshot.ai/v1")
resp = client.chat.completions.create(
    model=os.environ["MOONSHOT_MODEL"],
    messages=[{"role": "user", "content": "List the risks in this plan, briefly."}],
)
print(resp.choices[0].message.content)
```

## Limitations and trade-offs
- Hosted model identifiers and limits change with platform releases; pin and re-evaluate the exact identifier you adopt.
- Long-context calls are expensive per token; budget context explicitly in agent workloads.

## Security and trust
- Hold the Moonshot API key server-side and scope it per application.
- Prompts leave your boundary to Moonshot's platform; review data-processing terms for sensitive content.

## Version notes
- Hosted service is unversioned; pin the Kimi model identifier and client version at adoption.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Moonshot Open Platform docs | https://platform.moonshot.ai/docs | 2026-12-11 |
| `ev-002` | Moonshot Open Platform | https://platform.moonshot.ai | 2026-12-11 |

**Unknowns:** Hosted Kimi model identifiers, context limits, and per-token rates were not pinned; verify on the platform at adoption. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
