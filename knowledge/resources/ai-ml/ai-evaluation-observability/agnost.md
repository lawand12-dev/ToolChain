---
schema_version: "2.0.0"
id: "tech:agnost"
record_revision: 2
kind: "cloud_service"
name: "Agnost AI"
aliases: ["Agnost"]
summary: "Self-maintaining evals and production monitoring for AI agents that judges whole conversations, drafts evals from traces, and opens tested fixes as pull requests."
primary_category: "ai-ml"
subcategory: "ai-evaluation-observability"
tags: ["managed-saas", "evaluation", "observability", "api-first", "y-combinator"]
maintainer:
  name: "Agnost Tech Inc."
  type: "company"
  url: "https://agnost.ai"
links:
  official_site: "https://agnost.ai"
  documentation: "https://docs.agnost.ai"
  repository: "https://github.com/AgnostAI"
  changelog: null
  pricing: "https://agnost.ai/pricing/"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Free ($0, 100k events/mo) and Pro ($499/month, 5M events/mo, no overage); Enterprise custom with own VPC. New workspaces get 14 days of Pro."
  status: "verified"
  evidence_ids: ["ev-001"]
  tiers:
    - name: "Free"
      price_usd_month: 0
      summary: "$0 with 100,000 events/month, 3 patterns, 10,000 eval runs/month, 30 days of history."
    - name: "Pro"
      price_usd_month: 499
      summary: "$499/month with 5,000,000 events/month, 25 patterns, 500,000 eval runs/month, 90 days of history; no overage charge."
    - name: "Enterprise"
      price_usd_month: null
      summary: "Custom volume, own VPC, SSO/SAML, audit logs, SLAs, US or EU data, custom improvement workflows."
