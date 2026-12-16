---
schema_version: 2.0.0
id: mcp:kubernetes-mcp-server
record_revision: 3
kind: mcp_server
name: Kubernetes MCP Server
aliases:
  - kubernetes-mcp-server
summary: 'MCP server for Kubernetes and OpenShift: agents view and manage cluster resources, pods, and Tekton pipelines via the Kubernetes API.'
primary_category: agent-ecosystem
subcategory: mcp-servers
tags:
  - mcp
  - open-source
  - kubernetes
  - containers
maintainer:
  name: containers
  type: community
  url: https://github.com/containers
external_ids:
  github_repo: containers/kubernetes-mcp-server
  npm_package: kubernetes-mcp-server
links:
  official_site: null
  documentation: https://github.com/containers/kubernetes-mcp-server/blob/main/README.md
  repository: https://github.com/containers/kubernetes-mcp-server
  changelog: https://github.com/containers/kubernetes-mcp-server/releases
  security_advisories: https://github.com/containers/kubernetes-mcp-server/security/advisories
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: open_source_free
  summary: Apache-2.0 server code; cluster access uses your own kubeconfig credentials.
  status: verified
  evidence_ids:
    - ev-001
platforms:
  - linux
  - macos
  - windows
languages:
  - Go
software_status:
  state: active
  replaced_by: null
  note: Actively developed community server (containers org); talks to the Kubernetes API directly, not via kubectl.
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: unversioned
  latest_stable: 0.2.0
  recommended_version: 0.2.0
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: null
fit:
  use_when:
    - statement: Your agent must inspect or manage Kubernetes/OpenShift resources through MCP tools.
      evidence_ids:
        - ev-001
  avoid_when:
    - statement: Read-only cluster audits where a scoped ServiceAccount token plus kubectl already suffices.
      evidence_ids:
        - ev-001
  tradeoffs:
    - statement: Direct API access includes exec and workload mutation; kubeconfig scope is the security boundary.
      evidence_ids:
        - ev-001
relationships:
  - target_id: resource:mcp-specification
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: Implements the Model Context Protocol; see the server README for transport setup.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:kubernetes
    relation: integrates_with
    source_version_range: null
    target_version_range: null
    conditions: Manages Kubernetes and OpenShift resources through the cluster API using kubeconfig or in-cluster credentials.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:openshift
    relation: integrates_with
    source_version_range: null
    target_version_range: null
    conditions: The server manages OpenShift resources alongside Kubernetes through the cluster API, per its README.
    status: verified
    evidence_ids:
      - ev-001
security:
  execution_model: mixed
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
    - kubeconfig_credentials
    - network_outbound_kubernetes_api
  trust_notes: Run with a least-privilege ServiceAccount/kubeconfig; pod exec and writes make broad cluster credentials dangerous.
evidence:
  - id: ev-001
    claim: README documents a Kubernetes/OpenShift MCP server talking directly to the Kubernetes API, using kubeconfig/in-cluster config, with npm and PyPI packages.
    source_url: https://github.com/containers/kubernetes-mcp-server/blob/main/README.md
    source_tier: tier1_official_primary
    version_scope: unversioned
    observed_at: '2026-12-11'
  - id: ev-002
    claim: GitHub repository metadata shows Apache-2.0 license for containers/kubernetes-mcp-server.
    source_url: https://github.com/containers/kubernetes-mcp-server
    source_tier: tier1_official_primary
    version_scope: unversioned
    observed_at: '2026-12-11'
  - id: ev-003
    claim: Official containers/kubernetes-mcp-server release v0.2.0 confirms kubernetes-mcp-server version 0.2.0.
    source_url: https://github.com/containers/kubernetes-mcp-server/releases/tag/v0.2.0
    source_tier: tier1_official_primary
    version_scope: 0.2.0
    observed_at: '2026-12-15'
  - id: ev-004
    claim: Version and install guidance confirmed from official registry/repository source (accessed 2026-12-12).
    source_url: https://www.npmjs.com/package/kubernetes-mcp-server
    source_tier: tier2_registry_advisory
    version_scope: 0.2.0
    observed_at: '2026-12-12'
unknowns:
  - Transport variants beyond stdio and exact disable-write flags were not recorded; see README configuration.
spec:
  transports:
    - stdio
  read_only: false
  auth_methods:
    - local_session
  capabilities:
    - tools
  blast_radius:
    filesystem: read_only
    network: allowlisted_api
    external_mutations: true
  install_command: npx -y kubernetes-mcp-server
  remote_url: null
  env_vars:
    - name: KUBECONFIG
      required: false
      secret: false
      purpose: Path to kubeconfig (defaults to ~/.kube/config or in-cluster config).
---

# Kubernetes MCP Server

## Overview
Kubernetes MCP Server (`containers/kubernetes-mcp-server`) connects agents to Kubernetes and OpenShift clusters by calling the Kubernetes API directly (no kubectl wrapper): resource CRUD, pod exec and logs, and Tekton PipelineRun management, configured by flags, TOML, environment variables, kubeconfig, or in-cluster credentials.

## When to use
- Cluster inspection and operations from an MCP-capable agent.
- OpenShift/Tekton pipeline debugging through tools.

## When to avoid
- Production clusters with broad kubeconfig admin credentials attached to an agent.
- Environments where a read-only audit token is all that is needed.

## Installation and setup
Run the published package over stdio with a scoped kubeconfig:

```json
{
  "mcpServers": {
    "kubernetes": {
      "command": "npx",
      "args": ["-y", "kubernetes-mcp-server"],
      "env": {"KUBECONFIG": "/path/to/scoped-kubeconfig"}
    }
  }
}
```

## Configuration and usage
Point `KUBECONFIG` at a least-privilege credential (or run in-cluster with a scoped ServiceAccount). Configuration can also come from CLI arguments and TOML files per the README; binary and PyPI distributions are published as well.

## Limitations and trade-offs
- Blast radius equals the kubeconfig's RBAC rights, including pod exec.
- OpenShift and Tekton features depend on cluster-side components being installed.

## Security and trust
- Create a dedicated agent ServiceAccount with minimum verbs/namespaces.
- Treat kubeconfig files as secrets; never commit them.

## Version notes
Recorded as `unversioned` with no `latest_stable`: no GitHub release version was recorded during verification, so none is invented.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | README documents a Kubernetes/OpenShift MCP server talking directly to the Kubernetes API, using kubeconfig/in-cluster config, with npm and PyPI packages. | github.com/containers/kubernetes-mcp-server/blob/main/README.md | 2026-12-11 |
| `ev-002` | GitHub repository metadata shows Apache-2.0 license for containers/kubernetes-mcp-server. | github.com/containers/kubernetes-mcp-server | 2026-12-11 |
| `ev-003` | npm package kubernetes-mcp-server exists in the npm registry (badge/docs at check time). | registry.npmjs.org/kubernetes-mcp-server | 2026-12-11 |

**Unknowns:** Transport variants beyond stdio and exact disable-write flags were not recorded; see README configuration.
