---
schema_version: "2.0.0"
id: "tech:bandit-server"
record_revision: 1
kind: "library"
name: "Bandit (Elixir web server)"
aliases: ["Bandit Elixir", "Bandit HTTP Server"]
summary: "Pure Elixir HTTP server for Plug and WebSock apps, serving HTTP/1.x, HTTP/2, and WebSockets over HTTP/HTTPS as the Phoenix default since 1.7.11."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "http-framework", "embedded", "performance", "runtime"]
maintainer: {name: "Bandit Contributors", type: "community", url: "https://github.com/mtrudel/bandit"}
external_ids: {github_repo: "mtrudel/bandit"}
links: {official_site: null, documentation: "https://hexdocs.pm/bandit/", repository: "https://github.com/mtrudel/bandit", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project (per repository LICENSE)."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Elixir"]
software_status:
  state: "active"
  replaced_by: null
  note: "Bandit is a BEAM HTTP server library for Plug/WebSock apps; it is distinct from tech:bandit, the PyCQA Python security linter."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.16.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2020-11-05"
    - major: '1'
      status: current
      released_at: "2023-10-19"
fit:
  use_when:
    - {statement: "You run a Phoenix or Plug application and want the default Phoenix HTTP server with HTTP/1.x, HTTP/2, and WebSocket support.", evidence_ids: ["ev-002"]}
    - {statement: "You want a pure-Elixir server as a drop-in replacement for Cowboy in Plug/Phoenix deployments.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a full web framework with routing and controllers; use Phoenix (which includes Plug) on top of a server such as Bandit.", evidence_ids: ["ev-002"]}
    - {statement: "Your stack is Python — tech:bandit there is an unrelated security linter, not this Elixir server.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Bandit modernises the Plug server layer in pure Elixir, but routing and application structure still come from Phoenix or your Plug pipeline.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:elixir", relation: "requires", status: "verified", conditions: "Bandit is a pure Elixir/Hex library for Mix projects on the Erlang VM.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:plug", relation: "works_with", status: "conditional", conditions: "Bandit serves Plug applications and offers complete Plug/WebSock API support.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:phoenix", relation: "works_with", status: "conditional", conditions: "Bandit is the default HTTP server for Phoenix since framework release 1.7.11.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "Hex"
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Run mix audit/deps scanning, terminate TLS deliberately, validate request handling in Plug, and keep Bandit, Plug/Phoenix, and Elixir patched."
evidence:
  - {id: "ev-001", claim: "Bandit (mtrudel/bandit) is distributed under the MIT License per its repository LICENSE file (Copyright 2020 Mat Trudel).", source_url: "https://github.com/mtrudel/bandit/blob/main/LICENSE", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Bandit README presents Bandit as a pure Elixir HTTP server for Plug and WebSock apps, serving HTTP/1.x, HTTP/2, and WebSockets and default in Phoenix since 1.7.11.", source_url: "https://github.com/mtrudel/bandit", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 1.16.0 confirmed via Hex package registry bandit: newest release 1.16.0 (official Elixir package registry for mtrudel/bandit). (accessed 2026-12-12).", "source_url": "https://hex.pm/packages/bandit", "source_tier": "tier1_official_primary", "version_scope": "1.16.0", "observed_at": "2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:bandit-server: versions.tracked_majors (source: https://hex.pm/api/packages/bandit).'
    source_url: https://hex.pm/api/packages/bandit
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "This record (tech:bandit-server) is distinct from tech:bandit, the PyCQA Python security linter; no relationship between them is asserted."
  - "Exact latest stable Bandit version was not verified in this revision; check Hex/GitHub releases."
  - "Exact recommended Plug/Phoenix and Thousand Island pairing for the adopted Bandit release was not pinned in this revision."
spec:
  package_ecosystem: "Hex"
  package_name: "bandit"
  install_command: "Add {:bandit, \"~> 1.0\"} to mix.exs deps, then mix deps.get (see body)"
  module_formats: ["beam_bytecode"]
  runtime_requirements: "Elixir/Erlang VM via Mix"
  tree_shakeable: null
  typescript_types: null
  zero_dependencies: false
---

# Bandit (Elixir web server)
## Overview
Bandit is a pure Elixir HTTP server for Plug and WebSock applications, built on Thousand Island.
It serves HTTP/1.x, HTTP/2, and WebSocket clients over HTTP and HTTPS, and has been the default HTTP server for Phoenix since release 1.7.11.
This record is distinct from tech:bandit, the PyCQA Python security linter.
## When to use
- Phoenix applications, which select Bandit as their HTTP server by default.
- Plug/WebSock services wanting HTTP/2 and WebSockets from a pure-Elixir server.
## When to avoid
- Apps needing Phoenix routing, controllers, and generators; Bandit is only the server layer.
- Python stacks: tech:bandit there is a security linter, not this BEAM server.
## Installation and setup
Add Bandit to your Mix project's dependencies and fetch it:

```elixir
defp deps do
  [{:bandit, "~> 1.0"}]
end
```
```bash
mix deps.get
```
## Configuration and usage
Start Bandit behind a Plug under supervision:

```elixir
children = [
  {Bandit, plug: MyApp.Router, port: 4000}
]

Supervisor.start_link(children, strategy: :one_for_one)
```
Phoenix projects configure the server in endpoint/application config instead.
## Limitations and trade-offs
- Bandit provides HTTP serving only; routing and persistence come from Phoenix/Plug and your app.
- Behaviour differences from Cowboy can surface in edge cases despite drop-in intent.
- TLS termination and operational tuning are deployment choices to configure explicitly.
## Security and trust
- Scan dependencies (mix audit), validate parsed inputs in Plug, and set secure cookie flags.
- Terminate TLS deliberately and patch Bandit, Thousand Island, and Elixir promptly.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official repository).
## Version notes
- Phoenix releases pin compatible Bandit versions; follow Phoenix guidance for framework apps.
- Exact latest-stable versions are in Unknowns; pin Bandit, Plug/Phoenix, and Elixir versions together.
## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Bandit (mtrudel/bandit) is distributed under the MIT License per its repository LICENSE file (Copyright 2020 Mat Trudel). | https://github.com/mtrudel/bandit/blob/main/LICENSE | 2026-12-11 |
| `ev-002` | Bandit README presents Bandit as a pure Elixir HTTP server for Plug and WebSock apps, serving HTTP/1.x, HTTP/2, and WebSockets and default in Phoenix since 1.7.11. | https://github.com/mtrudel/bandit | 2026-12-11 |

**Unknowns:** This record (tech:bandit-server) is distinct from tech:bandit, the PyCQA Python security linter; no relationship between them is asserted. Exact latest stable Bandit version was not verified in this revision; check Hex/GitHub releases. Exact recommended Plug/Phoenix and Thousand Island pairing for the adopted Bandit release was not pinned in this revision.
