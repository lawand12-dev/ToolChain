---
schema_version: 2.0.0
id: plugin:opencode-plugins
record_revision: 2
kind: plugin_extension
name: OpenCode Plugins
aliases:
- opencode plugin
summary: Extension plugins for the OpenCode terminal coding agent adding tools, hooks, auth, and event handling via npm packages or local directories.
primary_category: agent-ecosystem
subcategory: agent-plugins
tags:
- agent-plugin
- extensible
- coding-agent
- terminal
- typescript
- javascript
maintainer:
  name: OpenCode (Anomaly)
  type: company
  url: https://opencode.ai
external_ids:
  github_repo: anomalyco/opencode
links:
  official_site: https://opencode.ai/docs/plugins/
  documentation: https://opencode.ai
  repository: https://github.com/anomalyco/opencode
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "OpenCode core is MIT-licensed; plugins are local/npm packages and no separate OpenCode plugin fee is shown on the official pages checked."
  status: unknown
  evidence_ids: ["ev-004"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: MIT-licensed OpenCode core; plugins installed locally or via npm carry their own package terms.
platforms:
- linux
- macos
- windows
languages:
- TypeScript
- JavaScript
software_status:
  state: active
  replaced_by: null
  note: Plugin format for OpenCode (host_product_id tech:opencode); individual plugins carry their own licenses/versions.
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: unversioned
  latest_stable: 2.5.1
  lts: null
  tracked_majors:
  - major: "2"
    status: "current"
    released_at: null
fit:
  use_when:
  - statement: You are extending OpenCode with custom tools, hooks, providers, or event handlers for your team.
    evidence_ids: ["ev-002"]
  - statement: You need to distribute versioned OpenCode plugins via npm packages or shared local directories.
    evidence_ids: ["ev-002"]
  avoid_when:
  - statement: You only need stock OpenCode plus MCP servers, with no custom plugin code.
    evidence_ids: ["ev-002"]
  - statement: You cannot allow third-party plugin code to run with your OS-user privileges.
    evidence_ids: ["ev-002"]
  tradeoffs:
  - statement: 'Plugins are arbitrary code execution inside your agent host: package provenance and version pinning are your responsibility.'
    evidence_ids: ["ev-002"]
relationships:
- target_id: tech:opencode
  relation: integrates_with
  source_version_range: null
  target_version_range: null
  conditions: 'OpenCode plugins docs (opencode.ai/docs/plugins): "Add npm packages or local plugin directories to OpenCode in opencode.json" - plugins extend OpenCode.'
  status: verified
  evidence_ids:
    - ev-005
- target_id: tech:typescript
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: 'OpenCode plugins are npm packages or local directories configured in opencode.json and are commonly written in TypeScript.'
  status: verified
  evidence_ids:
    - ev-001
- target_id: tech:claude-code
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: 'Both are terminal coding agents that users extend with plugins and configuration; OpenCode loads plugins through opencode.json.'
  status: conditional
  evidence_ids:
    - ev-002
security:
  execution_model: local_code
  osv_ecosystem: npm
  openssf_scorecard: null
  permissions_required: ["filesystem", "shell_via_tools", "network_plugin_defined"]
  trust_notes: Plugins run locally with your privileges; pin exact versions, vendor-review plugin code, and keep plugin credentials in environment variables.
evidence:
- id: ev-001
  claim: 'Official OpenCode plugin docs: add published, versioned, scoped, or local plugin directories/packages to opencode.json(c) plugins array.'
  source_url: https://opencode.ai/docs/plugins/
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: OpenCode official docs cover configuration including plugins, MCP servers, and permissions for the coding agent.
  source_url: https://opencode.ai/docs
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official anomalyco/opencode LICENSE file states the MIT license terms."
  source_url: "https://raw.githubusercontent.com/anomalyco/opencode/HEAD/LICENSE"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
- id: ev-004
  claim: 'Staging draft evidence: pricing model set to open_source_free from official pricing page (source: https://github.com/anomalyco/opencode). anomalyco/opencode LICENSE fetched via GitHub MCP is the MIT License, and plugins load as local or npm packages with no…'
  source_url: https://github.com/anomalyco/opencode
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-14'
- id: "ev-005"
  claim: "Official OpenCode plugin documentation describes adding npm packages or local plugin directories to opencode.json."
  source_url: "https://opencode.ai/docs/plugins/"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
unknowns:
- Individual plugin packages/licenses vary; this record covers the OpenCode plugin format/host integration, not any single plugin.
- Exact latest stable OpenCode plugin API version was not pinned here; check anomalyco/opencode releases/docs at install time.
spec:
  host_product_id: tech:opencode
  extension_format: TypeScript/JavaScript plugin module (npm package or local directory) loaded by OpenCode from opencode.json(c)
  install_method: Add a package name, versioned/scoped package, local path, or file URL to the plugins array in opencode.json(c)
  marketplace_url: null
  permissions_manifest: ["filesystem", "shell_via_tools", "network_plugin_defined"]
  config_keys: ["plugins"]
---

# OpenCode Plugins

## Overview
OpenCode Plugins extend the OpenCode terminal coding agent (host product `tech:opencode`) with custom tools, hooks, event handling, auth providers, and other agent behavior. Per official docs, plugins are JavaScript/TypeScript modules referenced from `opencode.json(c)`: published npm packages (optionally version-pinned or scoped), local directories, relative/absolute paths, or file URLs, each optionally with an options object.

## When to use
- Teams customizing OpenCode with shared tools/hooks distributed as pinned npm packages.
- Local/private plugins kept in a repo directory and referenced by path.

## When to avoid
- Stock OpenCode + MCP servers is enough (no custom plugin code needed).
- Environments that cannot run third-party code with the developer's OS privileges.

## Installation and setup
Declare plugins in opencode.json(c) — OpenCode installs/loads npm packages on startup per docs:

```bash
# opencode.jsonc
{
  "$schema": "https://opencode.ai/config.json",
  "plugins": ["opencode-acme-plugin@1.2.0", "./plugins/local"]
}
```

## Configuration and usage
Restart/reload OpenCode after editing config. Prefer exact version pins (`name@x.y.z`) or audited local directories over floating names, pass plugin options inline as documented, and keep plugin secrets in environment variables.

```text
{ "plugins": [{ "package": "@acme/opencode-plugin", "options": {} }] }
```

## Limitations and trade-offs
- Plugin APIs evolve with OpenCode releases (including the v1/v2 transition); pin host + plugin versions together.
- Each plugin is separate software with its own license/trust level — this record is the format, not an endorsement of any package.

## Security and trust
- Plugins execute arbitrary local code with your OS-user privileges: review source, pin versions, and avoid untrusted packages in sensitive repos.
- Scope any plugin credentials via environment variables; never commit secrets to opencode.json(c).

## Version notes
Recorded as `unversioned` with no `latest_stable`: plugin packages version independently, and no exact OpenCode/plugin API release was pinned here.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Plugins array accepts published/versioned/scoped/local packages in opencode.json(c) | opencode.ai/docs/plugins | 2026-12-11 |
| `ev-002` | OpenCode config docs covering plugins, MCP servers, permissions | opencode.ai/docs | 2026-12-11 |

**Unknowns:** Per-plugin licenses/versions vary; exact current plugin API version not pinned here.
