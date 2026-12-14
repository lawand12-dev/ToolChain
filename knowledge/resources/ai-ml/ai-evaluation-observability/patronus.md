---
schema_version: "2.0.0"
id: "tech:patronus"
record_revision: 1
kind: "cloud_service"
name: "Patronus AI"
aliases: ["Patronus (evaluation)"]
summary: "Managed SaaS for LLM evaluation and security guardrails, scoring hallucinations, toxicity, PII, and other failure modes."
primary_category: "ai-ml"
subcategory: "ai-evaluation-observability"
tags: ["managed-saas", "evaluation", "security", "observability", "llm"]
maintainer:
  name: "Patronus AI"
  type: "company"
  url: "https://www.patronus.ai"
links:
  official_site: "https://www.patronus.ai"
  documentation: "https://docs.patronus.ai"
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
  summary: "Hosted usage/pricing tiers were not pinned in this record; verify current plans at adoption."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["cloud"]
languages: ["Python", "HTTP/JSON"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted LLM evaluation/security platform (hallucination/toxicity/PII graders and guardrail APIs); catalogue evolves."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: []
fit:
  use_when:
    - {"statement": "You need hosted graders for hallucination, toxicity, PII, or custom failure modes on LLM outputs.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want managed evaluation/guardrail APIs integrated into CI or runtime checks.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "Your policy forbids sending prompts/outputs to a third-party SaaS, or you must self-host evaluation.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You only need local prompt unit tests; an in-process evaluation library is enough.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Managed failure-mode graders trade against vendor data flow, catalogue coupling, and usage cost.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:guardrails", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Self-hosted guardrail validation alternative to Patronus hosted graders.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:deepeval", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Open evaluation-framework alternative to Patronus managed scoring.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access", "api_key"]
  trust_notes: "Scope Patronus API keys per project, redact sensitive text before sending it for scoring, and review retention terms."
evidence:
  - {"id": "ev-001", "claim": "Patronus AI presents its LLM evaluation and guardrails platform on its official site.", "source_url": "https://www.patronus.ai", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Patronus documentation covers evaluation APIs and guardrail checks for LLM applications.", "source_url": "https://docs.patronus.ai", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:patronus: license.spdx (source: https://www.patronus.ai/).'
    source_url: https://www.patronus.ai/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Graders, pricing, retention, and API details change over time; verify compliance/regions at adoption."
  - "Latest stable version is not asserted here; hosted SaaS is unversioned, pin SDK/API version at adoption time."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST", "Python SDK"]
  auth_methods: ["api_key"]
---

# Patronus AI

## Overview
Patronus AI is a managed SaaS for evaluating LLM applications and enforcing security/quality guardrails, with hosted graders for hallucinations, toxicity, PII, and custom failure modes usable in CI or at runtime. Teams trade sending evaluated text to a vendor (under its retention terms) for managed grader infrastructure.

## When to use
- You need hosted graders for hallucination, toxicity, PII, or custom failure modes on LLM outputs.
- You want managed evaluation/guardrail APIs integrated into CI or runtime checks.

## When to avoid
- Your policy forbids sending prompts/outputs to a third-party SaaS, or you must self-host evaluation.
- You only need local prompt unit tests; an in-process evaluation library is enough.

## Installation and setup
No local service to install; authenticate to Patronus with an API key scoped to your project:
```bash
export PATRONUS_API_KEY="<api-key>"  # store in your secret manager, never in code
```

## Configuration and usage
Integrate through the pinned Patronus SDK or REST API from the docs:
```python
# Pin the Patronus SDK version from the docs, then score outputs, e.g.:
import os

print("PATRONUS_API_KEY set:", bool(os.environ.get("PATRONUS_API_KEY")))
print("Create a pinned Patronus client and run your chosen graders per docs")
```

## Limitations and trade-offs
- Hosted graders receive the text you submit; redaction/retention must satisfy your data policy.
- Grader models/thresholds evolve vendor-side; re-validate false-positive/negative rates on your domain.

## Security and trust
- Scope API keys per project/environment and never send secrets or regulated text without redaction review.
- Review vendor retention, subprocessor, and security documentation before production rollout.

## Version notes
- Hosted SaaS is unversioned; pin Patronus SDK/API and grader versions you benchmarked.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Patronus AI official site | https://www.patronus.ai | 2026-12-11 |
| `ev-002` | Patronus documentation | https://docs.patronus.ai | 2026-12-11 |

**Unknowns:** Graders, pricing, retention, and API details change over time; verify compliance/regions at adoption. Latest stable version is not asserted here; hosted SaaS is unversioned, pin SDK/API version at adoption time.
