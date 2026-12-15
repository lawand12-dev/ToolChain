---
schema_version: "2.0.0"
id: "tech:chalice"
record_revision: 2
kind: "developer_tool"
name: "Chalice"
aliases: []
summary: "AWS's Apache-2.0 Python serverless microframework scaffolding, locally running, packaging, and deploying Lambda functions and API Gateway REST APIs, with SAM/CloudFormation/Terraform output options."
primary_category: "infrastructure-ops"
subcategory: "iac-provisioning"
tags: ["open-source", "serverless", "python", "api-first", "cli-first", "iac"]
maintainer:
  name: "AWS"
  type: "company"
  url: "https://aws.amazon.com/"
external_ids:
  github_repo: "aws/chalice"
links:
  official_site: null
  documentation: "https://docs.aws.amazon.com/chalice/latest/topics/index.html"
  repository: "https://github.com/aws/chalice"
  changelog: "https://github.com/aws/chalice/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source framework free to use; AWS Lambda/API Gateway and CI are separate costs."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Apache-2.0 upstream from AWS; Chalice releases track Python/AWS runtime support independently of deployed Lambda runtimes."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.34.0"
  lts: null
  tracked_majors: [{"major": "1", "status": "current", "released_at": null}]
fit:
  use_when:
    - statement: "Your team builds Python Lambda/APIGateway services and wants a lightweight Flask-like app model with local run/test plus one-command packaging/deploy (SAM/Terraform/CloudFormation)."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need multi-language/non-AWS providers, event-heavy fan-out frameworks (queues/streams as first-class), or typed IaC composition — use CDK/SAM/Terraform there."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Tiny Python-first serverless app model with batteries included, traded against AWS-centric scope and generated-template deployment targets."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:aws"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Chalice deploys Python apps as AWS Lambda functions behind API Gateway REST APIs with generated SAM/CloudFormation/Terraform templates."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:aws-cdk"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Lightweight Python-framework alternative to AWS CDK for small Lambda/API services preferring Chalice routing/local-run over CDK constructs/stacks."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:python"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Chalice applications are written in Python and deployed as Lambda functions behind API Gateway."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["cloud_credentials", "filesystem_access", "outbound_network"]
  trust_notes: "Chalice deploys with your AWS credentials: scope IAM execution/deployer roles per app/stage, keep secrets in AWS Secrets Manager/SSM/env injected by Lambda config, and review generated templates."
evidence:
  - id: "ev-001"
    claim: "The aws/chalice repository LICENSE is the Apache License 2.0 text."
    source_url: "https://github.com/aws/chalice/blob/master/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "master"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Chalice documentation covers app routing (Chalice app/views), local mode, packaging/deployment (SAM/CloudFormation/Terraform), policies, and schedules/event sources."
    source_url: "https://docs.aws.amazon.com/chalice/latest/topics/index.html"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "Latest stable version 1.34.0 confirmed via PyPI chalice package latest release 1.34.0 (aws/chalice). (accessed 2026-12-12)."
    source_url: https://pypi.org/project/chalice/
    source_tier: tier1_official_primary
    version_scope: "1.34.0"
    observed_at: '2026-12-12'
unknowns:
  - "Latest stable Chalice release and supported Python/Lambda runtime matrix are not pinned here; check aws/chalice releases/docs and pin runtime versions per app."
spec:
  interface: "cli"
  install_methods: ["pip (Python package)"]
  primary_workflows: ["scaffold a Chalice app (chalice new-project)", "develop routes locally with chalice local", "package/deploy via SAM/CloudFormation/Terraform", "manage policies, env vars, and schedules"]
  config_files: ["app.py (Chalice application)", ".chalice/config.json", "requirements.txt / policy files"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Chalice

## Overview
Chalice is AWS's Apache-2.0 Python microframework for serverless apps: decorate routes/event handlers on a `Chalice` app, run it locally (`chalice local`), and deploy it as Lambda + API Gateway (REST) with generated SAM, CloudFormation, or Terraform templates. It is deliberately narrower than CDK — app-first, Lambda-centric, Python-only.

## When to use
- Your team builds Python Lambda/APIGateway services and wants a lightweight Flask-like app model with local run/test plus one-command packaging/deploy (SAM/Terraform/CloudFormation).

## When to avoid
- You need multi-language/non-AWS providers, event-heavy fan-out frameworks (queues/streams as first-class), or typed IaC composition — use CDK/SAM/Terraform there.

## Installation and setup
Install Chalice into a Python environment per official docs, scaffold a project, and run it locally first:

```bash
pip install chalice # example; verify current install in official Chalice docs
chalice new-project myapp
cd myapp && chalice local # verify commands in official docs
```

## Configuration and usage
Model HTTP routes and event sources as decorated Python functions; keep secrets out of code and inject via Lambda environment/secrets stores:

```
# app.py (example shape only; verify API in official Chalice docs)
from chalice import Chalice
app = Chalice(app_name='myapp')

@app.route('/hello')
def hello():
    return {'hello': 'world'}
```

## Limitations and trade-offs
- AWS-Lambda-centric by design: non-AWS providers, WebSocket/HTTP-API nuances, and exotic event sources need SAM/CDK/Terraform escapes.
- Generated deployment templates are the contract — inspect SAM/CloudFormation output in PRs, especially IAM policies Chalice generates.

## Security and trust
- Lambda execution roles are the blast radius: generate/review least-privilege policies, never wildcard-admin, and rotate any committed credentials immediately.
- Treat `chalice local`/packaging like production code paths: dependencies in requirements.txt run in Lambda with app secrets access.

## Version notes
- Chalice follows semver; the exact latest stable release and Python runtime support are not pinned — check GitHub releases and pin Chalice/Python versions per repo.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The aws/chalice repository LICENSE is the Apache License 2.0 text. | github.com | 2026-12-11 |
| `ev-002` | Official Chalice documentation covers app routing (Chalice app/views), local mode, packaging/deployment (SAM/CloudFormation/Terraform), policies, and schedules/event sources. | docs.aws.amazon.com | 2026-12-11 |

**Unknowns:** Latest stable Chalice release and supported Python/Lambda runtime matrix are not pinned here; check aws/chalice releases/docs and pin runtime versions per app.
