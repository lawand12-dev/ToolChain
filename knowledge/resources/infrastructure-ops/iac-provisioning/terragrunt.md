---
schema_version: "2.0.0"
id: "tech:terragrunt"
record_revision: 2
kind: "developer_tool"
name: "Terragrunt"
aliases: []
summary: "Gruntwork CLI wrapper around Terraform/OpenTofu adding DRY remote-state, provider, and variable configuration plus dependency orchestration for many modules."
primary_category: "infrastructure-ops"
subcategory: "iac-provisioning"
tags: ["open-source", "iac", "cli-first", "ci-cd"]
maintainer:
  name: "Gruntwork"
  type: "company"
  url: "https://terragrunt.gruntwork.io"
external_ids:
  github_repo: "gruntwork-io/terragrunt"
links:
  official_site: "https://terragrunt.gruntwork.io"
  documentation: "https://terragrunt.gruntwork.io/docs/"
  repository: "https://github.com/gruntwork-io/terragrunt"
  changelog: "https://github.com/gruntwork-io/terragrunt/releases"
  pricing: null
  security_advisories: "https://github.com/gruntwork-io/terragrunt/security/advisories"
license:
  spdx: "MPL-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MPL-2.0 open-source CLI; Gruntwork support/subscriptions are separate commercial offerings."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Go", "HCL"]
software_status:
  state: "active"
  replaced_by: null
  note: "Terragrunt never provisions by itself: it generates Terraform/OpenTofu configuration and invokes those CLIs."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.2.4"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2024-11-15"
    - major: '1'
      status: current
      released_at: "2026-03-30"
fit:
  use_when:
    - statement: "You manage many Terraform/OpenTofu modules across accounts/environments and need DRY backend/provider config plus ordered dependency applies."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You have one small state/module, or you want infrastructure code in a general-purpose language (consider Pulumi)."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Large reductions in repeated backend/provider boilerplate, traded against generated-code indirection and Terragrunt/HCL learning curve."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:terraform"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Terragrunt generates Terraform configuration and drives the Terraform CLI as its execution engine."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:opentofu"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Terragrunt can equally drive OpenTofu via its tofu integration."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:terramate"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Terragrunt and Terramate both orchestrate Terraform/OpenTofu work across multiple stacks; Terragrunt uses HCL configurations and run-all while Terramate is presented as an IaC platform for Terraform and OpenTofu."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["cloud_provider_credentials", "remote_state_access", "outbound_network"]
  trust_notes: "Terragrunt executes Terraform/OpenTofu with your cloud credentials and writes remote state: protect backends, lockfiles, and account-wide variables like production secrets."
evidence:
  - id: "ev-001"
    claim: "The gruntwork-io/terragrunt repository publishes Terragrunt under the MPL-2.0 license on GitHub."
    source_url: "https://github.com/gruntwork-io/terragrunt"
    source_tier: "tier1_official_primary"
    version_scope: "all"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Terragrunt documentation covers DRY configurations, remote state, stacks/catalogs, and run-all orchestration."
    source_url: "https://terragrunt.gruntwork.io/docs/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official gruntwork-io/terragrunt GitHub release v1.2.4 confirms latest stable version 1.2.4."
    source_url: "https://github.com/gruntwork-io/terragrunt/releases/tag/v1.2.4"
    source_tier: "tier1_official_primary"
    version_scope: "1.2.4"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official gruntwork-io/terragrunt GitHub releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/gruntwork-io/terragrunt/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Terramate documentation presents Terramate as an IaC Development Platform for Terraform and OpenTofu."
    source_url: "https://terramate.io/docs/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable Terragrunt release number is not pinned in this entry; check gruntwork-io/terragrunt releases before pinning."
spec:
  interface: "cli"
  install_methods: ["homebrew", "go install", "binary_release", "docker"]
  primary_workflows: ["dry_remote_state_configuration", "multi_environment_configuration", "dependency_orchestration", "run_all_apply"]
  config_files: ["terragrunt.hcl", "root.hcl"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Terragrunt

## Overview
Terragrunt is a Gruntwork CLI wrapper around Terraform/OpenTofu that removes duplicated configuration across many modules and environments. A shared `terragrunt.hcl` generates backend, provider, and variable blocks; child configs include it and override only what differs, while `run-all` applies modules in dependency order. It provisions nothing itself — Terraform/OpenTofu remains the engine.

## When to use
- You manage many Terraform/OpenTofu modules across accounts/environments and need DRY backend/provider config plus ordered dependency applies.

## When to avoid
- You have one small state/module, or you want infrastructure code in a general-purpose language (consider Pulumi).

## Installation and setup
Alternatively `go install github.com/gruntwork-io/terragrunt@latest` or download the binary release. Target OpenTofu with `terragrunt --tf-path tofu` workflows.

```bash
brew install terragrunt
terragrunt version
terragrunt init
```

## Configuration and usage
A root config like the above generates each module's backend; children `include "root" { path = find_in_parent_folders("root.hcl") }` and add inputs:

```yaml
remote_state {
  backend = "s3"
  generate = {
    path      = "backend.tf"
    if_exists = "overwrite_terragrunt"
  }
  config = {
    bucket = "example-tfstate"
    key    = "${path_relative_to_include()}/terraform.tfstate"
    region = "us-east-1"
  }
}
```

## Limitations and trade-offs
- Generated Terraform files can confuse newcomers and debugging (`terragrunt debug` helps); keep the include tree simple.
- Version coupling with Terraform/OpenTofu releases requires coordinated upgrades of both tools.

## Security and trust
- Remote-state buckets and generated provider configs may contain secrets: encrypt backends, restrict IAM, and never commit real state.
- Review `run-all` plans per environment; a shared root change fans out to every module.

## Version notes
- Terragrunt follows semver on the 0.x line; its exact latest stable release is not pinned in this entry — check GitHub releases.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The gruntwork-io/terragrunt repository publishes Terragrunt under the MPL-2.0 license on GitHub. | github.com | 2026-12-11 |
| `ev-002` | Official Terragrunt documentation covers DRY configurations, remote state, stacks/catalogs, and run-all orchestration. | terragrunt.gruntwork.io | 2026-12-11 |

**Unknowns:** Latest stable Terragrunt release number is not pinned in this entry; check gruntwork-io/terragrunt releases before pinning.
