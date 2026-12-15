---
schema_version: 2.0.0
id: mcp:aws-mcp
record_revision: 2
kind: mcp_server
name: AWS MCP Servers (awslabs)
aliases:
- awslabs/mcp
- aws-mcp
summary: AWS Labs' open-source suite of specialized MCP servers giving agents governed access to AWS documentation, APIs, infrastructure, and operations tools.
primary_category: agent-ecosystem
subcategory: mcp-servers
tags:
- mcp
- open-source
- api-first
- iac
- observability
- auth
- ci-cd
maintainer:
  name: AWS Labs
  type: company
  url: https://github.com/awslabs
external_ids:
  github_repo: awslabs/mcp
links:
  official_site: https://awslabs.github.io/mcp/
  documentation: https://awslabs.github.io/mcp/installation
  repository: https://github.com/awslabs/mcp
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: Apache-2.0 servers are free to run; AWS API usage is billed to your AWS account under your credentials.
  status: verified
  evidence_ids: ["ev-001"]
platforms:
- linux
- macos
- windows
- cloud
languages:
- Python
software_status:
  state: active
  replaced_by: null
  note: Suite of many servers (documentation, IaC, pricing, CloudWatch, etc.); README notes Agent Toolkit for AWS as successor informing migration over time.
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "2026.12.20261209191324"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2025-03-31"
    - major: '2025'
      status: unknown
      released_at: "2025-03-31"
    - major: '2026'
      status: current
      released_at: "2026-01-05"
fit:
  use_when:
  - statement: Your agent needs AWS documentation search or governed AWS API/infrastructure tools via an official AWS Labs server.
    evidence_ids: ["ev-002"]
  - statement: You can run servers locally with uvx and configure AWS credentials scoped to the services the agent needs.
    evidence_ids: ["ev-002"]
  avoid_when:
  - statement: You need one stable single-purpose server rather than choosing among dozens of suite servers with differing maturity.
    evidence_ids: ["ev-002"]
  - statement: You cannot grant agents any AWS credentials, even scoped/read-only ones.
    evidence_ids: ["ev-002"]
  tradeoffs:
  - statement: 'Suite-wide risk differs per server: some servers mutate AWS resources, so read_only is false and external_mutations is true at suite level.'
    evidence_ids: ["ev-002"]
relationships:
- target_id: tech:kubernetes
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: Related AWS Labs servers cover container platforms including EKS/ECS alongside general AWS operations tools.
  status: verified
  evidence_ids: ["ev-002"]
- target_id: tech:github-actions
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: AWS MCP servers can be run from MCP clients in development/CI contexts with AWS credentials supplied by the environment.
  status: verified
  evidence_ids: ["ev-002"]
- target_id: "tech:uv"
  relation: "works_with"
  source_version_range: null
  target_version_range: null
  conditions: "AWS MCP servers are installed and run with uv/uvx per official installation docs."
  status: "verified"
  evidence_ids: ["ev-004"]
security:
  execution_model: mixed
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["aws_credentials_profile_or_env", "outbound_https_aws_apis"]
  trust_notes: 'The suite acts with your AWS credentials: use scoped IAM principals/profiles, prefer read-only servers where possible, and gate mutating tools behind human approval.'
evidence:
- id: ev-001
  claim: awslabs/mcp README presents open-source MCP servers for AWS under Apache-2.0 with per-server uvx installs.
  source_url: https://github.com/awslabs/mcp
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official installation docs show uvx per-server configs (for example awslabs.aws-documentation-mcp-server) over stdio with AWS env/profile.
  source_url: https://awslabs.github.io/mcp/installation
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official awslabs/mcp release 2026.12.20261209191324 confirms latest stable version 2026.12.20261209191324."
  source_url: "https://github.com/awslabs/mcp/releases/tag/2026.12.20261209191324"
  source_tier: "tier1_official_primary"
  version_scope: "2026.12.20261209191324"
  observed_at: "2026-12-15"
- id: "ev-004"
  claim: "Official AWS MCP installation docs instruct installing uv, installing Python 3.10 with uv python install, and running servers with uvx."
  source_url: "https://awslabs.github.io/mcp/installation"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
unknowns:
- This record covers the awslabs suite as a whole; each server under src/ has its own maturity, tools, and credentials — pin and audit the specific server you enable.
- README announces Agent Toolkit for AWS as successor over time; check migration guidance before standardizing long-term.
spec:
  transports: ["stdio", "streamable_http"]
  read_only: false
  auth_methods: ["env_credentials"]
  capabilities: ["tools", "resources"]
  blast_radius:
    filesystem: workspace_write
    network: allowlisted_api
    external_mutations: true
  install_command: uvx awslabs.aws-documentation-mcp-server@latest
  remote_url: null
  env_vars:
  - name: AWS_PROFILE
    required: false
    secret: false
    purpose: Selects the AWS credential profile for API calls (or use standard AWS env credential chain).
---

# AWS MCP Servers (awslabs)

## Overview
AWS MCP Servers are AWS Labs' open-source suite of specialized MCP servers for AWS. Individual servers cover official AWS documentation search, infrastructure-as-code generation, pricing, CloudWatch/observability, and many service APIs. Each server is installed/run separately (typically uvx over stdio, or a hosted MCP proxy endpoint for the managed AWS MCP server), acting with your AWS credentials. The suite README notes the Agent Toolkit for AWS as the successor direction over time.

## When to use
- Agents that need official AWS documentation search (read-only documentation server) or governed AWS service tools.
- Teams already using uvx and AWS profiles who can scope credentials per server.

## When to avoid
- Environments that cannot grant any AWS credentials to an agent/MCP client.
- Teams wanting one uniform server — the suite has dozens of servers with differing maturity and blast radius.

## Installation and setup
Install uv and Python, configure AWS credentials, then run the specific server you need with uvx:

```bash
uvx awslabs.aws-documentation-mcp-server@latest
```

## Configuration and usage
Add only the servers you need to your MCP client config, with AWS_PROFILE/AWS_REGION set per server. Prefer documentation/read-only servers first; enable mutating service servers (IaC, APIs) only with scoped IAM and human approval.

```text
{ "mcpServers": { "aws-docs": { "command": "uvx", "args": ["awslabs.aws-documentation-mcp-server@latest"], "env": { "FASTMCP_LOG_LEVEL": "ERROR" } } } }
```

## Limitations and trade-offs
- Suite-level read_only is false and external_mutations is true because some servers mutate AWS resources; audit the blast radius of the exact server you enable.
- Choosing and pinning among ~50 servers (plus the announced Agent Toolkit succession) is operational work.

## Security and trust
- Credentials: AWS credential chain/profile in env (AWS_PROFILE etc.); never commit keys, and scope IAM to the exact actions/regions required.
- Blast radius: workspace_write (some IaC servers write files), network allowlisted to AWS APIs, external mutations true for mutating servers.
- Gate mutating tools behind human approval and separate read-only documentation servers from write-capable service/API servers.

## Version notes
Recorded as `unversioned` with no `latest_stable`: the suite installs per-server `@latest` uvx packages, so pin the exact server package/version you deploy.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Open-source AWS MCP server suite under Apache-2.0 | awslabs/mcp README | 2026-12-11 |
| `ev-002` | Per-server uvx installation and stdio configuration | awslabs.github.io/mcp/installation | 2026-12-11 |

**Unknowns:** Per-server maturity/blast radius and Agent Toolkit migration timing were not pinned here.
