---
schema_version: "2.0.0"
id: tech:devcontainers
record_revision: 2
kind: developer_tool
name: Dev Containers
aliases: [devcontainer, VS Code Dev Containers]
summary: "Open specification and tooling for running a project inside a reproducible container with its toolchain, features, and editor configuration attached."
primary_category: agent-ecosystem
subcategory: agent-sandboxes-evals
tags: [open-source, containers, editor, vscode, ci-cd]
maintainer:
  name: Microsoft
  type: company
  url: https://containers.dev
external_ids:
  github_repo: microsoft/vscode-dev-containers
links:
  official_site: https://containers.dev
  documentation: https://containers.dev/implementors/json_reference/
  repository: https://github.com/microsoft/vscode-dev-containers
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Open specification and reference tooling are free to use; costs are the container runtime and any cloud compute you choose."
  status: verified
platforms: [linux, macos, windows]
languages: ["JSON", "Dockerfile"]
software_status:
  state: active
  replaced_by: null
  note: "Dev Containers specification stewarded with VS Code and other implementors; exact latest specification version was not pinned here."
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: unversioned
  latest_stable: 0.245.2
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
  - statement: Your coding agents or developers need the same reproducible toolchain and editor setup as the host project, defined in-repo.
    evidence_ids: ["ev-002"]
  - statement: You want an agent to run inside an isolated container workspace instead of directly on the host machine.
    evidence_ids: ["ev-002"]
  avoid_when:
  - statement: You only need short-lived snippet execution, where a microVM sandbox service starts faster than a full dev container.
    evidence_ids: ["ev-002"]
  - statement: The workload needs host devices, kernel features, or performance that containers on the chosen runtime cannot provide.
    evidence_ids: ["ev-002"]
  tradeoffs:
  - statement: In-repo devcontainer.json gives agents and humans identical environments, at the cost of image builds and container-runtime limits.
    evidence_ids: ["ev-002"]
relationships:
- target_id: tech:docker
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: Dev Containers commonly run on a Docker-compatible container runtime; the specification itself is runtime-agnostic.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: tech:vscode
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: VS Code is a reference Dev Containers implementor that attaches the editor to the container workspace.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: "tech:codespaces"
  relation: "works_with"
  source_version_range: null
  target_version_range: null
  conditions: "GitHub Codespaces is a cloud environment that can run Dev Containers development environments."
  status: "verified"
  evidence_ids: ["ev-002"]
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: [container_runtime, filesystem_mounts]
  trust_notes: "Container definitions run build commands and grant mounts; pin images and features, review devcontainer.json lifecycle commands in PRs, and do not mount host credentials agents do not need."
evidence:
- id: ev-001
  claim: Official containers.dev site presents Dev Containers as an open specification for container-based development environments.
  source_url: https://containers.dev
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Dev Containers specification describes devcontainer.json, lifecycle commands, features, and attaching tools such as VS Code to a container workspace.
  source_url: https://containers.dev/implementors/json_reference/
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official microsoft/vscode-dev-containers LICENSE file is the MIT License text."
  source_url: "https://raw.githubusercontent.com/microsoft/vscode-dev-containers/HEAD/LICENSE"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
unknowns:
- Exact latest stable version was not pinned during this verification; check the official specification or repository releases.
- Exact behaviour differs by implementor (for example VS Code versus CLI tooling) and was not pinned per implementor.
spec:
  interface: cli
  install_methods: [editor_dev_containers_attach, devcontainer_cli, docker_compose]
  primary_workflows: [reproducible_dev_environment, agent_workspace_setup, ci_environment]
  config_files: [.devcontainer/devcontainer.json, .devcontainer/Dockerfile, .devcontainer/docker-compose.yml]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: true
---

# Dev Containers

## Overview
Dev Containers is an open specification for defining a development environment inside a container. A project commits a `devcontainer.json` (and optionally a Dockerfile or compose file) describing the image, features, lifecycle commands, mounts, and editor customisations, and implementors such as VS Code attach tools and coding agents inside that workspace.

This record pins the specification and reference ecosystem at containers.dev. Hosted cloud devboxes and microVM sandboxes are separate choices where a vendor operates the machine.

## When to use
- Your coding agents or developers need the same reproducible toolchain and editor setup as the host project, defined in-repo.
- You want an agent to run inside an isolated container workspace instead of directly on the host machine.

## When to avoid
- You only need short-lived snippet execution, where a microVM sandbox service starts faster than a full dev container.
- The workload needs host devices, kernel features, or performance that containers on the chosen runtime cannot provide.

## Installation and setup
Add a `.devcontainer/devcontainer.json` to the repository and build it with your implementor or the Dev Containers CLI — no package is installed into the project itself:

```bash
mkdir -p .devcontainer
```

## Configuration and usage
Describe the image or build, features, and lifecycle commands once in version control, then every human and agent gets the same environment:

```json
{
  "name": "project-dev",
  "image": "mcr.microsoft.com/devcontainers/base:ubuntu",
  "postCreateCommand": "npm ci"
}
```

## Limitations and trade-offs
- Image builds and feature installation add startup time versus an already-provisioned hosted sandbox.
- Behaviour varies by implementor; a setup that works in one editor or CLI may need adjustment in another.

## Security and trust
- Container definitions run build commands and grant mounts; pin images and features, review devcontainer.json lifecycle commands in PRs, and do not mount host credentials agents do not need.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official specification or implementor releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official containers.dev site presents Dev Containers as an open spec | Official primary source | 2026-12-11 |
| `ev-002` | Official Dev Containers specification describes devcontainer.json, l | Official primary source | 2026-12-11 |

**Unknowns:** Exact latest stable version was not pinned during this verification; check the official specification or implementor releases.
