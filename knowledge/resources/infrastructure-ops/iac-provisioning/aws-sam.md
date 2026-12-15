---
schema_version: "2.0.0"
id: "tech:aws-sam"
record_revision: 2
kind: "developer_tool"
name: "AWS SAM"
aliases: []
summary: "AWS's Apache-2.0 Serverless Application Model and CLI defining Lambda, API Gateway, and supporting resources in concise SAM YAML/JSON, transformed to CloudFormation and built/tested/deployed with the SAM CLI locally."
primary_category: "infrastructure-ops"
subcategory: "iac-provisioning"
tags: ["open-source", "serverless", "iac", "yaml", "cli-first"]
maintainer:
  name: "AWS"
  type: "company"
  url: "https://aws.amazon.com/"
external_ids:
  github_repo: "aws/serverless-application-model"
links:
  official_site: "https://aws.amazon.com/serverless/sam/"
  documentation: "https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/what-is-sam.html"
  repository: "https://github.com/aws/serverless-application-model"
  changelog: "https://github.com/aws/serverless-application-model/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source model/CLI free to use; AWS Lambda/API Gateway/DynamoDB resources deployed are separate costs."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
software_status:
  state: "active"
  replaced_by: null
  note: "Apache-2.0 upstream from AWS; SAM translator/CLI releases track AWS service APIs independently of deployed Lambda runtimes."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.118.0"
  lts: null
  tracked_majors:
    - major: '1'
      status: current
      released_at: "2017-02-17"
fit:
  use_when:
    - statement: "You build AWS-native serverless stacks and want concise SAM templates (AWS::Serverless::Function/API) transformed to CloudFormation, plus local build/test/invoke via SAM CLI."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need multi-cloud/provider abstraction, typed multi-language composition (CDK), or non-CloudFormation state management (Terraform)."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Shortest declarative path to AWS serverless with a strong local emulation CLI, traded against AWS/CloudFormation lock-in and YAML verbosity at scale."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:aws"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "SAM templates transform serverless resources into AWS CloudFormation-managed Lambda/API Gateway/DynamoDB stacks in your AWS account."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:aws-cdk"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Declarative SAM YAML alternative to AWS CDK for AWS serverless stacks preferring template transforms and SAM CLI local emulation over typed constructs."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:aws-lambda"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "AWS SAM defines Lambda functions and other serverless resources with minimal code."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["cloud_credentials", "filesystem_access", "outbound_network"]
  trust_notes: "SAM CLI deploys with your AWS credentials and can run Lambda code locally in Docker: scope deployer/execution IAM per stack, review transformed templates, and never commit credentials."
evidence:
  - id: "ev-001"
    claim: "The aws/serverless-application-model repository LICENSE is the Apache License 2.0 text."
    source_url: "https://github.com/aws/serverless-application-model/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "main"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official AWS SAM documentation covers SAM template schema (Serverless functions/APIs), the SAM translator to CloudFormation, and SAM CLI build/local/deploy workflows."
    source_url: "https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/what-is-sam.html"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official aws/serverless-application-model release v1.118.0 confirms latest stable version 1.118.0."
    source_url: "https://github.com/aws/serverless-application-model/releases/tag/v1.118.0"
    source_tier: "tier1_official_primary"
    version_scope: "1.118.0"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official aws/serverless-application-model releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/aws/serverless-application-model/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official AWS SAM documentation states SAM can quickly define AWS Lambda functions, API Gateway APIs, DynamoDB tables, and other serverless resources."
    source_url: "https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/what-is-sam.html"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable SAM CLI/translator release and supported Lambda runtime/resource matrix are not pinned here; check aws/serverless-application-model releases/docs and pin versions per stack."
spec:
  interface: "cli"
  install_methods: ["official SAM CLI installers (macOS/Windows/Linux)", "pip (aws-sam-cli) per official docs"]
  primary_workflows: ["author SAM templates (Serverless::Function/API/resources)", "build and locally invoke/test with SAM CLI", "deploy transformed CloudFormation stacks per stage", "package artifacts to S3/ECR for deployment"]
  config_files: ["template.yaml (SAM template)", "samconfig.toml (CLI defaults)", "src/ handler code and requirements"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# AWS SAM

## Overview
AWS SAM (Serverless Application Model) is AWS's Apache-2.0 shorthand for serverless CloudFormation: resources like `AWS::Serverless::Function` and `AWS::Serverless::HttpApi` expand via the SAM translator into full Lambda/API Gateway/IAM stacks. The SAM CLI builds, locally invokes/tests (often via Docker), and deploys those templates — the native YAML counterpart to CDK constructs.

## When to use
- You build AWS-native serverless stacks and want concise SAM templates (AWS::Serverless::Function/API) transformed to CloudFormation, plus local build/test/invoke via SAM CLI.

## When to avoid
- You need multi-cloud/provider abstraction, typed multi-language composition (CDK), or non-CloudFormation state management (Terraform).

## Installation and setup
Install the SAM CLI per official AWS docs, verify access, then build/local-test a template before deploying:

```bash
sam --version # example; verify current installer in official AWS SAM docs
sam build # builds/translates template.yaml per docs; verify flags there
sam local invoke # local emulation; verify runtime/Docker requirements in docs
```

## Configuration and usage
Declare serverless resources concisely and let the translator generate the verbose CloudFormation — review the transformed output for IAM surprises:

```
# template.yaml (example shape only; verify schema in official SAM docs)
Transform: AWS::Serverless-2018-10-31
Resources:
  HelloFunction:
    Type: AWS::Serverless::Function
    Properties:
      Handler: app.handler
      Runtime: python3.12 # example; pick a supported runtime per docs
      Events:
        Hello:
          Type: Api
          Properties: { Path: /hello, Method: get }
```

## Limitations and trade-offs
- AWS/CloudFormation-only: no provider abstraction, and large stacks become sprawling YAML with intrinsic-function friction.
- Local emulation is close, not identical (IAM, service integrations, cold starts); staging deploys still need real-AWS smoke tests.

## Security and trust
- Generated IAM roles from SAM shorthand can be broader than intended: inspect `sam build`/transformed templates and tighten Policies per function.
- SAM CLI runs your handler code locally (often in containers) with local credentials nearby: isolate dev creds and treat templates as production code in PRs.

## Version notes
- SAM translator/CLI follow semver; the exact latest stable releases are not pinned — check GitHub releases/docs and pin SAM CLI versions in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The aws/serverless-application-model repository LICENSE is the Apache License 2.0 text. | github.com | 2026-12-11 |
| `ev-002` | Official AWS SAM documentation covers SAM template schema (Serverless functions/APIs), the SAM translator to CloudFormation, and SAM CLI build/local/deploy workflows. | docs.aws.amazon.com | 2026-12-11 |

**Unknowns:** Latest stable SAM CLI/translator release and supported Lambda runtime/resource matrix are not pinned here; check aws/serverless-application-model releases/docs and pin versions per stack.
