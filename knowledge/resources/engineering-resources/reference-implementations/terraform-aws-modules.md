---
schema_version: "2.0.0"
id: "resource:terraform-aws-modules"
record_revision: 2
kind: "engineering_resource"
name: "terraform-aws-modules"
aliases: ["terraform-aws-modules", "terraform aws modules"]
summary: "Collection of community-maintained, reusable Terraform modules for provisioning AWS infrastructure with documented inputs and examples."
primary_category: "engineering-resources"
subcategory: "reference-implementations"
tags: ["reference", "open-source", "iac", "ci-cd"]
maintainer:
  name: "terraform-aws-modules contributors"
  type: "community"
  url: "https://github.com/terraform-aws-modules"
links:
  official_site: null
  documentation: "https://github.com/terraform-aws-modules"
  repository: null
  changelog: null
license:
  spdx: Apache-2.0
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Community Terraform AWS modules are Apache-2.0 licensed; AWS infrastructure costs are separate and billed by AWS."
  status: "unknown"
  evidence_ids: ["ev-004"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Apache-2.0 licensed modules; no charge for the modules themselves.
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["HCL"]
software_status:
  state: "active"
  note: "Widely used organisation of versioned Terraform AWS modules (VPC, EKS, RDS, ALB, etc.) with examples and generated docs."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  tracked_majors: [{major: "0", status: "current", released_at: null}]
fit:
  use_when:
    - {statement: "You provision AWS infrastructure and want proven, reusable Terraform modules instead of hand-writing every resource.", evidence_ids: ["ev-001"]}
    - {statement: "You learn Terraform module design (variables, outputs, examples, versioning) from production-used module code.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a single app to deploy; this is a library of infrastructure modules, not an application reference implementation.", evidence_ids: ["ev-001"]}
    - {statement: "Your cloud is not AWS; these modules target AWS resources and provider features specifically.", evidence_ids: ["ev-001"]}
  tradeoffs:
    - {statement: "Battle-tested, composable AWS modules with examples, traded against abstraction/opinionated defaults you must understand and pin.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:terraform", relation: "requires", conditions: "terraform-aws-modules are Terraform configurations consumed by the Terraform CLI/provider workflow.", status: "verified", evidence_ids: ["ev-001"]}
  - {target_id: "tech:aws", relation: "works_with", conditions: "The modules provision Amazon Web Services resources via the AWS Terraform provider.", status: "verified", evidence_ids: ["ev-001"]}
  - target_id: "tech:terragrunt"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Terragrunt wraps Terraform configurations, so these AWS modules can be consumed through Terragrunt-managed stacks."
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_write"]
  trust_notes: "Module code announces/intends changes to real AWS accounts: pin module versions, review plans before apply, and never commit state files, tfvars secrets, or credentials."
evidence:
  - {id: "ev-001", claim: "The official terraform-aws-modules GitHub organisation publishes reusable Terraform AWS module repositories.", source_url: "https://github.com/terraform-aws-modules", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The terraform-aws-modules/terraform-aws-vpc repository is an organisation module example for AWS VPC provisioning.", source_url: "https://github.com/terraform-aws-modules/terraform-aws-vpc", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official terraform-aws-vpc LICENSE file states the Apache License 2.0 terms for that module."
    source_url: "https://github.com/terraform-aws-modules/terraform-aws-vpc/blob/master/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: pricing model set to open_source_free from official pricing page (source: https://github.com/terraform-aws-modules). The official terraform-aws-modules GitHub org page shows Apache-2.0 on its pinned repositories, and terraform-aws-mo…'
    source_url: https://github.com/terraform-aws-modules
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact licence expression varies by module repository and was not pinned for this record on 2026-12-11; confirm per module before redistribution."
  - "Latest stable version differs per module and was not pinned for this record; pin a module version constraint in every root module."
spec:
  resource_subtype: "reference_app"
  format: "Collection of reusable Terraform modules (HCL) for AWS resources with examples, inputs/outputs docs, and versioned releases"
  intended_audience: "Infrastructure/platform engineers, cloud architects, Terraform practitioners"
  standard_body: "terraform-aws-modules contributors"
---

# terraform-aws-modules
## Overview
terraform-aws-modules is a GitHub organisation publishing reusable, versioned Terraform modules for Amazon Web Services — covering areas such as VPC networking, EKS clusters, RDS databases, load balancing, and security groups. Each module wraps related AWS resources behind documented variables/outputs with usage examples, so teams compose infrastructure from maintained building blocks instead of copying raw resource graphs. The VPC module (terraform-aws-modules/terraform-aws-vpc) is a representative example of the pattern.

## When to use
- You provision AWS infrastructure and want proven, reusable Terraform modules instead of hand-writing every resource.
- You learn Terraform module design (variables, outputs, examples, versioning) from production-used module code.

## When to avoid
- You need a single app to deploy; this is a library of infrastructure modules, not an application reference implementation.
- Your cloud is not AWS; these modules target AWS resources and provider features specifically.

## Installation and setup
Nothing to install for the modules themselves; use Terraform with the AWS provider and reference modules by source/version in your root configuration:

```bash
terraform init
terraform plan
```

Confirm each module's source address, provider/version constraints, and required inputs in its README/registry entry for your pinned version.

## Configuration and usage
Compose a root module that calls organisation modules with explicit inputs and a pinned version, for example the VPC module pattern:

```hcl
module "vpc" {
  source  = "terraform-aws-modules/vpc/aws"
  version = "<pin-a-released-version>"

  name = "main"
  cidr = "10.0.0.0/16"
  # remaining inputs (AZs, subnets, tags) per the module README for your pinned version
}
```

Always run `terraform plan` and review the diff before `apply`; module defaults frequently create supporting resources (flow logs, endpoints, IAM roles) beyond the headline resource.

## Limitations and trade-offs
- Abstraction cost: opinionated defaults and nested resources can surprise operators used to raw `aws_*` resources.
- Version coupling: module, Terraform core, and AWS provider versions must be upgraded together deliberately.
- Per-module quality/docs vary across the organisation; evaluate the specific module you adopt.

## Security and trust
- Pin module versions and review plans as code: a version bump can change IAM/network exposure across your account.
- Never commit Terraform state, `.tfvars` files with secrets, or provider credentials; use remote backends and secret stores.
- Audit module inputs for overly broad security groups/public exposure before applying to production accounts.

## Version notes
- No single latest_stable release is recorded for the collection; each module versions independently — pin per-module versions.
- Licence expressions vary per module repository and were not pinned in this record; verify per module.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official terraform-aws-modules GitHub organisation | github.com | 2026-12-11 |
| `ev-002` | terraform-aws-vpc module repository example | github.com | 2026-12-11 |

**Unknowns:** Exact licence expression varies by module repository and was not pinned for this record on 2026-12-11; confirm per module before redistribution. Latest stable version differs per module and was not pinned for this record; pin a module version constraint in every root module.
