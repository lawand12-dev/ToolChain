---
schema_version: "2.0.0"
id: "tech:atmos"
record_revision: 2
kind: "developer_tool"
name: "Atmos"
aliases: []
summary: "Terraform orchestration CLI managing stacks and components across accounts/regions with YAML stack inheritance, cascading variables, and workflows on top of Terraform/OpenTofu."
primary_category: "infrastructure-ops"
subcategory: "iac-provisioning"
tags: ["open-source", "iac", "cli-first", "yaml", "kubernetes"]
maintainer:
  name: "Cloud Posse"
  type: "company"
  url: "https://cloudposse.com"
external_ids:
  github_repo: "cloudposse/atmos"
links:
  official_site: "https://atmos.tools"
  documentation: "https://github.com/cloudposse/atmos/blob/main/README.md"
  repository: "https://github.com/cloudposse/atmos"
  changelog: "https://github.com/cloudposse/atmos/releases"
  pricing: null
  security_advisories: "https://github.com/cloudposse/atmos/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source CLI free to use; Terraform/OpenTofu backends, cloud accounts, and optional Cloud Posse services are separate costs."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Apache-2.0 upstream from Cloud Posse; Atmos versions independently of the Terraform/OpenTofu and provider versions it orchestrates."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.235.1"
  lts: null
  tracked_majors:
    - major: '1'
      status: current
      released_at: "2026-03-23"
fit:
  use_when:
    - statement: "You manage many Terraform components across stacks/accounts/regions and want declarative YAML inheritance, variable cascading, and scriptable workflows instead of per-directory backend boilerplate."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You have a single simple Terraform root, prefer plain Terraform/Terragrunt workflows, or cannot standardise teams on Atmos stack/component conventions."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "DRY multi-account Terraform orchestration with rich defaults, traded against learning Atmos stacks/components/imports beyond raw Terraform."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:terraform"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Atmos orchestrates Terraform/OpenTofu components, generates backend/provider config from stacks, and runs plan/apply workflows."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:terragrunt"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Alternative Terraform-orchestration approach to Terragrunt for teams preferring Atmos YAML stacks/components over Terragrunt HCL inheritance."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:opentofu"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Atmos README describes running Terraform and OpenTofu infrastructure through the same runtime."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_access", "cloud_credentials", "terraform_state_access"]
  trust_notes: "Atmos runs Terraform with your cloud credentials and state access across accounts: keep credentials scoped per stack, review generated backend/provider config, and run plan in CI before apply."
evidence:
  - id: "ev-001"
    claim: "The cloudposse/atmos repository LICENSE is the Apache License 2.0 text."
    source_url: "https://github.com/cloudposse/atmos/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "main"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Atmos documentation/README covers stacks, components, variable cascading/inheritance, Terraform/OpenTofu workflows, and `atmos terraform` commands."
    source_url: "https://github.com/cloudposse/atmos/blob/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official cloudposse/atmos release v1.235.1 confirms latest stable version 1.235.1."
    source_url: "https://github.com/cloudposse/atmos/releases/tag/v1.235.1"
    source_tier: "tier1_official_primary"
    version_scope: "1.235.1"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official cloudposse/atmos releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/cloudposse/atmos/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Atmos README describes Atmos building and shipping Terraform, OpenTofu, Kubernetes, and Helm workloads the same way across environments."
    source_url: "https://raw.githubusercontent.com/cloudposse/atmos/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable Atmos release and supported Terraform/OpenTofu versions are not pinned here; check cloudposse/atmos releases and pin CLI/engine versions per repo."
spec:
  interface: "cli"
  install_methods: ["Homebrew", "binary releases", "Docker image", "package managers"]
  primary_workflows: ["describe stacks/components and merged variables", "run terraform plan/apply per component+stack", "generate backend/provider configuration", "execute multi-step workflows"]
  config_files: ["atmos.yaml", "stacks/*.yaml", "components/terraform/*/main.tf"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Atmos

## Overview
Atmos is Cloud Posse's Apache-2.0 Terraform orchestration CLI: infrastructure is split into reusable components and YAML stacks (per account/region/environment) with inheritance and cascading variables, from which Atmos generates backend/provider configuration and runs Terraform/OpenTofu plan/apply/describe workflows. It scales the "many similar stacks" pattern that raw Terraform workspaces handle poorly.

## When to use
- You manage many Terraform components across stacks/accounts/regions and want declarative YAML inheritance, variable cascading, and scriptable workflows instead of per-directory backend boilerplate.

## When to avoid
- You have a single simple Terraform root, prefer plain Terraform/Terragrunt workflows, or cannot standardise teams on Atmos stack/component conventions.

## Installation and setup
Install the `atmos` CLI (Homebrew/binary/Docker per official docs), place `atmos.yaml` and stacks/components in the repo, then verify merged configuration before any apply:

```bash
atmos version
atmos describe stacks
atmos terraform plan vpc --stack staging-use1 # verify component/stack names in official docs
```

## Configuration and usage
Stacks import shared defaults and override per-environment values; Atmos merges them into the component's Terraform variables/backend:

```yaml
import: [mixins/region/use1]
vars:
  environment: staging
components:
  terraform:
    vpc:
      vars: {cidr_block: "10.0.0.0/16"}
```

## Limitations and trade-offs
- Stack/component/imports and Atmos's generated configuration are a framework to learn; debugging means inspecting `atmos describe` output, not just `.tf` files.
- You are coupled to Atmos's component layout and Cloud Posse component conventions; leaving means unwinding generated backends/providers per stack.

## Security and trust
- Atmos executes Terraform with powerful cloud/state credentials: use short-lived OIDC roles per stack/account in CI and never commit credentials or state.
- Run plan/describe in PR CI and review generated backend changes; a stack-import change can silently repoint state to another account/region.

## Version notes
- Atmos follows semver; the exact latest stable release is not pinned — check GitHub releases and pin Atmos plus Terraform/OpenTofu/provider versions per repository.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The cloudposse/atmos repository LICENSE is the Apache License 2.0 text. | github.com | 2026-12-11 |
| `ev-002` | Official Atmos documentation/README covers stacks, components, variable cascading/inheritance, Terraform/OpenTofu workflows, and `atmos terraform` commands. | github.com | 2026-12-11 |

**Unknowns:** Latest stable Atmos release and supported Terraform/OpenTofu versions are not pinned here; check cloudposse/atmos releases and pin CLI/engine versions per repo.
