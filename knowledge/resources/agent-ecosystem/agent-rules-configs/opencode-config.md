---
schema_version: "2.0.0"
id: resource:opencode-config
record_revision: 2
kind: engineering_resource
name: OpenCode configuration convention
aliases: []
summary: "OpenCode configuration convention: project and global opencode.json or .jsonc files that configure providers, models, MCP servers, permissions, and plugins."
primary_category: agent-ecosystem
subcategory: agent-rules-configs
tags: [documentation, reference, coding-agent]
maintainer:
  name: OpenCode (Anomaly)
  type: company
  url: https://opencode.ai
external_ids: {}
links:
  official_site: https://opencode.ai
  documentation: https://opencode.ai/docs/configuration
  repository: https://github.com/anomalyco/opencode
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: MIT
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "OpenCode is MIT-licensed open-source; the opencode.json(c) configuration convention and its JSON schema are published in the official docs."
  status: unknown
  evidence_ids: ["ev-003"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: MIT-licensed OpenCode configuration convention with public JSON schema.
platforms: [cross-platform]
languages: ["JSON"]
software_status:
  state: active
  replaced_by: null
  note: "Configuration convention for the OpenCode agent; exact keys evolve with OpenCode releases and are validated against its published JSON schema."
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: unversioned
  latest_stable: null
  lts: null
  tracked_majors:
    - major: "0"
      status: "current"
      released_at: null
fit:
  use_when:
  - statement: Your team uses OpenCode and wants providers, models, MCP servers, and permissions declared in version-controlled JSON config.
    evidence_ids: ["ev-002"]
  - statement: You need shared, reviewable OpenCode settings instead of per-developer CLI flags and undocumented local state.
    evidence_ids: ["ev-002"]
  avoid_when:
  - statement: You need one vendor-neutral instructions file shared across agents, where AGENTS.md is the shared convention to consider.
    evidence_ids: ["ev-002"]
  - statement: You treat configuration as a security boundary; opencode config guides the agent but does not enforce policy by itself.
    evidence_ids: ["ev-002"]
  tradeoffs:
  - statement: Declared JSON config is reproducible and reviewable, at the cost of OpenCode-specific keys that other agents will not read.
    evidence_ids: ["ev-002"]
relationships:
- target_id: tech:opencode
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: opencode.json/opencode.jsonc files are the configuration surface read by the OpenCode agent.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: resource:agents-md
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both are repository conventions used with coding agents; opencode.json configures OpenCode mechanically, AGENTS.md carries vendor-neutral instructions.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: "resource:mcp-specification"
  relation: "requires"
  source_version_range: null
  target_version_range: null
  conditions: "opencode.json configuration can declare MCP servers, which follow the MCP specification."
  status: "verified"
  evidence_ids: ["ev-001"]
security:
  execution_model: static_reference
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Config is prompt/tooling context, not a security boundary; review it in pull requests like code, keep secrets in environment variables, and never commit credentials."
evidence:
- id: ev-001
  claim: Official OpenCode configuration documentation describes opencode.json/opencode.jsonc project and global configuration files.
  source_url: https://opencode.ai/docs/configuration
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official OpenCode JSON schema is published for validating opencode configuration files.
  source_url: https://opencode.ai/config.json
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-003
  claim: 'Staging draft evidence: pricing model set to open_source_free from official pricing page (source: https://opencode.ai/docs/config/). OpenCode''s official config docs describe creating opencode.jsonc with the published schema at opencode.ai/config.json, and a…'
  source_url: https://opencode.ai/docs/config/
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-14'
unknowns:
- Exact latest stable version was not pinned during this verification; check the official package or repository releases.
- Additional plan, pricing, and limit details were not pinned here.
spec:
  resource_subtype: open_standard
  format: JSON configuration convention
  intended_audience: Software engineers and teams configuring OpenCode in repositories
  included_stack_ids: []
  spec_version: null
  standard_body: OpenCode (Anomaly)
  last_major_update: null
---

# OpenCode configuration convention

## Overview
The OpenCode configuration convention declares OpenCode behaviour in JSON: a project opencode.json (or opencode.jsonc) at the repository root and a global config in the user's OpenCode config directory override each other predictably. Keys cover providers and models, MCP servers, plugins, and agent permissions, and files can reference the published https://opencode.ai/config.json schema for editor validation.

This record pins the configuration convention only, not the OpenCode agent itself (see tech:opencode) and not vendor-neutral instruction files such as AGENTS.md.

## When to use
- Your team uses OpenCode and wants providers, models, MCP servers, and permissions declared in version-controlled JSON config.
- You need shared, reviewable OpenCode settings instead of per-developer CLI flags and undocumented local state.

## When to avoid
- You need one vendor-neutral instructions file shared across agents, where AGENTS.md is the shared convention to consider.
- You treat configuration as a security boundary; opencode config guides the agent but does not enforce policy by itself.

## Installation and setup
No package to install: create opencode.json (or opencode.jsonc) at your repository root, or a global config under your OpenCode config directory:

```bash
mkdir -p .opencode  # optional; project config lives at the repository root as opencode.json
```

## Configuration and usage
Declare only the settings your team shares, reference the official schema, and keep secrets in environment variables:

```text
{
  "$schema": "https://opencode.ai/config.json",
  "model": "provider/model-id"
}
```

## Limitations and trade-offs
- OpenCode-specific convention: keys do not transfer automatically to other agents reading the same repo.
- Configuration evolves with OpenCode releases; pin the agent version and let the JSON schema flag stale keys.

## Security and trust
- Config is prompt/tooling context, not a security boundary; review it in pull requests like code, keep secrets in environment variables, and never commit credentials.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official OpenCode configuration documentation describes opencode.json/op | Official primary source | 2026-12-11 |
| `ev-002` | Official OpenCode JSON schema is published for validating opencode confi | Official primary source | 2026-12-11 |

**Unknowns:** Exact latest stable version was not pinned during this verification; check the official package or repository releases.
