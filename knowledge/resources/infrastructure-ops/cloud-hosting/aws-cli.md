---
schema_version: "2.0.0"
id: "tech:aws-cli"
record_revision: 2
kind: "developer_tool"
name: "AWS CLI"
aliases: ["AWS CLI v2"]
summary: "Official Amazon command-line interface for managing AWS services, credentials, and API calls from terminals, scripts, and CI pipelines."
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["open-source", "cli-first", "terminal", "ci-cd", "cross-platform", "api-first"]
maintainer: {name: "Amazon Web Services", type: "company", url: "https://aws.amazon.com"}
external_ids: {github_repo: "aws/aws-cli"}
links: {official_site: "https://aws.amazon.com/cli/", documentation: "https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html", repository: "https://github.com/aws/aws-cli", changelog: "https://github.com/aws/aws-cli/releases", pricing: null, security_advisories: null}
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source CLI; AWS services it manages are billed separately by usage."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.44.0"
  lts: null
  tracked_majors: [{"major": "2", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You administer AWS accounts, IAM, S3, EC2, or CloudFormation from a terminal, script, or CI job.", evidence_ids: ["ev-002"]}
    - {statement: "You need scriptable JSON output from AWS APIs without writing SDK code for one-off automation.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need version-controlled infrastructure definitions; use Terraform, CDK, or CloudFormation templates instead of imperative CLI calls.", evidence_ids: ["ev-002"]}
    - {statement: "Your resources live only on Google Cloud or Azure; use gcloud or az instead.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Full API coverage and JSON output, traded against steep command surface and credential handling risk in shell history and CI logs.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:aws", relation: "works_with", status: "verified", conditions: "The AWS CLI is the official terminal client for Amazon Web Services APIs and resources.", evidence_ids: ["ev-001", "ev-002"]}
  - target_id: "tech:azure-cli"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are official cloud provider command-line interfaces: AWS CLI for AWS and Azure CLI for Azure."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-004"]
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The AWS CLI updates kubeconfig for an EKS cluster so kubectl can reach the Kubernetes API server."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access", "credential_store"]
  trust_notes: "Use IAM roles or short-lived credentials with least-privilege policies; never commit ~/.aws/credentials or echo keys in CI logs."
evidence:
  - {id: "ev-001", claim: "AWS CLI GitHub repository publishes the universal command-line interface for Amazon Web Services under the Apache License 2.0.", source_url: "https://github.com/aws/aws-cli", source_tier: "tier1_official_primary", version_scope: "2.x", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official AWS CLI installation documentation covers installing or updating the AWS CLI on supported platforms.", source_url: "https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html", source_tier: "tier1_official_primary", version_scope: "2.x", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official aws/aws-cli GitHub tags list 2.44.0 as the highest stable version tag, excluding preview tags.", source_url: https://github.com/aws/aws-cli/tags, source_tier: "tier1_official_primary", version_scope: "2.44.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Microsoft official documentation describes the Azure command-line interface for managing Azure resources."
    source_url: https://learn.microsoft.com/en-us/cli/azure/what-is-azure-cli
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Amazon EKS documentation describes creating a kubeconfig so that kubectl can connect to an EKS cluster."
    source_url: https://docs.aws.amazon.com/eks/latest/userguide/create-kubeconfig.html
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-15"
unknowns:
  - "Feature parity and command availability vary per AWS service and region."
spec:
  interface: "cli"
  install_methods: ["brew install awscli", "winget install --id Amazon.AWSCLI", "curl \"https://awscli.amazonaws.com/awscli-exe-linux-x86_64.zip\" -o \"awscliv2.zip\" && unzip awscliv2.zip && sudo ./aws/install"]
  primary_workflows: ["service-management", "resource-automation", "scripting-and-ci"]
  config_files: ["~/.aws/config", "~/.aws/credentials"]
  ci_integration: true
  offline_capable: false
---

# AWS CLI

## Overview
The AWS CLI is Amazon's official terminal client for AWS. It exposes nearly every AWS API as a subcommand (`aws s3`, `aws ec2`, `aws iam`), emits JSON by default, and is the standard way to inspect accounts, automate resources, and debug deployments from shells and CI pipelines. The v2 line ships as a standalone installer for Windows, macOS, and Linux.

## When to use
- Day-to-day AWS administration: users, buckets, instances, stacks, and cost/activity checks.
- One-off automation and debugging where JSON output piped to `jq` beats writing SDK code.
- CI jobs that assume a role and operate resources with short-lived credentials.

## When to avoid
- Repeatable infrastructure provisioning; declarative tools (Terraform, AWS CDK, CloudFormation) record intent and state.
- Non-AWS clouds; the command surface is AWS-specific.

## Installation and setup
```bash
brew install awscli        # macOS; or use the official installer / winget on Windows
aws configure              # stores profile in ~/.aws/config
aws sts get-caller-identity
```

## Configuration and usage
Use named profiles and explicit output formats in scripts:

```bash
aws configure --profile prod
AWS_PROFILE=prod aws s3 ls --output json
aws ec2 describe-instances --filters "Name=tag:Env,Values=prod"
```

## Limitations and trade-offs
- The command surface is enormous; `aws <service> <operation> help` is often the fastest reference.
- Imperative calls leave no drift record; wrap them in scripts or IaC for repeatability.
- Pagination, JMESPath filtering, and waiter behaviour differ per service.

## Security and trust
- Prefer IAM roles, SSO, or `aws sts assume-role` with short-lived credentials over long-lived access keys.
- Scope CI credentials to the exact actions and resources a job needs; never print them into logs.
- The CLI itself is Apache-2.0 (ev-001); AWS API calls are governed by your AWS agreement.

## Version notes
- Exact latest stable v2 patch version is not pinned in this record (`versions.latest_stable: null`); pin versions in container images and check official releases before upgrading runners.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | AWS CLI repository publishes the AWS CLI under Apache-2.0. | https://github.com/aws/aws-cli | 2026-12-11 |
| `ev-002` | Official installation documentation covers installing/updating the AWS CLI. | https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html | 2026-12-11 |
