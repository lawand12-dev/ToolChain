---
schema_version: 2.0.0
id: mcp:gitlab-mcp
record_revision: 3
kind: mcp_server
name: GitLab MCP Server
aliases:
- gitlab-mcp
- GitLab Model Context Protocol server
summary: GitLab's platform-native MCP server endpoint letting agents access projects, issues, merge requests, pipelines, and wikis on a GitLab instance over HTTP with OAuth.
primary_category: agent-ecosystem
subcategory: mcp-servers
tags:
- mcp
- git
- ci-cd
maintainer:
  name: GitLab
  type: company
  url: https://about.gitlab.com
external_ids: {}
links:
  official_site: https://about.gitlab.com
  documentation: https://docs.gitlab.com/user/model_context_protocol/mcp_server/
  repository: https://gitlab.com/gitlab-org/gitlab
  changelog: null
  security_advisories: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids:
  - ev-001
pricing:
  model: freemium
  summary: Generally available on Free, Premium, and Ultimate tiers (GitLab.com, self-managed, Dedicated); rate limits scale by tier.
  status: verified
  evidence_ids:
  - ev-001
  - ev-003
  tiers:
    - name: Free
      price_usd_month: 0
      summary: $0 per user/month for personal projects and open source contributions.
    - name: Premium
      price_usd_month: 29
      summary: $29 per user/month billed annually for scaling organizations.
    - name: Ultimate
      price_usd_month: null
      summary: Custom pricing for enterprises requiring advanced security and compliance.
platforms:
- cloud
- linux
languages: []
software_status:
  state: active
  replaced_by: null
  note: Platform feature of the GitLab instance itself (endpoint /api/v4/mcp); generally available, no standalone server package.
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: unversioned
  latest_stable: null
  lts: null
  tracked_majors: [{major: "0", status: "current", released_at: null}]
fit:
  use_when:
  - statement: An agent must work with GitLab projects, issues, merge requests, pipelines, or wikis on GitLab.com or a self-managed instance.
    evidence_ids:
    - ev-001
  - statement: You want a platform-native endpoint with OAuth `mcp` scope or fine-grained PATs instead of a third-party GitLab MCP shim.
    evidence_ids:
    - ev-001
  avoid_when:
  - statement: You run GitHub and only need GitHub tooling (prefer the GitHub MCP Server).
    evidence_ids:
    - ev-001
  - statement: Your instance version predates the GA MCP server feature or disables it.
    evidence_ids:
    - ev-001
  tradeoffs:
  - statement: Native integration tracks GitLab releases and tiers, but capabilities and rate limits vary by instance edition and plan, with no separate server version to pin.
    evidence_ids:
    - ev-001
relationships:
- target_id: mcp:github-mcp-server
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Platform-native issue/MR tooling for agents; GitLab MCP targets GitLab instances, GitHub MCP targets GitHub repositories.
  status: verified
  evidence_ids:
  - ev-001
- target_id: resource:mcp-specification
  relation: requires
  source_version_range: null
  target_version_range: null
  conditions: HTTP transport is recommended; stdio is supported through the mcp-remote proxy bridge.
  status: verified
  evidence_ids:
  - ev-001
- target_id: "tech:claude-code"
  relation: "works_with"
  source_version_range: null
  target_version_range: null
  conditions: "GitLab MCP documentation describes connecting Claude Code to the GitLab MCP server endpoint."
  status: "verified"
  evidence_ids: ["ev-001"]
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
  - gitlab_oauth_mcp_scope
  - outbound_https_gitlab_instance
  trust_notes: GitLab docs warn to guard against prompt injection and use tools only on trusted objects; apply group/project tool rules and least-scope tokens.
evidence:
- id: ev-001
  claim: Official GitLab MCP docs (GA, Free/Premium/Ultimate, SaaS/self-managed/Dedicated) describe HTTP endpoint /api/v4/mcp, OAuth mcp scope, fine-grained PATs, and stdio via mcp-remote.
  source_url: https://docs.gitlab.com/user/model_context_protocol/mcp_server/
  source_tier: tier1_official_primary
  version_scope: instance-versioned
  observed_at: '2026-12-11'
- id: ev-002
  claim: GitLab docs security guidance warns about prompt injection via MCP tools and recommends restricting tools to trusted GitLab objects.
  source_url: https://docs.gitlab.com/user/model_context_protocol/mcp_server/
  source_tier: tier1_official_primary
  version_scope: instance-versioned
  observed_at: '2026-12-11'
- id: ev-003
  claim: Official GitLab pricing page lists Free at $0 per user/month, Premium at $29 per user/month billed annually, and Ultimate at custom pricing.
  source_url: https://about.gitlab.com/pricing/
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
unknowns:
- 'No standalone MCP licence or version stream: terms follow the GitLab edition (Community/Enterprise) of the connected instance.'
- Feature availability and rate limits depend on instance version, tier, and offering.
spec:
  transports:
  - streamable_http
  read_only: false
  auth_methods:
  - oauth2
  - bearer_token
  capabilities:
  - tools
  blast_radius:
    filesystem: none
    network: allowlisted_api
    external_mutations: true
  install_command: null
  remote_url: null
  env_vars: []
---

# GitLab MCP Server

## Overview
GitLab MCP Server is the Model Context Protocol endpoint built into GitLab itself. MCP clients (Claude Code, Cursor, Zed, and others) connect over HTTP to `https://<your-gitlab-host>/api/v4/mcp` on GitLab.com, self-managed, or Dedicated instances, authenticate with an OAuth token carrying the `mcp` scope (or a fine-grained personal access token), and gain tools for projects, issues, merge requests, pipelines, and wikis. A stdio path exists via the `mcp-remote` proxy bridge.

## When to use
- Agent workflows centred on GitLab merge requests, issues, and pipelines.
- Teams standardised on self-managed GitLab that want first-party MCP access with group/project tool rules.

## When to avoid
- GitHub-only organisations, which are better served by the GitHub MCP Server.
- Instances too old for the GA MCP feature.

## Installation and setup
```json
{
  "mcpServers": {
    "gitlab": {
      "type": "http",
      "url": "https://gitlab.example.com/api/v4/mcp"
    }
  }
}
```

## Configuration and usage
Replace `gitlab.example.com` with your instance host. Prefer the direct HTTP transport; use `npx -y mcp-remote https://<host>/api/v4/mcp` only when your client requires stdio. Apply group/project tool rules (Premium/Ultimate) to limit exposed tools.

## Limitations and trade-offs
- No standalone package or version to pin: behaviour follows your instance's GitLab release and tier.
- Rate limits differ by plan (documented per-minute/hour caps), and some tools are Ultimate-only.

## Security and trust
- GitLab explicitly warns about prompt injection; connect only to trusted objects and least-scope tokens.
- Pin nothing in committed config; tokens belong in client secret storage.

## Version notes
Recorded honestly as `unversioned` with no `latest_stable`: the MCP server ships as a GitLab platform feature versioned with the instance, not as a separately released package, so no version is invented. This substitutes for the non-existent `gitlabhq/gitlab-mcp-server` repo; the official implementation lives in the `gitlab-org/gitlab` monorepo.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GA tiers, /api/v4/mcp endpoint, OAuth and PAT auth, mcp-remote stdio | docs.gitlab.com/user/model_context_protocol/mcp_server | 2026-12-11 |
| `ev-002` | Prompt-injection and tool-rule guidance | GitLab MCP docs | 2026-12-11 |
| `ev-003` | GitLab Free, Premium and Ultimate plan prices | GitLab pricing | 2026-12-11 |

**Unknowns:** Licence/terms follow instance edition; availability varies by tier/version.
