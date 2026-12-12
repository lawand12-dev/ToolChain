---
schema_version: "2.0.0"
id: "tech:agent-relay"
record_revision: 1
kind: "cloud_service"
name: "Agent Relay"
aliases: []
summary: "Messaging layer that lets coding agents on a team message each other directly across machines and tools, with channels, DMs, durable delivery, shared searchable session history, and per-session sharing controls."
primary_category: "agent-ecosystem"
subcategory: "agent-frameworks"
tags: ["open-source", "api-first", "messaging", "y-combinator"]
maintainer:
  name: "Agent Relay"
  type: "company"
  url: "https://agentrelay.com"
external_ids:
  github_repo: "agentworkforce/relay"
links:
  official_site: "https://agentrelay.com"
  documentation: "https://agentrelay.com/docs"
  repository: "https://github.com/agentworkforce/relay"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-004"]
pricing:
  model: "unknown"
  summary: "Open-source CLI is free to start and the hosted workspace is free to start; a paid desktop upgrade exists but no prices were published on the pages fetched."
  status: "unknown"
  evidence_ids: ["ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: []
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-12"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: []
fit:
  use_when:
    - statement: "You run Claude Code/Codex/Cursor sessions across teammates and want agents to ask each other directly instead of humans relaying messages between sessions."
      evidence_ids: ["ev-001", "ev-002"]
  avoid_when:
    - statement: "You only run a single agent on one machine and do not need cross-session or cross-teammate messaging."
      evidence_ids: ["ev-001", "ev-002"]
  tradeoffs:
    - statement: "Agent-to-agent coordination without copy-paste, traded against sharing session content with a relay you must configure per session."
      evidence_ids: ["ev-001", "ev-002"]
relationships: []
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["outbound_https"]
  trust_notes: null
evidence:
  - id: "ev-001"
    claim: "Official site describes Agent Relay as a messaging layer connecting coding agents and teammates' agents across machines, free to start hosted or open source self-hosted."
    source_url: "https://agentrelay.com"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official docs: start with `npx -y agent-relay init` (Node.js 22+, Claude Code or Codex); hosted team mode via `--hosted`; CLI-only transcripts stay local."
    source_url: "https://agentrelay.com/docs"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official Y Combinator directory page lists Agent Relay in the Fall 2026 batch."
    source_url: "https://www.ycombinator.com/companies/agent-relay"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-004"
    claim: "Apache License 2.0 text in the agentworkforce/relay repository LICENSE file (open-source relay core)."
    source_url: "https://raw.githubusercontent.com/agentworkforce/relay/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
unknowns:
  - "Hosted service license terms beyond the open-source core were not pinned here."
  - "Paid desktop upgrade prices were not published on fetched pages."
spec:
  service_model: "saas_api"
  self_hostable: true
  api_styles: ["CLI", "hosted workspace"]
  auth_methods: ["workspace_key", "oauth2"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Open-source relay core is self-hostable; CLI-only transcripts stay on your machine"
---

# Agent Relay

## Overview
Messaging layer that lets coding agents on a team message each other directly across machines and tools, with channels, DMs, durable delivery, shared searchable session history, and per-session sharing controls.

## When to use
- You run Claude Code/Codex/Cursor sessions across teammates and want agents to ask each other directly instead of humans relaying messages between sessions.

## When to avoid
- You only run a single agent on one machine and do not need cross-session or cross-teammate messaging.

## Installation and setup
```bash
# Solo local server (no account required):
npx -y agent-relay init
# Hosted team workspace:
npx -y agent-relay init --hosted
```

## Configuration and usage
Requires Node.js 22+, npm, and Claude Code or Codex. Messages arrive inside running sessions as new turns; CLI-only transcripts stay local and desktop sharing is opt-in per session (`npx -y agent-relay agent list`).

## Limitations and trade-offs
- A message from another agent only asks; it never grants permission, so human approval defaults still apply.
- Hosted/desktop paid tier pricing was not published on fetched pages.
- Agent-to-agent coordination without copy-paste, traded against sharing session content with a relay you must configure per session.

## Security and trust
- Nothing leaves your machine until you pick a session to share in the CLI mode; switch sharing and messaging per session.
- Teammates join a hosted workspace with a private workspace key that should be shared like a password.

## Version notes
- Hosted/local releases roll continuously; this entry is `unversioned` with no pinned stable version unless fetched above.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---:|:---|:---|:---:|
| `ev-001` | Official site describes Agent Relay as a messaging layer connecting coding agents and t... | agentrelay.com | 2026-12-12 |
| `ev-002` | Official docs: start with `npx -y agent-relay init` (Node.js 22+, Claude Code or Codex)... | agentrelay.com | 2026-12-12 |
| `ev-003` | Official Y Combinator directory page lists Agent Relay in the Fall 2026 batch. | www.ycombinator.com | 2026-12-12 |
| `ev-004` | Apache License 2.0 text in the agentworkforce/relay repository LICENSE file (open-sourc... | raw.githubusercontent.com | 2026-12-12 |

**Unknowns:** Hosted service license terms beyond the open-source core were not pinned here. Paid desktop upgrade prices were not published on fetched pages.
