---
schema_version: "2.0.0"
id: "tech:grape"
record_revision: 1
kind: "library"
name: "Grape"
aliases: ["Grape Ruby", "Ruby Grape", "Grape API"]
summary: "Ruby library (Rack) for building REST-like APIs with a DSL for routing, parameter validation, versioning, and content negotiation."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "http-framework", "api-first", "routing", "extensible"]
maintainer: {name: "Grape Contributors", type: "community", url: "https://www.ruby-grape.org"}
external_ids: {github_repo: "ruby-grape/grape"}
links: {official_site: "https://www.ruby-grape.org", documentation: null, repository: "https://github.com/ruby-grape/grape", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Ruby"]
software_status:
  state: "active"
  replaced_by: null
  note: "Grape builds Rack applications and can be mounted alongside Rails or other Rack frameworks; it is not a full-stack framework."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: 4.1.0
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2010-11-13'
    - major: '1'
      status: eol
      released_at: '2017-07-03'
      snapshot_path: "knowledge/versions/tech-grape/1.md"
      migration_url: "https://rubygems.org/api/v1/versions/grape.json"
    - major: '2'
      status: unknown
      released_at: '2023-11-11'
    - major: '3'
      status: unknown
      released_at: '2025-11-15'
    - major: '4'
      status: current
      released_at: '2026-09-07'
fit:
  use_when:
    - {statement: "You build a REST-like Ruby API and want a DSL for routing, declared params, validation, versioning, and content negotiation.", evidence_ids: ["ev-002"]}
    - {statement: "You want a Rack API mounted beside a Rails app or other Rack stack rather than a full framework.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a full-stack Ruby framework with ORM, views, and generators; use Rails or Padrino for the application shell.", evidence_ids: ["ev-002"]}
    - {statement: "You need a non-Ruby API stack and Grape would add a Ruby/Rack runtime to operate.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Grape focuses on the API layer over Rack, leaving persistence, auth, and application structure to the host application.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:ruby", relation: "requires", status: "verified", conditions: "Grape applications are Ruby/Rack applications installed with RubyGems/Bundler.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:ruby-on-rails", relation: "works_with", status: "conditional", conditions: "Grape APIs can be mounted alongside Rails and other Rack frameworks as Rack applications.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:sinatra", relation: "alternative_to", status: "conditional", conditions: "Sinatra is a minimal Ruby web DSL; Grape is the API-focused DSL with declared params and versioning.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "RubyGems"
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Run bundle audit, validate declared params, apply authentication/rate-limiting explicitly, and keep Ruby, Grape, and Rack patched."
evidence:
  - {id: "ev-001", claim: "Grape is distributed under the MIT License in the ruby-grape/grape repository.", source_url: "https://github.com/ruby-grape/grape", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Ruby Grape site presents Grape as a REST-like API framework for Ruby building Rack applications, with routing, parameter validation, versioning, and content negotiation.", source_url: "https://www.ruby-grape.org/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:grape: versions.tracked_majors, versions.latest_stable (source: https://rubygems.org/api/v1/versions/grape.json).'
    source_url: https://rubygems.org/api/v1/versions/grape.json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://rubygems.org/api/v1/versions/grape.json). rubygems versions: major 0 last published 2017-04-12; major 2 first published 2023-11-11; zero publishes since || rubygems…'
    source_url: https://rubygems.org/api/v1/versions/grape.json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable Grape version for a new application was not pinned in this revision; check the official Grape releases and minimum Ruby."
  - "Exact compatible Rack and host-framework (for example Rails) versions for the adopted Grape line were not pinned in this revision."
spec:
  package_ecosystem: "RubyGems"
  package_name: "grape"
  install_command: "gem install grape"
  module_formats: ["gem"]
  runtime_requirements: "Ruby/Rack application (see body)"
  tree_shakeable: null
  typescript_types: null
  zero_dependencies: false
---

# Grape
## Overview
Grape is a Ruby library for building REST-like APIs as Rack applications.
Its DSL covers routing, declared parameters and validation, versioning, and content negotiation, and an API can be mounted alongside Rails or other Rack frameworks.
## When to use
- Ruby APIs needing declared params, validation, versioning, and format negotiation in a focused DSL.
- A Rack API mounted beside an existing Rails or Rack application.
## When to avoid
- Full-stack apps needing ORM, views, and generators; Grape supplies only the API layer.
- Non-Ruby stacks where a Grape/Rack service would be an extra runtime to operate.
## Installation and setup
Install Grape with RubyGems/Bundler:

```bash
gem install grape
```
## Configuration and usage
A minimal Grape JSON endpoint:

```ruby
require 'grape'

class API < Grape::API
  format :json

  get :health do
    { ok: true }
  end
end
```
Mount the API in a Rack stack or run it through your Rack server.
## Limitations and trade-offs
- Persistence, authentication, and application structure belong to the host app.
- Declared-param and versioning conventions must be learned and applied consistently.
- Rack/Rails compatibility is tied to the adopted Grape line.
## Security and trust
- Validate every declared param, authenticate explicitly, and run bundle audit.
- Keep Grape, Rack, Ruby, and the host framework patched together.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).
## Version notes
- Start new applications on the current Grape release line listed on the official site; check its minimum Ruby.
- Exact latest-stable versions are in Unknowns; pin Grape, Rack, and host-framework versions together.
## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Grape is distributed under the MIT License in the ruby-grape/grape repository. | https://github.com/ruby-grape/grape | 2026-12-11 |
| `ev-002` | Official Ruby Grape site presents Grape as a REST-like API framework for Ruby building Rack applications, with routing, parameter validation, versioning, and content negotiation. | https://www.ruby-grape.org/ | 2026-12-11 |

**Unknowns:** Exact latest stable Grape version for a new application was not pinned in this revision; check the official Grape releases and minimum Ruby. Exact compatible Rack and host-framework (for example Rails) versions for the adopted Grape line were not pinned in this revision.
