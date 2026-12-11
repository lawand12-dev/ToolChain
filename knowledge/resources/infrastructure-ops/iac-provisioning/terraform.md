---
schema_version: "2.0.0"
id: "tech:terraform"
record_revision: 1
kind: "developer_tool"
name: "Terraform"
aliases: ["terraform-cli", "tf"]
summary: "HashiCorp declarative Infrastructure as Code CLI for provisioning cloud and on-prem resources with HCL, providers, and remote state."
primary_category: "infrastructure-ops"
subcategory: "iac-provisioning"
tags: ["iac", "hcl", "cli-first", "cloud", "devops"]
maintainer:
  name: "HashiCorp (IBM)"
  type: "company"
  url: "https://www.terraform.io"
external_ids:
  purl: "pkg:generic/terraform"
  github_repo: "hashicorp/terraform"
links:
  official_site: "https://www.terraform.io"
  documentation: "https://developer.hashicorp.com/terraform/docs"
  repository: "https://github.com/hashicorp/terraform"
  changelog: "https://github.com/hashicorp/terraform/releases"
  security_advisories: "https://github.com/hashicorp/terraform/security/advisories"
license:
  spdx: "BUSL-1.1"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "free"
  summary: "Source-available under BUSL-1.1 with an Additional Use Grant for production use except competitive hosted/embedded offerings; paid HCP Terraform is separate."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["Go", "HCL"]
software_status:
  state: "active"
  replaced_by: null
  note: "v1.17.3 verified on 2026-12-11. License changed from MPL-2.0 to BUSL-1.1 in the 1.6 line; do not record Terraform as Apache/MIT open source."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "1.17.3"
  lts: null
  tracked_majors:
    - major: "1"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You need declarative HCL provisioning across many cloud providers with the largest provider/module ecosystem."
      evidence_ids: ["ev-002"]
    - statement: "Your organisation standardises on HCP Terraform workflows, Sentinel policies, or HashiCorp support contracts."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You require an OSI-approved open-source license for the IaC engine itself (prefer OpenTofu MPL-2.0)."
      evidence_ids: ["ev-001", "ev-002"]
    - statement: "You would rather write infrastructure in a general-purpose language with real unit tests (prefer Pulumi)."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Mature provider ecosystem and HCL familiarity, traded against BUSL-1.1 source-available terms and HCL's limited programming model."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:opentofu"
    relation: "alternative_to"
    source_version_range: ">=1.17"
    target_version_range: ">=1.6"
    conditions: "OpenTofu is the MPL-2.0 fork of Terraform with largely compatible HCL and provider protocol."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:pulumi"
    relation: "alternative_to"
    source_version_range: ">=1.17"
    target_version_range: ">=3.280"
    conditions: "Pulumi provisions the same cloud resources from TypeScript/Python/Go programs instead of HCL."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Terraform manages Kubernetes resources through its Kubernetes provider alongside cloud infrastructure."
    status: "verified"
    evidence_ids: ["ev-004"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["cloud_provider_credentials", "remote_state_access", "outbound_network"]
  trust_notes: "State files contain secrets and sensitive outputs; encrypt state at rest, restrict backend access, commit .terraform.lock.hcl, and verify provider checksums."
evidence:
  - id: "ev-001"
    claim: "Terraform v1.17.3 is released on GitHub; its LICENSE is the Business Source License 1.1 (BUSL-1.1) with an Additional Use Grant, not MPL-2.0."
    source_url: "https://github.com/hashicorp/terraform/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "1.17.3"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Terraform documentation covers HCL configuration, providers, state backends, plan/apply workflow, and HCP Terraform."
    source_url: "https://developer.hashicorp.com/terraform/docs"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official changelog or releases page for Terraform lists versioned releases and changes."
    source_url: "https://github.com/hashicorp/terraform/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official site for Terraform describes the product, its features, and intended use."
    source_url: "https://www.terraform.io"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
unknowns:
  - "Whether a given embedding/hosting use falls outside the BUSL Additional Use Grant requires legal review of the exact LICENSE text."
spec:
  interface: "cli"
  install_methods: ["binary_release", "homebrew", "apt", "dnf", "docker"]
  primary_workflows: ["infrastructure_provisioning", "plan_and_apply", "state_management", "drift_detection"]
  config_files: ["main.tf", "providers.tf", "variables.tf", ".terraform.lock.hcl"]
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: true
---

# Terraform

## Overview
Terraform is HashiCorp's declarative Infrastructure as Code CLI. Configurations in HCL declare desired cloud resources through providers; `terraform plan` shows the diff and `terraform apply` converges real infrastructure to it, tracking reality in state. Since the 1.6 line the engine itself is source-available under BUSL-1.1 (not OSI open source), a key distinction from its OpenTofu fork.

## When to use
- Multi-cloud provisioning with the broadest provider and module ecosystem.
- Regulated environments standardised on HCP Terraform and Sentinel policy.
- Teams comfortable expressing infrastructure declaratively in HCL.

## When to avoid
- When your licence policy requires OSI-approved IaC tooling (use OpenTofu).
- When infrastructure logic needs loops, unit tests, and libraries in TypeScript/Python/Go (use Pulumi).

## Installation and setup

```bash
curl -fsSLO https://releases.hashicorp.com/terraform/1.17.3/terraform_1.17.3_linux_amd64.zip
unzip terraform_1.17.3_linux_amd64.zip
sudo mv terraform /usr/local/bin/
terraform version
```

Verify the download against the `SHA256SUMS` file published with the release.

## Configuration and usage

```hcl
terraform {
  required_providers {
    local = { source = "hashicorp/local", version = "~> 2.5" }
  }
}

resource "local_file" "example" {
  filename = "${path.module}/hello.txt"
  content  = "hello from terraform ${var.name}"
}

variable "name" { type = string, default = "world" }
```

```bash
terraform init
terraform plan
terraform apply
```

## Limitations and trade-offs
- BUSL-1.1 prohibits competitive hosted/embedded offerings of the Licensed Work.
- HCL is intentionally limited: complex conditional logic gets awkward.
- State is a sensitive, high-value target and a scaling bottleneck for very large graphs.

## Security and trust
- Never commit `terraform.tfstate`; use an encrypted remote backend with least-privilege access.
- Pin providers with `.terraform.lock.hcl` and verify registry checksums in CI.
- Review `plan` output before every apply; treat unexpected replacements as incidents.

## Version notes
- `v1.17.3` is the latest verified stable release as of 2026-12-11.
- Record the licence accurately as `BUSL-1.1` for releases in the 1.6+ line.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v1.17.3`, BUSL-1.1 licence terms | GitHub LICENSE | 2026-12-11 |
| `ev-002` | HCL, providers, state, plan/apply workflow | developer.hashicorp.com/terraform | 2026-12-11 |
| `ev-003` | Releases and changelog | GitHub releases | 2026-12-11 |
| `ev-004` | Official site | Official site | 2026-12-11 |

**Unknowns:** BUSL grant edge cases for embedded offerings need legal review.
