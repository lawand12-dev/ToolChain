---
schema_version: "2.0.0"
id: "tech:gremlin"
record_revision: 3
kind: "cloud_service"
name: "Gremlin"
aliases: ["gremlin-chaos", "gremlin-platform"]
summary: "Gremlin is a chaos-engineering platform that injects controlled failures into running services and verifies resilience hypotheses with automated checks, scoring, and reports."
primary_category: "quality-security"
subcategory: "chaos-engineering"
tags: ["managed-saas", "observability", "distributed-systems", "containers", "kubernetes", "ci-cd", "free-tier"]
maintainer:
  name: "Gremlin"
  type: "company"
  url: "https://www.gremlin.com"
links:
  official_site: "https://www.gremlin.com"
  documentation: "https://www.gremlin.com/docs"
  repository: null
  changelog: null
  pricing: "https://www.gremlin.com/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "paid"
  summary: "Commercial platform priced per service with a 30-day trial; Private Edition self-hosted deployment is offered, exact terms are Gremlin's and not pinned here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Gremlin Platform
      price_usd_month: null
      summary: Custom quote; priced per service. Agents, targets, and test volume are sized with you as part of the platform license.
    - name: Gremlin Foresight AI
      price_usd_month: null
      summary: Custom quote; priced per team, with unlimited team members and an AI token allowance included. Adds to a new or existing platform license.
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Agents installed on hosts/Kubernetes run experiments (CPU/memory, latency, packet loss, process kill) defined in the SaaS control plane, with guardrails and halt conditions."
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
    - statement: "A platform/SRE team wants managed chaos experiments with steady-state checks, guardrails, and reliability scoring across cloud/Kubernetes estates."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Unauthorised production experiments, teams without observability/guardrails, or air-gapped estates that cannot use the SaaS plan terms."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Polished managed experiments/reporting and broad attack library, balanced against per-service pricing and privileged agents in target environments."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:chaos-mesh"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare Gremlin managed multi-environment chaos with self-hosted Chaos Mesh Kubernetes faults."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:litmuschaos"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare Gremlin SaaS experiments/scoring with self-hosted LitmusChaos on Kubernetes."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:steadybit"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare Gremlin's managed chaos platform with Steadybit's agent-based SaaS experiments and scoring."
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["outbound_network", "host_agent_install", "cloud_account_access"]
  trust_notes: "AUTHORIZED/STAGING-FIRST ONLY: Gremlin agents inject real failures; scope experiments, guardrails, halt conditions, and approvers before any production run."
evidence:
  - id: "ev-001"
    claim: "Gremlin is a commercial chaos-engineering platform (SaaS with a self-hosted Private Edition option); no SPDX licence is pinned here."
    source_url: "https://www.gremlin.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Gremlin pricing describes per-service pricing, a 30-day trial requiring no credit card, and Private Edition for teams that cannot use SaaS."
    source_url: "https://www.gremlin.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official Gremlin pricing page presents Gremlin as a commercial chaos-engineering platform sold per service with a trial."
    source_url: "https://www.gremlin.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: versions.scheme set to unversioned; no product version numbering found (source: https://www.gremlin.com/release-notes/general). Gremlin platform release notes headed by month/date (''November 2025 — November 19, 2025'', ''Updates to the G…'
    source_url: https://www.gremlin.com/release-notes/general
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact current pricing, agent counts, and Private Edition deployment terms were not pinned here; confirm with Gremlin."
  - "Supported cloud/Kubernetes versions and attack library per plan were not pinned here; verify before rollout."
spec:
  service_model: "saas_api"
  self_hostable: true
  api_styles: ["rest"]
  auth_methods: ["oauth", "token"]
---

# Gremlin

## Overview
Gremlin is a managed chaos-engineering/reliability-testing platform. Engineers define experiments in Gremlin's control plane — injecting CPU/memory pressure, latency, packet loss, process kills, and other faults via lightweight agents on hosts or in Kubernetes — while steady-state/error-budget checks, guardrails, and halt conditions bound the blast radius and produce reliability reports/scores.

## When to use
- SRE/platform teams running managed, observable chaos experiments across cloud and Kubernetes services.
- Game days needing pre-approved scenarios, automatic halts, and post-run reliability scoring.

## When to avoid
- Production experiments without authorisation, guardrails, and an abort owner watching dashboards.
- Teams requiring a fully self-hosted open-source controller with no SaaS terms (Chaos Mesh/LitmusChaos).

## Installation and setup
Create a Gremlin account, start the trial, and install agents per the official onboarding for your environment:

```bash
# 1. Sign up / start trial at https://www.gremlin.com/pricing
# 2. Install the Gremlin agent on a staging host/Kubernetes namespace
#    using the command shown in the Gremlin UI for your account
gremlin --version
```

Never install production agents or run experiments before scope/guardrails are approved.

## Configuration and usage
A bounded staging experiment pattern (values from your Gremlin UI/docs):

```
Experiment: latency on checkout service (staging namespace only)
Attack: latency 200ms, correlation 25%, duration 5 minutes
Halt if: error rate > threshold OR p95 latency > budget
Checks: steady-state API success + synthetic checkout probe
Owner: service on-call with one-click halt
```

Record hypotheses, approvals, and results; expand scope gradually from staging toward production only with explicit sign-off.

## Limitations and trade-offs
- Agents are privileged fault injectors; RBAC, namespace scope, and credential hygiene are security-critical.
- Per-service pricing and plan-gated features must be modelled in budgets before wide rollout.

## Security and trust
- AUTHORIZED/STAGING-FIRST ONLY: define steady-state hypotheses, guardrails, duration caps, and abort paths before every run.
- Protect Gremlin accounts/API tokens and agent install credentials like production admin access.

## Version notes
- Gremlin platform/attack library and agent versions evolve continuously; pin agent versions per environment and read release notes.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Gremlin is a commercial chaos-engineering platform (SaaS with a self-hosted Private Edition option); no SPDX licence is pinned here. | https://www.gremlin.com/pricing | 2026-12-11 |
| `ev-002` | Gremlin pricing describes per-service pricing, a 30-day trial requiring no credit card, and Private Edition for teams that cannot use SaaS. | https://www.gremlin.com/pricing | 2026-12-11 |

**Unknowns:** Exact current pricing, agent counts, and Private Edition deployment terms were not pinned here; confirm with Gremlin. Supported cloud/Kubernetes versions and attack library per plan were not pinned here; verify before rollout.
