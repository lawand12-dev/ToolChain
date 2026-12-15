---
schema_version: "2.0.0"
id: "tech:aws-lambda"
record_revision: 2
kind: "cloud_service"
name: "AWS Lambda"
aliases: ["AWS Lambda"]
summary: "AWS serverless compute service that runs event-driven functions in response to triggers without provisioning servers, scaling automatically with each invocation."
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["managed-saas", "serverless", "api-first", "workflows"]
maintainer: {name: "Amazon Web Services", type: "company", url: "https://aws.amazon.com/lambda/"}
external_ids: {}
links: {official_site: "https://aws.amazon.com/lambda/", documentation: "https://docs.aws.amazon.com/lambda/latest/dg/", repository: null, changelog: null, pricing: "https://aws.amazon.com/lambda/pricing/", security_advisories: null}
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Pay-per-request plus per-duration pricing varies by Region, architecture and memory; exact rates were not pinned in this record."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Usage
      price_usd_month: null
      summary: 'Usage-based: $0.0000166667 per GB-second compute and $0.20 per 1M requests; free tier includes 1M requests and 400,000 GB-seconds per month.'
platforms: ["cloud"]
languages: ["Python", "JavaScript", "Java", "Go", "Rust"]
software_status:
  state: "active"
  replaced_by: null
  note: "Rolling AWS service; functions run for a bounded duration per invocation inside an AWS Region."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You handle event-driven work (HTTP, queue, stream or file triggers) in short bursts without running servers.", evidence_ids: ["ev-001", "ev-002"]}
    - {statement: "Your workload scales unevenly and you want per-invocation billing with automatic concurrency scaling.", evidence_ids: ["ev-001"]}
  avoid_when:
    - {statement: "Your job is a long-running process, stateful server or batch task that outlives Lambda duration limits.", evidence_ids: ["ev-001"]}
    - {statement: "You need guaranteed warm capacity or sub-second predictable latency without provisioned concurrency cost.", evidence_ids: ["ev-001"]}
  tradeoffs:
    - {statement: "Zero server management traded against invocation duration limits, cold starts and AWS-specific event and IAM wiring.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:cloudflare-workers", relation: "alternative_to", status: "conditional", conditions: "Both run short functions without servers; Lambda is regional AWS-native, Workers is globally distributed at the edge.", evidence_ids: ["ev-001"]}
  - {target_id: "tech:aws", relation: "works_with", status: "verified", conditions: "Lambda integrates with IAM roles and triggers from S3, SQS, API Gateway and other AWS services.", evidence_ids: ["ev-001"]}
  - {target_id: "tech:sqs", relation: "works_with", status: "conditional", conditions: "Amazon SQS queues can trigger Lambda functions as event sources for queued messages.", evidence_ids: ["ev-001"]}
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["aws_iam_credentials", "outbound_https"]
  trust_notes: "Give each function a least-privilege execution role, validate event payloads as untrusted input, and keep secrets in a secrets manager."
evidence:
  - {id: "ev-001", claim: "Official Lambda developer guide covers functions, triggers, execution roles, concurrency, layers and runtime behaviour.", source_url: "https://docs.aws.amazon.com/lambda/latest/dg/", source_tier: "tier1_official_primary", version_scope: "rolling", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official AWS Lambda product page describes running code without provisioning or managing servers in response to events.", source_url: "https://aws.amazon.com/lambda/", source_tier: "tier1_official_primary", version_scope: "rolling", observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official AWS Lambda pricing page presents pricing for Lambda requests and duration usage."
    source_url: "https://aws.amazon.com/lambda/pricing/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: versions.scheme set to unversioned; no product version numbering found (source: https://aws.amazon.com/about-aws/whats-new/2026/11/aws-lambda-nodejs-26). What''s New dated ''Posted on: Nov 20, 2026''; ''AWS will automatically apply updates…'
    source_url: https://aws.amazon.com/about-aws/whats-new/2026/11/aws-lambda-nodejs-26
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Latest stable release is not pinned for this rolling AWS service (null); runtimes are pinned per function instead."
  - "Exact per-request and per-GB-second prices by Region and architecture were not pinned; confirm them on the live pricing page."
spec:
  service_model: "serverless"
  self_hostable: false
  api_styles: ["REST (Lambda API)", "event triggers", "AWS SDKs"]
  auth_methods: ["AWS IAM execution roles", "resource-based policies"]
  regions_summary: "AWS Regions worldwide; functions are deployed per Region"
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Function code is portable, but triggers, IAM wiring and surrounding AWS services are region- and AWS-specific."
---

# AWS Lambda

## Overview
AWS Lambda runs your code as functions in response to events from other AWS services, HTTP endpoints or schedulers, without provisioning servers. AWS scales concurrency automatically and bills per request plus execution duration. Functions are short-lived and stateless by design: state belongs in external services such as S3, DynamoDB or queues, and each function's execution role controls what it may call.

## When to use
- You handle event-driven work (HTTP, queue, stream or file triggers) in short bursts without running servers.
- Your workload scales unevenly and you want per-invocation billing with automatic concurrency scaling.

## When to avoid
- Your job is a long-running process, stateful server or batch task that outlives Lambda duration limits.
- You need guaranteed warm capacity or sub-second predictable latency without provisioned concurrency cost.

## Installation and setup
Lambda is hosted; package your function, create it with an execution role, and attach a trigger:

```bash
zip -j function.zip index.py
aws lambda create-function --function-name hello --runtime python3.12 \
  --role arn:aws:iam::123456789012:role/lambda-exec \
  --handler index.handler --zip-file fileb://function.zip
aws lambda invoke --function-name hello --payload '{}' response.json && cat response.json
```

Replace the role ARN and runtime with values from your own AWS account and code.

## Configuration and usage
A minimal Python handler treating the event as untrusted input:

```python
import json

def handler(event, context):
    name = (event.get("name") or "world") if isinstance(event, dict) else "world"
    return {"statusCode": 200, "body": json.dumps({"message": f"hello {name}"})}
```

Set memory, timeout and environment variables per function, and grant the execution role only the actions the handler needs.

## Limitations and trade-offs
- Zero server management traded against invocation duration limits, cold starts and AWS-specific event and IAM wiring.
- Functions are stateless; shared state must live in external services, adding per-call latency and cost.
- Deployment package size, `/tmp` storage and connection reuse all constrain heavy workloads.

## Security and trust
- Give each function a least-privilege execution role; never reuse a broad admin role across functions.
- Validate event payloads as untrusted input, and keep secrets in AWS Secrets Manager or SSM, not environment literals in code.
- Sign and review deployment packages; IaC-managed functions should be reviewed like any production change.

## Version notes
- Lambda is a rolling AWS service with no pinned latest_stable in this record (null per policy); pin the runtime version per function.
- Re-check per-request and duration pricing by Region and architecture on the live AWS pricing page.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Functions, triggers, roles, concurrency | docs.aws.amazon.com/lambda | 2026-12-11 |
| `ev-002` | Official AWS Lambda product overview | aws.amazon.com/lambda | 2026-12-11 |

**Unknowns:** Latest stable release is not pinned for this rolling AWS service (null); runtimes are pinned per function instead. Exact per-request and per-GB-second prices by Region and architecture were not pinned; confirm them on the live pricing page.
