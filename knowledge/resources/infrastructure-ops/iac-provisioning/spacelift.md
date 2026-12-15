---
schema_version: "2.0.0"
id: "tech:spacelift"
record_revision: 2
kind: "cloud_service"
name: "Spacelift"
aliases: []
summary: "Managed IaC platform (spacelift.io) providing CI/CD, policy, and governance for Terraform, OpenTofu, Pulumi, and CloudFormation stacks with private workers and drift detection."
primary_category: "infrastructure-ops"
subcategory: "iac-provisioning"
tags: ["managed-saas", "iac", "ci-cd", "api-first"]
maintainer:
  name: "Spacelift"
  type: "company"
  url: "https://spacelift.io"
links:
  official_site: "https://spacelift.io/"
  documentation: "https://docs.spacelift.io/"
  repository: null
  changelog: null
  pricing: "https://spacelift.io/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Proprietary SaaS platform with free and paid tiers by users/stacks/features; current prices belong on official Spacelift pricing docs and are not pinned here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: '$0 free forever as displayed: 2 users, 1 API key, Spaces, IaC support, workflow customization, credential-less integration with major cloud providers, VCS integrations'
    - name: Starter
      price_usd_month: 399
      summary: '''Starting at $399 / mo'' as displayed: everything in Free plus 10 users, 2 public workers, OIDC integrations, private module registry, Policy as Code, notifications, custom tasks'
    - name: Business
      price_usd_month: null
      summary: 'Custom/quote-only as displayed: card shows only ''Start your trial OR Request a quote'' with no $ figure (none in rendered text or raw markup); unlimited users, public/private workers, drift detection, templates/blueprints'
    - name: Enterprise
      price_usd_month: null
      summary: 'Custom/quote-only as displayed: card shows only ''Start your trial OR Request a quote'' with no $ figure; starts at 5 workers, SAML SSO, audit trail, MFA, Gold Support; self-hosted/FedRAMP/single-tenant on request'
platforms: ["linux", "macos", "windows", "browser", "cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted SaaS rolls continuously; Spacelift workers can run in your cloud/VPC, but the control-plane service license is recorded as unknown."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - statement: "Multiple teams run Terraform/OpenTofu/Pulumi stacks and need managed CI/CD runs, policy checks, approvals, private workers, and drift detection without operating that platform."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a fully self-hosted/air-gapped IaC control plane, or a single tiny stack where plain Terraform CI (e.g. GitHub Actions) is enough."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Governed, observable IaC delivery on a managed control plane, traded against SaaS custody of IaC workflow, state access paths, and vendor pricing."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:terraform"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Spacelift stacks run Terraform (and OpenTofu) plan/apply workflows with state, approvals, and policy checks in its CI/CD engine."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:opentofu"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Spacelift supports OpenTofu stacks with the same run, policy, drift, and worker model as Terraform stacks."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:pulumi"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Spacelift stacks can run Pulumi programs alongside Terraform and OpenTofu workflows."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["git_repository_access", "cloud_credentials_via_workers", "outbound_network"]
  trust_notes: "Spacelift workers execute IaC with cloud credentials and can apply changes: scope stacks/policies, use private workers where required, and treat run approvals as production change control."
evidence:
  - id: "ev-001"
    claim: "Official Spacelift site describes its managed infrastructure-as-code platform at spacelift.io; specific current plan pricing is not pinned in this entry."
    source_url: "https://spacelift.io/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Spacelift documentation covers stacks, runs, policies, private workers, integrations, drift detection, and Terraform/OpenTofu/Pulumi workflows."
    source_url: "https://docs.spacelift.io/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official Spacelift pricing page describes the managed infrastructure-as-code platform plans."
    source_url: "https://spacelift.io/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact current plan limits and prices change over time; check official Spacelift pricing before budgeting. Supported IaC tools per tier should be confirmed on current docs."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST", "CLI (spacectl)", "Git webhooks"]
  auth_methods: ["api_token", "oauth2", "sso"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "IaC code and state can be exported/moved to DIY pipelines; stacks, policies, workers, approvals, and history need re-creation"
---

# Spacelift

## Overview
Spacelift is a proprietary managed IaC platform (spacelift.io): stacks are connected to Git repositories, and
Spacelift runs Terraform/OpenTofu/Pulumi/CloudFormation workflows as governed CI/CD runs with plan inspection,
policy-as-code checks, approvals, private (self-hosted) workers, integrations, and drift detection. It targets
organisations that want Terraform delivery discipline without building and operating their own IaC pipeline/control
plane.

## When to use
- Multiple teams run Terraform/OpenTofu/Pulumi stacks and need managed CI/CD runs, policy checks, approvals, private workers, and drift detection without operating that platform.

## When to avoid
- You need a fully self-hosted/air-gapped IaC control plane, or a single tiny stack where plain Terraform CI (e.g. GitHub Actions) is enough.

## Installation and setup
Create a Spacelift account, connect a Git repository, and create a first stack pointing at your Terraform root module;
runs are triggered by changes/PRs per docs:

```bash
# create stack + attach VCS repo in Spacelift (docs.spacelift.io)
spacectl stack list
spacectl stack webhook --id tv-my-stack
```

## Configuration and usage
Local testing uses the Terraform/OpenTofu CLI as usual; Spacelift governs the remote run (policies, approvals,
workers):

```bash
terraform init && terraform validate
terraform plan   # local dry-run; Spacelift runs do plan -> policy -> approval -> apply
```

## Limitations and trade-offs
- Control plane is SaaS: IaC workflow metadata and (via workers) credential paths cross a vendor boundary that regulated/air-gapped shops may reject.
- You still own IaC quality: Spacelift governs runs/policies, it does not make modules secure or state safe.

## Security and trust
- Scope workers and cloud credentials per stack/environment; a compromised apply worker is a production deploy path.
- Enable SSO/MFA and policy checks on merges to main; review plans before approving applies, as with any IaC pipeline.

## Version notes
- The hosted platform is `unversioned` here and rolls continuously; spacectl/client releases roll independently and are not pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Spacelift site describes its managed infrastructure-as-code platform at spacelift.io; specific current plan pricing is not pinned in this entry. | spacelift.io | 2026-12-11 |
| `ev-002` | Official Spacelift documentation covers stacks, runs, policies, private workers, integrations, drift detection, and Terraform/OpenTofu/Pulumi workflows. | docs.spacelift.io | 2026-12-11 |

**Unknowns:** Exact current plan limits and prices change over time; check official Spacelift pricing before budgeting. Supported IaC tools per tier should be confirmed on current docs.
