---
schema_version: "2.0.0"
id: "tech:extend"
record_revision: 1
kind: "cloud_service"
name: "Extend"
aliases: []
summary: "Document processing platform and API for parsing, extracting, splitting, and classifying complex documents with vision models."
primary_category: "ai-ml"
subcategory: "rag-retrieval"
tags: ["managed-saas", "y-combinator", "rag", "api-first", "llm"]
maintainer:
  name: "Extend"
  type: "company"
  url: "https://extend.ai"
links:
  official_site: "https://extend.ai"
  documentation: https://docs.extend.ai/
  repository: null
  changelog: null
  pricing: "https://extend.ai/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Proprietary SaaS with a free self-serve pay-as-you-go option per the official pricing page; exact usage rates are not pinned here."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Pay As You Go
      price_usd_month: 0
      summary: Free to start with 10,000 credits; then usage-based at $0.01 per additional credit. No contract or monthly platform fee.
    - name: Growth
      price_usd_month: null
      summary: Custom per-credit pricing for teams scaling document volume; custom credit volume and volume discounts available.
    - name: Enterprise
      price_usd_month: null
      summary: Custom per-credit pricing for organizations operating at scale; includes BYOC or Hybrid deployments and custom agreements.
platforms: ["cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted proprietary SaaS; service rolls continuously and is recorded as unversioned."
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
    - statement: "You need production document pipelines - parse, extract, classify, split - with accuracy tooling, via a hosted API/platform."
      evidence_ids: ["ev-001", "ev-002"]
  avoid_when:
    - statement: "Documents cannot leave your infrastructure, or a local open-source parser already meets your accuracy needs at your volume."
      evidence_ids: ["ev-001", "ev-002"]
  tradeoffs:
    - statement: "Unified document-processing stack traded against usage-based vendor cost and sending documents to a third-party service."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:unstructured"
    relation: "alternative_to"
    status: "verified"
    evidence_ids: ["ev-001"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["api_token", "outbound_network"]
  trust_notes: "Treat the vendor integration as a production trust boundary: scope credentials per app/environment, keep keys in secret storage, and review data sent to the service."
evidence:
  - id: "ev-001"
    claim: "Official Extend site describes the hosted service; specific current pricing is not pinned beyond linked pricing evidence."
    source_url: "https://extend.ai"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Proprietary SaaS with a free self-serve pay-as-you-go option per the official pricing page; exact usage rates are not pinned here."
    source_url: "https://extend.ai/pricing"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Y Combinator directory lists Extend as a Winter 2023 company."
    source_url: "https://www.ycombinator.com/companies/extend"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:extend: links.documentation (source: https://docs.extend.ai/).'
    source_url: https://docs.extend.ai/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:extend: license.spdx (source: https://extend.ai/pricing).'
    source_url: https://extend.ai/pricing
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: context draft applied to tech:extend: pricing.tiers (source: https://www.extend.ai/pricing).'
    source_url: https://www.extend.ai/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact pay-as-you-go rates and free allowances are not pinned here; check the official pricing page."
  - "Retention periods and compliance certifications are not verified in this entry."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST"]
  auth_methods: ["api_token"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: "Free self-serve pay-as-you-go option per the official pricing page"
  data_portability: "Extracted output is returned to your systems; pipeline definitions and fine-tuned models are vendor-hosted"
---

# Extend

## Overview
Extend is a proprietary hosted document-processing platform. Per its YC company page, it parses, extracts, and splits hard documents using specialized vision models, with processing modes for parsing, classification, extraction, and splitting, plus evaluation tooling and review/fine-tuning loops. Teams build pipelines via its APIs and low-code tooling instead of assembling OCR, chunking, and extraction themselves.

## When to use
- You need production document pipelines - parse, extract, classify, split - with accuracy tooling, via a hosted API/platform.

## When to avoid
- Documents cannot leave your infrastructure, or a local open-source parser already meets your accuracy needs at your volume.

## Installation and setup
```bash
# Sign up at dashboard.extend.ai (free self-serve pay-as-you-go)
# Create an API key and store it server-side (e.g. EXTEND_API_KEY)
# Run a sample document through parse/extract and review output
```

## Configuration and usage
Pipelines are assembled from Extend's processing modes (parse, extract, classify, split) via API/dashboard tooling, with evaluation helpers to benchmark accuracy before production rollout.

```
# Server-side only:
# EXTEND_API_KEY=<your-api-key>
# Process a representative hard document first and check
# extraction accuracy before wiring the full pipeline.
```

## Limitations and trade-offs
- Pay-as-you-go cost follows document volume and processing mode; backfills of large corpora need budgeting.
- Accuracy claims are document-dependent: benchmark on your own hardest layouts before committing critical pipelines.

## Security and trust
- Documents processed by the API leave your boundary: confirm retention/deletion and training-use terms for customer documents.
- Keep API keys server-side, scoped per environment, and rotated like production credentials.

## Version notes
- The hosted service is `unversioned` here; it rolls continuously and no stable version is pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Extend site describes the hosted service; specific current pricing is not pinned beyond linked pricing evidence. | https://extend.ai | 2026-12-12 |
| `ev-002` | Proprietary SaaS with a free self-serve pay-as-you-go option per the official pricing page; exact usage rates are not pinned here. | https://extend.ai/pricing | 2026-12-12 |
| `ev-003` | Y Combinator directory lists Extend as a Winter 2023 company. | https://www.ycombinator.com/companies/extend | 2026-12-12 |

**Unknowns:** Exact pay-as-you-go rates and free allowances are not pinned here; check the official pricing page. Retention periods and compliance certifications are not verified in this entry.
