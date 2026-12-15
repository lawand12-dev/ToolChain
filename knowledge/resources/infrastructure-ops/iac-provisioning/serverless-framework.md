---
schema_version: "2.0.0"
id: "tech:serverless-framework"
record_revision: 2
kind: "developer_tool"
name: "Serverless Framework"
aliases: []
summary: "Multi-provider serverless framework defining functions, APIs, events, and resources in serverless.yml, packaging and deploying to AWS Lambda/API Gateway and other providers with a plugin ecosystem."
primary_category: "infrastructure-ops"
subcategory: "iac-provisioning"
tags: ["serverless", "iac", "cli-first", "javascript", "yaml", "workflows"]
maintainer:
  name: "Serverless"
  type: "company"
  url: "https://www.serverless.com/"
external_ids:
  github_repo: "serverless/serverless"
links:
  official_site: "https://www.serverless.com/"
  documentation: "https://www.serverless.com/framework/docs/"
  repository: "https://github.com/serverless/serverless"
  changelog: "https://github.com/serverless/serverless/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Framework free to use with optional paid Serverless enterprise/cloud offerings; exact licence and plan boundary are not pinned here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Historically dual open-source/enterprise terms upstream; exact current SPDX/licence boundary is not pinned here, so check official Serverless license terms before standardising."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "4.49.0"
  lts: null
  tracked_majors:
    - major: '1'
      status: eol
      released_at: '2021-03-23'
    - major: '2'
      status: unknown
      released_at: '2020-11-26'
    - major: '3'
      status: unknown
      released_at: '2022-01-27'
    - major: '4'
      status: current
      released_at: '2024-05-23'
fit:
  use_when:
    - statement: "You deploy serverless functions/APIs across AWS (or other providers) and want a declarative serverless.yml plus plugins for packaging, local invoke, and multi-stage deployment."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a single-vendor-native IaC model with typed constructs (AWS CDK/SAM), strict licence clarity for redistribution, or pure Terraform state control."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Fast, provider-abstract serverless.yml authoring and huge plugin ecosystem, traded against licence/enterprise-boundary ambiguity and generated CloudFormation complexity."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:aws"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Serverless Framework's primary provider target is AWS Lambda/API Gateway/IAM, deployed via CloudFormation from serverless.yml definitions."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:aws-cdk"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Declarative serverless.yml alternative to AWS CDK for teams preferring YAML+plugins over typed TypeScript constructs and CDK stacks."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:terraform"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both declaratively provision cloud infrastructure; Serverless Framework uses serverless.yml service definitions while Terraform uses HCL configurations and state."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-007"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["cloud_credentials", "filesystem_access", "outbound_network"]
  trust_notes: "The Serverless CLI deploys with your cloud credentials: scope deployer IAM per stage/account, keep provider keys only in secret storage/CI secrets, and review serverless.yml/plugin changes in PRs."
evidence:
  - id: "ev-001"
    claim: "The official serverless/serverless repository licence terms reference Serverless customer/enterprise agreement material; an exact single SPDX identifier is not pinned here."
    source_url: "https://github.com/serverless/serverless/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "main"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Serverless Framework docs cover serverless.yml configuration, providers, functions/events, packaging/deploy/invoke commands, stages, and the plugin ecosystem."
    source_url: "https://www.serverless.com/framework/docs/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "LICENSE file text in the project repository identifies MIT terms (accessed 2026-12-12)."
    source_url: "https://raw.githubusercontent.com/serverless/serverless/HEAD/packages/serverless/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official serverless/serverless release sf-core@4.49.0 confirms latest stable version 4.49.0 (accessed 2026-12-12)."
    source_url: "https://github.com/serverless/serverless/releases/tag/sf-core%404.49.0"
    source_tier: "tier1_official_primary"
    version_scope: "4.49.0"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official serverless/serverless releases page publishes the 4.x release history used for tracked majors."
    source_url: "https://github.com/serverless/serverless/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official serverless/serverless releases page lists versioned releases with their publication dates."
    source_url: "https://github.com/serverless/serverless/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Terraform site presents Terraform for managing infrastructure as code."
    source_url: "https://developer.hashicorp.com/terraform"
    source_tier: "tier1_official_primary"
    version_scope: "current"
    observed_at: "2026-12-15"
unknowns:
  - "Exact current licence/SPDX for the framework versus enterprise components, latest stable release, and provider-plugin support matrix are not pinned here; check official Serverless docs/repo before standardising."
spec:
  interface: "cli"
  install_methods: ["npm (global/local install)"]
  primary_workflows: ["define functions/events/resources in serverless.yml", "package and deploy to cloud provider stages", "invoke/test functions locally and remotely", "extend behaviour via Serverless plugins"]
  config_files: ["serverless.yml (or serverless.ts)", "handler source files", "provider credentials/IAM configuration"]
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: false
---

# Serverless Framework

## Overview
Serverless Framework is the long-running multi-provider serverless deployment framework: a `serverless.yml` declares functions, HTTP events, schedules, queues, IAM and extra CloudFormation resources; the CLI packages, transforms, and deploys them (primarily to AWS Lambda/API Gateway today) with stages and a large plugin ecosystem. Its open-core/enterprise licence boundary has shifted over time, so this entry deliberately does not pin an SPDX.

## When to use
- You deploy serverless functions/APIs across AWS (or other providers) and want a declarative serverless.yml plus plugins for packaging, local invoke, and multi-stage deployment.

## When to avoid
- You need a single-vendor-native IaC model with typed constructs (AWS CDK/SAM), strict licence clarity for redistribution, or pure Terraform state control.

## Installation and setup
Install the framework with Node.js/npm per official docs, scaffold or add a service, then deploy a first stage:

```bash
npm install -g serverless # example; verify current install in official Serverless docs
serverless --version
serverless deploy --stage dev # example; verify provider credentials/commands in docs
```

## Configuration and usage
Declare functions and events declaratively; keep environment-specific values in stage/provider config and secrets in cloud secret stores:

```
# serverless.yml (example shape only; verify schema in official docs)
service: my-api
provider:
  name: aws
  runtime: nodejs20.x
functions:
  hello:
    handler: handler.hello
    events:
      - httpApi: 'GET /hello'
```

## Limitations and trade-offs
- Abstraction leaks: complex IAM/VPC/custom resources drop you into provider-specific CloudFormation fragments and plugin quirks.
- Licence/enterprise boundary ambiguity (see unknowns) means legal/OSS-policy teams must verify the exact framework version/terms you adopt.

## Security and trust
- Deployer credentials are production cloud credentials: least-privilege IAM per stage, secrets only from CI/secret stores, never committed in serverless.yml.
- Audit plugins like dependencies — a Serverless plugin runs code with your deploy credentials at packaging/deploy time.

## Version notes
- Serverless Framework releases follow semver independently of provider runtimes; the exact latest stable release and licence terms are not pinned — check GitHub releases/docs.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The official serverless/serverless repository licence terms reference Serverless customer/enterprise agreement material; an exact single SPDX identifier is not pinned here. | github.com | 2026-12-11 |
| `ev-002` | Official Serverless Framework docs cover serverless.yml configuration, providers, functions/events, packaging/deploy/invoke commands, stages, and the plugin ecosystem. | serverless.com | 2026-12-11 |

**Unknowns:** Exact current licence/SPDX for the framework versus enterprise components, latest stable release, and provider-plugin support matrix are not pinned here; check official Serverless docs/repo before standardising.
