---
schema_version: "2.0.0"
id: "tech:arize"
record_revision: 2
kind: "cloud_service"
name: "Arize Platform"
aliases: ["Arize AX", "Arize AI platform"]
summary: "Managed Arize AX SaaS platform for observing, evaluating, and improving production LLM/agent systems with traces, online evals, and drift monitoring."
primary_category: "ai-ml"
subcategory: "ai-evaluation-observability"
tags: ["managed-saas", "observability", "evaluation", "llm", "api-first", "free-tier"]
maintainer:
  name: "Arize AI"
  type: "company"
  url: "https://arize.com"
links:
  official_site: "https://arize.com"
  documentation: "https://arize.com/docs"
  repository: null
  changelog: null
  pricing: "https://arize.com/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002", "ev-003"]
pricing:
  model: "freemium"
  summary: "Managed AX platform with free and paid Pro/Enterprise tiers per the official pricing page; verify current limits and retention at adoption."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: AX Free
      price_usd_month: 0
      summary: 'Free tier: 10 signals/month, 25k trace spans/month, 1 GB ingestion/month, 15-day retention, SaaS deployment, unlimited users and evals'
    - name: AX Pro
      price_usd_month: 50
      summary: '$50/mo billed monthly: 25 signals/month, 50k trace spans/month, 10 GB ingestion/month, 30-day retention, SaaS deployment, unlimited users and evals'
    - name: AX Enterprise
      price_usd_month: null
      summary: 'Custom pricing via request-demo/sales: unlimited signals, custom trace spans/ingestion/retention, SaaS or self-hosted deployment, unlimited users and evals'
platforms: ["cloud", "browser"]
languages: ["Python", "HTTP/JSON"]
software_status:
  state: "active"
  replaced_by: null
  note: "Commercial managed counterpart to the open-source Phoenix: same OpenTelemetry/OpenInference instrumentation, vendor-operated at production scale."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: [{major: "0", status: "current", released_at: null}]
fit:
  use_when:
    - {"statement": "You need managed production observability/evaluation for LLM agents (traces, online evals, drift) without operating the stack.", "evidence_ids": ["ev-001", "ev-003"]}
    - {"statement": "You want vendor-operated monitoring, alerting, and continual-improvement workflows over live traffic at scale.", "evidence_ids": ["ev-001", "ev-003"]}
  avoid_when:
    - {"statement": "Your policy forbids sending prompts/traces to a third-party SaaS, or you must self-host; Phoenix is the self-hosted sibling.", "evidence_ids": ["ev-003"]}
    - {"statement": "You only need local dev-time tracing/evaluation; the open-source Phoenix server covers that without a vendor account.", "evidence_ids": ["ev-003"]}
  tradeoffs:
    - {"statement": "Managed scale and operations trade against sending trace payloads to a vendor under their pricing, retention, and region terms.", "evidence_ids": ["ev-001", "ev-002", "ev-003"]}
