---
schema_version: "2.0.0"
id: "tech:interfaze"
record_revision: 1
kind: "cloud_service"
name: "Interfaze"
aliases: ["Interfaze 1", "Interfaze 1.1 Lite"]
summary: "Multimodal model API (Interfaze 1 and open-weight 1.1 Lite) for deterministic OCR, structured extraction, audio, and document tasks with typed, verifiable output."
primary_category: "ai-ml"
subcategory: "model-providers"
tags: ["managed-saas", "api-first", "llm-api", "llm-sdk", "open-weights", "y-combinator"]
maintainer:
  name: "Interfaze"
  type: "company"
  url: "https://interfaze.ai"
links:
  official_site: "https://interfaze.ai"
  documentation: "https://interfaze.ai/docs"
  repository: null
  changelog: null
  pricing: "https://interfaze.ai/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Token-based, no minimums or seat fees: Interfaze 1 is $1.50/MTok input and $3.50/MTok output; 1.1 Lite is $0.85/$1.50 per MTok."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: Enterprise
      price_usd_month: null
      summary: Custom plans for teams running at scale or with compliance requirements; volume discounts, unlimited rate limiting, SLAs available, self-hosted/VPC deployment available, and priority 24×7×365 support.
platforms: ["cloud", "browser", "linux"]
languages: ["TypeScript", "Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted model API plus optional dedicated/VPC deployments; 1.1 Lite weights are open weight and self-hostable on one 80 GB GPU."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-12"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: []
fit:
  use_when:
    - statement: "You need OCR, structured field extraction, transcription, or classification with confidence scores and bounding boxes in one call."
      evidence_ids: ["ev-001", "ev-002"]
    - statement: "You want an OpenAI-compatible API usable from the OpenAI SDK, Vercel AI SDK, or LangChain unchanged."
      evidence_ids: ["ev-001"]
  avoid_when:
    - statement: "You need a general chat/reasoning model rather than deterministic document and media extraction tasks."
      evidence_ids: ["ev-001"]
    - statement: "You cannot send documents/media to a hosted API and no VPC/self-hosted deployment is budgeted."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Verifiable typed output and included sandbox/browser/caching, traded against per-token pricing and provider-specific task semantics."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: tech:posthog
    relation: works_with
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:supabase
    relation: works_with
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:unsloth
    relation: works_with
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:archil
    relation: works_with
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:assistant-ui
    relation: works_with
    status: unknown
    evidence_ids: ["ev-008"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["api_key", "outbound_network"]
  trust_notes: "Request logging is on by default: enable zero data retention (x-interfaze-zdr header) per request for sensitive documents, and prefer dedicated/VPC deployment where required."
evidence:
  - id: "ev-001"
    claim: "Official Interfaze site describes a multimodal model for OCR, audio understanding, and structured extraction with verifiable confidence scores and bounding boxes."
    source_url: "https://interfaze.ai"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official pricing lists token-based pricing with no minimums: Interfaze 1 at $1.50/MTok input and $3.50/MTok output; 1.1 Lite at $0.85/$1.50."
    source_url: "https://interfaze.ai/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "YC directory lists Interfaze (interfaze.ai) as a Spring 2026 company."
    source_url: "https://www.ycombinator.com/companies/interfaze"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: ev-004
    claim: 'Staging draft evidence: relationship works_with tech:posthog for tech:interfaze: co-members of collection yc-infra-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-infra-startups).'
    source_url: https://toolchain.run/collections#yc-infra-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:supabase for tech:interfaze: co-members of collection yc-infra-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-infra-startups).'
    source_url: https://toolchain.run/collections#yc-infra-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:unsloth for tech:interfaze: co-members of collection yc-infra-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-infra-startups).'
    source_url: https://toolchain.run/collections#yc-infra-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:archil for tech:interfaze: co-members of collection yc-infra-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-infra-startups).'
    source_url: https://toolchain.run/collections#yc-infra-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship works_with tech:assistant-ui for tech:interfaze: co-members of collection yc-infra-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-infra-startups).'
    source_url: https://toolchain.run/collections#yc-infra-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: registry draft applied to tech:interfaze: license.spdx (source: https://interfaze.ai/pricing).'
    source_url: https://interfaze.ai/pricing
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Licence terms differ per model (1.1 Lite weights combine models under separate licences); check the Hugging Face licence before self-hosting."
spec:
  service_model: "saas_api"
  self_hostable: true
  api_styles: ["REST", "OpenAI-compatible API", "official SDKs"]
  auth_methods: ["api_key"]
  regions_summary: "Global availability on the hosted API; region lock is listed for dedicated deployments."
  compliance_certifications: ["SOC 2", "HIPAA"]
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Structured outputs return via API; prompts/responses are dashboard-logged unless zero data retention is enabled."
---

# Interfaze

## Overview
Interfaze is a multimodal model API built for deterministic tasks: OCR, structured data extraction, audio understanding, and similar document work in one call, returning typed output with confidence scores and evidence such as bounding boxes. Two models share one API — flagship Interfaze 1 and smaller open-weight Interfaze 1.1 Lite — exposed through official TypeScript/Python SDKs and an OpenAI-compatible interface.

## When to use
- You need structured fields from IDs, invoices, or documents and want low-confidence values flagged for review.
- You want sandbox, browser engine, caching, and logging included rather than priced as separate infrastructure.

## When to avoid
- Your workload is open-ended chat or long-form generation, not deterministic extraction.
- Media token counts cannot be estimated up front; tokens for media are counted from binary data actually sent.

## Installation and setup
Install the SDK and set an API key, or call the OpenAI-compatible endpoint with your existing SDK:

```bash
# npm install interfaze   (Python: pip install interfaze)
# Set INTERFAZE_API_KEY from the dashboard, or call keyless within per-IP limits.
```

## Configuration and usage
Request type-safe structured output with a JSON schema; `run-task` mode emits a predefined structure and reduces intermediary tokens:

```typescript
import { Interfaze, responseFormat } from "interfaze";
import { z } from "zod";

const interfaze = new Interfaze({ apiKey: process.env.INTERFAZE_API_KEY });
const IDSchema = z.object({ first_name: z.string(), dob: z.string() });
const response = await interfaze.chat.completions.create({
  messages: [{ role: "user", content: "Extract the details from this ID" }],
  response_format: responseFormat(z.toJSONSchema(IDSchema), "id_schema"),
});
```

## Limitations and trade-offs
- Infrastructure usage (e.g. sandbox code execution) is converted to additional input/output tokens, so costs grow with task complexity.
- Base rate limit is 50 requests/second; higher limits need contacting Interfaze.

## Security and trust
- Request logging is on by default; send `x-interfaze-zdr: true` to disable request-content storage (metadata retained).
- SOC 2 and HIPAA agreements are listed for Enterprise/dedicated deployments; verify terms before sending regulated documents.

## Version notes
- Recorded as `unversioned` with `latest_stable: null`: hosted models roll continuously; named models are Interfaze 1 and 1.1 Lite.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Multimodal deterministic extraction with verifiable output | interfaze.ai | 2026-12-12 |
| `ev-002` | Token pricing: 1 at $1.50/$3.50, Lite at $0.85/$1.50 per MTok | interfaze.ai/pricing | 2026-12-12 |
| `ev-003` | YC Spring 2026 company page | ycombinator.com/companies/interfaze | 2026-12-12 |

**Unknowns:** Per-model weight licences differ and were not collapsed into one SPDX identifier.
