---
schema_version: "2.0.0"
id: "tech:cowboy"
record_revision: 2
kind: "library"
name: "Cowboy (Erlang)"
aliases: ["Cowboy Erlang", "Cowboy HTTP Server"]
summary: "Small, fast Erlang/OTP HTTP server providing routing and dispatch to Erlang handlers for HTTP applications on the BEAM."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "http-framework", "performance", "runtime", "embedded"]
maintainer: {name: "Nine Nines", type: "community", url: "https://ninenines.eu"}
external_ids: {github_repo: "ninenines/cowboy"}
links: {official_site: "https://ninenines.eu", documentation: "https://ninenines.eu/docs/", repository: "https://github.com/ninenines/cowboy", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "ISC"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "ISC-licensed open-source project (per repository LICENSE)."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Erlang"]
software_status:
  state: "active"
  replaced_by: null
  note: "Cowboy is an Erlang/OTP HTTP server library you embed in a BEAM release; frameworks such as Phoenix reach it via adapters such as Plug.Cowboy."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.22.0"
  lts: null
  tracked_majors:
    - major: '1'
      status: unknown
      released_at: "2014-08-01"
    - major: '2'
      status: current
      released_at: "2017-10-05"
fit:
  use_when:
    - {statement: "You build an Erlang/OTP service needing a small, fast HTTP server with routing/dispatch to Erlang handlers.", evidence_ids: ["ev-002"]}
    - {statement: "You run Plug/Phoenix on the BEAM and choose Cowboy (via its adapter) as the HTTP server layer.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a full web framework with routing DSL, controllers, and generators; Cowboy is the server/dispatch layer underneath.", evidence_ids: ["ev-002"]}
    - {statement: "Your stack is not Erlang/BEAM and a BEAM service would be a separate runtime to operate.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Cowboy gives a lean Erlang-native HTTP server, traded against framework conventions supplied by Phoenix/Plug or your own OTP code.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:erlang", relation: "requires", status: "verified", conditions: "Cowboy is an Erlang/OTP HTTP server used in BEAM applications.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:elixir", relation: "works_with", status: "conditional", conditions: "Elixir Plug/Phoenix applications can serve through Cowboy via the Plug.Cowboy adapter.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:phoenix", relation: "works_with", status: "conditional", conditions: "Phoenix applications on Plug can use Cowboy as their HTTP server via its adapter.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "Hex"
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Keep Cowboy and BEAM dependencies patched, validate handler inputs, bound request/body handling deliberately, and scan dependencies."
evidence:
  - {id: "ev-001", claim: "Cowboy is distributed under the ISC license per the ninenines/cowboy repository LICENSE (permission to use, copy, modify, and distribute for any purpose with or without fee).", source_url: "https://github.com/ninenines/cowboy/blob/master/LICENSE", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Cowboy repository presents Cowboy as a small, fast, modern HTTP server for Erlang/OTP providing routing and dispatch to Erlang handlers.", source_url: "https://github.com/ninenines/cowboy", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 2.22.0 confirmed via Official ninenines/cowboy GitHub tags: highest version tag is 2.22.0 (followed by 2.21.0, 2.20.0...); no release is marked Latest. (accessed 2026-12-12).", "source_url": "https://github.com/ninenines/cowboy/tags", "source_tier": "tier1_official_primary", "version_scope": "2.22.0", "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official ninenines/cowboy GitHub release 2.22.0 confirms latest stable version 2.22.0 (accessed 2026-12-15)."
    source_url: "https://github.com/ninenines/cowboy/releases/tag/2.22.0"
    source_tier: "tier1_official_primary"
    version_scope: "2.22.0"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable Cowboy version was not verified in this revision; check the official Nine Nines Cowboy releases."
  - "Exact Erlang/OTP version floor for the adopted Cowboy line was not pinned in this revision."
spec:
  package_ecosystem: "Hex"
  package_name: "cowboy"
  install_command: "Add {cowboy, \"~> 2.0\"} to rebar.config deps, then rebar3 compile (see body)"
  module_formats: ["beam_bytecode"]
  runtime_requirements: "Erlang/OTP (BEAM)"
  tree_shakeable: null
  typescript_types: null
  zero_dependencies: false
---

# Cowboy (Erlang)
## Overview
Cowboy is a small, fast, modern HTTP server for Erlang/OTP.
It provides routing, selectively dispatching requests to handlers written in Erlang, and is embedded in BEAM applications directly or through adapters such as Plug.Cowboy for Elixir.
## When to use
- Erlang/OTP services needing an embeddable HTTP server with route dispatch to handlers.
- Plug/Phoenix deployments that select Cowboy as the server layer via its adapter.
## When to avoid
- Apps needing a full framework (controllers, templates, generators); use Phoenix or your own OTP structure above Cowboy.
- Non-BEAM stacks where an Erlang service would be an extra runtime to operate.
## Installation and setup
Add Cowboy to an Erlang project's rebar3 dependencies:

```erlang
{deps, [
    {cowboy, "~> 2.0"}
]}.
```
```bash
rebar3 compile
```
## Configuration and usage
Start a clear HTTP listener with compiled dispatch:

```erlang
Dispatch = cowboy_router:compile([
    {'_', [{"/health", hello_handler, []}]}
]),
{ok, _} = cowboy:start_clear(http, #{port => 8080},
    #{env => #{dispatch => Dispatch}}).
```
Your handler module implements the Cowboy handler behaviour for matched routes.
## Limitations and trade-offs
- Cowboy is the server/dispatch layer only; sessions, pipelines, and structure are yours or Phoenix/Plug's.
- Erlang handler programming differs from Elixir Plug/Phoenix conventions.
- Tuning listeners and limits per deployment is an operational choice.
## Security and trust
- Patch Cowboy/OTP promptly, validate handler inputs, and bound body/header handling deliberately.
- Scan Erlang dependencies and restrict listening interfaces as appropriate.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official repository).
## Version notes
- Pin Cowboy with its adapter (for example Plug.Cowboy in Elixir) and OTP version together.
- Exact latest-stable versions are in Unknowns; check official Nine Nines releases before adopting a line.
## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Cowboy is distributed under the ISC license per the ninenines/cowboy repository LICENSE (permission to use, copy, modify, and distribute for any purpose with or without fee). | https://github.com/ninenines/cowboy/blob/master/LICENSE | 2026-12-11 |
| `ev-002` | Cowboy repository presents Cowboy as a small, fast, modern HTTP server for Erlang/OTP providing routing and dispatch to Erlang handlers. | https://github.com/ninenines/cowboy | 2026-12-11 |

**Unknowns:** Exact latest stable Cowboy version was not verified in this revision; check the official Nine Nines Cowboy releases. Exact Erlang/OTP version floor for the adopted Cowboy line was not pinned in this revision.
