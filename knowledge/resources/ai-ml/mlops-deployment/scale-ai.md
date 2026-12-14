---
schema_version: "2.0.0"
id: "tech:scale-ai"
record_revision: 2
kind: "cloud_service"
name: "Scale AI"
aliases: ["Scale"]
summary: "Enterprise AI data and evaluation platform turning raw data into high-quality training/evaluation data and deployed AI systems."
primary_category: "ai-ml"
subcategory: "mlops-deployment"
tags: ["managed-saas", "evaluation", "api-first"]
maintainer:
  name: "Scale AI, Inc."
  type: "company"
  url: "https://scale.com"
links:
  official_site: "https://scale.com"
  documentation: "https://scale.com/docs"
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "enterprise"
  summary: "Enterprise platform accessed via demo/intro call; no public pricing tiers were published on the official pages checked."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-004"]
  tiers:
    - name: Free Tier
      price_usd_month: null
      summary: Designed for academia and individuals who want to try out Nucleus with no commitments; no billing basis or limits stated.
    - name: Team Tier
      price_usd_month: null
      summary: Designed for small ML teams who want to start optimizing their labeling spend; no billing basis or limits stated.
    - name: Pro Tier
      price_usd_month: null
      summary: Designed for mid-sized ML teams who want to scale up their data curation; no billing basis or limits stated.
    - name: Enterprise Tier
      price_usd_month: null
      summary: Designed for large ML teams to work with unlimited data; no billing basis or limits stated.
platforms: ["cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted enterprise platform rolls continuously. Slug scale-ai avoids clash with SCALE protocol record naming."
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
    - statement: "You need enterprise-scale data curation, human review, evaluation/benchmarks, or GenAI deployment support beyond DIY labelling pipelines."
      evidence_ids: ["ev-001", "ev-002"]
    - statement: "You need documented REST APIs and Python/JS SDKs (scaleapi) to integrate data/eval workflows programmatically."
      evidence_ids: ["ev-002", "ev-003"]
  avoid_when:
    - statement: "You need a small-team self-serve labelling tool with published per-unit prices; Scale is demo/enterprise-led."
      evidence_ids: ["ev-001", "ev-004"]
    - statement: "You need to bulk-update objects in one API call; official API docs state bulk updates are not supported."
      evidence_ids: ["ev-003"]
  tradeoffs:
    - statement: "Frontier data/eval operations and services, traded against enterprise sales engagement and vendor-operated human-review pipelines."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:cleanlab"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Scale AI turns raw data into training and evaluation data for enterprises, while Cleanlab is a Python library for finding label errors, outliers and duplicates in datasets."
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["api_key", "outbound_https"]
  trust_notes: "API key selects live vs sandbox mode: keep live keys in secret storage, use sandbox for integration tests, and review data-handling terms before sending sensitive datasets."
evidence:
  - id: "ev-001"
    claim: "Official site presents Scale as powering reliable AI systems / data and evaluation for leading model builders and enterprises, with demo-led engagement."
    source_url: "https://scale.com"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official docs landing describes Scale turning raw data into high-quality training data via ML pre-labelling plus varying human review, with GenAI data-engine guides and API reference."
    source_url: "https://scale.com/docs"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official API introduction describes a resource-oriented REST API with JSON responses, sandbox mode selected by API key, no bulk updates, and scaleapi SDK installs for Python/JavaScript."
    source_url: "https://api-reference.scale.com/docs/api-reference/introduction-to-scale-api"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-12"
  - id: "ev-004"
    claim: "Official demo page invites a 1:1 intro call to get started with Scale, with no public pricing tiers shown."
    source_url: "https://scale.com/demo"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-12"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:scale-ai: license.spdx (source: https://scale.com/).'
    source_url: https://scale.com/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: context draft applied to tech:scale-ai: pricing.tiers (source: https://api-reference.scale.com/docs/nucleus/pricing-tiers).'
    source_url: https://api-reference.scale.com/docs/nucleus/pricing-tiers
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Public pricing tiers, per-unit data/eval prices, and SLA terms were not pinned here; pricing is demo/enterprise-led."
  - "Exact compliance certifications in scope for a given deployment were not pinned here; check scale.com/security and contract."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST"]
  auth_methods: ["api_key"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Datasets, annotations, and eval artifacts are vendor-hosted; export formats and migration rights belong in the contract."
---

# Scale AI

## Overview
Scale AI is an enterprise platform for AI data and evaluation: it combines machine-learning pre-labelling and tooling with varying levels of human review to turn raw data into high-quality training data, and offers GenAI/data-engine, evaluation, and deployment offerings for model builders and enterprises. Access is demo/enterprise-led rather than self-serve priced.

## When to use
- You need enterprise-scale data curation, human review, evaluation/benchmarks, or GenAI deployment support beyond DIY labelling pipelines.
- You need documented REST APIs and Python/JS SDKs (scaleapi) to integrate data/eval workflows programmatically.

## When to avoid
- You need a small-team self-serve labelling tool with published per-unit prices; Scale is demo/enterprise-led.
- You need to bulk-update objects in one API call; official API docs state bulk updates are not supported.

## Installation and setup
Provision access through the official demo/intro flow, then install an SDK where needed:

```bash
pip install --upgrade scaleapi
```

## Configuration and usage
The REST API is resource-oriented with form-encoded request bodies and JSON responses; the API key used for authentication determines live vs sandbox mode, and each request targets a single object (no bulk updates).

## Limitations and trade-offs
- Frontier data/eval operations and services, traded against enterprise sales engagement and vendor-operated human-review pipelines.
- Human-review-heavy workflows add lead time and cost that automated labelling alone does not.

## Security and trust
- API key selects live vs sandbox mode: keep live keys in secret storage, use sandbox for integration tests, and review data-handling terms before sending sensitive datasets.
- Review Scale's security/privacy terms for your data class before uploading regulated or proprietary datasets.

## Version notes
- The hosted platform is `unversioned` here; APIs/SDKs roll independently of any single software release.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Reliable AI systems / data and eval for model builders, demo-led | scale.com | 2026-12-12 |
| `ev-002` | Raw data to training data via ML pre-labelling + human review | scale.com/docs | 2026-12-12 |
| `ev-003` | REST API, sandbox by API key, no bulk updates, scaleapi SDKs | api-reference.scale.com | 2026-12-12 |
| `ev-004` | 1:1 intro call to get started; no public pricing shown | scale.com/demo | 2026-12-12 |

**Unknowns:** Public pricing tiers, per-unit prices, SLA, and per-deployment compliance scope were not pinned here.
