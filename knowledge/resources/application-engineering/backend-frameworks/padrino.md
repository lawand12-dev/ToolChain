---
schema_version: 2.0.0
id: tech:padrino
record_revision: 3
kind: framework
name: Padrino
aliases:
  - Padrino Ruby
  - Padrino Framework
summary: Full-stack Ruby web framework built on Sinatra and Rack, adding modular structure, named routes, helpers, mailers, and generators to Sinatra apps.
primary_category: application-engineering
subcategory: backend-frameworks
tags:
  - open-source
  - http-framework
  - routing
  - api-first
  - extensible
maintainer:
  name: Padrino Contributors
  type: community
  url: https://padrinorb.com
external_ids:
  github_repo: padrino/padrino-framework
links:
  official_site: https://padrinorb.com
  documentation: https://padrinorb.com/guides/
  repository: https://github.com/padrino/padrino-framework
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: MIT
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: open_source_free
  summary: MIT-licensed open-source project.
  status: verified
  evidence_ids:
    - ev-001
platforms:
  - linux
  - macos
  - windows
  - cloud
languages:
  - Ruby
software_status:
  state: active
  replaced_by: null
  note: Padrino is built on Sinatra/Rack; a Rack server is configured alongside it for production.
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: 0.19.0
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: null
fit:
  use_when:
    - statement: You need more structure than Sinatra — named routes, controllers, helpers, mailers, and generators — without moving to Rails.
      evidence_ids:
        - ev-002
    - statement: You build a modular Ruby web app or API on Rack and want Padrino components à la carte.
      evidence_ids:
        - ev-002
  avoid_when:
    - statement: You need Rails end-to-end conventions, ActiveRecord, views, jobs, and its large ecosystem by default.
      evidence_ids:
        - ev-002
    - statement: Your stack is not Ruby and a Ruby service would be an extra runtime to operate.
      evidence_ids:
        - ev-002
  tradeoffs:
    - statement: Padrino grows Sinatra into a structured framework, but persistence, asset, and job conventions remain choices the team assembles.
      evidence_ids:
        - ev-002
relationships:
  - target_id: tech:ruby
    relation: requires
    status: verified
    conditions: Padrino applications are Ruby applications installed with RubyGems/Bundler.
    evidence_ids:
      - ev-002
  - target_id: tech:sinatra
    relation: works_with
    status: conditional
    conditions: Padrino is built upon the Sinatra web library and adds framework structure on top of it.
    evidence_ids:
      - ev-002
  - target_id: tech:ruby-on-rails
    relation: alternative_to
    status: conditional
    conditions: Rails is the full-stack Ruby alternative; Padrino is the lighter Sinatra-based structure.
    evidence_ids:
      - ev-002
security:
  execution_model: local_code
  osv_ecosystem: RubyGems
  openssf_scorecard: null
  permissions_required:
    - network_socket
  trust_notes: Run bundle audit, validate inputs in controllers/helpers, set secure session/cookie options, and keep Ruby, Padrino, Sinatra, and the Rack server patched.
evidence:
  - id: ev-001
    claim: Padrino is distributed under the MIT License in the padrino/padrino-framework LICENSE file and on the official Padrino site.
    source_url: https://github.com/padrino/padrino-framework/blob/master/LICENSE
    source_tier: tier1_official_primary
    version_scope: current
    observed_at: '2026-12-11'
  - id: ev-002
    claim: Official Padrino site presents Padrino as a Ruby web framework built upon Sinatra, with named routes, filters, helpers, and mailers.
    source_url: https://padrinorb.com/
    source_tier: tier1_official_primary
    version_scope: current
    observed_at: '2026-12-11'
  - id: ev-003
    claim: 'Latest stable version 0.19.0 confirmed via RubyGems API gem record: padrino version 0.19.0. (accessed 2026-12-12).'
    source_url: https://rubygems.org/api/v1/gems/padrino.json
    source_tier: tier2_registry_advisory
    version_scope: 0.19.0
    observed_at: '2026-12-12'
unknowns:
  - Exact latest stable Padrino version was not verified in this revision; check the official Padrino releases.
  - Exact recommended Rack server pairing for the adopted Padrino release was not pinned in this revision.
spec:
  domain: http_api_small_apps
  primary_languages:
    - Ruby
  rendering_or_execution_model: Rack request-response on Sinatra with Padrino controllers, helpers, and components
  install_command: gem install padrino
  routing_model: named_routes_and_controllers
  deployment_targets:
    - rackup
    - docker
    - cloud
  built_in_capabilities:
    - routing
    - controllers
    - helpers
    - mailer
    - generators
    - admin
  starter_cli: padrino-gen project (see body)
---

# Padrino
## Overview
Padrino is a full-stack Ruby web framework built on Sinatra.
It keeps Sinatra's simplicity while adding structure — applications, controllers, named routes, helpers, a mailer, and generators — and lets you use only the parts you need.
## When to use
- Ruby apps that outgrow a few Sinatra route blocks but do not need all of Rails.
- Modular Rack services assembled from Padrino components such as helpers or mailer.
## When to avoid
- Products needing Rails ORM, views, generators, jobs, and ecosystem conventions by default.
- Non-Ruby stacks where adding a Ruby service is extra operational surface.
## Installation and setup
Install Padrino with RubyGems/Bundler and generate a project:

```bash
gem install padrino
padrino-gen project sample -e erb
cd sample && bundle install
```
## Configuration and usage
A minimal Padrino JSON controller endpoint:

```ruby
# app/controllers/health.rb
App.controllers :health do
  get :index, provides: [:json] do
    { ok: true }.to_json
  end
end
```
Run the generated Rack app through its configured server for production.
## Limitations and trade-offs
- Persistence, assets, background jobs, and conventions are application choices.
- Ecosystem and hiring pool are smaller than Rails.
- Sinatra/Rack and server gems are separate dependencies to pin and patch.
## Security and trust
- Run bundle audit, validate inputs, and configure secure sessions/cookies explicitly.
- Never enable development error pages in production; serve over HTTPS.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).
## Version notes
- Padrino tracks Sinatra/Rack lines; check the adopted release for Ruby and Sinatra requirements.
- Exact latest-stable versions are in Unknowns; pin Padrino, Sinatra, Rack, and server versions together.
## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Padrino is distributed under the MIT License in the padrino/padrino-framework LICENSE file and on the official Padrino site. | https://github.com/padrino/padrino-framework/blob/master/LICENSE | 2026-12-11 |
| `ev-002` | Official Padrino site presents Padrino as a Ruby web framework built upon Sinatra, with named routes, filters, helpers, and mailers. | https://padrinorb.com/ | 2026-12-11 |

**Unknowns:** Exact latest stable Padrino version was not verified in this revision; check the official Padrino releases. Exact recommended Rack server pairing for the adopted Padrino release was not pinned in this revision.
