---
schema_version: "2.0.0"
id: "tech:veo"
record_revision: 2
kind: "cloud_service"
name: "Google Veo"
aliases: ["Veo"]
summary: "Hosted Google Veo video-generation models via Google Cloud platform APIs for text-to-video, image-to-video, and reference-guided generation."
primary_category: "ai-ml"
subcategory: "multimodal-generation"
tags: ["managed-saas", "api-first"]
maintainer:
  name: "Google"
  type: "company"
  url: "https://about.google"
links:
  official_site: "https://cloud.google.com"
  documentation: "https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/veo/3-1-generate"
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Usage-based hosted platform pricing; exact rates were not pinned in this record."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Usage
      price_usd_month: null
      summary: Veo 3.1 video+audio $0.40 per count (720p/1080p), $0.60 at 4k; Veo 3.1 Fast video+audio $0.10 per count at 720p; Veo 3.1 Lite video+audio $0.05 at 720p.
platforms: ["cloud"]
languages: ["HTTP/JSON", "Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Managed video-generation model family (Veo 3.x) offered through Google Cloud Gemini/Vertex platform APIs."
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
    - {"statement": "You need hosted text-to-video or image-to-video generation through official Google Cloud APIs without operating GPU infrastructure.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want video generation inside a Google Cloud project using existing IAM, billing, and storage controls.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "Your prompts, images, or outputs cannot leave your boundary; use a self-hosted open-weight video model instead.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You only need still-image generation; a dedicated image model fits better than a video model.", "evidence_ids": ["ev-001"]}
  tradeoffs:
    - {"statement": "Hosted frontier video generation trades against usage pricing, model churn, and sending media to a third-party cloud processor.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:runway", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Hosted Google Cloud video generation versus Runway's hosted generative video API.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:vertex-ai", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Veo models are served through Google Cloud Vertex AI / Gemini Enterprise platform APIs.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: "tech:sora"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Sora and Veo are both hosted text-to-video generation models from OpenAI and Google respectively."
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access", "api_key", "google_cloud_credentials"]
  trust_notes: "Scope Google Cloud project/IAM permissions least-privilege, review data-processing and output-use terms, and verify media rights for uploads."
evidence:
  - {"id": "ev-001", "claim": "Google Cloud documentation lists Veo 3.1 Generate capabilities including text-to-video, image-to-video, and sound generation.", "source_url": "https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/veo/3-1-generate", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Google Cloud documentation describes generating videos from an image with Veo via REST on the platform.", "source_url": "https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/video/generate-videos-from-an-image", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "Official Google DeepMind Veo page describes Veo as a state-of-the-art video generation model."
    source_url: "https://deepmind.google/models/veo/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:veo: pricing.tiers (source: https://cloud.google.com/model-garden/pricing).'
    source_url: https://cloud.google.com/model-garden/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Model IDs, capabilities, regions, quotas, and pricing change across Veo releases; pin the exact model from current Google Cloud docs at adoption."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
  - "Gemini API versus Vertex AI access paths differ in auth and billing; confirm the exact surface and credentials from current docs."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST"]
  auth_methods: ["api_key", "google_oauth2"]
---

# Google Veo

## Overview
Google Veo is Google's hosted video-generation model family, served through Google Cloud platform APIs (Gemini API / Vertex AI / Gemini Enterprise Agent Platform). Current Veo 3.1 models support text-to-video, image-to-video, first/last-frame and reference-image guidance, video extension, and sound generation. Generation runs on Google infrastructure, with outputs delivered as media/storage URIs per the chosen platform surface.

## When to use
- You need hosted text-to-video or image-to-video generation through official Google Cloud APIs without operating GPU infrastructure.
- You want video generation inside a Google Cloud project using existing IAM, billing, and storage controls.

## When to avoid
- Your prompts, images, or outputs cannot leave your boundary; use a self-hosted open-weight video model instead.
- You only need still-image generation; a dedicated image model fits better than a video model.

## Installation and setup
No local service; enable the model API in your Google Cloud project and authenticate from the server side:
```bash
export GOOGLE_CLOUD_PROJECT=...  # set server-side only; pin model, region, and auth path from current Google Cloud docs
gcloud auth application-default login  # or use workload identity / API key per current docs
```

## Configuration and usage
Generate a video with the Google GenAI SDK in Vertex AI mode (pin model ID and parameters from current docs):
```python
from google import genai

client = genai.Client(vertexai=True, project="<PROJECT_ID>", location="global")
operation = client.models.generate_videos(
    model="veo-3.1-generate-001",
    prompt="A lighthouse beam sweeping over dawn waves, slow cinematic pan",
)
print(operation)
```

## Limitations and trade-offs
- Usage pricing, quotas, and available capabilities vary by model tier and platform surface; pin model IDs for reproducibility.
- Output location (inline bytes vs Cloud Storage URI) and auth path differ between Gemini API and Vertex modes.

## Security and trust
- Treat prompts and input media as third-party-processed data; obtain rights for source media before uploading them.
- Scope project IAM least-privilege and keep credentials server-side; never embed keys in browser clients.

## Version notes
- Hosted models are unversioned as a product; pin model ID, region, and pricing from official Google Cloud docs at adoption.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Google Cloud docs list Veo 3.1 text/image-to-video and sound capabilities. | https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/veo/3-1-generate | 2026-12-11 |
| `ev-002` | Google Cloud docs describe generating videos from an image with Veo via REST. | https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/video/generate-videos-from-an-image | 2026-12-11 |

**Unknowns:** Model IDs, capabilities, regions, quotas, and pricing change across Veo releases; pin the exact model from current Google Cloud docs at adoption. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time. Gemini API versus Vertex AI access paths differ in auth and billing; confirm the exact surface and credentials from current docs.
