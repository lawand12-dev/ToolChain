---
schema_version: "2.0.0"
id: tech:strands-agents
record_revision: 2
kind: framework
name: AWS Strands Agents
aliases:
- strands-agents
summary: AWS open-source SDK for building agents with tools and model providers in Python and TypeScript, installable via standard package managers.
primary_category: agent-ecosystem
subcategory: agent-frameworks
tags:
- open-source
- python
- typescript
- agent-framework
- llm-sdk
- extensible
maintainer:
  name: Amazon Web Services
  type: company
  url: https://aws.amazon.com
external_ids:
  github_repo: strands-agents/sdk-python
  pypi_package: strands-agents
links:
  official_site: https://strandsagents.com
  documentation: https://strandsagents.com/latest/documentation/
  repository: https://github.com/strands-agents/sdk-python
  changelog: https://github.com/strands-agents/sdk-python/releases
  pricing: null
  security_advisories: null
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: Apache-2.0 open-source SDK; underlying model/AWS usage charges are separate.
  status: verified
platforms:
- linux
- macos
- windows
languages:
- Python
- TypeScript
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "1.69.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2025-05-14"
    - major: '1'
      status: current
      released_at: "2025-07-15"
fit:
  use_when:
  - statement: You want an AWS-maintained agent SDK in Python or TypeScript with tool use and pluggable model providers.
    evidence_ids:
    - ev-002
  - statement: You are building agents on AWS and want first-party integration with AWS services.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You need a fully hosted multi-agent platform rather than an embeddable SDK you deploy yourself.
    evidence_ids:
    - ev-002
  - statement: Your runtime is neither Python nor TypeScript.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: SDK-level integration means hosting, persistence, and observability on AWS remain your design responsibility.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:openai-agents-sdk
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both are provider-backed agent SDKs with tools/handoffs; Strands is AWS-maintained and model-provider pluggable.
  status: conditional
  evidence_ids:
  - ev-002
- target_id: tech:google-adk
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both are hyperscaler-maintained agent frameworks; Strands targets AWS, Google ADK targets Google Cloud/Gemini.
  status: conditional
  evidence_ids:
  - ev-002
- target_id: "tech:amazon-bedrock"
  relation: "works_with"
  source_version_range: null
  target_version_range: null
  conditions: "Use Amazon Bedrock as a model provider (credentials and configuration required); other providers are also supported."
  status: "conditional"
  evidence_ids: ["ev-004"]
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
  - llm_provider_api_keys_or_aws_credentials
  - aws_service_credentials_as_configured
  trust_notes: Runs locally.
evidence:
- id: ev-001
  claim: strands-agents/sdk-python is licensed under Apache-2.0 and provides the AWS Strands Agents Python SDK.
  source_url: https://github.com/strands-agents/sdk-python/blob/main/LICENSE
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Strands Agents site/docs describe an open-source SDK for building agents with tools across model providers, with Python and TypeScript support.
  source_url: https://strandsagents.com/latest/documentation/
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official strands-agents/sdk-python release python/v1.69.0 (repository now redirects to strands-agents/harness-sdk) corresponds to recorded latest stable version 1.69.0."
  source_url: "https://github.com/strands-agents/sdk-python/releases/tag/python%2Fv1.69.0"
  source_tier: "tier1_official_primary"
  version_scope: "1.69.0"
  observed_at: "2026-12-15"
- id: "ev-004"
  claim: "Official Strands Agents Python SDK README states model-agnostic design with first-class support for Amazon Bedrock, Anthropic, OpenAI, and Gemini model providers."
  source_url: "https://raw.githubusercontent.com/strands-agents/sdk-python/main/README.md"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
unknowns:
- Exact TypeScript package coordinates were not pinned here; check official Strands docs for the current npm package.
spec:
  domain: agent_sdk_framework
  primary_languages:
  - Python
  - TypeScript
  rendering_or_execution_model: In-process agent SDK loop with tools and pluggable model providers, deployable on AWS or elsewhere
  install_command: pip install strands-agents
  routing_model: null
  deployment_targets:
  - in_process
  - aws
  - python_service
  - node_service
  built_in_capabilities:
  - agents
  - tools
  - multi_agent
  starter_cli: null
---

# AWS Strands Agents

## Overview
AWS Strands Agents is an open-source SDK for building AI agents with tools and pluggable model providers. It is available for Python and TypeScript and is designed to be embedded in applications deployed on AWS or elsewhere.

## When to use
- You want an AWS-maintained agent SDK in Python or TypeScript with tool use and pluggable model providers.
- You are building agents on AWS and want first-party integration with AWS services.

## When to avoid
- You need a fully hosted multi-agent platform rather than an embeddable SDK you deploy yourself.
- Your runtime is neither Python nor TypeScript.

## Installation and setup
Python:

```bash
pip install strands-agents
```

TypeScript package is published separately per official Strands docs.

## Configuration and usage
Create an agent with a model and tools, then run/stream it; configure AWS or provider credentials via environment/IAM, never committed keys.

```text
pip install strands-agents  # see strandsagents.com for current TypeScript package
```

## Limitations and trade-offs
- You operate hosting, state, and observability; model and AWS service usage costs are separate from the Apache-2.0 SDK.

## Security and trust
- Runs locally.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | strands-agents/sdk-python is licensed under Apache-2.0 and provides the AWS Stra | Official primary source | 2026-12-11 |
| `ev-002` | Official Strands Agents site/docs describe an open-source SDK for building agent | Official docs/site | 2026-12-11 |

**Unknowns:** Exact latest stable version was not pinned during this verification; check the official package or repository releases.
