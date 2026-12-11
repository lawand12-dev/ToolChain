---
schema_version: 2.0.0
id: tech:openhands
record_revision: 1
kind: developer_tool
name: OpenHands
aliases:
- openhands
- agent-canvas
- '@openhands/agent-canvas'
summary: MIT open-source self-hosted developer control center (Agent Canvas) that runs OpenHands or ACP-compatible coding agents in local, Docker-sandbox, remote, or cloud backends with scheduled/webhook automations.
primary_category: agent-ecosystem
subcategory: agent-frameworks
tags:
- coding-agent
- open-source
- self-hosted
- sandbox
- containers
- typescript
- nodejs
- extensible
maintainer:
  name: OpenHands
  type: company
  url: https://openhands.dev
external_ids:
  github_repo: OpenHands/OpenHands
  npm_package: '@openhands/agent-canvas'
  purl: pkg:npm/%40openhands/agent-canvas
links:
  official_site: https://openhands.dev
  documentation: https://docs.openhands.dev
  repository: https://github.com/OpenHands/OpenHands
  changelog: https://github.com/OpenHands/OpenHands/releases
license:
  spdx: MIT
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: MIT open-source self-hosted harness; model-provider usage is configured separately, and optional OpenHands Cloud/Enterprise hosted backends are priced separately by the vendor.
  status: verified
  evidence_ids:
  - ev-001
  - ev-002
platforms:
- linux
- macos
- windows
languages:
- TypeScript
software_status:
  state: active
  replaced_by: null
  note: Self-hosted Agent Canvas control center with npm, Docker, and desktop-app distribution; v1.53.0 verified on 2026-12-11.
verification:
  status: verified
  last_verified_at: '2026-12-11'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 1.53.0
  lts: null
  tracked_majors:
  - major: '1'
    status: current
    released_at: null
    eol_at: null
    snapshot_path: null
    migration_url: null
fit:
  use_when:
  - statement: You want a self-hosted control center that runs coding agents locally, in Docker sandboxes, on VMs, or on remote/cloud backends from one web UI.
    evidence_ids:
    - ev-002
    - ev-004
  - statement: You need scheduled or webhook-triggered automations (for example decomposing GitHub issues or posting reports to Slack) rather than only interactive sessions.
    evidence_ids:
    - ev-002
  - statement: You want one pinned install that can run OpenHands out of the box or drive other ACP-compatible agents such as Claude Code, Codex, Gemini, Pi, or OpenCode.
    evidence_ids:
    - ev-002
    - ev-003
  avoid_when:
  - statement: You cannot provide Node.js 24+ and uv for the no-sandbox npm route, or Docker for the sandboxed route.
    evidence_ids:
    - ev-003
    - ev-004
  - statement: Policy forbids an always-on agent server or unattended automations acting with your credentials.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Multi-backend agents and automations traded against a larger self-hosted trust surface (agent server, state volume, automation tokens) that you must harden on your own infrastructure.
    evidence_ids:
    - ev-002
    - ev-004
relationships:
- target_id: tech:nodejs
  relation: requires
  source_version_range: '>=1.53.0'
  target_version_range: '>=24.0.0'
  conditions: The npm route (@openhands/agent-canvas) requires Node.js 24 or later (package.json engines) and uv, and runs the agent server directly on the host without a sandbox.
  status: verified
  evidence_ids:
  - ev-003
  - ev-004
- target_id: tech:docker
  relation: requires
  source_version_range: '>=1.53.0'
  target_version_range: null
  conditions: The sandboxed route runs the pinned ghcr.io/openhands/agent-canvas image under Docker, mounts your projects at /projects, and persists state in a Docker volume.
  status: verified
  evidence_ids:
  - ev-004
- target_id: tech:claude-code
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both run coding agents, but OpenHands Agent Canvas is a self-hosted multi-backend control center that can also drive Claude Code (and other ACP agents) as a backend agent, while Claude Code is Anthropic's terminal product.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:codex
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both are open-source coding-agent harnesses; Codex is a terminal agent with sandbox modes, OpenHands is a self-hosted web control center that can run Codex as an ACP backend agent among others.
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: local_code
  osv_ecosystem: npm
  openssf_scorecard: null
  permissions_required:
  - workspace_filesystem
  - shell_execution
  - docker_sandbox
  - outbound_https_llm_providers
  trust_notes: No-sandbox npm route runs the agent server on the host with full filesystem access (README warning); prefer the Docker sandbox, keep ~/.openhands state private, bind UI to localhost, and scope automation/provider tokens least-privilege.
evidence:
- id: ev-001
  claim: GitHub release v1.53.0 (2026-12-11) under MIT licence (raw LICENSE, Copyright 2025 OpenHands contributors; upstream package.json declares license MIT at version 1.53.0).
  source_url: https://github.com/OpenHands/OpenHands/releases/tag/v1.53.0
  source_tier: tier1_official_primary
  version_scope: 1.53.0
  observed_at: '2026-12-11'
- id: ev-002
  claim: "Official README: Agent Canvas is a self-hosted control center running OpenHands or ACP agents (Claude Code, Codex, Gemini, Pi, OpenCode) across local/remote/cloud backends, with scheduled/webhook automations."
  source_url: https://raw.githubusercontent.com/OpenHands/OpenHands/main/README.md
  source_tier: tier1_official_primary
  version_scope: 1.x
  observed_at: '2026-12-11'
