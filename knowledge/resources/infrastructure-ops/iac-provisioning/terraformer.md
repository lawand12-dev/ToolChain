---
schema_version: "2.0.0"
id: "tech:terraformer"
record_revision: 2
kind: "developer_tool"
name: "Terraformer"
aliases: []
summary: "Archived CLI that reverse-generates Terraform HCL and tfstate from existing cloud infrastructure via provider refresh — a one-off import/bootstrap tool, now deprecated upstream."
primary_category: "infrastructure-ops"
subcategory: "iac-provisioning"
tags: ["open-source", "iac", "cli-first"]
maintainer:
  name: "Waze SRE (GoogleCloudPlatform/terraformer)"
  type: "community"
  url: "https://github.com/GoogleCloudPlatform/terraformer"
external_ids:
  github_repo: "GoogleCloudPlatform/terraformer"
links:
  official_site: null
  documentation: "https://github.com/GoogleCloudPlatform/terraformer/blob/master/README.md"
  repository: "https://github.com/GoogleCloudPlatform/terraformer"
  changelog: "https://github.com/GoogleCloudPlatform/terraformer/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 free CLI; the cloud accounts/APIs it imports from are separate costs."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["Go"]
software_status:
  state: "archived"
  replaced_by: null
  note: "Upstream archived 2026-03-16 and read-only; no updates or security patches — prefer native Terraform import blocks for new adoption."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.8.30"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2019-05-01"
fit:
  use_when:
    - statement: "You must bootstrap Terraform over a bounded existing footprint on a supported provider and can review, rename, and repair the generated HCL/state before the first plan."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need maintained tooling, current provider/resource coverage, or hands-off production imports — upstream is deprecated/archived and generated code needs manual cleanup."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Bulk reverse-import scaffolding with provider-accurate fields and resource links, traded against generated-code cleanup and zero upstream maintenance."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:terraform"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Terraformer uses Terraform providers' refresh/read to generate tf/json and tfstate files that Terraform then plans/applies."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:terragrunt"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Bootstrap alternative at adoption time: terraformer generates initial Terraform code/state from existing infra, which orchestration layers like Terragrunt then manage."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:aws"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Terraformer imports existing AWS infrastructure into Terraform with terraformer import aws per its README."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["cloud_credentials_readonly", "filesystem_access", "terraform_state_access"]
  trust_notes: "Terraformer needs read-only cloud listing/refresh permissions per its README: keep them read-only, review generated state (it can contain sensitive attributes), and never apply generated code unreviewed."
evidence:
  - id: "ev-001"
    claim: "The GoogleCloudPlatform/terraformer repository LICENSE is the Apache License 2.0 text."
    source_url: "https://github.com/GoogleCloudPlatform/terraformer/blob/master/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "master"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "README: terraformer generates tf/json and tfstate from existing infrastructure via Terraform providers (`import`/`plan`, read-only listing permissions) and states the project is deprecated/archived 2026-03-16."
    source_url: "https://github.com/GoogleCloudPlatform/terraformer/blob/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: "master"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official GoogleCloudPlatform/terraformer GitHub release 0.8.30 confirms latest stable version 0.8.30."
    source_url: "https://github.com/GoogleCloudPlatform/terraformer/releases/tag/0.8.30"
    source_tier: "tier1_official_primary"
    version_scope: "0.8.30"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official GoogleCloudPlatform/terraformer GitHub releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/GoogleCloudPlatform/terraformer/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official terraformer README lists AWS among supported providers and shows terraformer import aws examples for VPC and security groups."
    source_url: "https://github.com/GoogleCloudPlatform/terraformer/blob/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Supported provider/resource coverage per Terraform/provider version is not pinned; upstream is archived — validate any generated code with your pinned Terraform/provider versions."
spec:
  interface: "cli"
  install_methods: ["Homebrew (brew install terraformer)", "binary releases per README", "Chocolatey/MacPorts per README"]
  primary_workflows: ["terraformer import <provider> generate HCL + tfstate for existing resources", "terraformer plan review/rename/filter resources in plan.json before import", "filter/exclude resources and regions during import"]
  config_files: ["generated *.tf files per resource/service directory", "generated tfstate (local or bucket) per README"]
  ci_integration: false
  offline_capable: false
  lsp_or_ide_support: false
---

# Terraformer

## Overview
Terraformer is an archived Apache-2.0 CLI that reverse-generates Terraform configuration and state from existing infrastructure ("reverse Terraform"): it lists resources through cloud APIs, refreshes them via the corresponding Terraform providers, and writes HCL/JSON plus tfstate files (connecting related resources, optionally to a bucket). It was built so new providers/resources are supported by updating the provider, not the generator — but upstream states the project is deprecated and the repository was archived on 2026-03-16, so treat it as a one-off bootstrap aid, not maintained tooling.

## When to use
- You must bootstrap Terraform over a bounded existing footprint on a supported provider and can review, rename, and repair the generated HCL/state before the first plan.

## When to avoid
- You need maintained tooling, current provider/resource coverage, or hands-off production imports — upstream is deprecated/archived and generated code needs manual cleanup.

## Installation and setup
Install terraformer (Homebrew/binary per README) plus the Terraform provider plugins for your target, then generate a reviewable plan before importing:

```bash
brew install terraformer # per README (alternatives: binary release, Chocolatey, MacPorts)
terraformer import aws --resources=vpc,subnet --regions=eu-west-1 # README example shape
terraform plan # review the generated code/state before any apply
```

## Configuration and usage
Scope the import by provider, resource types, regions/projects, and filters; use `plan` to edit the resource list before files are generated:

```bash
# Examples from the README; verify flags/providers for your version
terraformer plan google --resources=networks,firewall --projects=my-project --regions=europe-west1-d
terraformer import plan generated/google/my-project/terraformer/plan.json
terraformer import aws -r sg,vpc --filter Type=sg\;Name=vpc_id\;Value=VPC_ID
```

## Limitations and trade-offs
- Generated HCL/state is scaffolding: naming, module boundaries, variables, and remote-state layout are yours to fix before the code is maintainable IaC.
- Coverage follows provider refresh support, and with the repo archived there are no updates or security patches — new provider fields/resources will drift away from it.

## Security and trust
- Run it with read-only cloud credentials (listing/refresh only, per README) and treat generated tfstate as sensitive: it can contain inline secrets/attributes from live resources.
- Review and `terraform plan` the generated code in a clean workspace first; a bulk import can silently pull far more (IAM, networks) than you intended.

## Version notes
- Releases followed semver with provider-plugin versions pinned separately (`terraform init`); upstream is archived/deprecated as of 2026-03-16 — the exact latest stable is not pinned, check GitHub releases if you must use a frozen copy.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The GoogleCloudPlatform/terraformer repository LICENSE is the Apache License 2.0 text. | github.com | 2026-12-11 |
| `ev-002` | README: terraformer generates tf/json and tfstate from existing infrastructure via Terraform providers (`import`/`plan`, read-only listing permissions) and states the project is deprecated/archived 2026-03-16. | github.com | 2026-12-11 |

**Unknowns:** Supported provider/resource coverage per Terraform/provider version is not pinned; upstream is archived — validate any generated code with your pinned Terraform/provider versions.
