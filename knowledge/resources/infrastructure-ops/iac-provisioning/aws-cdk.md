---
schema_version: "2.0.0"
id: "tech:aws-cdk"
record_revision: 2
kind: "developer_tool"
name: "AWS CDK"
aliases: ["CDK"]
summary: "AWS Cloud Development Kit defining AWS infrastructure as typed code in TypeScript, Python, Java, C#, or Go, synthesizing CloudFormation templates for deploy and diff."
primary_category: "infrastructure-ops"
subcategory: "iac-provisioning"
tags: ["open-source", "iac", "typescript", "cli-first"]
maintainer:
  name: "Amazon Web Services"
  type: "company"
  url: "https://aws.amazon.com"
external_ids:
  github_repo: "aws/aws-cdk"
links:
  official_site: "https://aws.amazon.com/cdk/"
  documentation: "https://docs.aws.amazon.com/cdk/v2/guide/"
  repository: "https://github.com/aws/aws-cdk"
  changelog: "https://github.com/aws/aws-cdk/releases"
  pricing: null
  security_advisories: "https://github.com/aws/aws-cdk/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source framework and CLI; the AWS resources it deploys are billed by AWS."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["TypeScript", "JavaScript", "Python", "Java", "C#", "Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "AWS CDK v2 is the current major line; L1/L2/L3 construct stability levels differ, so pin the CDK version and construct libraries in lockfiles."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.279.0"
  lts: null
  tracked_majors:
    - major: '1'
      status: unknown
      released_at: "2023-02-09"
    - major: '2'
      status: current
      released_at: "2023-01-31"
fit:
  use_when:
    - statement: "Your infrastructure is AWS-only and your team wants typed, testable application code (constructs) instead of hand-written CloudFormation/YAML."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You provision multi-cloud infrastructure from one codebase, where Terraform or Pulumi multi-provider models fit better."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "High-level AWS L2/L3 constructs and synthesis-time tests, traded against AWS-only scope and CloudFormation deploy semantics."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:aws"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "CDK synthesizes CloudFormation templates deployed to an AWS account/region with the CDK bootstrap stack."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:terraform"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "AWS-scoped, code-first IaC alternative to Terraform's multi-cloud HCL/provider/state model."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "AWS CDK supports TypeScript as a programming language for defining constructs."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["aws_credentials", "cloudformation_deploy_role", "outbound_network"]
  trust_notes: "cdk deploy runs with powerful AWS credentials: use short-lived CI roles/OIDC, review synthesized templates and IAM policies in PRs, and never deploy from unreviewed local profiles."
evidence:
  - id: "ev-001"
    claim: "The aws/aws-cdk repository publishes the AWS CDK under the Apache-2.0 license on GitHub."
    source_url: "https://github.com/aws/aws-cdk"
    source_tier: "tier1_official_primary"
    version_scope: "all"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official AWS CDK documentation covers constructs, cdk.json, synthesis to CloudFormation, bootstrapping, diff/deploy, and supported languages."
    source_url: "https://docs.aws.amazon.com/cdk/v2/guide/"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official aws/aws-cdk release v2.279.0 confirms latest stable version 2.279.0."
    source_url: "https://github.com/aws/aws-cdk/releases/tag/v2.279.0"
    source_tier: "tier1_official_primary"
    version_scope: "2.279.0"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official aws/aws-cdk releases page publishes the 2.x release history used for tracked majors."
    source_url: "https://github.com/aws/aws-cdk/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official AWS CDK guide states the AWS CDK supports TypeScript, JavaScript, Python, Java, C#/.NET, and Go."
    source_url: "https://docs.aws.amazon.com/cdk/v2/guide/home.html"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable AWS CDK release number is not pinned here; check aws/aws-cdk releases and pin exact versions in app lockfiles."
spec:
  interface: "cli"
  install_methods: ["npm install -g aws-cdk", "language package managers for construct libraries"]
  primary_workflows: ["define stacks as constructs", "cdk synth/diff review", "cdk deploy/destroy via CloudFormation", "bootstrap per account/region"]
  config_files: ["cdk.json", "cdk.context.json"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# AWS CDK

## Overview
The AWS Cloud Development Kit (CDK) is AWS's Apache-2.0 IaC framework: you define infrastructure as typed code — batteries-included L2 constructs, or raw L1 `Cfn*` resources — in TypeScript, Python, Java, C#, or Go, and `cdk synth` compiles it to CloudFormation templates that `cdk deploy` applies via stacks. It is deliberately AWS-only, trading multi-cloud portability for deep AWS service modelling.

## When to use
- Your infrastructure is AWS-only and your team wants typed, testable application code (constructs) instead of hand-written CloudFormation/YAML.

## When to avoid
- You provision multi-cloud infrastructure from one codebase, where Terraform or Pulumi multi-provider models fit better.

## Installation and setup
Install the CLI, bootstrap an account/region once, and scaffold an app in your language of choice:

```bash
npm install -g aws-cdk
cdk bootstrap
cdk init app --language typescript
cdk synth
```

## Configuration and usage
`cdk.json` wires the app entry point; stacks are ordinary classes unit-testable before any deploy:

```json
{
  "app": "npx ts-node app.ts",
  "context": { "@aws-cdk/aws-lambda:recognizeLayerVersion": true }
}
```

## Limitations and trade-offs
- Generated CloudFormation and stack update semantics are the real deployment model; drift and replacement behaviour follow CloudFormation, not the CDK abstraction.
- Construct library quality varies by service; obscure services may only have L1 coverage.

## Security and trust
- Treat `cdk deploy` credentials as production deploy power: prefer CI OIDC/workload roles over long-lived access keys.
- Review synthesized templates (IAM policies, bucket exposure, forces) in PRs; code review of source alone misses synth output.

## Version notes
- AWS CDK v2 follows semver with frequent minor releases; the exact latest stable release is not pinned — check GitHub releases and pin versions in lockfiles.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The aws/aws-cdk repository publishes the AWS CDK under the Apache-2.0 license on GitHub. | github.com | 2026-12-11 |
| `ev-002` | Official AWS CDK documentation covers constructs, cdk.json, synthesis to CloudFormation, bootstrapping, diff/deploy, and supported languages. | docs.aws.amazon.com | 2026-12-11 |

**Unknowns:** Latest stable AWS CDK release number is not pinned here; check aws/aws-cdk releases and pin exact versions in app lockfiles.
