---
schema_version: "2.0.0"
id: "tech:probe"
record_revision: 2
kind: "cloud_service"
name: "Probe"
aliases: ["useprobe"]
summary: "Hosted research platform for the agentic era that tracks ML experiments and coding-agent sessions, inspects failing runs, and shows GPU/compute capacity across teams."
primary_category: "agent-ecosystem"
subcategory: "agent-frameworks"
tags: ["managed-saas", "free-tier", "api-first", "mcp", "y-combinator"]
maintainer:
  name: "Probe"
  type: "company"
  url: "https://www.useprobe.ai"
links:
  official_site: "https://www.useprobe.ai"
  documentation: "https://www.useprobe.ai/docs"
  repository: null
  changelog: null
  pricing: "https://www.useprobe.ai/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Freemium team pricing by members, shared storage, and AI credits; extra storage and AI credits are metered past included allowances."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: "Tracking"
      price_usd_month: 0
      summary: "$0, up to 5 people, 100 GB shared storage ($20/extra TB/month), 1,000 free starter AI credits, unlimited projects/experiments/runs/metrics."
    - name: "Pro"
      price_usd_month: 249
      summary: "$249 per team/month, up to 5 people, 2 TB shared storage ($20/extra TB/month), 30,000 shared AI credits/month ($15 per extra 1,000)."
    - name: "Enterprise"
      price_usd_month: null
      summary: "Custom pricing for teams of 6+; custom storage and AI-credit allocation/rates, custom privacy terms and invoicing."
platforms: ["browser", "cloud"]
languages: []
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted platform rolls continuously; no pinned service version is recorded here."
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
    - statement: "Teams/agents run many SFT/RL experiments and need every run tracked with intent, lineage, rollouts, and comparable curves."
      evidence_ids: ["ev-001"]
    - statement: "You want failing runs triaged automatically and coding-agent sessions grounded in what the team already tried, via UI or MCP."
      evidence_ids: ["ev-001"]
  avoid_when:
    - statement: "You only need local metric plotting for single short runs with no team/agent session context."
      evidence_ids: ["ev-001"]
    - statement: "All experiment data must stay on-premise with no hosted tracking (custom privacy is Enterprise per pricing)."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Agent-aware tracking (sessions, rollout inspection, failure triage, GPU capacity) traded against per-team pricing plus storage/AI-credit metering."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:weights-and-biases"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Probe tracks ML experiments, coding-agent sessions and GPU capacity, while Weights and Biases logs training runs and provides experiment tracking and model management."
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["api_key", "outbound_https"]
  trust_notes: "Runs, rollouts, checkpoints/datasets, and agent sessions land in a hosted workspace: scope API keys per project, review what session capture sends, and use Enterprise custom privacy terms for sensitive data."
evidence:
  - id: "ev-001"
    claim: "Official Probe site describes experiment tracking for SFT/RL runs, an agent dashboard that inspects failing runs, coding-agent session context, GPU capacity views, and an MCP server for ML experiment tracking."
    source_url: "https://www.useprobe.ai"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official pricing lists Tracking at $0, Pro at $249 per team/month, and Enterprise custom, with storage and AI-credit metering."
    source_url: "https://www.useprobe.ai/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official YC page lists Probe in the Spring 2026 batch (per triage verification, 2026-12-12)."
    source_url: "https://www.ycombinator.com/companies/probe"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:probe: license.spdx (source: https://www.useprobe.ai/pricing).'
    source_url: https://www.useprobe.ai/pricing
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "SDK package names/languages and exact auth methods were not pinned here beyond the docs/MCP framing; check official docs before integrating."
  - "Hosted service license recorded as unknown per record policy; proprietary terms were not evaluated."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST API", "hosted MCP server", "SDKs"]
  auth_methods: ["api_key"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: "Tracking $0: up to 5 people, 100 GB shared storage, 1,000 starter AI credits, unlimited projects/experiments/runs."
  data_portability: "Metrics/runs tracking is hosted; export runs and artifacts via API/docs before migrating, and dataset/checkpoint storage is plan-metered."
---

# Probe

## Overview
Probe is a hosted research platform for the agentic era, positioned as an alternative to Weights & Biases, MLflow, and Comet. Beyond experiment tracking (every SFT and RL run with the reason it was run, comparable curves, rollouts, intent/lineage/sessions, crash alerts), it adds an agent dashboard that inspects failing runs and answers questions across stored runs, context that sits beside your coding agent so it does not repeat dead ends, and GPU/compute capacity views to find idle hardware. An MCP server exposes ML experiment tracking to agents.

## When to use
- Teams/agents run many SFT/RL experiments and need every run tracked with intent, lineage, rollouts, and comparable curves.
- You want failing runs triaged automatically and coding-agent sessions grounded in what the team already tried, via UI or MCP.

## When to avoid
- You only need local metric plotting for single short runs with no team/agent session context.
- All experiment data must stay on-premise with no hosted tracking (custom privacy is Enterprise per pricing).

## Installation and setup
Create a hosted workspace on the official site, then log runs from your training/agent code per the official docs (SDK/MCP); no self-hosted tracker install is described on the homepage:

```bash
# Hosted service: sign up at https://www.useprobe.ai, then follow the docs/MCP quickstart for your stack.
```

## Configuration and usage
Log each run with its intent alongside metrics/rollouts; Probe compares curves, samples failures, alerts on crashes/swarms, and captures coding-agent sessions automatically so agents start from what the team already tried. Watch GPU/cluster capacity in the same workspace, queue and pack experiments onto idle GPUs, and query history through the MCP server.

## Limitations and trade-offs
- Pro is priced per team (not per seat) with storage and AI credits metered past inclusions; teams of 6+ move to Enterprise custom.
- Value depends on routing run/session logging through Probe; existing W&B/MLflow histories do not migrate by themselves.

## Security and trust
- Runs, rollouts, checkpoints/datasets, and agent sessions land in a hosted workspace: scope API keys per project, review what session capture sends, and use Enterprise custom privacy terms for sensitive data.
- The site links a trust center; verify its current contents before sending regulated data.

## Version notes
- The hosted platform is `unversioned` here; no pinned stable version is recorded.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Experiment tracking, agent failure triage, session context, GPU capacity, MCP | useprobe.ai | 2026-12-12 |
| `ev-002` | Tracking $0, Pro $249/team/month, Enterprise custom; storage/AI-credit metering | useprobe.ai/pricing | 2026-12-12 |
| `ev-003` | YC Spring 2026 listing | ycombinator.com/companies/probe | 2026-12-12 |

**Unknowns:** SDK package names/languages and exact auth methods were not pinned here beyond the docs/MCP framing; check official docs before integrating. Hosted service license recorded as unknown per record policy.
