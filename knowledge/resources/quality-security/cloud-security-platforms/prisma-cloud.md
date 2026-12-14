---
schema_version: "2.0.0"
id: "tech:prisma-cloud"
record_revision: 2
kind: "cloud_service"
name: "Prisma Cloud (Palo Alto Networks)"
aliases: ["prisma-cloud-cnapp", "palo-alto-prisma-cloud"]
summary: "Prisma Cloud by Palo Alto Networks is a CNAPP that secures cloud infrastructure, workloads, and code across CSPM, CWPP, and shift-left scanning for multi-cloud estates."
primary_category: "quality-security"
subcategory: "cloud-security-platforms"
tags: ["managed-saas", "security", "vulnerability-scanning", "containers", "kubernetes", "observability"]
maintainer: {name: "Palo Alto Networks", type: "company", url: "https://www.paloaltonetworks.com"}
links:
  official_site: "https://www.paloaltonetworks.com/prisma/cloud"
  documentation: "https://docs.paloaltonetworks.com/prisma/prisma-cloud"
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "Proprietary", status: "unknown", evidence_ids: ["ev-001"]}
pricing: {model: "paid", summary: "Commercial CNAPP subscription priced by monitored cloud accounts/workloads; exact terms are Palo Alto Networks' and not pinned here.", status: "unknown", evidence_ids: ["ev-001", "ev-002"]}
platforms: ["cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Combines cloud security posture management (CSPM), cloud workload protection (CWPP), and code/IaC scanning (shift-left) for multi-cloud estates in Palo Alto Networks' Prisma Cloud guidance."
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
    - statement: "Multi-cloud organisations wanting Palo Alto Networks' CNAPP combining posture management, workload protection, and shift-left code/IaC scanning in one platform."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Estates that cannot connect cloud accounts to a vendor SaaS (data-residency/air-gap constraints) and teams standardised on a different CNAPP already covering these layers."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Broad CSPM/CWPP/shift-left coverage from a major security vendor, at the cost of SaaS processing of cloud data and footprint-based platform pricing."
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: "tech:prowler", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "Compare Prisma Cloud's commercial CNAPP with open-source Prowler posture checks when self-hosting without a SaaS is preferred.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:checkov", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "Checkov scans IaC/code in pipelines while Prisma Cloud covers connected cloud posture and workloads; together they span shift-left to runtime cloud estates.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:wiz", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "Compare Prisma Cloud's CNAPP posture/workload/code coverage with Wiz's agentless multi-cloud CNAPP scanning.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["cloud_account_access", "outbound_network"]
  trust_notes: "Prisma Cloud connects to cloud accounts with read-focused permissions and processes cloud/code data in Palo Alto Networks' SaaS; scope connector roles least-privilege, review retention, and confirm authorisation for every connected account."
evidence:
  - {id: "ev-001", claim: "Prisma Cloud is Palo Alto Networks' commercial CNAPP offered as a SaaS subscription; no SPDX licence is pinned here.", source_url: "https://www.paloaltonetworks.com/prisma/cloud", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Prisma Cloud pages describe securing cloud infrastructure, workloads, and code across posture management, workload protection, and shift-left scanning for multi-cloud estates.", source_url: "https://www.paloaltonetworks.com/prisma/cloud", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-11"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:prisma-cloud: license.spdx (source: https://www.paloaltonetworks.com/prisma/cloud).'
    source_url: https://www.paloaltonetworks.com/prisma/cloud
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-004
    claim: 'Staging draft evidence: versions.scheme set to unversioned; no product version numbering found (source: https://docs.prismacloud.io/release-notes). Prisma Cloud release information is organized by feature/year (''Features Introduced in 2026'', ''Limited GA Featu…'
    source_url: https://docs.prismacloud.io/release-notes
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact current pricing, included account/workload counts, and plan-gated features were not pinned here; confirm with Palo Alto Networks."
  - "Supported cloud/Kubernetes scope, connector permissions, and API/auth details per plan were not pinned here; verify before rollout."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["rest"]
  auth_methods: ["token", "oauth"]
---

# Prisma Cloud (Palo Alto Networks)

## Overview
Prisma Cloud is Palo Alto Networks' CNAPP for multi-cloud estates. It combines cloud security posture management (CSPM) over connected cloud accounts, cloud workload protection (CWPP) for hosts/containers/Kubernetes, and shift-left scanning of code and infrastructure-as-code, so findings can be traced from a repository change to the cloud resources and workloads it provisions.

## When to use
- Multi-cloud organisations wanting Palo Alto Networks' CNAPP combining posture management, workload protection, and shift-left code/IaC scanning in one platform.
- Teams already standardised on Palo Alto Networks security tooling who want cloud posture and workload findings correlated with code-pipeline scanning.

## When to avoid
- Estates that cannot connect cloud accounts to a vendor SaaS (data-residency/air-gap constraints) and teams standardised on a different CNAPP already covering these layers.
- Organisations unwilling to grant cloud read roles to a vendor integration path, or needing fully self-hosted posture tooling.

## Installation and setup
There is no per-developer install; onboarding is tenant and account connection, per official Prisma Cloud setup guidance:

```bash
# 1. Provision the Prisma Cloud tenant and accept Palo Alto Networks terms
# 2. Onboard cloud accounts with the read-focused roles Prisma Cloud provides
# 3. Enable code/IaC scanning integrations only for authorised repositories
```

Scope connector roles to the minimum permissions Prisma Cloud requires, and inventory every connected account.

## Configuration and usage
A typical operating pattern after onboarding:

```text
shift-left: IaC/code scanning in repositories and pipelines
cloud: CSPM posture + identity/network context per connected account
workload: CWPP vulnerability/runtime views for hosts and containers
remediate: fix in code/IaC, redeploy, and verify by re-scan
```

Reconcile connected accounts against the full cloud organisation regularly so new accounts do not sit outside posture coverage.

## Limitations and trade-offs
- Broad CSPM/CWPP/shift-left coverage from a major security vendor, at the cost of SaaS processing of cloud data and footprint-based platform pricing.
- Coverage is only as complete as the accounts, clusters, and repositories actually connected; unconnected estates look deceptively clean.
- Suite pricing and plan-gated modules must be mapped to the workloads you actually onboard before budgeting.

## Security and trust
- Prisma Cloud connects to cloud accounts with read-focused permissions and processes cloud/code data in Palo Alto Networks' SaaS; scope connector roles least-privilege, review retention, and confirm authorisation for every connected account.
- Protect Prisma Cloud tenant admin/API credentials like cloud admin access, audit who can connect accounts or repositories, and remove orphaned integrations promptly.

## Version notes
- Prisma Cloud modules, integrations, and policy models evolve continuously as a SaaS; track release notes and re-validate connector scopes after changes.
- Latest stable version is not pinned in this entry (`latest_stable: null`, SaaS service); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Prisma Cloud is Palo Alto Networks' commercial CNAPP offered as a SaaS subscription; no SPDX licence is pinned here. | https://www.paloaltonetworks.com/prisma/cloud | 2026-12-11 |
| `ev-002` | Official Prisma Cloud pages describe securing cloud infrastructure, workloads, and code across posture management, workload protection, and shift-left scanning for multi-cloud estates. | https://www.paloaltonetworks.com/prisma/cloud | 2026-12-11 |

**Unknowns:** Exact current pricing, included account/workload counts, and plan-gated features were not pinned here; confirm with Palo Alto Networks. Supported cloud/Kubernetes scope, connector permissions, and API/auth details per plan were not pinned here; verify before rollout.
