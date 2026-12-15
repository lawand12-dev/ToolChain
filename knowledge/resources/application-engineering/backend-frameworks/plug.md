---
schema_version: "2.0.0"
id: "tech:plug"
record_revision: 2
kind: "library"
name: "Plug (Elixir)"
aliases: ["Elixir Plug", "Plug"]
summary: "Elixir library specifying a web-server adapter and connection interface (Plug.Conn) with composable plugs for HTTP handling in Phoenix and custom apps."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "http-framework", "embedded"]
maintainer: {name: "Plug Contributors", type: "community", url: "https://github.com/elixir-plug/plug"}
external_ids: {context7_id: "/elixir-plug/plug", github_repo: "elixir-plug/plug"}
links: {official_site: null, documentation: "https://hexdocs.pm/plug/", repository: "https://github.com/elixir-plug/plug", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Elixir"]
software_status:
  state: "active"
  replaced_by: null
  note: "Plug is a specification/library: a web server adapter maps it to servers such as Bandit or Cowboy in Phoenix or custom deployments."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: 1.20.6
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2014-04-23"
    - major: '1'
      status: current
      released_at: "2015-08-15"
fit:
  use_when:
    - {statement: "You build Elixir HTTP handling with Phoenix or a custom Plug pipeline and need the standard Plug.Conn interface and adapters.", evidence_ids: ["ev-002"]}
    - {statement: "You want composable plugs (parsing, sessions, logging) as small functions transforming a connection struct.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a full web framework with routing, controllers, views, and generators; use Phoenix on top of Plug instead.", evidence_ids: ["ev-002"]}
    - {statement: "Your stack is not Elixir/Erlang and a BEAM service would be a separate runtime to operate.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Plug standardises HTTP handling across servers, but routing and application structure are supplied by Phoenix or your own pipeline.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:elixir", relation: "requires", status: "verified", conditions: "Plug is an Elixir/Hex library used in Mix projects on the Erlang VM.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:phoenix", relation: "works_with", status: "conditional", conditions: "Phoenix applications are built on Plug; Phoenix adds routing, controllers, channels, and generators above it.", evidence_ids: ["ev-002"]}
  - target_id: "tech:cowboy"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Plug can serve applications through the Cowboy HTTP server adapter."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-004"]
security:
  execution_model: "local_code"
  osv_ecosystem: "Hex"
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Run mix audit/deps scanning, validate request parsing plugs, set secure cookie/session flags, and keep Plug, adapter, and Elixir patched."
evidence:
  - {id: "ev-001", claim: "Plug is distributed under the Apache-2.0 License in the elixir-plug/plug repository on GitHub.", source_url: "https://github.com/elixir-plug/plug", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Plug documentation on HexDocs covers Plug.Conn, adapters, parsers, sessions, and writing custom plugs.", source_url: "https://hexdocs.pm/plug/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official elixir-plug/plug release v1.20.6 confirms latest stable version 1.20.6."
    source_url: "https://github.com/elixir-plug/plug/releases/tag/v1.20.6"
    source_tier: "tier1_official_primary"
    version_scope: "1.20.6"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official Nine Nines site describes Cowboy as a small, fast, modern HTTP server for Erlang."
    source_url: "https://ninenines.eu/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable Plug version was not verified in this revision; check the official Plug releases on Hex/GitHub."
  - "Exact recommended web-server adapter pairing (Bandit/Cowboy) for the adopted Plug release was not pinned in this revision."
spec:
  package_ecosystem: "Hex"
  package_name: "plug"
  install_command: "Add {:plug, \"~> 1.0\"} to mix.exs deps, then mix deps.get (see body)"
  module_formats: ["beam_bytecode"]
  runtime_requirements: "Elixir/Erlang VM via Mix"
  tree_shakeable: null
  typescript_types: null
  zero_dependencies: false
---

# Plug (Elixir)
## Overview
Plug is the Elixir library that specifies how web servers and frameworks handle HTTP connections.
A plug is a module with `init/1` and `call/2` functions transforming a `Plug.Conn` struct, composed into pipelines.
Phoenix is built on Plug, and adapters connect Plug to servers such as Bandit or Cowboy.
## When to use
- Phoenix applications, which already include Plug as their HTTP foundation.
- Custom Elixir services needing a small Plug pipeline without a full framework.
## When to avoid
- Apps needing Phoenix controllers, routing, LiveView, and generators; use Phoenix directly.
- Non-Elixir stacks where a BEAM service would be an extra runtime to operate.
## Installation and setup
Add Plug to your Mix project's dependencies and fetch it:

```elixir
defp deps do
  [{:plug_cowboy, "~> 2.0"}]
end
```
```bash
mix deps.get
```
(Phoenix projects depend on Plug transitively; add `plug` directly only for custom pipelines.)
## Configuration and usage
A minimal plug module answering JSON:

```elixir
defmodule MyApp.HealthPlug do
  import Plug.Conn

  def init(opts), do: opts

  def call(conn, _opts) do
    conn
    |> put_resp_content_type("application/json")
    |> send_resp(200, ~s({"ok":true}))
  end
end
```
Compose plugs in a pipeline module and run them through your chosen adapter.
## Limitations and trade-offs
- Plug alone provides connection handling, not routing, controllers, or persistence.
- Adapter choice (Bandit/Cowboy) affects server behaviour and operational tuning.
- Request parsers and sessions are privileged input surface needing careful config.
## Security and trust
- Scan dependencies (mix audit), validate parsed params, and set secure cookie flags.
- Configure parsers, sessions, and adapters deliberately; patch Plug and Elixir promptly.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).
## Version notes
- Phoenix releases pin compatible Plug versions; follow Phoenix upgrade guidance for framework apps.
- Exact latest-stable versions are in Unknowns; pin Plug, adapter, and Phoenix versions together.
## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Plug is distributed under the Apache-2.0 License in the elixir-plug/plug repository on GitHub. | https://github.com/elixir-plug/plug | 2026-12-11 |
| `ev-002` | Official Plug documentation on HexDocs covers Plug.Conn, adapters, parsers, sessions, and writing custom plugs. | https://hexdocs.pm/plug/ | 2026-12-11 |

**Unknowns:** Exact latest stable Plug version was not verified in this revision; check the official Plug releases on Hex/GitHub. Exact recommended web-server adapter pairing (Bandit/Cowboy) for the adopted Plug release was not pinned in this revision.
