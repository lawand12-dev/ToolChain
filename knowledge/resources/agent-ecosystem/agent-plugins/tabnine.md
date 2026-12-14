---
schema_version: "2.0.0"
id: plugin:tabnine
record_revision: 1
kind: plugin_extension
name: Tabnine
aliases: []
summary: "AI coding assistant extension for VS Code and other IDEs providing autocomplete, chat, and code generation with hosted or private deployment options."
primary_category: agent-ecosystem
subcategory: agent-plugins
tags: [vscode, editor, coding-agent, agent-plugin, extensible]
maintainer:
  name: Tabnine
  type: company
  url: https://www.tabnine.com
external_ids: {}
links:
  official_site: https://www.tabnine.com
  documentation: https://docs.tabnine.com
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: "enterprise"
  summary: "Official pricing URL redirects to a Tricentis contact-us page; no public Tabnine plan prices were shown in the scraped highlights."
  status: verified
platforms: [linux, macos, windows]
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Commercial Tabnine IDE extensions hosted primarily in VS Code for this record; exact plan pricing and latest extension version were not pinned here."
verification:
  status: partially_verified
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: unversioned
  latest_stable: null
  lts: null
  tracked_majors: []
fit:
  use_when:
  - statement: Your team wants AI autocomplete and chat inside VS Code from a commercial vendor with managed deployment options.
    evidence_ids: ["ev-002"]
  - statement: You need enterprise controls over where code context is processed instead of a purely consumer assistant.
    evidence_ids: ["ev-002"]
  avoid_when:
  - statement: You require an open-source, self-configurable assistant you can audit and fork end to end.
    evidence_ids: ["ev-002"]
  - statement: Your workflow is a terminal-first autonomous agent rather than IDE autocomplete and chat.
    evidence_ids: ["ev-002"]
  tradeoffs:
  - statement: Vendor-managed IDE assistant with enterprise deployment paths, at the cost of proprietary extensions and per-seat licensing not pinned here.
    evidence_ids: ["ev-002"]
relationships:
- target_id: tech:vscode
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: Tabnine ships VS Code extensions for autocomplete and chat; this record pins the VS Code host.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: plugin:continue
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both are editor coding assistants; Tabnine is a proprietary vendor extension, Continue is open-source with YAML model configuration across IDEs.
  status: conditional
  evidence_ids: ["ev-002"]
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: [filesystem_read, outbound_network, tabnine_account]
  trust_notes: "Autocomplete sends surrounding code context to the configured Tabnine service; choose deployment models that match your code-confidentiality rules, and disable in repositories that must stay local."
evidence:
- id: ev-001
  claim: Official Tabnine site presents Tabnine as an AI coding assistant for IDEs including VS Code.
  source_url: https://www.tabnine.com
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Tabnine documentation describes IDE extensions providing autocomplete and chat, with account and deployment configuration.
  source_url: https://docs.tabnine.com
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-003
  claim: "Official pricing page states: Official pricing URL redirects to a Tricentis contact-us page; no public Tabnine plan prices were shown in the scraped highlights. (accessed 2026-12-12)."
  source_url: https://www.tabnine.com/pricing
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
unknowns:
- Exact latest stable version was not pinned during this verification; check the official extension listing or documentation.
- Additional plan, pricing, and limit details were not pinned here.
spec:
  host_product_id: tech:vscode
  extension_format: VS Code extension for AI autocomplete and chat (vendor builds also target other IDEs)
  install_method: Install from the VS Code Marketplace and sign in to a Tabnine account
  marketplace_url: null
  permissions_manifest: [filesystem_read, outbound_network]
  config_keys: [tabnineAccount, deploymentModel]
---

# Tabnine

## Overview
Tabnine is a commercial AI coding assistant shipped as IDE extensions, including for VS Code. It provides inline autocomplete and chat-based code assistance, with account-based deployment options aimed at teams that need vendor support and enterprise controls over code context.

This record pins the Tabnine VS Code extension (`host_product_id: tech:vscode`). Open-source configurable assistants such as Continue and Roo Code are separate choices with different licensing and deployment.

## When to use
- Your team wants AI autocomplete and chat inside VS Code from a commercial vendor with managed deployment options.
- You need enterprise controls over where code context is processed instead of a purely consumer assistant.

## When to avoid
- You require an open-source, self-configurable assistant you can audit and fork end to end.
- Your workflow is a terminal-first autonomous agent rather than IDE autocomplete and chat.

## Installation and setup
Install the Tabnine extension from the VS Code Marketplace, then sign in and configure it per the official docs:

```bash
# install Tabnine from the VS Code Marketplace, then sign in per official Tabnine docs
```

## Configuration and usage
Choose the deployment model your organisation allows, sign in with a scoped account, and disable the extension in repositories whose code must never leave the machine:

```text
tabnineAccount is configured in the editor, never committed to the repository
```

## Limitations and trade-offs
- Proprietary vendor extension: pricing, plan limits, and model routing were not pinned here.
- Primary value is autocomplete and chat; teams needing autonomous multi-step agents should look at agent-mode extensions.

## Security and trust
- Autocomplete sends surrounding code context to the configured Tabnine service; choose deployment models that match your code-confidentiality rules, and disable in repositories that must stay local.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official extension listing or documentation before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Tabnine site presents Tabnine as an AI coding assistant for | Official primary source | 2026-12-11 |
| `ev-002` | Official Tabnine documentation describes IDE extensions providing aut | Official primary source | 2026-12-11 |

**Unknowns:** Exact latest stable version was not pinned during this verification; check the official extension listing or documentation.
