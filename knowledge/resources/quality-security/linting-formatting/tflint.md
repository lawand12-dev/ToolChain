---
schema_version: "2.0.0"
id: "tech:tflint"
record_revision: 2
kind: "developer_tool"
name: "TFLint"
aliases: []
summary: "TFLint is a Terraform linter that checks HCL configurations against configurable rulesets and cloud-provider plugins locally and in CI."
primary_category: "quality-security"
subcategory: "linting-formatting"
tags: ["open-source", "iac", "linting", "cli-first", "ci-cd", "local-first"]
maintainer: {name: "TFLint contributors", type: "community", url: "https://github.com/terraform-linters/tflint"}
external_ids:
  github_repo: "terraform-linters/tflint"
links:
  official_site: null
  documentation: "https://terraform-linters.github.io/tflint/"
  repository: "https://github.com/terraform-linters/tflint"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/terraform-linters/tflint/security/advisories"
license: {spdx: "MPL-2.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "MPL-2.0-licensed open-source Terraform linter distributed as release binaries, Homebrew, and Docker.", status: "verified", evidence_ids: ["ev-001", "ev-002"]}
platforms: ["linux", "macos", "windows"]
languages: ["HCL"]
software_status:
  state: "active"
  replaced_by: null
  note: "Core Terraform rules plus installable provider rulesets (AWS/Azure/GCP/community) declared in .tflint.hcl and fetched with tflint --init."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.66.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2016-11-27"
fit:
  use_when:
    - statement: "Terraform codebases that want fast, credential-free lint of HCL and provider best-practice rules before `terraform plan` in CI."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Runtime/policy questions (plan diffs, OPA policies, drift detection); TFLint is static lint and does not evaluate live infrastructure state."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Extensible plugin ecosystem for cloud-specific rules, at the cost of managing ruleset versions and running --init to fetch plugins in every environment."
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: "tech:terraform", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "TFLint lints Terraform HCL configurations and can inspect provider schemas for the targeted Terraform/provider versions.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:checkov", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "Compare TFLint's Terraform lint rulesets with Checkov's IaC security scanning for policy and misconfiguration gates.", status: "conditional", evidence_ids: ["ev-002"]}
  - target_id: "tech:aws"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "TFLint can lint AWS Terraform code with the official AWS ruleset plugin for terraform-provider-aws."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "Go"
  openssf_scorecard: null
  permissions_required: ["workspace_read"]
  trust_notes: "TFLint statically checks Terraform source locally; plugin rulesets are downloaded executables, so pin plugin versions in .tflint.hcl and review them before running --init."
evidence:
  - {id: "ev-001", claim: "TFLint is released on GitHub under the Mozilla Public License 2.0 (LICENSE file in the official repository).", source_url: "https://github.com/terraform-linters/tflint", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official TFLint documentation describes rulesets/plugins, .tflint.hcl configuration, and CLI/CI usage.", source_url: "https://terraform-linters.github.io/tflint/", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official terraform-linters/tflint GitHub release v0.66.0 confirms latest stable version 0.66.0.", source_url: "https://github.com/terraform-linters/tflint/releases/tag/v0.66.0", source_tier: "tier1_official_primary", version_scope: "0.66.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official terraform-linters/tflint GitHub releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/terraform-linters/tflint/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official terraform-linters/tflint-ruleset-aws repository describes a TFLint ruleset plugin for the Terraform AWS Provider focused on AWS resources."
    source_url: "https://github.com/terraform-linters/tflint-ruleset-aws"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable TFLint version was not pinned in this entry; check GitHub releases before pinning."
  - "Plugin rulesets are versioned separately from TFLint core; verify plugin compatibility for the pinned pair."
spec:
  interface: "cli"
  install_methods: ["homebrew", "binary_release", "docker"]
  primary_workflows: ["terraform_linting", "ci_lint_gate"]
  config_files: [".tflint.hcl"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# TFLint

## Overview
TFLint is a linter for Terraform configuration written in HCL. The core binary ships Terraform language rules (deprecated syntax, unused declarations, brace style) and loads provider rulesets — AWS, Azure, Google Cloud, and community plugins — that check resources against provider best practices without needing credentials or running `terraform plan`. Rules are enabled per ruleset in `.tflint.hcl` and fetched with `tflint --init`.

## When to use
- Terraform codebases that want fast, credential-free lint of HCL and provider best-practice rules before `terraform plan` in CI.
- Terraform modules and root configurations gated in pull-request CI, catching deprecated arguments and provider misuse before plan.

## When to avoid
- Runtime/policy questions (plan diffs, OPA policies, drift detection); TFLint is static lint and does not evaluate live infrastructure state.
- Live-state audits, policy-as-code enforcement on planned values, and non-Terraform IaC; use plan/policy tooling for those questions.

## Installation and setup
Install TFLint pinned, then initialise plugins declared in config:

```bash
tflint --version
tflint --init   # downloads ruleset plugins pinned in .tflint.hcl
tflint          # lint current module
```

Pin TFLint and each ruleset version in `.tflint.hcl`/CI images together; `terraform init` state is not required for basic linting.

## Configuration and usage
Declare rulesets and rule toggles explicitly (syntax per pinned TFLint docs):

```text
plugin "aws" {
  enabled = true
  # pin the exact ruleset version compatible with the pinned TFLint core
  source  = "github.com/terraform-linters/tflint-ruleset-aws"
}
rule "terraform_required_version" {
  enabled = true
}
```

Treat plugin downloads as supply-chain inputs: pin versions, verify sources, and cache plugins in offline/air-gapped CI mirrors.

## Limitations and trade-offs
- Extensible plugin ecosystem for cloud-specific rules, at the cost of managing ruleset versions and running --init to fetch plugins in every environment.
- Static lint cannot see variable values, remote state, or provider API state; findings complement, never replace, `terraform validate`/`plan` review.

## Security and trust
- TFLint statically checks Terraform source locally; plugin rulesets are downloaded executables, so pin plugin versions in .tflint.hcl and review them before running --init.
- Core linting is local and credential-free; the trust work is auditing ruleset plugins (executables fetched at --init time) and pinning their versions.

## Version notes
- TFLint core and rulesets release independently and sometimes require matching major versions; pin the pair and re-run --init in a clean environment on upgrade.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | TFLint is released on GitHub under the Mozilla Public License 2.0 (LICENSE file in the official repository). | https://github.com/terraform-linters/tflint | 2026-12-11 |
| `ev-002` | Official TFLint documentation describes rulesets/plugins, .tflint.hcl configuration, and CLI/CI usage. | https://terraform-linters.github.io/tflint/ | 2026-12-11 |

**Unknowns:** Exact latest stable TFLint version was not pinned in this entry; check GitHub releases before pinning. Plugin rulesets are versioned separately from TFLint core; verify plugin compatibility for the pinned pair.