- id: ev-003
  claim: Upstream package.json is @openhands/agent-canvas 1.53.0, exposes the agent-canvas binary, declares MIT licence, and requires Node.js >=24 (npm latest also 1.53.0).
  source_url: https://github.com/OpenHands/OpenHands/blob/main/package.json
  source_tier: tier1_official_primary
  version_scope: 1.53.0
  observed_at: '2026-12-11'
- id: ev-004
  claim: "Official Quickstart: npm route needs Node 24+/uv and warns of full filesystem access; Docker pins ghcr.io/openhands/agent-canvas:1.53.0, mounts /projects, persists state volume, UI on localhost:8000."
  source_url: https://raw.githubusercontent.com/OpenHands/OpenHands/main/README.md
  source_tier: tier1_official_primary
  version_scope: 1.53.0
  observed_at: '2026-12-11'
unknowns:
- The 1.53.0 macOS desktop app is not yet signed/notarized (release notes cite Gatekeeper quarantine and issue #16774); prefer the npm/Docker routes for managed fleets until signing lands.
- Optional OpenHands Cloud/Enterprise hosted backends and their pricing were not evaluated here; this record covers the MIT self-hosted distribution only.
- Automation definitions, webhook sources, and secrets live in the ~/.openhands state store; audit them per deployment before enabling unattended runs.
spec:
  interface: browser
  install_methods:
  - npm
  - docker
  - github-release
  primary_workflows:
  - agentic_coding
  - autonomous_task_execution
  - sandbox_agent_execution
  - multi_backend_agents
  - scheduled_automations
  - acp_agents
  config_files:
  - ~/.openhands
  ci_integration: true
  offline_capable: null
  lsp_or_ide_support: null
---

# OpenHands

## Overview
OpenHands (Agent Canvas) is OpenHands' open-source (MIT) self-hosted developer control center for coding agents and automations. It runs the open-source OpenHands agent out of the box, and can also drive third-party ACP-compatible agents — Claude Code, Codex, Gemini, Pi, OpenCode — across local, remote, VM, Docker, and cloud backends switched from one web frontend. Automations run on schedules or webhook events and integrate with services such as Slack, GitHub, Linear, and Datadog, turning agents into an always-on engineering team you operate on your own infrastructure. Bring your own model via LLM profiles.

## When to use
- You want agents running in Docker sandboxes, on a VM/server, or on remote backends while you supervise them from one browser UI.
- Scheduled/webhook automations (issue decomposition, reports, dependency updates) matter more than a single interactive terminal session.
- You want to mix backends/agents (OpenHands, Claude Code, Codex, Pi) behind one control center.

## When to avoid
- Your machine cannot provide Node.js 24+ and uv (npm route) or Docker (sandbox route).
- Policy forbids always-on agent servers or unattended automations acting with your credentials/tokens.

## Installation and setup
Pinned npm install (Node.js 24+ and uv required; this route runs the agent server directly on the host with full filesystem access):

```bash
npm install -g @openhands/agent-canvas@1.53.0
agent-canvas
# Open http://localhost:8000 once the startup summary reports the Main UI URL
```

Or the pinned Docker sandbox (state persists in the `openhands-state` volume, projects mounted at `/projects`):

```bash
export PROJECTS_PATH="$HOME/projects"
mkdir -p "$PROJECTS_PATH"
docker run -it --rm \
  -p 127.0.0.1:8000:8000 \
  -e AGENT_CANVAS_ALLOW_LAN_SESSION_KEY=true \
  -v openhands-state:/home/openhands/.openhands \
  -v "${PROJECTS_PATH}:/projects" \
  ghcr.io/openhands/agent-canvas:1.53.0
```

Desktop builds for the same release are also published as GitHub release assets (`.deb`, `.dmg`, `.exe`, AppImage).

## Configuration and usage
Start Agent Canvas, open the UI, add an LLM profile/provider key, create a conversation against a mounted project, and pick a backend (local process, Docker, VM, or cloud). Create automations for scheduled/webhook work and connect third-party services there. Keep the state volume and `~/.openhands` private — it holds settings, secrets, and automation definitions.

## Limitations and trade-offs
- Largest operational surface of the terminal agents here: agent server, backends, state volume, and automation tokens are yours to harden (the README links a dedicated self-hosting/security-hardening guide).
- Very fast release cadence (v1.53.0 on 2026-12-11) — pin the npm package or Docker tag deliberately for teams/CI.
- The no-sandbox npm route is convenience-only: full host filesystem access by design.

## Security and trust
- Prefer the Docker sandbox route for untrusted repositories; never run the no-sandbox route against code you do not trust.
- Bind the UI to localhost (`127.0.0.1:8000`), keep the session key and state volume private, and scope automation/provider tokens least-privilege.
- Review automation definitions and webhook sources like executable config before enabling unattended runs.

## Version notes
Latest verified stable is `1.53.0` (GitHub release `v1.53.0`, 2026-12-11; upstream `package.json`, npm `latest`, and the pinned `ghcr.io/openhands/agent-canvas:1.53.0` Docker tag agree, MIT licence).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release 1.53.0, MIT licence | OpenHands/OpenHands releases + LICENSE | 2026-12-11 |
| `ev-002` | Self-hosted control center; ACP agents; backends; automations | OpenHands README | 2026-12-11 |
| `ev-003` | Package 1.53.0, agent-canvas binary, Node >=24 | Upstream package.json / npm | 2026-12-11 |
| `ev-004` | npm vs pinned Docker Quickstart; sandbox warning | OpenHands README | 2026-12-11 |

**Unknowns:** macOS app unsigned at 1.53.0 (Gatekeeper quarantine); Cloud/Enterprise pricing not evaluated; audit `~/.openhands` automation/secrets state per deployment.
