---
schema_version: "2.0.0"
id: "tech:orca-security"
record_revision: 2
kind: "cloud_service"
name: "Orca Security"
aliases: ["orca-security-cnapp"]
summary: "Orca Security is a CNAPP platform that scans cloud workloads agentlessly across AWS, Azure, and Google Cloud, correlating vulnerabilities, identity, and posture findings into prioritised risk."
primary_category: "quality-security"
subcategory: "cloud-security-platforms"
tags: ["managed-saas", "security", "vulnerability-scanning", "containers", "kubernetes", "observability"]
maintainer: {name: "Orca Security", type: "company", url: "https://orca.security"}
links:
  official_site: "https://orca.security/"
  documentation: null
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "Proprietary", status: "unknown", evidence_ids: ["ev-001"]}
pricing: {model: "paid", summary: "Commercial CNAPP subscription priced by monitored cloud accounts/workloads; exact terms are Orca Security's and not pinned here.", status: "unknown", evidence_ids: ["ev-001", "ev-002"]}
platforms: ["cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Agentless platform deep-scans cloud workloads (including EC2/VM snapshots and containers) and correlates vulnerabilities, exposed secrets, identity risk, and misconfiguration into prioritised findings."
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
    - statement: "Multi-cloud organisations wanting agentless deep scanning of cloud workloads plus correlated vulnerability, identity, and posture risk in one CNAPP."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Estates that cannot connect cloud accounts to a vendor SaaS (data-residency/air-gap constraints) and teams that specifically need in-guest agents or EDR telemetry."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Agentless workload-deep visibility and correlated risk prioritisation across clouds, at the cost of SaaS processing of cloud data and footprint-based subscription pricing."
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: "tech:prowler", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "Compare Orca Security's commercial agentless CNAPP with open-source Prowler posture checks when self-hosting and no SaaS are preferred.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:aws", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "Orca connects to AWS accounts among its supported clouds for agentless workload and posture scanning.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:wiz", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "Compare Orca Security's agentless multi-cloud CNAPP with Wiz's agentless CNAPP risk-graph scanning.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["cloud_account_access", "outbound_network"]
  trust_notes: "Orca Security connects to cloud accounts with read-focused permissions and processes cloud/workload data in its SaaS; scope connector roles least-privilege, review retention, and confirm authorisation for every connected account."
evidence:
  - {id: "ev-001", claim: "Orca Security is a commercial CNAPP offered as a SaaS subscription; no SPDX licence is pinned here.", source_url: "https://orca.security/", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Orca Security site describes agentless cloud scanning across AWS, Azure, and Google Cloud correlating vulnerabilities, identity risk, secrets, and posture findings.", source_url: "https://orca.security/", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-11"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:orca-security: license.spdx (source: https://orca.security/).'
    source_url: https://orca.security/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-004
    claim: 'Staging draft evidence: versions.scheme set to unversioned; no product version numbering found (source: https://support.withorca.com/product-updates/pRAfPtx3P1VqD8tWGkDQuF/product-updates/b7PBXgxzBMcnqNhcosVx7L). Orca product updates are dated feature entries…'
    source_url: https://support.withorca.com/product-updates/pRAfPtx3P1VqD8tWGkDQuF/product-updates/b7PBXgxzBMcnqNhcosVx7L
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact current pricing, included workload/account counts, and plan-gated features were not pinned here; confirm with Orca Security."
  - "Supported cloud/Kubernetes scope, connector permissions, and API/auth details per plan were not pinned here; verify before rollout."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["rest"]
  auth_methods: ["token", "oauth"]
---

# Orca Security

## Overview
Orca Security is a CNAPP platform built around agentless scanning. Instead of installing agents on workloads, Orca connects to cloud accounts (AWS, Azure, and Google Cloud) with read-focused permissions, takes deep snapshots of cloud assets such as virtual machines and containers, and scans them for vulnerabilities, exposed secrets, malware indicators, and misconfigurations. Findings are then correlated with identity and posture context so teams prioritise reachable, meaningful risk.

## When to use
- Multi-cloud organisations wanting agentless deep scanning of cloud workloads plus correlated vulnerability, identity, and posture risk in one CNAPP.
- Teams that need fast onboarding of many cloud accounts without rolling agents to every host, container, or serverless workload.

## When to avoid
- Estates that cannot connect cloud accounts to a vendor SaaS (data-residency/air-gap constraints) and teams that specifically need in-guest agents or EDR telemetry.
- Organisations unwilling to grant cloud read roles to a vendor integration path, or needing fully self-hosted posture tooling.

## Installation and setup
There is no per-developer install; onboarding is account connection, per official Orca setup guidance:

```bash
# 1. Create the Orca tenant/organisation and accept Orca terms
# 2. Connect AWS/Azure/Google accounts with read-focused roles Orca provides
# 3. Enable only the asset integrations your scope authorises
```

Scope connector roles to the minimum permissions Orca requires, and inventory which accounts are connected.

## Configuration and usage
A typical operating pattern after onboarding:

```text
connect: cloud accounts -> agentless workload/posture scans
correlate: vulnerabilities + secrets + identity + posture -> prioritised risk
remediate: patch/harden in cloud or IaC, then re-scan to verify closure
```

Periodic re-scans and connector audits matter: new accounts added without Orca connections become invisible blind spots.

## Limitations and trade-offs
- Agentless workload-deep visibility and correlated risk prioritisation across clouds, at the cost of SaaS processing of cloud data and footprint-based subscription pricing.
- Snapshot-based scanning is periodic, not continuous runtime monitoring; ephemeral workloads between scans need complementary controls.
- Deep-scan features and integrations are plan-gated, so coverage claims must be checked against the licensed tier.

## Security and trust
- Orca Security connects to cloud accounts with read-focused permissions and processes cloud/workload data in its SaaS; scope connector roles least-privilege, review retention, and confirm authorisation for every connected account.
- Protect Orca tenant admin/API credentials like cloud admin access, audit who can connect accounts, and promptly remove orphaned connectors.

## Version notes
- Orca capabilities, cloud integrations, and scan engines evolve continuously as a SaaS; track release notes and re-validate connector scopes after changes.
- Latest stable version is not pinned in this entry (`latest_stable: null`, SaaS service); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Orca Security is a commercial CNAPP offered as a SaaS subscription; no SPDX licence is pinned here. | https://orca.security/ | 2026-12-11 |
| `ev-002` | Official Orca Security site describes agentless cloud scanning across AWS, Azure, and Google Cloud correlating vulnerabilities, identity risk, secrets, and posture findings. | https://orca.security/ | 2026-12-11 |

**Unknowns:** Exact current pricing, included workload/account counts, and plan-gated features were not pinned here; confirm with Orca Security. Supported cloud/Kubernetes scope, connector permissions, and API/auth details per plan were not pinned here; verify before rollout.
