---
schema_version: "2.0.0"
id: "tech:reducto"
record_revision: 1
kind: "cloud_service"
name: "Reducto"
aliases: []
summary: "Document intelligence API that parses PDFs and other documents into structured, LLM-ready output for retrieval pipelines."
primary_category: "ai-ml"
subcategory: "rag-retrieval"
tags: ["managed-saas", "y-combinator", "rag", "api-first", "llm"]
maintainer:
  name: "Reducto"
  type: "company"
  url: "https://reducto.ai"
links:
  official_site: "https://reducto.ai"
  documentation: https://docs.reducto.ai/overview
  repository: null
  changelog: null
  pricing: "https://reducto.ai/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Proprietary API priced on usage, with entry pricing from $150/month on the official pricing page; overage rates are not pinned here."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Standard
      price_usd_month: null
      summary: Pay-as-you-go per-product pricing; includes $150 in free usage credits, up to 5 Studio seats, and no page limits.
    - name: Growth
      price_usd_month: null
      summary: Custom per-product pricing with volume discounts; unlimited Studio seats, plus security, compliance, and priority support features.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing for enterprise needs, including VPC and on-prem deployments, custom rate limits and throughput, and dedicated support.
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
    - statement: "You need a hosted document-parsing API that turns complex PDFs/layouts into structured output for RAG or extraction pipelines."
      evidence_ids: ["ev-001", "ev-002"]
  avoid_when:
    - statement: "Documents cannot leave your infrastructure, volumes are tiny enough for a local parser, or you need deterministic offline parsing."
      evidence_ids: ["ev-001", "ev-002"]
  tradeoffs:
    - statement: "Managed parsing quality on hard layouts traded against per-usage cost and sending documents to a third-party API."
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
    claim: "Official Reducto site describes the hosted service; specific current pricing is not pinned beyond linked pricing evidence."
    source_url: "https://reducto.ai"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Proprietary API priced on usage, with entry pricing from $150/month on the official pricing page; overage rates are not pinned here."
    source_url: "https://reducto.ai/pricing"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Y Combinator directory lists Reducto as a Winter 2024 company."
    source_url: "https://www.ycombinator.com/companies/reducto"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:reducto: links.documentation (source: https://docs.reducto.ai/overview).'
    source_url: https://docs.reducto.ai/overview
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:reducto: license.spdx (source: https://reducto.ai/pricing).'
    source_url: https://reducto.ai/pricing
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact per-page/per-document rates and plan allowances are not pinned here; check the official pricing page."
  - "Retention periods and compliance certifications are not verified in this entry."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST"]
  auth_methods: ["api_token"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Parsed output is returned to your systems; re-running historical documents elsewhere means re-parsing with another tool"
---

# Reducto

## Overview
Reducto is a proprietary hosted document-intelligence API. It parses PDFs and other documents into structured, machine-readable output intended for downstream LLM and retrieval pipelines, handling layout-heavy documents that plain text extraction mangles. Customers call the API with documents and consume the structured result.

## When to use
- You need a hosted document-parsing API that turns complex PDFs/layouts into structured output for RAG or extraction pipelines.

## When to avoid
- Documents cannot leave your infrastructure, volumes are tiny enough for a local parser, or you need deterministic offline parsing.

## Installation and setup
```bash
# Sign up at reducto.ai and create an API key
# Store the key in secret storage (e.g. REDUCTO_API_KEY)
# Parse a sample document and inspect the structured output
```

## Configuration and usage
The integration is API-first: send a document, receive structured output, then feed it into your indexing/LLM pipeline. Keep keys server-side only.

```
# server-side only - never ship the key to a browser:
# REDUCTO_API_KEY=<your-api-key>
# Submit a document via the API and store the structured
# result alongside your existing chunking/indexing steps.
```

## Limitations and trade-offs
- Usage pricing (entry from $150/month) makes document volume the cost driver; large backfills need a budget plan.
- Parsing output still needs downstream validation: table/layout errors propagate into retrieval silently.

## Security and trust
- Documents sent to the API leave your boundary: confirm retention/deletion terms, especially for customer or regulated documents.
- Server-side keys only; rotate keys like any production credential and scope usage per environment.

## Version notes
- The hosted service is `unversioned` here; it rolls continuously and no stable version is pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Reducto site describes the hosted service; specific current pricing is not pinned beyond linked pricing evidence. | https://reducto.ai | 2026-12-12 |
| `ev-002` | Proprietary API priced on usage, with entry pricing from $150/month on the official pricing page; overage rates are not pinned here. | https://reducto.ai/pricing | 2026-12-12 |
| `ev-003` | Y Combinator directory lists Reducto as a Winter 2024 company. | https://www.ycombinator.com/companies/reducto | 2026-12-12 |

**Unknowns:** Exact per-page/per-document rates and plan allowances are not pinned here; check the official pricing page. Retention periods and compliance certifications are not verified in this entry.
