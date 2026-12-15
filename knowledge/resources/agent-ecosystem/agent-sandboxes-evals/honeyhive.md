---
schema_version: "2.0.0"
id: tech:honeyhive
record_revision: 2
kind: cloud_service
name: Honeyhive
aliases: []
summary: "Evaluation and observability platform for LLM and agent applications that traces runs and evaluates quality so agent behaviour can be measured and debugged."
primary_category: agent-ecosystem
subcategory: agent-sandboxes-evals
tags: [managed-saas, observability, evaluation, api-first, llm-sdk]
maintainer:
  name: Honeyhive
  type: company
  url: https://www.honeyhive.ai
external_ids: {}
links:
  official_site: https://www.honeyhive.ai
  documentation: https://docs.honeyhive.ai
  repository: https://github.com/honeyhiveai/python-sdk
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Free for individual developers with no credit card (10,000 events/month, up to 5 users); scaling/enterprise tiers include custom pricing, per official HoneyHive pricing page."
  status: verified
  tiers:
    - name: Developer
      price_usd_month: 0
      summary: Free; no monthly billing price shown. Includes 10,000 events per month, up to 5 users, 1 workspace, and 30-day data retention.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing; no fixed monthly price shown. Custom usage limits, unlimited users and workspaces, and custom data retention.
platforms: [linux, macos, windows, cloud]
languages: [Python, TypeScript]
software_status:
  state: active
  replaced_by: null
  note: "Hosted Honeyhive evaluation and observability platform with SDK instrumentation; exact pricing, retention, and self-hosting terms were not pinned here."
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
  - statement: Your LLM or agent application needs traced runs and evaluation scores to debug behaviour and measure quality changes.
    evidence_ids: ["ev-002"]
  - statement: You want SDK instrumentation and hosted evaluation workflows rather than building tracing, datasets, and scoring yourself.
    evidence_ids: ["ev-002"]
  avoid_when:
  - statement: Prompts, tool arguments, or outputs cannot leave your infrastructure for a hosted telemetry and evaluation platform.
    evidence_ids: ["ev-002"]
  - statement: You only need code-execution sandboxes for agents, not observability or evaluation of the agents themselves.
    evidence_ids: ["ev-002"]
  tradeoffs:
  - statement: Hosted traces and evaluations speed up agent development, at the cost of vendor dependency and deliberate redaction of sensitive trace contents.
    evidence_ids: ["ev-002"]
relationships:
- target_id: tech:agentops
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both provide hosted observability and evaluation for agents; Honeyhive centres LLM application evaluation, AgentOps centres agent run monitoring.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: "tech:langfuse"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both provide LLM observability and evaluation; Honeyhive centres traced evaluation of agent behaviour, Langfuse centres open-source LLM tracing and analytics."
  status: "conditional"
  evidence_ids: ["ev-002"]
- target_id: "tech:openai-api"
  relation: "works_with"
  source_version_range: null
  target_version_range: null
  conditions: "Honeyhive traces and evaluates LLM applications that call model APIs such as the OpenAI API."
  status: "conditional"
  evidence_ids: ["ev-002"]
security:
  execution_model: mixed
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: [honeyhive_api_key_if_cloud, llm_provider_api_keys, outbound_https]
  trust_notes: "Traces and evaluation payloads may contain prompts and tool payloads; redact secrets and personal data, scope API keys, and review retention settings."
evidence:
- id: ev-001
  claim: Official Honeyhive site presents an evaluation and observability platform for LLM and agent applications.
  source_url: https://www.honeyhive.ai
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Honeyhive documentation describes tracing LLM or agent runs and evaluating application quality with its SDKs and platform.
  source_url: https://docs.honeyhive.ai
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-003
  claim: "Official pricing page states: Free for individual developers with no credit card (10,000 events/month, up to 5 users); scaling/enterprise tiers include custom pricing, per official HoneyHive pricing page. (accessed 2026-12-12)."
  source_url: https://www.honeyhive.ai/pricing
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
- id: ev-004
  claim: 'Staging draft evidence: versions.scheme set to unversioned; no product version numbering found (source: https://agenticindex.io/change-log/honeyhive). HoneyHive platform changelog entries are dated features (''Each entry is dated, sourced from the vendor''s own…'
  source_url: https://agenticindex.io/change-log/honeyhive
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-14'
unknowns:
- Exact latest stable version was not pinned during this verification; check the official package or repository releases.
- Hosted pricing, trace and dataset retention periods, and any self-hosting terms were not pinned here.
spec:
  service_model: saas_api
  self_hostable: false
  api_styles: [sdk, rest_http]
  auth_methods: [api_key]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: null
---

# Honeyhive

## Overview
Honeyhive is an evaluation and observability platform for LLM and agent applications. Its SDKs instrument runs so prompts, model calls, tool calls, and outputs can be traced, and the hosted platform supports evaluating application quality against chosen datasets and scorers.

This record pins the hosted Honeyhive platform and its instrumentation SDKs, following the agent-sandboxes-evals neighbour pattern of AgentOps. It is not a code-execution sandbox: it observes and evaluates agents rather than running untrusted agent code in isolation.

## When to use
- Your LLM or agent application needs traced runs and evaluation scores to debug behaviour and measure quality changes.
- You want SDK instrumentation and hosted evaluation workflows rather than building tracing, datasets, and scoring yourself.

## When to avoid
- Prompts, tool arguments, or outputs cannot leave your infrastructure for a hosted telemetry and evaluation platform.
- You only need code-execution sandboxes for agents, not observability or evaluation of the agents themselves.

## Installation and setup
Install the official Honeyhive SDK for your language into the application environment, then configure its API key from environment config before your application runs:

```bash
pip install honeyhive  # or the official TypeScript SDK per Honeyhive docs
```

## Configuration and usage
Initialize Honeyhive tracing or evaluation from environment configuration, run your LLM or agent application normally, and inspect traces and evaluation results in the hosted platform:

```text
HONEYHIVE_API_KEY is set in the environment; initialize tracing before starting the application
```

## Limitations and trade-offs
- Hosted observability adds vendor dependency and data-governance review; pricing, retention, and self-hosting terms were not pinned here.
- Evaluation results are only as representative as the datasets and scorers you configure, so treat scores as measured signals, not proof of production quality.

## Security and trust
- Traces and evaluation payloads may contain prompts and tool payloads; redact secrets and personal data, scope API keys, and review retention settings.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Honeyhive site presents an evaluation and observability platf | Official primary source | 2026-12-11 |
| `ev-002` | Official Honeyhive documentation describes tracing LLM or agent runs a | Official primary source | 2026-12-11 |

**Unknowns:** Exact latest stable version was not pinned during this verification; check the official package or repository releases.
