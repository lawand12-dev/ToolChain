---
schema_version: "2.0.0"
id: "tech:code-server"
record_revision: 2
kind: "developer_tool"
name: "code-server"
aliases: ["Coder code-server", "VS Code in the browser"]
summary: "Coder's open-source tool that runs VS Code on a remote server and serves it in the browser, giving a full development environment from any thin client."
primary_category: "developer-tools"
subcategory: "ides-editors"
tags: ["open-source", "editor", "self-hosted", "vscode", "typescript", "cross-platform"]
maintainer:
  name: "Coder"
  type: "company"
  url: "https://www.coder.com/"
external_ids:
  github_repo: "coder/code-server"
links:
  official_site: "https://www.coder.com/docs/code-server/latest"
  documentation: "https://www.coder.com/docs/code-server/latest/install"
  repository: "https://github.com/coder/code-server"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source software; Microsoft's VS Code marketplace and proprietary builds are separate terms."
  status: "verified"
platforms: ["linux", "macos", "windows", "browser"]
languages: ["TypeScript"]
software_status:
  state: "active"
  note: "Maintained by Coder as the open-source core of its remote development workspaces; widely self-hosted on cloud VMs and containers."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "4.150.0"
  tracked_majors:
    - major: '1'
      status: eol
      released_at: '2019-03-04'
    - major: '2'
      status: eol
      released_at: '2020-01-18'
      snapshot_path: "knowledge/versions/tech-code-server/2.md"
      migration_url: "https://api.github.com/repos/coder/code-server/releases?per_page=100&page=1"
    - major: '3'
      status: unknown
      released_at: '2020-03-25'
    - major: '4'
      status: current
      released_at: '2021-12-10'
fit:
  use_when:
    - {statement: "You want VS Code-quality editing in a browser tab from a Chromebook, tablet, or locked-down client machine.", evidence_ids: ["ev-002"]}
    - {statement: "You provision cloud dev servers and need a familiar IDE served remotely without per-seat desktop installs.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You require Microsoft's official VS Code builds or proprietary marketplace extensions; code-server uses open builds with different terms.", evidence_ids: ["ev-002"]}
    - {statement: "Your workflow is local-only desktop editing with no server to run; a local VS Code install is simpler.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "A complete VS Code experience over HTTP from any client, traded against operating and securing a long-lived remote development server.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:vscode", relation: "alternative_to", conditions: "Both present the VS Code interface; code-server serves an open build from your server in the browser, VS Code is Microsoft's local desktop editor.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:docker", relation: "works_with", conditions: "code-server is commonly packaged and run inside Docker containers as the editor service for a dev environment.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:kubernetes", relation: "works_with", conditions: "code-server can run inside Kubernetes pods as a browser-based editor service for remote development environments.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process"]
  trust_notes: "code-server exposes a full IDE and terminal over HTTP; bind it behind authentication and TLS (or a reverse proxy), and never expose an unauthenticated instance to a network."
evidence:
  - {id: "ev-001", claim: "The official coder/code-server repository publishes code-server under the MIT licence as VS Code running on a remote server.", source_url: "https://github.com/coder/code-server", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official code-server documentation documents code-server's official product/documentation surface.", source_url: "https://www.coder.com/docs/code-server/latest", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"Official coder/code-server release v4.150.0 confirms latest stable version 4.150.0.","source_url":"https://github.com/coder/code-server/releases/tag/v4.150.0","source_tier":"tier1_official_primary","version_scope":"4.150.0","observed_at":"2026-12-15"}
  - id: ev-004
    claim: 'Official coder/code-server releases page publishes the 4.x release history used for tracked majors.'
    source_url: https://github.com/coder/code-server/releases
    source_tier: tier1_official_primary
    version_scope: 4.x
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Official code-server documentation covers installing code-server on a remote server.'
    source_url: https://www.coder.com/docs/code-server/latest/install
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-15'
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check Coder docs or GitHub releases before citing one."
  - "Extension marketplace availability differs from Microsoft builds; check which extensions your code-server build permits."
spec:
  interface: "browser"
  install_methods: ["docker", "installer", "binary_release"]
  primary_workflows: ["browser_code_editing", "remote_development", "container_dev_environments"]
  config_files: ["~/.config/code-server/config.yaml"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: true
---

# code-server

## Overview
code-server packages the open-source build of VS Code so it runs on a remote machine and is served in the browser. You get extensions, integrated terminals, debugging, and settings sync-like portability from any client with a web browser, while the compute, toolchains, and files stay on the host you control. It is the common way to turn a cloud VM or container into a persistent personal development environment.

## When to use
- You want VS Code-quality editing in a browser tab from a Chromebook, tablet, or locked-down client machine.
- You provision cloud dev servers and need a familiar IDE served remotely without per-seat desktop installs.

## When to avoid
- You require Microsoft's official VS Code builds or proprietary marketplace extensions; code-server uses open builds with different terms.
- Your workflow is local-only desktop editing with no server to run; a local VS Code install is simpler.

## Installation and setup
Install code-server with the package manager for your platform:
```bash
# Quick start in Docker, serving VS Code on port 8080:
docker run -it --rm -p 127.0.0.1:8080:8080 codercom/code-server:latest
```

## Configuration and usage
Server settings (bind address, password or auth method, extensions dir) live in the code-server config file; access it only over TLS or a private network:
```bash
mkdir -p ~/.config/code-server
code-server --help | head -20
```

## Limitations and trade-offs
- You own operations: updates, backups, TLS, and user access for a long-lived IDE server are on you.
- Microsoft's proprietary VS Code marketplace extensions are not available under the open build's terms.
- Browser latency and thin-client hardware still shape the experience for very large repositories and heavyweight debugging.

## Security and trust
- An unauthenticated code-server is remote code execution for anyone who can reach it; require password/OIDC auth and TLS.
- Extensions run server-side with host privileges; pin versions and install only reviewed extensions in shared deployments.

## Version notes
- Exact latest stable release was not pinned for this record; check GitHub releases of coder/code-server for the current release.
- code-server itself is MIT-licensed; the VS Code open build and third-party extensions carry their own licence terms.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | code-server repository and licence | github.com | 2026-12-11 |
| `ev-002` | Official code-server documentation | coder.com | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check Coder docs or GitHub releases before citing one. Extension marketplace availability differs from Microsoft builds; check which extensions your code-server build permits.
