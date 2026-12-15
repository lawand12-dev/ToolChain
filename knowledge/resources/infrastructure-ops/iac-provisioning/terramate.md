---
schema_version: "2.0.0"
id: "tech:terramate"
record_revision: 2
kind: "developer_tool"
name: "Terramate"
aliases: []
summary: "Terraform and OpenTofu orchestration tool managing stacks with code generation, change detection, and execution ordering so only impacted stacks run in CI."
primary_category: "infrastructure-ops"
subcategory: "iac-provisioning"
tags: ["open-source", "iac", "cli-first", "ci-cd", "git"]
maintainer:
  name: "Terramate"
  type: "company"
  url: "https://terramate.io"
external_ids:
  github_repo: "terramate-io/terramate"
links:
  official_site: "https://terramate.io"
  documentation: "https://terramate.io/docs/"
  repository: "https://github.com/terramate-io/terramate"
  changelog: "https://github.com/terramate-io/terramate/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "MPL-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MPL-2.0 open-source CLI free to use; Terraform/OpenTofu state backends, cloud accounts, and optional Terramate Cloud services are separate costs."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "MPL-2.0 upstream; Terramate versions independently of the Terraform/OpenTofu and provider versions it orchestrates."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.17.4"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2021-11-09"
fit:
  use_when:
    - statement: "You have many Terraform/OpenTofu stacks and want generated glue, dependency/change-impact detection, and ordered runs so CI only executes stacks a PR actually touches."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You have one or two simple stacks, prefer hand-written Terraform glue, or need features only in Terramate's commercial/cloud tier after checking current terms."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Less boilerplate and faster, safer multi-stack CI via change detection, traded against Terramate configs/code generation that reviewers must understand."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:terraform"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Terramate generates stack glue (backends/providers) around Terraform/OpenTofu stacks and runs their plan/apply in dependency order."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:terragrunt"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Alternative multi-stack Terraform orchestration to Terragrunt for teams preferring Terramate code generation and change detection."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:opentofu"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Terramate documentation covers Terraform and OpenTofu including OpenTofu onboarding, so Terramate stacks can run OpenTofu."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_access", "cloud_credentials", "terraform_state_access", "git_access"]
  trust_notes: "Terramate runs Terraform with cloud/state credentials and reads Git history for change detection: scope credentials per stack, review generated files in PRs, and protect apply jobs."
evidence:
  - id: "ev-001"
    claim: "The terramate-io/terramate repository LICENSE is the Mozilla Public License Version 2.0 text."
    source_url: "https://github.com/terramate-io/terramate/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "main"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Terramate documentation covers stacks, code generation, change detection, execution ordering, and running Terraform/OpenTofu via Terramate."
    source_url: "https://terramate.io/docs/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official terramate-io/terramate GitHub release v0.17.4 confirms latest stable version 0.17.4."
    source_url: "https://github.com/terramate-io/terramate/releases/tag/v0.17.4"
    source_tier: "tier1_official_primary"
    version_scope: "0.17.4"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official terramate-io/terramate GitHub releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/terramate-io/terramate/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Terramate documentation presents Terramate as an IaC Development Platform for Terraform and OpenTofu and links onboarding for OpenTofu."
    source_url: "https://terramate.io/docs/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable Terramate release, supported Terraform/OpenTofu versions, and current commercial/cloud feature split are not pinned here; check official docs/releases."
spec:
  interface: "cli"
  install_methods: ["Homebrew", "binary releases", "Docker image", "package managers"]
  primary_workflows: ["generate stack backends/providers/glue", "detect changed stacks from Git", "run plan/apply in dependency order", "list stacks and their output/status"]
  config_files: ["terramate.tm.hcl", "stacks/*/stack.tm.hcl", "generated Terraform glue files"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Terramate

## Overview
Terramate is an MPL-2.0 orchestration layer for Terraform/OpenTofu monorepos of stacks: it generates repetitive glue (backends, providers, imports), models stack dependencies, uses Git change detection to find impacted stacks, and runs plan/apply in order. The aim is to keep large multi-stack repositories fast and safe in CI without hand-maintained glue per directory.

## When to use
- You have many Terraform/OpenTofu stacks and want generated glue, dependency/change-impact detection, and ordered runs so CI only executes stacks a PR actually touches.

## When to avoid
- You have one or two simple stacks, prefer hand-written Terraform glue, or need features only in Terramate's commercial/cloud tier after checking current terms.

## Installation and setup
Install the `terramate` CLI (Homebrew/binary per official docs), define stacks, generate glue, and list what would run for the current change:

```bash
terramate --version
terramate generate
terramate list --changed
```

## Configuration and usage
Declare stacks and shared generated configuration in Terramate HCL; generated files are committed/reviewed like other IaC:

```hcl
stack {
  name        = "network-prod"
  description = "Production network stack"
  after       = []
}
generate_hcl f"/backend.tm.tf" {
  content {
    terraform {
      backend "s3" {}
    }
  }
} # simplified shape; verify current generate syntax in official docs
```

## Limitations and trade-offs
- Generated glue and change-detection semantics are power reviewers must learn; misconfigured dependencies can skip a stack that should have run.
- Some orchestration/cloud features live outside the MPL-2.0 CLI; check the current open-source/commercial split before standardising on advanced features.

## Security and trust
- Terramate inherits Terraform's blast radius: protect state credentials, run plan on PRs with read-only/short-lived roles, and gate apply jobs/branches.
- Commit generated files and review diffs; unreviewed generation changes can repoint backends or widen what CI applies.

## Version notes
- Terramate follows semver; the exact latest stable release is not pinned — check GitHub releases and pin Terramate plus Terraform/OpenTofu/provider versions per repository.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The terramate-io/terramate repository LICENSE is the Mozilla Public License Version 2.0 text. | github.com | 2026-12-11 |
| `ev-002` | Official Terramate documentation covers stacks, code generation, change detection, execution ordering, and running Terraform/OpenTofu via Terramate. | terramate.io | 2026-12-11 |

**Unknowns:** Latest stable Terramate release, supported Terraform/OpenTofu versions, and current commercial/cloud feature split are not pinned here; check official docs/releases.
