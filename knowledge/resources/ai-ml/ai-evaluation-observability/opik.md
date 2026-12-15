---
schema_version: "2.0.0"
id: "tech:opik"
record_revision: 2
kind: "cloud_service"
name: "Opik"
aliases: ["Opik by Comet"]
summary: "Comet-hosted and self-hostable LLM observability platform for tracing, evaluating, and monitoring AI applications."
primary_category: "ai-ml"
subcategory: "ai-evaluation-observability"
tags: ["managed-saas", "self-hosted", "observability", "evaluation", "llm", "python"]
maintainer:
  name: "Comet ML"
  type: "company"
  url: "https://www.comet.com"
external_ids:
  github_repo: "comet-ml/opik"
links:
  official_site: "https://www.comet.com/opik"
  documentation: "https://www.comet.com/docs/opik/"
  repository: "https://github.com/comet-ml/opik"
  changelog: "https://github.com/comet-ml/opik/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "freemium"
  summary: "Hosted Opik offering with an open-source self-hostable server; exact hosted tiers were not pinned here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Open Source
      price_usd_month: 0
      summary: Free; self-hosted. Unlimited spans and unlimited retention.
    - name: Free Cloud
      price_usd_month: 0
      summary: Free plan; up to 10 team members, 25k spans per month, and 60-day data retention.
    - name: Pro Cloud
      price_usd_month: 19
      summary: $19 per month; up to 50 team members, 100k spans per month, and 60-day data retention.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing; unlimited team members and custom usage plans.
    - name: Free
      price_usd_month: 0
      summary: Free plan for MLOps; 1 platform user, fair usage policy, and 100GB data usage.
    - name: Pro
      price_usd_month: 19
      summary: $19 per user/month; up to 10 users, 1,500 training hours included, and 500GB data usage included.
platforms: ["cloud", "linux"]
languages: ["Python", "TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Comet LLM-applications platform (traces, datasets, evals, dashboards); hosted cloud or Docker self-host."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.4.18"
  lts: null
  tracked_majors:
    - major: '1'
      status: unknown
      released_at: "2026-04-15"
    - major: '2'
      status: current
      released_at: "2023-11-21"
fit:
  use_when:
    - {"statement": "You need LLM tracing plus datasets/evaluation/monitoring in one platform, hosted or self-hosted.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want Comet's open-source Opik server running on your own infrastructure with SDK instrumentation.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You only need offline unit-test style evals in CI; a library like DeepEval is narrower.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "Your policy forbids sending traces/prompts to a hosted SaaS without a self-host deployment.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Unified tracing/eval/monitoring trades against platform operations or hosted data-boundary review.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:langfuse", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "LLM tracing/evaluation platform alternative with hosted and self-hosted modes.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:langsmith", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Hosted LLM observability/evaluation alternative to LangSmith's platform.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: "tech:langchain"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Opik quickstart documentation states it works with LangChain."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access", "api_key"]
  trust_notes: "Scrub prompts/traces before sending them to hosted Opik, scope keys per project, and restrict self-hosted server access."
evidence:
  - {"id": "ev-001", "claim": "The comet-ml/opik repository presents Opik as an open-source LLM evaluation and observability platform.", "source_url": "https://github.com/comet-ml/opik", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Opik documentation covers tracing LLM applications, datasets, and evaluation workflows.", "source_url": "https://www.comet.com/docs/opik/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official comet-ml/opik release 2.4.18 confirms latest stable version 2.4.18.", source_url: "https://github.com/comet-ml/opik/releases/tag/2.4.18", source_tier: "tier1_official_primary", version_scope: "2.4.18", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official comet-ml/opik releases page publishes the release history used for tracked majors."
    source_url: "https://github.com/comet-ml/opik/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:opik: pricing.tiers (source: https://www.comet.com/site/pricing/).'
    source_url: https://www.comet.com/site/pricing/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
  - id: "ev-006"
    claim: "Official Opik documentation states Opik works with LangChain among the providers and frameworks in its quickstart."
    source_url: "https://www.comet.com/docs/opik/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Hosted tiers, retention, and self-host topology requirements change over time; verify current terms at deployment."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  service_model: "saas_api"
  self_hostable: true
  api_styles: ["REST", "Python SDK", "TypeScript SDK"]
  auth_methods: ["api_key"]
---

# Opik

## Overview
Opik is Comet's platform for LLM application observability and evaluation: SDK tracing of spans/prompts, datasets and experiment runs, automated evaluators, and dashboards for production monitoring. It runs as Comet's hosted cloud service or as an open-source Docker self-hosted server for teams that need traces inside their own boundary.

## When to use
- You need LLM tracing plus datasets/evaluation/monitoring in one platform, hosted or self-hosted.
- You want Comet's open-source Opik server running on your own infrastructure with SDK instrumentation.

## When to avoid
- You only need offline unit-test style evals in CI; a library like DeepEval is narrower.
- Your policy forbids sending traces/prompts to a hosted SaaS without a self-host deployment.

## Installation and setup
Install the Python SDK and point it at hosted Opik or your self-hosted server:
```bash
pip install opik
```

## Configuration and usage
Trace a function call with the SDK decorator:
```python
import opik

@opik.track
def answer(question: str) -> str:
    return f"Echo: {question}"

print(answer("What changed in this release?"))
```

## Limitations and trade-offs
- Hosted use sends prompts/traces off-box; self-hosting trades that for operating the Opik stack.
- Evaluator quality still depends on your datasets/judges; dashboards do not fix weak test sets.

## Security and trust
- Redact secrets/PII in traced inputs/outputs before export, and scope API keys per project/environment.
- For self-hosted Opik, restrict server/console access and back up its stores like any internal service.

## Version notes
- Releases are versioned on GitHub; pin opik SDK and server version together and re-test instrumentation on upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Opik repository | https://github.com/comet-ml/opik | 2026-12-11 |
| `ev-002` | Opik documentation | https://www.comet.com/docs/opik/ | 2026-12-11 |

**Unknowns:** Hosted tiers, retention, and self-host topology requirements change over time; verify current terms at deployment. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
