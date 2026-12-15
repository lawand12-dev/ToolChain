---
schema_version: "2.0.0"
id: "tech:cdktf"
record_revision: 2
kind: "developer_tool"
name: "CDKTF"
aliases: ["Terraform CDK"]
summary: "Terraform Cloud Development Kit defining Terraform infrastructure as typed code in TypeScript, Python, Java, C#, or Go, synthesizing Terraform JSON for plan/apply with Terraform."
primary_category: "infrastructure-ops"
subcategory: "iac-provisioning"
tags: ["open-source", "iac", "typescript", "cli-first"]
maintainer:
  name: "HashiCorp"
  type: "company"
  url: "https://www.hashicorp.com"
external_ids:
  github_repo: "hashicorp/terraform-cdk"
links:
  official_site: "https://developer.hashicorp.com/terraform/cdk"
  documentation: "https://developer.hashicorp.com/terraform/cdk/get-started"
  repository: "https://github.com/hashicorp/terraform-cdk"
  changelog: "https://github.com/hashicorp/terraform-cdk/releases"
  pricing: null
  security_advisories: "https://github.com/hashicorp/terraform-cdk/security/advisories"
license:
  spdx: "MPL-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MPL-2.0 open-source framework and CLI; the cloud resources and Terraform providers it manages are billed separately."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["TypeScript", "Python", "Java", "C#", "Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "MPL-2.0 upstream; versions pin together with the Terraform binary/provider versions in synthesised projects."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.21.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2020-05-08"
fit:
  use_when:
    - statement: "Your team writes application code fluently and wants to express Terraform stacks/providers as typed, testable code instead of HCL."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your platform team standardises on HCL modules/tooling, or you need CDK-style constructs that Terraform's provider/state model does not offer."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Typed multi-language IaC over Terraform's provider ecosystem, traded against an extra synthesis layer and learning two models (CDK constructs + Terraform)."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:terraform"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "CDKTF synthesizes Terraform JSON consumed by Terraform CLI/state for plan/apply against the same providers."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:aws-cdk"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Multi-cloud Terraform-backend alternative to the AWS-only CDK: constructs in code, but deployed via Terraform providers/state."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:pulumi"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "CDKTF defines Terraform constructs in code and deploys via Terraform state, while Pulumi defines cloud resources directly in programming languages through its own engine."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["terraform_binary", "cloud_credentials", "outbound_network"]
  trust_notes: "cdktf synth output is Terraform JSON that will be applied with powerful cloud credentials: review synthesised config and state operations in PRs, and run apply via trusted CI roles."
evidence:
  - id: "ev-001"
    claim: "The hashicorp/terraform-cdk repository LICENSE is the Mozilla Public License 2.0 text."
    source_url: "https://github.com/hashicorp/terraform-cdk/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "main"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official CDKTF documentation covers project scaffolding, constructs, provider bindings, synthesis to Terraform JSON, and deploy workflows."
    source_url: "https://developer.hashicorp.com/terraform/cdk/get-started"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official hashicorp/terraform-cdk release v0.21.0 publishes CDKTF version 0.21.0."
    source_url: "https://github.com/hashicorp/terraform-cdk/releases/tag/v0.21.0"
    source_tier: "tier1_official_primary"
    version_scope: "0.21.0"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official hashicorp/terraform-cdk releases page publishes the CDKTF release history used for tracked majors."
    source_url: "https://github.com/hashicorp/terraform-cdk/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Pulumi site describes Pulumi infrastructure as code in any language, writing infrastructure in TypeScript, Python, Go, C#, Java, or YAML."
    source_url: "https://www.pulumi.com/product/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable CDKTF/Terraform version pairing is not pinned here; check hashicorp/terraform-cdk releases and pin exact versions in projects."
spec:
  interface: "cli"
  install_methods: ["npm install -g cdktf-cli", "language package managers for tf-schema/bindings"]
  primary_workflows: ["define stacks as typed constructs", "cdktf synth to Terraform JSON", "cdktf plan/apply via Terraform", "provider binding generation (cdktf get)"]
  config_files: ["cdktf.json"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# CDKTF

## Overview
CDKTF, the Terraform Cloud Development Kit, is HashiCorp's MPL-2.0 IaC framework for defining Terraform infrastructure
in TypeScript, Python, Java, C#, or Go: constructs compile to Terraform JSON (`cdktf synth`), which the Terraform CLI
then plans/applies against the full Terraform provider ecosystem and state backend. It targets teams who want typed,
testable application code over multi-cloud Terraform rather than HCL.

## When to use
- Your team writes application code fluently and wants to express Terraform stacks/providers as typed, testable code instead of HCL.

## When to avoid
- Your platform team standardises on HCL modules/tooling, or you need CDK-style constructs that Terraform's provider/state model does not offer.

## Installation and setup
Install the CDKTF CLI (Terraform itself is required), scaffold a project, and synthesize once before reviewing the
JSON:

```bash
npm install -g cdktf-cli
terraform version
cdktf init --template typescript --local
cdktf synth
```

## Configuration and usage
`cdktf.json` declares the app entry point and Terraform version; stacks are ordinary language classes:

```json
{
  "language": "typescript",
  "app": "npx ts-node main.ts",
  "terraformVersion": ">= 1.0"
}
```

## Limitations and trade-offs
- Two mental models to learn and debug: CDK constructs in your language, then Terraform/provider/state semantics underneath.
- Provider bindings are generated code; obscure providers or new resources may lag upstream Terraform provider releases.

## Security and trust
- Synthesised JSON is the real infrastructure definition: review it (or plan output) in PRs, not just source constructs.
- Run apply from CI with short-lived cloud roles; local long-lived credentials should never hold production deploy power.

## Version notes
- CDKTF follows semver paired with Terraform releases; the exact latest stable release is not pinned — check GitHub releases and pin versions in projects.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The hashicorp/terraform-cdk repository LICENSE is the Mozilla Public License 2.0 text. | github.com | 2026-12-11 |
| `ev-002` | Official CDKTF documentation covers project scaffolding, constructs, provider bindings, synthesis to Terraform JSON, and deploy workflows. | developer.hashicorp.com | 2026-12-11 |

**Unknowns:** Latest stable CDKTF/Terraform version pairing is not pinned here; check hashicorp/terraform-cdk releases and pin exact versions in projects.
