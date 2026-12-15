---
schema_version: "2.0.0"
id: "tech:steadybit"
record_revision: 3
kind: "cloud_service"
name: "Steadybit"
aliases: ["steadybit-platform"]
summary: "Steadybit is a chaos-engineering platform with a SaaS control plane and agents that run guarded failure experiments, verify hypotheses, and report resilience results."
primary_category: "quality-security"
subcategory: "chaos-engineering"
tags: ["managed-saas", "observability", "distributed-systems", "containers", "kubernetes", "ci-cd"]
maintainer: {"name": "Steadybit", "type": "company", "url": "https://www.steadybit.com"}
links:
  official_site: "https://www.steadybit.com"
  documentation: "https://docs.steadybit.com/"
  repository: null
  changelog: null
  pricing: "https://www.steadybit.com/pricing"
  security_advisories: null
license: {"spdx": "Proprietary", "status": "unknown", "evidence_ids": ["ev-001"]}
pricing: {"model": "freemium", "summary": "Commercial platform with trial access; exact plan terms are Steadybit's and not pinned here.", "status": "unknown", "evidence_ids": ["ev-001", "ev-002"], "tiers": [{name: "Professional", price_usd_month: null, summary: "Contact Us for pricing; no fixed monthly price shown. For teams starting with chaos engineering; includes unlimited agents and targets, users and teams, and experiment executions."}, {name: "Enterprise", price_usd_month: null, summary: "Get a quote; no fixed monthly price shown. For organizations scaling chaos engineering; includes everything in Professional plus reporting, custom webhooks, on-prem installation, SAML, audit log, tailored onboarding, and enterprise support."}]}
platforms: ["cloud", "linux", "macos", "windows"]
software_status:
  state: "active"
  replaced_by: null
  note: "Central SaaS platform designs experiments; agents/extensions on hosts, Kubernetes, and cloud environments discover targets and execute faults with guardrails."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: 2.8.10
  lts: null
  tracked_majors: [{"major": "2", "status": "current", "released_at": null}]
fit:
  use_when:
    - statement: "Platform/SRE teams wanting managed, observable chaos experiments with hypotheses, checks, and approvals across cloud/Kubernetes estates."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Unauthorised production experiments, teams without observability/guardrails, or estates that cannot accept the SaaS control-plane terms."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Polished guided experiments and integrations, balanced against SaaS pricing, privileged agents, and vendor control-plane dependence."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:gremlin", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Compare Steadybit's agent/SaaS experiments with Gremlin's managed chaos platform and scoring.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:chaos-mesh", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Compare Steadybit's SaaS control plane with self-hosted Chaos Mesh Kubernetes-native fault injection.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:litmuschaos", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Compare Steadybit's hosted agent-based experiments with self-hosted LitmusChaos ChaosEngine experiments on Kubernetes.", "status": "conditional", "evidence_ids": ["ev-001"]}
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["outbound_network", "host_agent_install", "target_system_access"]
  trust_notes: "AUTHORIZED/STAGING-FIRST ONLY: Steadybit agents inject real failures; scope experiments, guardrails, halt conditions, and approvers before any production run."
evidence:
  - {"id": "ev-001", "claim": "Steadybit is a commercial chaos-engineering platform with a central SaaS platform and deployed agents; no SPDX licence is pinned here.", "source_url": "https://docs.steadybit.com/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official Steadybit pages describe plans/pricing for the hosted chaos-engineering platform.", "source_url": "https://www.steadybit.com/pricing", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "Official Steadybit pricing page lists plans for its hosted chaos-engineering platform."
    source_url: "https://steadybit.com/pricing/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official Steadybit changelog publishes releases of the Steadybit platform, agent, and Steadybit-maintained extensions."
    source_url: "https://changelog.steadybit.com/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Steadybit pricing page lists hosted chaos-engineering plans for the SaaS control plane and agents."
    source_url: "https://steadybit.com/pricing/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact current pricing, agent counts, and plan-gated features were not pinned here; confirm with Steadybit."
  - "Supported platforms/extensions and experiment types vary by plan/version; verify in the pinned docs before rollout."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["rest"]
  auth_methods: ["oauth", "token"]
---

# Steadybit

## Overview
Steadybit is a chaos-engineering/resilience platform. Teams design experiments in its central SaaS UI (target discovery via agents/extensions on hosts, Kubernetes, and cloud resources), inject faults such as latency, CPU pressure, instance termination, or DNS failures, and continuously verify steady-state hypotheses with checks and automatic stop conditions, producing experiment reports.

## When to use
- Platform/SRE teams wanting managed, observable chaos experiments with hypotheses, checks, and approvals across cloud/Kubernetes estates.
- Game days and continuous chaos programmes needing guided experiments, integrations, and approval flows across distributed systems.

## When to avoid
- Unauthorised production experiments, teams without observability/guardrails, or estates that cannot accept the SaaS control-plane terms.
- Ad-hoc fault scripts with no hypothesis or abort owner, and production runs before staging validation and stakeholder sign-off.

## Installation and setup
Create a Steadybit account and install agents/extensions per the official onboarding for your environment:

```bash
# 1. Sign up / start trial at https://www.steadybit.com/pricing
# 2. Install the agent/extension for a staging host/Kubernetes namespace
#    using the command shown in your Steadybit workspace
steadybit --version  # if your pinned agent exposes a CLI version check
```

Never install production agents or run experiments before scope, guardrails, and rollback are approved by service owners.

## Configuration and usage
Model a bounded staging experiment before any production widening:

```text
Hypothesis: checkout succeeds when one replica is terminated (staging)
Fault: terminate instance / add latency, bounded blast radius
Check: synthetic checkout + error-budget monitor stays green
Stop: abort automatically if check fails or timeout expires
Owner: service on-call with halt authority
```

Record hypothesis, approvals, and results per run; expand from staging to production gradually with explicit sign-off each widening.

## Limitations and trade-offs
- Polished guided experiments and integrations, balanced against SaaS pricing, privileged agents, and vendor control-plane dependence.
- Agents/extensions are privileged fault injectors; least-privilege IAM/RBAC, namespace scoping, and credential hygiene are security-critical.

## Security and trust
- AUTHORIZED/STAGING-FIRST ONLY: Steadybit agents inject real failures; scope experiments, guardrails, halt conditions, and approvers before any production run.
- AUTHORIZED/STAGING-FIRST ONLY: define steady-state checks, guardrails, duration caps, and abort paths before every experiment.

## Version notes
- Steadybit platform, extensions, and fault types evolve continuously; pin agent/extension versions per environment and read release notes before upgrades.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Steadybit is a commercial chaos-engineering platform with a central SaaS platform and deployed agents; no SPDX licence is pinned here. | https://docs.steadybit.com/ | 2026-12-11 |
| `ev-002` | Official Steadybit pages describe plans/pricing for the hosted chaos-engineering platform. | https://www.steadybit.com/pricing | 2026-12-11 |

**Unknowns:** Exact current pricing, agent counts, and plan-gated features were not pinned here; confirm with Steadybit. Supported platforms/extensions and experiment types vary by plan/version; verify in the pinned docs before rollout.
