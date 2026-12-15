---
schema_version: "2.0.0"
id: "tech:hanami"
record_revision: 2
kind: "framework"
name: "Hanami"
aliases: ["Hanami Ruby Framework", "Hanami 2"]
summary: "Ruby web framework providing lightweight actions, routing, and slices for building web applications and APIs without a monolithic stack."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "http-framework", "routing", "api-first"]
maintainer: {name: "Hanami Contributors", type: "community", url: "https://hanamirb.com"}
external_ids: {github_repo: "hanami/hanami"}
links: {official_site: "https://hanamirb.com", documentation: "https://guides.hanamirb.org/learn/hanami/v3.0/getting-started", repository: "https://github.com/hanami/hanami", changelog: null, pricing: null, security_advisories: null}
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
  note: "Hanami 2 organises apps into slices with actions as the request units; persistence is provided by separate Hanami/ROM layers."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.0.3"
  lts: null
  tracked_majors:
    - major: '3'
      status: current
      released_at: "2026-07-01"
fit:
  use_when:
    - {statement: "You need a lightweight Ruby web framework with explicit actions, routing, and slices rather than a monolithic Rails app.", evidence_ids: ["ev-002"]}
    - {statement: "You want a modular Ruby application where persistence and layers are composed deliberately via Hanami/ROM components.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You want Rails conventions with ActiveRecord, ActionView, generators, and the full Rails ecosystem assumed by default.", evidence_ids: ["ev-002"]}
    - {statement: "Your stack is Node.js/TypeScript, Python, or Java and a separate Ruby runtime would be extra operational surface.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Hanami keeps Ruby apps modular and explicit, traded against a smaller ecosystem and more assembly than Rails.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:ruby", relation: "requires", status: "verified", conditions: "Hanami applications are Ruby applications installed with RubyGems/Bundler.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:ruby-on-rails", relation: "alternative_to", status: "conditional", conditions: "Rails is monolithic and convention-heavy; Hanami is a lightweight modular slice/action framework.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:sinatra", relation: "alternative_to", status: "conditional", conditions: "Hanami and Sinatra are Ruby web frameworks, with Hanami targeting full slice-based applications and Sinatra targeting minimal apps.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "RubyGems"
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Run bundle audit, validate inputs in actions, set secure cookie/session options, and keep Ruby, Hanami, and the Rack server patched."
evidence:
  - {id: "ev-001", claim: "Hanami is distributed under the MIT License in the hanami/hanami repository on GitHub.", source_url: "https://github.com/hanami/hanami", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official Hanami site and documentation present Hanami actions, routing, slices, and application structure for Ruby web apps.", source_url: "https://hanamirb.com/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"Official hanami/hanami release v3.0.3 confirms latest stable version 3.0.3.","source_url":"https://github.com/hanami/hanami/releases/tag/v3.0.3","source_tier":"tier1_official_primary","version_scope":"3.0.3","observed_at":"2026-12-15"}
  - id: ev-004
    claim: 'Official hanami/hanami releases page publishes the 3.x release history used for tracked majors.'
    source_url: https://github.com/hanami/hanami/releases
    source_tier: tier1_official_primary
    version_scope: 3.x
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable Hanami version was not verified in this revision; check the official Hanami releases."
  - "Exact ROM/persistence component versions recommended with the adopted Hanami release were not pinned in this revision."
spec:
  domain: "http_api_web_apps"
  primary_languages: ["Ruby"]
  rendering_or_execution_model: "Rack request-response with action objects per endpoint, slice routing, and separable persistence layers"
  install_command: "gem install hanami"
  routing_model: "routes_to_actions_in_slices"
  deployment_targets: ["rackup", "puma", "docker", "cloud"]
  built_in_capabilities: ["actions", "routing", "slices", "middleware", "templates_option"]
  starter_cli: "hanami new"
---

# Hanami
## Overview
Hanami is a Ruby web framework for building web applications and APIs.
Hanami 2 centres on explicit action objects per endpoint, route definitions, and slices that partition an application into independent parts.
Persistence and other layers are composed through separate Hanami components rather than one monolithic stack.
## When to use
- Ruby apps and APIs wanting explicit actions and slices over monolithic conventions.
- Modular applications assembled deliberately with Hanami/ROM persistence layers.
## When to avoid
- Products assuming Rails ActiveRecord, generators, and ecosystem conventions by default.
- Non-Ruby stacks where adding a Ruby service is extra operational surface.
## Installation and setup
Install the Hanami gem and scaffold a new application:

```bash
gem install hanami
hanami new my_app
cd my_app
bundle install
```
## Configuration and usage
A minimal Hanami action returning JSON:

```ruby
# app/actions/health.rb
module MyApp
  module Actions
    class Health < Hanami::Action
      def handle(request, response)
        response.headers['content-type'] = 'application/json'
        response.body = '{"ok":true}'
      end
    end
  end
end
```

Map `/health` to this action in your slice routes.
## Limitations and trade-offs
- Ecosystem and gem compatibility are smaller than Rails; verify gems before adopting.
- Slice/action structure and persistence layers must be learned and kept consistent.
- Less generator magic means more upfront application assembly.
## Security and trust
- Run bundle audit, validate inputs in actions, and set secure cookie/session options.
- Never expose development error handling in production; serve over HTTPS.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).
## Version notes
- Hanami 2 is the current line described here; check docs for the adopted release pairing.
- Exact latest-stable versions are in Unknowns; pin Hanami, ROM, and Ruby versions together.
## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Hanami is distributed under the MIT License in the hanami/hanami repository on GitHub. | https://github.com/hanami/hanami | 2026-12-11 |
| `ev-002` | The official Hanami site and documentation present Hanami actions, routing, slices, and application structure for Ruby web apps. | https://hanamirb.com/ | 2026-12-11 |

**Unknowns:** Exact latest stable Hanami version was not verified in this revision; check the official Hanami releases. Exact ROM/persistence component versions recommended with the adopted Hanami release were not pinned in this revision.
