---
schema_version: "2.0.0"
id: "tech:phoenix"
record_revision: 2
kind: "framework"
name: "Phoenix"
aliases: ["Phoenix Framework"]
summary: "Productive Elixir web framework built on the BEAM providing routing, Ecto persistence, realtime channels, and LiveView server-rendered interfaces."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "http-framework", "fullstack", "ssr", "routing"]
maintainer: {name: "Phoenix Contributors", type: "community", url: "https://www.phoenixframework.org"}
external_ids: {context7_id: "/phoenixframework/phoenix", github_repo: "phoenixframework/phoenix"}
links:
  official_site: "https://www.phoenixframework.org"
  documentation: "https://hexdocs.pm/phoenix/overview.html"
  repository: "https://github.com/phoenixframework/phoenix"
  changelog: "https://github.com/phoenixframework/phoenix/blob/main/CHANGELOG.md"
  security_advisories: "https://github.com/phoenixframework/phoenix/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source Elixir web framework."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Elixir"]
software_status:
  state: "active"
  note: "Phoenix 1.8 documentation was current in official HexDocs at verification time; exact patch not recorded here."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.8.18"
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2015-06-29"
    - major: '1'
      status: current
      released_at: "2015-08-28"
fit:
  use_when:
    - {statement: "You are building Elixir web applications that need concurrent connections, PubSub, Channels, or LiveView interactivity on the BEAM.", evidence_ids: ["ev-002"]}
    - {statement: "You want Ecto schemas/migrations, authentication generators, and a conventional full-stack project structure from `mix phx.new`.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your team does not use Elixir/Erlang and would be adopting the BEAM runtime solely for a conventional CRUD API.", evidence_ids: ["ev-002"]}
    - {statement: "You need a minimal Go, Python, or TypeScript API and do not need realtime or LiveView features.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Phoenix and LiveView reduce client JavaScript for interactive pages, but frontend and backend concerns become tightly coupled in Elixir templates.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:postgresql", relation: "works_with", conditions: "Phoenix generators configure Ecto with PostgreSQL by default for application data.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:redis", relation: "works_with", conditions: "Phoenix PubSub and presence can be backed by Redis in distributed deployments.", status: "conditional", evidence_ids: ["ev-002"]}
  - target_id: "tech:elixir"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Phoenix is written in Elixir and requires the Elixir toolchain to build an app."
    status: "verified"
    evidence_ids: ["ev-002", "ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "Hex"
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Set a strong secret key base, enable endpoint checks, and apply Phoenix/Elixir security updates; never expose the dev endpoint in production."
evidence:
  - id: "ev-001"
    claim: "Phoenix is distributed under the MIT License in the phoenixframework/phoenix repository."
    source_url: "https://github.com/phoenixframework/phoenix"
    source_tier: "tier1_official_primary"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Phoenix installation docs state Phoenix is written in Elixir and require the Elixir toolchain to build an app."
    source_url: "https://phoenix.hexdocs.pm/installation.html"
    source_tier: "tier1_official_primary"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official phoenixframework/phoenix release v1.8.18 confirms latest stable version 1.8.18."
    source_url: "https://github.com/phoenixframework/phoenix/releases/tag/v1.8.18"
    source_tier: "tier1_official_primary"
    version_scope: "1.8.18"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official phoenixframework/phoenix releases page publishes the Phoenix release history used for tracked majors."
    source_url: "https://github.com/phoenixframework/phoenix/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Elixir site describes Elixir as a functional programming language."
    source_url: "https://elixir-lang.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns: []
spec:
  domain: "http_web_backend"
  primary_languages: ["Elixir"]
  rendering_or_execution_model: "BEAM/OTP request-response with optional LiveView server-rendered UI"
  install_command: "mix phx.new my_app"
  routing_model: "router_pipeline_macros"
  deployment_targets: ["docker", "kubernetes", "fly_io", "bare_metal_beam"]
  built_in_capabilities: ["ecto_persistence", "liveview", "pubsub_channels", "presence", "auth_generators"]
  starter_cli: "mix phx.new"
---

# Phoenix

## Overview
Phoenix is a productive Elixir web framework running on the BEAM. It provides routing pipelines, controllers, Ecto database access, PubSub channels, presence, and LiveView for server-rendered interactive pages without a separate single-page frontend.

## When to use
- Realtime apps, dashboards, and collaborative tools that benefit from BEAM concurrency and LiveView.
- Elixir teams wanting generated CRUD, auth, and migrations in one conventional framework.

## When to avoid
- Non-Elixir teams building a standard CRUD API that a framework in their existing language covers.
- Static marketing sites that need no server process.

## Installation and setup
Install Erlang/Elixir and Phoenix tooling, then generate an app:

```bash
mix local.hex --force
mix archive.install hex phx_new
mix phx.new my_app
cd my_app && mix phx.server
```

## Configuration and usage
Add a route inside a scope in `lib/my_app_web/router.ex`:

```elixir
scope "/", MyAppWeb do
  pipe_through :browser
  get "/", PageController, :home
end
```

## Limitations and trade-offs
- Requires the Erlang/Elixir toolchain and BEAM operational knowledge in production.
- LiveView couples some UI state to the server connection, which shapes frontend architecture choices.

## Security and trust
- Generate secrets with `mix phx.gen.secret` style tooling, keep them in runtime config, and enable HTTPS in production.
- Patch Phoenix, Elixir, and Erlang/OTP security issues and audit user-upload handling.

## Version notes
- Official HexDocs showed the Phoenix 1.8 line at verification time; confirm the exact patch before pinning.
- LiveView ships with Phoenix templates; review its upgrade guides when moving between Phoenix majors.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MIT license | https://github.com/phoenixframework/phoenix | 2026-12-11 |
| `ev-002` | Official Phoenix installation docs | https://phoenix.hexdocs.pm/installation.html | 2026-12-11 |

**Unknowns:** Exact latest Phoenix patch version was not verified in this revision; check HexDocs for the current release.
