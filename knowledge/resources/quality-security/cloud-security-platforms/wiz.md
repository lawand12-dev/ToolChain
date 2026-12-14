---
schema_version: "2.0.0"
id: "tech:wiz"
record_revision: 2
kind: "cloud_service"
name: "Wiz"
aliases: []
summary: "Wiz is a cloud-native application protection platform (CNAPP) that scans cloud, Kubernetes, code, and workload assets agentlessly and prioritises exploitable risk paths across multi-cloud estates."
primary_category: "quality-security"
subcategory: "cloud-security-platforms"
tags: ["managed-saas", "security", "vulnerability-scanning", "containers", "kubernetes", "observability"]
maintainer: {name: "Wiz", type: "company", url: "https://www.wiz.io"}
links:
  official_site: "https://www.wiz.io/"
  documentation: null
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "Proprietary", status: "unknown", evidence_ids: ["ev-001"]}
pricing: {model: "paid", summary: "Commercial CNAPP subscription priced by monitored cloud accounts/resources; exact terms are Wiz's and not pinned here.", status: "unknown", evidence_ids: ["ev-001", "ev-002"]}
platforms: ["cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Agentless scanning connectors inventory multi-cloud, Kubernetes, code, and workload assets into a security graph that prioritises reachable, exploitable risk paths over raw finding counts."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: null
  lts: null
  tracked_majors: []
fit:
  use_when:
    - statement: "Multi-cloud organisations wanting one agentless CNAPP view over cloud, Kubernetes, containers, code, and AI workloads with attack-path prioritisation."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Estates that cannot connect cloud accounts to a SaaS (data-residency/air-gap constraints) and teams needing an agent-based runtime sensor instead of agentless scanning."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Fast inventory and graph-based prioritisation without deploying agents everywhere, at the cost of SaaS processing of cloud inventory and subscription pricing by footprint."
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: "tech:prowler", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "Compare Wiz's commercial multi-cloud CNAPP with open-source Prowler cloud security posture checks when self-hosting is preferred.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:aws", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "Wiz connects to AWS accounts (read-focused roles) as part of multi-cloud inventory, alongside other connected clouds.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:orca-security", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "Compare Wiz's agentless multi-cloud CNAPP with Orca Security's agentless multi-cloud CNAPP scanning.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["cloud_account_access", "outbound_network"]
  trust_notes: "Wiz connects to cloud accounts with read-focused permissions and processes cloud inventory data in Wiz's SaaS; scope cloud roles least-privilege, review data retention, and confirm authorisation for every connected account."
evidence:
  - {id: "ev-001", claim: "Wiz is a commercial cloud-native application protection platform (CNAPP) offered as a SaaS subscription; no SPDX licence is pinned here.", source_url: "https://www.wiz.io/", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Wiz site describes agentless CNAPP scanning across cloud, Kubernetes, code, containers, and workloads with risk-graph prioritisation of exploitable paths.", source_url: "https://www.wiz.io/", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-11"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:wiz: license.spdx (source: https://www.wiz.io/).'
    source_url: https://www.wiz.io/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact current pricing, included asset counts, and plan-gated features were not pinned here; confirm with Wiz."
  - "Supported cloud/Kubernetes scope, connector permissions, and API/auth details per plan were not pinned here; verify before rollout."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["rest"]
  auth_methods: ["token", "oauth"]
---

# Wiz

## Overview
Wiz is a CNAPP (cloud-native application protection platform). Connectors use read-focused cloud roles and APIs to inventory cloud accounts, Kubernetes clusters, containers, code repositories, and workloads without deploying agents on every asset. Wiz then builds a security graph linking identities, network reachability, vulnerabilities, misconfigurations, and secrets, and prioritises the reachable attack paths that matter instead of a flat list of findings.

## When to use
- Multi-cloud organisations wanting one agentless CNAPP view over cloud, Kubernetes, containers, code, and AI workloads with attack-path prioritisation.
- Cloud security teams consolidating disparate posture, vulnerability, and identity findings into a single risk graph with remediation guidance.

## When to avoid
- Estates that cannot connect cloud accounts to a SaaS (data-residency/air-gap constraints) and teams needing an agent-based runtime sensor instead of agentless scanning.
- Organisations unwilling to grant any cloud read roles to a vendor integration path, or needing fully self-hosted posture tooling.

## Installation and setup
There is no per-developer install; onboarding is account connection, per official Wiz setup guidance:

```bash
# 1. Create the Wiz organisation/tenant and accept Wiz terms
# 2. Connect each cloud account with the read-focused role Wiz provides
# 3. Enable Kubernetes/code/workload integrations only where authorised
```

Scope connector roles to the minimum read permissions Wiz requires for the enabled integrations, and record which accounts are connected.

## Configuration and usage
A typical operating pattern after the first scans complete:

```text
inventory: connected cloud/Kubernetes/code assets -> security graph
prioritise: reachable paths to sensitive data/admin identities first
remediate: owner-assigned fixes in cloud/IaC/code, then re-scan to verify
```

Review connector permissions and connected accounts regularly; disconnected or over-privileged integrations silently widen the trust boundary.

## Limitations and trade-offs
- Fast inventory and graph-based prioritisation without deploying agents everywhere, at the cost of SaaS processing of cloud inventory and subscription pricing by footprint.
- Agentless snapshots are periodic, not runtime sensors: in-flight exploitation and ephemeral assets between scans need complementary runtime controls.
- Pricing scales with monitored footprint, so ungoverned account sprawl becomes a security-budget problem as well as a risk problem.

## Security and trust
- Wiz connects to cloud accounts with read-focused permissions and processes cloud inventory data in Wiz's SaaS; scope cloud roles least-privilege, review data retention, and confirm authorisation for every connected account.
- Protect Wiz tenant admin/API credentials like cloud root-adjacent access, audit who can connect accounts, and remove orphaned connectors promptly.

## Version notes
- Wiz capabilities, integrations, and graph models evolve continuously as a SaaS; track release notes and re-validate connector scopes after feature changes.
- Latest stable version is not pinned in this entry (`latest_stable: null`, SaaS service); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Wiz is a commercial cloud-native application protection platform (CNAPP) offered as a SaaS subscription; no SPDX licence is pinned here. | https://www.wiz.io/ | 2026-12-11 |
| `ev-002` | Official Wiz site describes agentless CNAPP scanning across cloud, Kubernetes, code, containers, and workloads with risk-graph prioritisation of exploitable paths. | https://www.wiz.io/ | 2026-12-11 |

**Unknowns:** Exact current pricing, included asset counts, and plan-gated features were not pinned here; confirm with Wiz. Supported cloud/Kubernetes scope, connector permissions, and API/auth details per plan were not pinned here; verify before rollout.