platforms: ["cloud", "browser", "linux", "macos"]
languages: ["Python", "TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted cloud (EU Frankfurt data by default; US/EU or own VPC on Enterprise); some GitHub SDKs/tools from AgnostAI are MIT but the platform is proprietary."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors:
    - major: "0"
      status: "current"
      released_at: null
fit:
  use_when:
    - statement: "You need production agent conversations judged whole, with patterns for failures, frustration, and unmet demand."
      evidence_ids: ["ev-001", "ev-002"]
    - statement: "You want eval datasets drafted from production traces, experiments in sandboxes, and fixes opened as PRs after a passing experiment."
      evidence_ids: ["ev-001"]
  avoid_when:
    - statement: "You only need lightweight tracing without evals/judging, or must keep all traces in a fully self-hosted deployment below Enterprise."
      evidence_ids: ["ev-001"]
    - statement: "Conversation-level LLM judging on every plan does not fit your privacy review for hosted EU/US processing."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "End-to-end monitoring, evals, and Auto Improve in one platform, traded against event-volume plans and judge-processed conversation data."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:langfuse"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both observe/evaluate LLM agents from traces; Agnost adds whole-conversation judging, eval drafting from production, and PR fixes, Langfuse is broader self-hostable tracing."
    status: "conditional"
    evidence_ids: ["ev-001"]
  - target_id: "tech:helicone"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Agnost and Helicone both monitor AI applications, with Agnost focusing on agent conversations and evaluation workflows."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:langsmith"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "LangSmith and Agnost both trace and evaluate LLM applications, with Agnost centred on production agents."
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["api_key", "outbound_network", "opentelemetry_traces"]
  trust_notes: "Conversations are judged by included models: review DPA/data-residency (EU default, Enterprise US/EU/VPC), do not train on customer data unless opted in, and scope project keys."
evidence:
  - id: "ev-001"
    claim: "Official Agnost AI site describes production agent monitoring, Patterns, online/offline evals, Auto Improve PRs, and Free/Pro $499/Enterprise pricing with event and eval-run limits."
    source_url: "https://agnost.ai"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official docs cover monitoring chat/voice/copilot/MCP agents, connecting via SDK or OpenTelemetry, conversations/events/tool calls, and alerts to Slack/email/webhooks."
    source_url: "https://docs.agnost.ai"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "YC directory lists Agnost AI as a Summer 2026 company."
    source_url: "https://www.ycombinator.com/companies/agnost-ai"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-004"
    claim: "Official Agnost pricing page lists Free, Pro at $499 a month, and custom Enterprise plans for the agent monitoring platform."
    source_url: "https://agnost.ai/pricing/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact SOC 2 scope and per-plan retention beyond Free 30d/Pro 90d were not pinned here; platform licence recorded unknown despite MIT SDK repos."
spec:
  service_model: "saas_api"
  self_hostable: true
  api_styles: ["REST API", "SDKs", "OpenTelemetry ingestion", "MCP server"]
  auth_methods: ["api_key", "oauth2", "sso", "saml"]
  regions_summary: "Hosted data in the EU (Frankfurt) by default; Enterprise can keep data in the US or EU or run in own VPC."
  compliance_certifications: ["SOC 2"]
  sla_uptime: null
  free_tier_limits: "100,000 events/month, 3 patterns, 10,000 eval runs/month, 30 days of history on Free."
  data_portability: "Traces can be imported from Langfuse/Braintrust; eval datasets and patterns are platform-managed, export via API before leaving."
---

# Agnost AI

## Overview
Agnost AI monitors AI agents in production — chat agents, voice agents, copilots, and MCP servers — and maintains their evals. Connect via SDK, the Agnost skill/MCP, or OpenTelemetry traces; conversations are grouped and judged whole into Patterns (user goals, frustration, policy violations, mistakes) with supporting events and tool calls. Offline evals build golden datasets from production failures, experiments run in isolated sandboxes against a baseline, and Auto Improve opens a pull request only after an experiment shows the change works.

## When to use
- Failures hide at conversation level (loops, repeated questions, confident wrong answers) and single-trace checks miss them.
- You want evals drafted from real traffic and kept current, with a CI experiment check on every pull request.

## When to avoid
- You need fully self-hosted tracing below Enterprise, or only span-level APM with no judging.
- Hosted conversation judging (EU by default) fails your data review.

## Installation and setup
Add the Agnost MCP/skill to Claude Code, Codex, or Cursor and let the agent instrument your app, or send OpenTelemetry traces directly:

```bash
# One-command skill/MCP setup from https://agnost.ai, or adopt the Python/TypeScript SDK.
# New workspaces start with 14 days of Pro, no credit card.
```

## Configuration and usage
Describe a Pattern in plain English, watch matches with evidence, then turn recurring failures into eval rows and experiments:

```bash
# Pattern example: "agent promised a refund" / "user repeated the same question 3+ times"
# Alerts fire to Slack, email, or signed webhooks; Auto Improve drafts a PR for human review.
```

## Limitations and trade-offs
- Judging runs in batches once conversations idle (15 minutes), and a new pattern also checks up to 500 recent conversations — not instant stream scoring.
- Pro caps at 5M events/month with no overage (you move to Enterprise above it).

## Security and trust
- SOC 2 claimed; DPA on paid plans and BAA available; customer data is not used to train third-party models unless you opt in.
- Enterprise adds own VPC, SSO/SAML, audit logs, and US/EU data choice; verify before sending regulated conversations.

## Version notes
- Recorded as `unversioned` with `latest_stable: null`: the hosted platform rolls continuously.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Monitoring, Patterns, evals, Auto Improve; Free/Pro $499/Enterprise | agnost.ai | 2026-12-12 |
| `ev-002` | Docs: SDK/OpenTelemetry connection, conversations, alerts | docs.agnost.ai | 2026-12-12 |
| `ev-003` | YC Summer 2026 company page | ycombinator.com/companies/agnost-ai | 2026-12-12 |

**Unknowns:** Exact SOC 2 scope and Enterprise retention terms were not pinned here.
