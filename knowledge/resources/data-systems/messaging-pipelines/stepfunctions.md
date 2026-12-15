---
schema_version: "2.0.0"
id: tech:stepfunctions
record_revision: 2
kind: cloud_service
name: "AWS Step Functions"
aliases: ["Step Functions"]
summary: "AWS serverless workflow service orchestrating distributed components as durable state machines with branching, retries, and parallel steps."
primary_category: data-systems
subcategory: messaging-pipelines
tags: ["workflows", "serverless", "managed-saas", "api-first"]
maintainer:
  name: "Amazon Web Services"
  type: company
  url: "https://aws.amazon.com"
links:
  official_site: "https://aws.amazon.com/step-functions/"
  documentation: "https://docs.aws.amazon.com/step-functions/latest/dg/"
  repository: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: usage_based
  summary: "AWS Step Functions is a proprietary AWS managed service billed by state transitions; pricing tiers and quotas were not verified in this record."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Free Tier
      price_usd_month: 0
      summary: 4,000 free state transitions per month; available indefinitely to new and existing AWS customers.
platforms: ["cloud"]
languages: ["AWS SDKs", "JSON"]
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: unversioned
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "An AWS application needs durable orchestration of Lambda, ECS, and service integrations as a visual state machine.", evidence_ids: ["ev-002"]}
    - {statement: "Long-running workflows need branching, retries, and human approval steps without operating a workflow engine.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your workflows must run outside AWS, need code-first durable execution in-process, or are simple periodic job triggers.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "State machines persist execution state in AWS, so workflow definitions and history are coupled to the managed service.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:temporal, relation: alternative_to, status: conditional, conditions: "Both orchestrate durable workflows; Step Functions is AWS-managed state machines while Temporal runs code-first workflows self-hosted or in cloud.", evidence_ids: ["ev-002"]}
  - {target_id: tech:sqs, relation: integrates_with, status: conditional, conditions: "Step Functions state machines commonly invoke AWS services and queue-based workers as activities and task states.", evidence_ids: ["ev-002"]}
  - target_id: "tech:airflow"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Airflow orchestrates code-defined data pipelines on your own infrastructure while Step Functions runs AWS-managed state machines."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "cloud_account_credentials"]
  trust_notes: "Scope each state machine execution role to only the services it invokes; treat state machine input as untrusted data at every task."
lock_in:
  level: high
  notes: "Amazon States Language definitions, optimized AWS integrations, and execution history are AWS-specific and costly to port."
evidence:
  - {id: ev-001, claim: "AWS describes Step Functions as a serverless workflow service for coordinating distributed applications and microservices.", source_url: "https://aws.amazon.com/step-functions/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Step Functions documentation covers state machines, task states, retries, and AWS service integrations.", source_url: "https://docs.aws.amazon.com/step-functions/latest/dg/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official AWS Step Functions page describes the serverless workflow service for coordinating distributed applications."
    source_url: "https://aws.amazon.com/step-functions/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:stepfunctions: pricing.tiers (source: https://aws.amazon.com/step-functions/pricing/).'
    source_url: https://aws.amazon.com/step-functions/pricing/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Step Functions pricing tiers, quotas, and regional availability were not verified in this record."
spec:
  service_model: "serverless"
  self_hostable: false
  api_styles: ["AWS SDKs", "Step Functions API"]
  auth_methods: ["IAM", "AWS Signature Version 4"]
---

# AWS Step Functions

## Overview
AWS Step Functions is a serverless workflow service where applications are modeled as state machines. Tasks invoke AWS services or HTTP endpoints, with branching, parallel branches, retries, and catch handling persisted by the service.

## When to use
- An AWS application needs durable orchestration of Lambda, ECS, and service integrations as a visual state machine.
- Long-running workflows need branching, retries, and human approval steps without operating a workflow engine.

## When to avoid
- Your workflows must run outside AWS, need code-first durable execution in-process, or are simple periodic job triggers.

## Installation and setup
```bash
aws stepfunctions create-state-machine \
  --name orders-workflow \
  --definition file://workflow.json \
  --role-arn "$STEP_FUNCTIONS_ROLE_ARN"
```

## Configuration and usage
```json
{
  "StartAt": "Charge",
  "States": {
    "Charge": {
      "Type": "Task",
      "Resource": "arn:aws:lambda:us-east-1:123456789012:function:charge",
      "End": true
    }
  }
}
```

## Limitations and trade-offs
- State machines persist execution state in AWS, so workflow definitions and history are coupled to the managed service.
- Payload and history limits constrain large intermediate data; pass references to object storage instead of embedding data.

## Security and trust
- Scope each state machine execution role to only the services it invokes; treat state machine input as untrusted data at every task.
- Scope cloud credentials narrowly and audit access logs for the hosted account.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.
- Hosted service; service versions are vendor-controlled.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Step Functions pricing tiers, quotas, and regional availability were not verified in this record.
