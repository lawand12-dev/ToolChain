---
schema_version: "2.0.0"
id: "tech:ryvn"
record_revision: 2
kind: "cloud_service"
name: "Ryvn"
aliases: []
summary: "BYOC deployment platform letting software vendors deploy, update and observe their product inside customer AWS, GCP, Azure or on-prem environments from one control plane, without relying on customer DevOps."
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["managed-saas", "y-combinator", "ci-cd", "observability"]
maintainer:
  name: "Ryvn"
  type: "company"
  url: "https://ryvn.ai"
links:
  official_site: "https://ryvn.ai"
  documentation: https://ryvn.ai/docs
  repository: null
  changelog: null
  pricing: "https://ryvn.ai/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "enterprise"
  summary: "Pricing page lists Starter and Custom tiers with no public prices; both start via Book Demo / Talk to an expert, so pricing is sales-gated and no tiers are pinned here."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: Starter
      price_usd_month: null
      summary: For teams closing their first BYOC deals; no fixed monthly price or billing basis shown. Includes fleet management, customer-cloud deployments, two-click installation, and AWS, GCP, Azure, and on-prem support.
    - name: Custom
      price_usd_month: null
      summary: For teams scaling across enterprise customers; contact sales (“Talk to an expert”), with no fixed monthly price or billing basis shown. Includes everything in Starter plus SSO/SAML, custom RBAC, a dedicated forward-deployed engineer, and cu
platforms: ["linux", "macos", "windows", "cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted control plane rolls continuously; customer workloads run in the customer's own cloud/on-prem. Service license recorded as unknown."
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
    - statement: "Enterprise/regulated customers require your product inside their AWS, GCP, Azure or on-prem environment (BYOC), and you want one control plane for releases, config and observability."
      evidence_ids: ["ev-001", "ev-002"]
    - statement: "Customer DevOps teams are the bottleneck for installs/updates, and you need two-click customer onboarding with staged rollouts and rollbacks."
      evidence_ids: ["ev-002", "ev-003"]
  avoid_when:
    - statement: "You only deploy to your own cloud, or you need published self-serve prices before talking to sales."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Deployment/observability without SSH/VPN access into customer environments, traded against a hosted control-plane agent in each customer cloud and sales-gated pricing."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:coolify"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Ryvn deploys and observes products inside customer clouds from one BYOC control plane, while Coolify is a self-hosted PaaS deploying applications and services to your own servers."
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["customer_cloud_credentials", "agent_install_in_customer_cloud", "outbound_network"]
  trust_notes: "Pricing page states customer data never leaves their cloud, the agent has no access to customer secrets/databases/workloads, and Ryvn is SOC 2 Type II certified; still scope cloud permissions per customer and review approval/diff workflows."
evidence:
  - id: "ev-001"
    claim: "Official Ryvn site describes deploying your product to your customer's cloud with one control plane for deployments, updates and observability across AWS, GCP, Azure and on-prem."
    source_url: "https://ryvn.ai"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official pricing lists Starter and Custom tiers (Helm/Terraform, GitOps, promotion pipelines; Custom adds SSO/SAML, RBAC and dedicated support) with Book Demo calls to action and no public prices."
    source_url: "https://ryvn.ai/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official YC directory lists Ryvn as Fall 2024, Active, providing devtools/infrastructure to deploy workloads on any cloud and on-prem with BYOC and built-in observability."
    source_url: "https://www.ycombinator.com/companies/ryvn"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:ryvn: links.documentation (source: https://ryvn.ai/docs).'
    source_url: https://ryvn.ai/docs
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:ryvn: license.spdx (source: https://ryvn.ai/pricing).'
    source_url: https://ryvn.ai/pricing
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "No public prices are listed on the pricing page (demo-gated Starter/Custom), so no pricing tiers are pinned here."
  - "Exact API/auth surface beyond the Ryvn CLI, Helm/Terraform and GitOps support named on the pricing page was not pinned here."
spec:
  service_model: "paas"
  self_hostable: false
  api_styles: ["REST API", "CLI", "Helm", "Terraform", "GitOps"]
  auth_methods: ["sso", "saml"]
  regions_summary: "Deploys into customer AWS, GCP, Azure or on-prem environments; control-plane regions were not pinned here"
  compliance_certifications: ["SOC 2 Type II"]
  sla_uptime: "Custom SLAs listed under the Custom tier (per pricing page); exact terms were not pinned here"
  free_tier_limits: null
  data_portability: "Workloads run as your Helm/Terraform deployments in customer clouds; Ryvn blueprints, promotion pipelines and fleet state are platform-specific and would need re-creation elsewhere"
---

# Ryvn

## Overview
Ryvn is a BYOC (bring-your-own-cloud) deployment platform for software vendors: one hosted control plane deploys, updates and observes your product inside each customer's AWS, GCP, Azure or on-prem account via a customer-installed agent, Helm/Terraform blueprints and GitOps-style promotion pipelines. Logs, metrics and deployment status stream back without SSH, VPN or direct infrastructure access, positioned for regulated/enterprise customers who will not accept vendor-hosted SaaS.

## When to use
- Enterprise/regulated customers require your product inside their AWS, GCP, Azure or on-prem environment (BYOC), and you want one control plane for releases, config and observability.
- Customer DevOps teams are the bottleneck for installs/updates, and you need two-click customer onboarding with staged rollouts and rollbacks.

## When to avoid
- You only deploy to your own cloud, or you need published self-serve prices before talking to sales.

## Installation and setup
Book a demo to get a Starter/Custom workspace, define a blueprint (Helm/Terraform) for your workload, then guide the customer through connecting their cloud with Ryvn's two-click installer/agent:

```bash
# Hosted control plane: book a demo at https://ryvn.ai/pricing, define a Helm/Terraform blueprint, customer installs the Ryvn agent in their cloud.
```

## Configuration and usage
Manage the whole fleet from the control plane: promotion pipelines and release channels stage updates per customer, variable groups/audit logs govern configuration, and observability/log streaming shows deployment health across customer environments. Preview environments, drift protection and one-click rollbacks are listed on the pricing page.

## Limitations and trade-offs
- Pricing is sales-gated (Starter/Custom by demo), so fleet-size economics are not comparable from public pages.
- Each customer environment still needs cloud permissions and an agent install; Ryvn removes DevOps back-and-forth, not the customer's security review of what runs in their account.

## Security and trust
- The pricing page states customer data never leaves their cloud and the agent has no access to customer secrets, databases or workloads; Ryvn says it is SOC 2 Type II certified.
- Use customer-side approvals/diffs and per-customer credential scoping, and confirm SSO/SAML/RBAC (Custom tier) requirements with sales.

## Version notes
- The hosted control plane is `unversioned` here; customer workloads version through your Helm/Terraform blueprints and Ryvn release channels.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Deploy to customer's cloud from one control plane across AWS/GCP/Azure/on-prem. | ryvn.ai | 2026-12-12 |
| `ev-002` | Starter/Custom tiers, Helm/Terraform/GitOps features; no public prices, Book Demo. | ryvn.ai/pricing | 2026-12-12 |
| `ev-003` | YC Fall 2024 listing for BYOC deployment/observability platform. | ycombinator.com/companies/ryvn | 2026-12-12 |

**Unknowns:** No public prices are listed on the pricing page (demo-gated Starter/Custom), so no pricing tiers are pinned here. Exact API/auth surface beyond the Ryvn CLI, Helm/Terraform and GitOps support named on the pricing page was not pinned here.
