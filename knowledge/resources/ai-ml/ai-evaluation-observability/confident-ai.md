---
schema_version: 2.0.0
id: tech:confident-ai
record_revision: 4
kind: cloud_service
name: Confident AI
aliases: []
summary: Confident AI hosted platform for LLM evaluation, observability, and guardrailing built around the open-source DeepEval framework.
primary_category: ai-ml
subcategory: ai-evaluation-observability
tags:
  - managed-saas
  - evaluation
  - observability
  - llm
  - testing
  - y-combinator
maintainer:
  name: Confident AI
  type: company
  url: https://www.confident-ai.com
links:
  official_site: https://www.confident-ai.com
  documentation: https://deepeval.com/docs
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids:
    - ev-001
    - ev-002
pricing:
  model: freemium
  summary: Hosted freemium platform tiers around DeepEval; exact plan limits were not pinned in this record.
  status: unknown
  evidence_ids:
    - ev-001
    - ev-002
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Free forever; limited to 2 user seats, 1 project, 5 test runs per week, and 1 GB-month of trace spans.
    - name: Starter
      price_usd_month: 200
      summary: $200 per organization per month; unlimited user seats, up to 5 projects, and 5 GB-months of trace spans, then $1 per GB-month ingested or retained.
    - name: Team
      price_usd_month: 2000
      summary: $2,000 per organization per month; unlimited user seats and projects, and 75 GB-months of trace spans, then $1 per GB-month ingested or retained.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing; unlimited user seats, projects, and GB-months of trace spans, plus unlimited online eval metric runs per month.
platforms:
  - cloud
languages:
  - Python
  - HTTP/JSON
software_status:
  state: active
  replaced_by: null
  note: Hosted companion to the open-source DeepEval library for evaluation datasets, runs, and production guardrails.
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: unversioned
  latest_stable: null
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: null
fit:
  use_when:
    - statement: You want hosted evaluation datasets/dashboards and production guardrailing on top of DeepEval.
      evidence_ids:
        - ev-001
        - ev-002
    - statement: You need a shared evaluation platform rather than only local pytest-style metric runs.
      evidence_ids:
        - ev-001
        - ev-002
  avoid_when:
    - statement: You cannot send traces/test cases to a hosted SaaS; run DeepEval locally/self-hosted instead.
      evidence_ids:
        - ev-001
        - ev-002
    - statement: You only need local CI metrics with no hosted dashboard or collaboration surface.
      evidence_ids:
        - ev-001
        - ev-002
  tradeoffs:
    - statement: Hosted evaluation operations trade against sending evaluation data to SaaS and per-seat/platform pricing.
      evidence_ids:
        - ev-001
        - ev-002
relationships:
  - target_id: tech:deepeval
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: Confident AI is the hosted platform built around the open-source DeepEval framework.
    status: conditional
    evidence_ids:
      - ev-001
      - ev-002
  - target_id: tech:langsmith
    relation: alternative_to
    source_version_range: null
    target_version_range: null
    conditions: Hosted LLM evaluation/observability alternative to LangSmith's platform.
    status: conditional
    evidence_ids:
      - ev-001
      - ev-002
  - target_id: tech:langfuse
    relation: alternative_to
    source_version_range: null
    target_version_range: null
    conditions: Confident AI and Langfuse both provide LLM evaluation and observability tooling for production applications.
    status: conditional
    evidence_ids:
      - ev-001
      - ev-002
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
    - network_access
    - api_key
  trust_notes: Review what traces, datasets, and prompts are uploaded; scope API keys per project and check the DPA/retention terms.
evidence:
  - id: ev-001
    claim: Confident AI presents its hosted LLM evaluation and guardrailing platform on its official site.
    source_url: https://www.confident-ai.com
    source_tier: tier1_official_primary
    version_scope: current
    observed_at: '2026-12-11'
  - id: ev-002
    claim: DeepEval documentation describes the Confident AI platform integration for evaluation results.
    source_url: https://deepeval.com/docs
    source_tier: tier1_official_primary
    version_scope: current
    observed_at: '2026-12-11'
  - id: ev-003
    claim: Official Y Combinator directory page lists this company in the Winter 2025 batch (Active).
    source_url: https://www.ycombinator.com/companies/confident-ai
    source_tier: tier4_community_unverified
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-004
    claim: Confident AI's official site presents its LLM evaluation platform for development teams.
    source_url: https://www.confident-ai.com
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-15'
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:confident-ai: pricing.tiers (source: https://www.confident-ai.com/pricing).'
    source_url: https://www.confident-ai.com/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - Plan tiers, seat pricing, retention, and guardrail limits were not pinned in this record; verify on the pricing page at adoption.
  - Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
spec:
  service_model: saas_api
  self_hostable: false
  api_styles:
    - REST
  auth_methods:
    - api_key
---

# Confident AI

## Overview
Confident AI is the hosted platform from the DeepEval team: evaluation datasets and runs, dashboards over LLM metrics, and production guardrailing, fed by the open-source DeepEval library in your codebase. Teams use it when evaluation needs to be a shared, hosted workflow rather than only tests inside a repo.

## When to use
- You want hosted evaluation datasets/dashboards and production guardrailing on top of DeepEval.
- You need a shared evaluation platform rather than only local pytest-style metric runs.

## When to avoid
- You cannot send traces/test cases to a hosted SaaS; run DeepEval locally/self-hosted instead.
- You only need local CI metrics with no hosted dashboard or collaboration surface.

## Installation and setup
No local service to run; install DeepEval locally and point results at your Confident AI project with an API key.
```bash
pip install deepeval
```

## Configuration and usage
With DeepEval installed, evaluations can be logged to Confident AI (API key from the environment):
```bash
export CONFIDENT_AI_API_KEY=<your-key>
deepeval test run test_evals.py
```

## Limitations and trade-offs
- Hosted data flow: test cases and traces may leave your boundary; redaction/retention choices matter.
- Platform features and pricing tiers churn; pin the deepeval version your integrations were tested against.

## Security and trust
- Scope API keys per project/environment and rotate them; never commit keys to the repo.
- Classify what evaluation content may be uploaded before enabling automatic result sync.

## Version notes
- Hosted service is unversioned; pin the deepeval client version and platform project settings at adoption.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Confident AI official site | https://www.confident-ai.com | 2026-12-11 |
| `ev-002` | DeepEval/Confident AI docs | https://deepeval.com/docs | 2026-12-11 |

**Unknowns:** Plan tiers, seat pricing, retention, and guardrail limits were not pinned in this record; verify on the pricing page at adoption. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
