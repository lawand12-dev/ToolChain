---
schema_version: "2.0.0"
id: "tech:antinuous"
record_revision: 3
kind: "cloud_service"
name: "Antinuous"
aliases: []
summary: "Hosted research platform that runs agent swarms on elastic compute to execute experiments and simulations in parallel, returning cited artifacts in field-standard formats."
primary_category: "agent-ecosystem"
subcategory: "agent-frameworks"
tags: ["managed-saas", "free-tier", "api-first", "mcp", "y-combinator"]
maintainer:
  name: "Antinuous"
  type: "company"
  url: "https://antinuous.com"
links:
  official_site: "https://antinuous.com"
  documentation: "https://antinuous.com/platform"
  repository: https://github.com/api-evangelist/antinuous
  changelog: null
  pricing: "https://antinuous.com/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Freemium hosted plans with weekly-released AI-usage allowances; paid plans add compute, all-model access, and GPU jobs."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: "Free"
      price_usd_month: 0
      summary: "$0/month, $20/month AI usage released weekly, open-weights models, no compute or GPUs."
    - name: "Pro"
      price_usd_month: 20
      summary: "$20/month, $100/month AI usage released weekly, all models, sandbox and CPU jobs, no GPUs."
    - name: "Max"
      price_usd_month: 100
      summary: "$100/month, $500/month AI usage released weekly, all models, CPU jobs and GPU jobs up to 8 GPUs."
    - name: "Ultra"
      price_usd_month: 200
      summary: "$200/month, $2,000/month AI usage released weekly, all models, CPU jobs and GPU jobs up to 8 GPUs."
platforms: ["browser", "cloud"]
languages: []
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted platform rolls continuously; no pinned service version is recorded here."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - statement: "A research question can be split into thousands of parallel experiments or simulations whose results must arrive as cited artifacts."
      evidence_ids: ["ev-001"]
    - statement: "An external agent (via MCP or A2A) should start, steer, and read back parallel runs without operating its own compute cluster."
      evidence_ids: ["ev-001"]
  avoid_when:
    - statement: "You need a single sequential agent run with no parallel compute, simulation, or artifact pipeline."
      evidence_ids: ["ev-001"]
    - statement: "Workloads must run entirely self-hosted/air-gapped rather than on provider compute."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Massively parallel runs and sourced artifacts, traded against weekly usage allowances and provider-list-price inference billing past limits."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:openai-swarm"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Antinuous is a hosted platform running agent swarms on elastic compute for parallel experiments and simulations, while OpenAI Swarm is an archived educational multi-agent orchestration example."
    status: "conditional"
    evidence_ids: ["ev-001"]
  - target_id: "tech:crewai"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Antinuous hosts agent swarms on elastic compute, while CrewAI is a framework for building and running multi-agent crews in code."
    status: "conditional"
    evidence_ids: ["ev-001", "ev-006"]
  - target_id: "tech:mcp"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Antinuous provides MCP access for external agents to reach hosted agent swarms."
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["api_token", "outbound_https"]
  trust_notes: "Runs execute submitted code/files on provider compute and drafts wait for approval per the homepage; scope saved keys/tokens by name and review artifacts with their source links before acting."
evidence:
  - id: "ev-001"
    claim: "Official Antinuous site describes elastic compute, agent-swarm orchestration, simulation, and artifacts, with MCP and A2A access for external agents."
    source_url: "https://antinuous.com"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official pricing lists Free at $0/month, Pro at $20/month, Max at $100/month, and Ultra at $200/month with weekly-released AI usage."
    source_url: "https://antinuous.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official YC page lists Antinuous in the Spring 2026 batch (per triage verification, 2026-12-12)."
    source_url: "https://www.ycombinator.com/companies/antinuous"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-004"
    claim: "Official Antinuous platform page describes its compute and orchestration platform for AI research with agent swarms."
    source_url: "https://antinuous.com/platform"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Antinuous pricing page lists subscription plans for the hosted agent-swarm platform."
    source_url: "https://antinuous.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official CrewAI documentation covers multi-agent systems built with CrewAI."
    source_url: "https://docs.crewai.com/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact MCP/A2A authentication methods, API rate limits, and docs portal were not pinned here; check official docs before integrating."
  - "Hosted service license recorded as unknown per record policy; proprietary terms were not evaluated."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["hosted MCP server", "A2A API", "REST API"]
  auth_methods: ["api_key"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: "$20/month AI usage released weekly on open-weights models; compute and GPUs not included."
  data_portability: "Artifacts export to CSV/XLSX/PowerPoint/PDF/Google Slides per pricing page; underlying runs and saved provider keys are provider-managed."
---

# Antinuous

## Overview
Antinuous is a hosted research platform built in four layers — elastic compute, agent-swarm orchestration, simulation, and artifacts. A question is split into smaller sub-questions; swarms of agents search sources, run experiments or simulations in parallel on per-run computers (GPU jobs on Max/Ultra, or on your own Modal account), and return notebooks, documents, decks, charts, tables, or CAD models with a source or code link per value. External agents (Claude, ChatGPT, Claude Code, Codex, Cursor, and other MCP clients, plus A2A agents) can start and steer runs through the same tools the app uses.

## When to use
- A research question can be split into thousands of parallel experiments or simulations whose results must arrive as cited artifacts.
- An external agent (via MCP or A2A) should start, steer, and read back parallel runs without operating its own compute cluster.

## When to avoid
- You need a single sequential agent run with no parallel compute, simulation, or artifact pipeline.
- Workloads must run entirely self-hosted/air-gapped rather than on provider compute.

## Installation and setup
Create an account on the official site; no local install is required for the hosted app. The pricing page notes Free and the Pro trial require a verified mobile number, and MCP/A2A clients connect to the hosted service per the official docs:

```bash
# Hosted service: sign up at https://antinuous.com/sign-up, then connect your MCP/A2A client.
```

## Configuration and usage
Describe the question in plain words (or send it from a coding agent); Antinuous splits it, runs rounds of swarm work on dedicated computers, drops weak branches after review, and returns artifacts with source links. Pick the lead model per prompt or use Auto; budget past a weekly limit requires prepaid credits at provider list prices up to a cap you set.

## Limitations and trade-offs
- Weekly-released usage allowances mean sustained heavy runs depend on plan tier and prepaid credits billed at provider list prices.
- GPU access on provider compute opens only after paid history on Max/Ultra; multi-node GPU clusters are listed as returning after a redesign.

## Security and trust
- Saved keys and tokens are exposed to agents by name only per the pricing page; keep scopes minimal and rotate on staff changes.
- Drafts and other actions wait for your approval per the homepage; review each artifact's linked sources/code before trusting computed values.

## Version notes
- The hosted platform is `unversioned` here; no pinned stable version is recorded.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Elastic compute, swarms, simulation, artifacts; MCP and A2A access | antinuous.com | 2026-12-12 |
| `ev-002` | Free $0, Pro $20, Max $100, Ultra $200 per month; weekly AI usage | antinuous.com/pricing | 2026-12-12 |
| `ev-003` | YC Spring 2026 listing | ycombinator.com/companies/antinuous | 2026-12-12 |

**Unknowns:** Exact MCP/A2A authentication methods, API rate limits, and docs portal were not pinned here; check official docs before integrating. Hosted service license recorded as unknown per record policy.