relationships:
  - {"target_id": "tech:arize-phoenix", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Distinct products: AX is the managed commercial platform; Phoenix (tech:arize-phoenix) is Arize's open-source self-hosted platform on the same instrumentation.", "status": "conditional", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:langfuse", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Self-hostable LLM observability/evaluation alternative to the managed Arize platform.", "status": "conditional", "evidence_ids": ["ev-001", "ev-003"]}
  - target_id: "tech:opentelemetry"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Arize AX ingests OpenTelemetry traces from production LLM applications for observability and evaluation."
    status: "conditional"
    evidence_ids: ["ev-003"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_outbound", "api_key"]
  trust_notes: "Scope Arize API keys per workspace/project, redact prompts/PII at instrumentation time, and review vendor retention, region, and subprocessor terms."
evidence:
  - {"id": "ev-001", "claim": "Arize AI presents Arize AX as its managed all-in-one platform for observing, evaluating, and improving AI systems in production.", "source_url": "https://arize.com", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The official Arize pricing page lists managed AX tiers including a free tier and paid plans beyond it; verify current limits at adoption.", "source_url": "https://arize.com/pricing", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Arize documentation contrasts Phoenix (open-source, self-hosted) with Arize AX (commercial managed platform) as complementary products from the same company.", "source_url": "https://arize.com/docs/phoenix/resources/frequently-asked-questions/what-is-the-difference-between-phoenix-and-arize", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-004"
    claim: "Official Arize pricing page lists managed Arize AX tiers beyond the free tier."
    source_url: "https://arize.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Distinct from tech:arize-phoenix: Phoenix is Arize's open-source self-hosted platform (Elastic-2.0); this record is the managed Arize AX commercial platform, not the Phoenix OSS server."
  - "Pricing tiers, ingestion limits, retention, regions, and compliance terms change over time; verify them on the official pricing/docs pages at adoption."
  - "Latest stable version is not asserted here; hosted SaaS is unversioned, pin SDK/API and instrumentation versions at adoption time."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST", "OpenTelemetry/OTLP", "Python SDK"]
  auth_methods: ["api_key"]
---

# Arize Platform

## Overview
The Arize Platform (Arize AX) is Arize AI's managed SaaS for production AI/LLM observability and evaluation: OpenTelemetry/OpenInference traces from your applications are collected centrally for tracing, online evaluation, drift/performance monitoring, and improvement workflows. It is the commercial, vendor-operated sibling of the open-source Arize Phoenix, sharing the same instrumentation standards.

## When to use
- You need managed production observability/evaluation for LLM agents (traces, online evals, drift) without operating the stack.
- You want vendor-operated monitoring, alerting, and continual-improvement workflows over live traffic at scale.

## When to avoid
- Your policy forbids sending prompts/traces to a third-party SaaS, or you must self-host; Phoenix is the self-hosted sibling.
- You only need local dev-time tracing/evaluation; the open-source Phoenix server covers that without a vendor account.

## Installation and setup
No local service to install; create an Arize workspace and store its API key in your secret manager:
```bash
export ARIZE_API_KEY="<workspace-api-key>"  # never commit; scope per environment
```

## Configuration and usage
Export OpenTelemetry/OpenInference spans to your Arize AX ingestion endpoint (values from your workspace):
```python
import os

api_key = os.environ["ARIZE_API_KEY"]
print("Arize key configured:", bool(api_key))
# Point your OpenInference/OTLP exporter at the AX endpoint with this key,
# then traces appear in Arize for evaluation and monitoring.
```

## Limitations and trade-offs
- Trace payloads leave your boundary: prompts, outputs, and retrieved content need redaction and retention review.
- Managed capability and pricing evolve independently of your deployment; re-check tier limits and evaluator behaviour periodically.

## Security and trust
- Scope API keys per project/environment and rotate them like any observability credential.
- Review vendor data-retention, region, and subprocessor terms for regulated workloads before enabling production collection.

## Version notes
- Hosted SaaS is unversioned; pin your OpenInference/OTLP instrumentation and SDK versions instead.
- Do not conflate AX with Phoenix releases: Phoenix server versions do not describe the managed platform.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Arize AX managed platform | https://arize.com | 2026-12-11 |
| `ev-002` | Official pricing tiers | https://arize.com/pricing | 2026-12-11 |
| `ev-003` | Phoenix vs Arize AX distinction | https://arize.com/docs/phoenix/resources/frequently-asked-questions/what-is-the-difference-between-phoenix-and-arize | 2026-12-11 |

**Unknowns:** Distinct from tech:arize-phoenix: Phoenix is Arize's open-source self-hosted platform (Elastic-2.0); this record is the managed Arize AX commercial platform, not the Phoenix OSS server. Pricing tiers, ingestion limits, retention, regions, and compliance terms change over time; verify them on the official pricing/docs pages at adoption. Latest stable version is not asserted here; hosted SaaS is unversioned, pin SDK/API and instrumentation versions at adoption time.
