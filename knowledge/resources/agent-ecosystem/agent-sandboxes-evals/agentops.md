---
schema_version: "2.0.0"
id: tech:agentops
record_revision: 2
kind: cloud_service
name: AgentOps
aliases:
- AgentOps-AI/agentops
summary: Observability and evaluation platform for LLM agents that traces runs, tool calls, costs, and errors so agent behaviour can be debugged and monitored.
primary_category: agent-ecosystem
subcategory: agent-sandboxes-evals
tags:
- open-source
- managed-saas
- observability
- evaluation
- python
- llm-sdk
maintainer:
  name: AgentOps
  type: company
  url: https://www.agentops.ai
external_ids:
  github_repo: AgentOps-AI/agentops
  pypi_package: agentops
links:
  official_site: https://www.agentops.ai
  documentation: https://docs.agentops.ai
  repository: https://github.com/AgentOps-AI/agentops
  changelog: https://github.com/AgentOps-AI/agentops/releases
  pricing: null
  security_advisories: null
license:
  spdx: MIT
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: "open_source_free"
  summary: "AgentOps app/SDK is open source under the MIT license; repo states 'The AgentOps app is open source under the MIT license', per official repo page."
  status: verified
platforms:
- linux
- macos
- windows
- cloud
languages:
- Python
- TypeScript
software_status:
  state: active
  replaced_by: null
  note: Open-source agent SDKs plus a hosted observability platform; hosted pricing and retention terms were not pinned here.
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "0.4.21"
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": "2023-08-21"}]
fit:
  use_when:
  - statement: Your LLM agents need traced runs covering prompts, tool calls, latency, cost, and errors for debugging and monitoring.
    evidence_ids:
    - ev-002
  - statement: You want SDK instrumentation for agents rather than building your own run-tracking pipeline from scratch.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: Prompts, tool arguments, or outputs cannot leave your infrastructure for a hosted telemetry platform.
    evidence_ids:
    - ev-002
  - statement: You only need generic application APM and have no agent-specific traces to analyse.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Rich traces are only as safe as their contents, so redaction of secrets and personal data must be configured deliberately.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:langfuse
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both provide LLM and agent observability; AgentOps centers agent run analytics, Langfuse centers broader LLM tracing and evaluation workflows.
  status: conditional
  evidence_ids:
  - ev-002
- target_id: "tech:python"
  relation: "works_with"
  source_version_range: null
  target_version_range: null
  conditions: "AgentOps Python SDK initializes with import agentops and agentops.init per official docs."
  status: "verified"
  evidence_ids: ["ev-006"]
- target_id: "tech:langchain"
  relation: "works_with"
  source_version_range: null
  target_version_range: null
  conditions: "AgentOps integrates with LangChain agents per its official LangChain integration documentation."
  status: "verified"
  evidence_ids: ["ev-007"]
security:
  execution_model: mixed
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
  - agentops_api_key_if_cloud
  - llm_provider_api_keys
  - outbound_https
  trust_notes: Traces may contain prompts and tool payloads; redact secrets and personal data, scope API keys, and review retention settings.
evidence:
- id: ev-001
  claim: AgentOps-AI/agentops is licensed under MIT and provides the open-source AgentOps agent instrumentation SDKs.
  source_url: https://github.com/AgentOps-AI/agentops/blob/main/LICENSE
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official AgentOps documentation describes tracing and monitoring LLM agents including runs, tools, costs, and errors.
  source_url: https://docs.agentops.ai
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official AgentOps-AI/agentops release 0.4.21 confirms latest stable version 0.4.21."
  source_url: "https://github.com/AgentOps-AI/agentops/releases/tag/0.4.21"
  source_tier: "tier1_official_primary"
  version_scope: "0.4.21"
  observed_at: "2026-12-15"
- id: "ev-004"
  claim: "Official AgentOps-AI/agentops releases page publishes the 0.x release history used for tracked majors."
  source_url: "https://github.com/AgentOps-AI/agentops/releases"
  source_tier: "tier1_official_primary"
  version_scope: "0.x"
  observed_at: "2026-12-15"
- id: ev-005
  claim: "Official pricing page states: AgentOps app/SDK is open source under the MIT license; repo states 'The AgentOps app is open source under the MIT license', per official repo page. (accessed 2026-12-12)."
  source_url: https://github.com/AgentOps-AI/agentops
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
- id: "ev-006"
  claim: "Official AgentOps documentation shows the Python SDK usage import agentops and agentops.init for tracing agents."
  source_url: "https://docs.agentops.ai/"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
- id: "ev-007"
  claim: "Official AgentOps documentation provides a LangChain integration page for instrumenting LangChain agents."
  source_url: "https://docs.agentops.ai/v2/integrations/langchain"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
unknowns:
- Hosted pricing, trace retention periods, and any self-hosting terms were not pinned here.
spec:
  service_model: saas_api
  self_hostable: false
  api_styles:
  - sdk
  - rest_http
  auth_methods:
  - api_key
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: null
---

# AgentOps

## Overview
AgentOps is an observability and evaluation platform for LLM agents. Its SDKs instrument agent runs so prompts, tool calls, latency, cost, and errors show up as traces you can debug, replay analytically, and monitor in the hosted AgentOps platform.

## When to use
- Your LLM agents need traced runs covering prompts, tool calls, latency, cost, and errors for debugging and monitoring.
- You want SDK instrumentation for agents rather than building your own run-tracking pipeline from scratch.

## When to avoid
- Prompts, tool arguments, or outputs cannot leave your infrastructure for a hosted telemetry platform.
- You only need generic application APM and have no agent-specific traces to analyse.

## Installation and setup
```bash
pip install agentops
```

## Configuration and usage
Initialize AgentOps with an API key from environment configuration before your agent runs, then execute the agent normally so decorated runs, LLM calls, and tool calls are traced:

```text
AGENTOPS_API_KEY is set in the environment; initialize tracing before starting the agent
```

## Limitations and trade-offs
- Hosted tracing adds vendor dependency and data-governance review; pricing, retention, and self-hosting terms were not pinned here.

## Security and trust
- Traces may contain prompts and tool payloads; redact secrets and personal data, scope API keys, and review retention settings.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | AgentOps-AI/agentops is licensed under MIT and provides the open-source AgentO | Official primary source | 2026-12-11 |
| `ev-002` | Official AgentOps documentation describes tracing and monitoring LLM agents i | Official docs/site | 2026-12-11 |

**Unknowns:** Exact latest stable version was not pinned during this verification; check the official package or repository releases.
