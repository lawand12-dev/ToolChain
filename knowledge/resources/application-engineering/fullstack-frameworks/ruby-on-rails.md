---
schema_version: "2.0.0"
id: "tech:ruby-on-rails"
record_revision: 1
kind: "framework"
name: "Ruby on Rails"
aliases: ["Rails"]
summary: "Convention-over-configuration Ruby full-stack framework providing Active Record, routing, Action View templates, and built-in testing tools."
primary_category: "application-engineering"
subcategory: "fullstack-frameworks"
tags: ["open-source", "fullstack", "http-framework", "orm", "routing", "ssr"]
maintainer: {name: "Ruby on Rails Contributors", type: "community", url: "https://rubyonrails.org"}
external_ids: {context7_id: "/rails/rails", github_repo: "rails/rails"}
links:
  official_site: "https://rubyonrails.org"
  documentation: "https://guides.rubyonrails.org/getting_started.html"
  repository: "https://github.com/rails/rails"
  changelog: "https://github.com/rails/rails/releases"
  security_advisories: "https://github.com/rails/rails/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source Ruby framework."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Ruby"]
software_status:
  state: "active"
  note: "Rails releases feature versions periodically with LTS-style patch support per release policy."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "8.1.4.1"
  tracked_majors:
    - major: '4'
      status: eol
      released_at: '2020-06-16'
      eol_at: '2017-04-27'
    - major: '5'
      status: eol
      released_at: '2018-12-04'
      snapshot_path: "knowledge/versions/tech-ruby-on-rails/5.md"
      migration_url: "https://endoflife.date/api/v1/products/rails/releases/4.2"
      eol_at: '2022-06-01'
    - major: '6'
      status: eol
      released_at: '2019-11-05'
      snapshot_path: "knowledge/versions/tech-ruby-on-rails/6.md"
      migration_url: "https://endoflife.date/api/v1/products/rails/releases/4.2"
      eol_at: '2024-10-01'
    - major: '7'
      status: eol
      released_at: '2021-12-16'
      snapshot_path: "knowledge/versions/tech-ruby-on-rails/7.md"
      migration_url: "https://endoflife.date/api/v1/products/rails/releases/4.2"
      eol_at: '2026-08-09'
    - major: '8'
      status: current
      released_at: '2024-11-07'
fit:
  use_when:
    - {statement: "You are building a database-backed Ruby web application that benefits from Active Record, migrations, generators, and server-rendered views.", evidence_ids: ["ev-002"]}
    - {statement: "You want convention-driven CRUD scaffolding, background jobs, mailers, and testing conventions in one framework.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your team does not use Ruby or needs a minimal API/edge service without Rails' full application stack.", evidence_ids: ["ev-002"]}
    - {statement: "You need a TypeScript-shared client/server type system rather than server-rendered Ruby views.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Rails conventions accelerate conventional CRUD products, but departing from the assumed structure (custom data layer, SPA frontend) reduces that leverage.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:postgresql", relation: "works_with", conditions: "Rails Active Record and generators commonly use PostgreSQL in production.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:sqlite", relation: "works_with", conditions: "SQLite is the default development database for newly generated Rails applications.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:mysql", relation: "works_with", conditions: "Active Record supports MySQL/MariaDB through the mysql2 adapter.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:redis", relation: "works_with", conditions: "Rails cache, cable, and job backends can use Redis.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "RubyGems"
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Use Rails credentials for secrets, enable forgery protection, parameterize Active Record queries, and patch Rails promptly."
evidence:
  - id: "ev-001"
    claim: "Ruby on Rails is distributed under the MIT License in the rails/rails repository."
    source_url: "https://github.com/rails/rails"
    source_tier: "tier1_official_primary"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Rails Getting Started guide covers creating an app, routing, controllers, views, and migrations."
    source_url: "https://guides.rubyonrails.org/getting_started.html"
    source_tier: "tier1_official_primary"
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "GitHub latest release confirms rails/rails latest stable version 8.1.4.1 (accessed 2026-12-12)."
    source_url: https://github.com/rails/rails/releases/tag/v8.1.4.1
    source_tier: tier2_registry_advisory
    version_scope: "8.1.4.1"
    observed_at: '2026-12-12'
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:ruby-on-rails: versions.tracked_majors (source: https://github.com/rails/rails/releases).'
    source_url: https://github.com/rails/rails/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://endoflife.date/api/v1/products/rails/releases/4.2). endoflife.date product ''rails'' (https://endoflife.date/api/v1/products/rails), latest cycle ''8.1'', observed 2026…'
    source_url: https://endoflife.date/api/v1/products/rails/releases/4.2
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns: []
spec:
  domain: "fullstack_web"
  primary_languages: ["Ruby"]
  rendering_or_execution_model: "MVC request-response with ERB/server-rendered views (Hotwire optional)"
  install_command: "gem install rails"
  routing_model: "config_routes_restful_resources"
  deployment_targets: ["puma", "docker", "heroku_style_platforms", "cloud"]
  built_in_capabilities: ["active_record", "migrations", "action_view", "active_job", "action_mailer", "testing"]
  starter_cli: "rails new"
---

# Ruby on Rails

## Overview
Ruby on Rails is a full-stack Ruby web framework based on convention over configuration. It provides routing, controllers, server-rendered views, Active Record with migrations, mailers, background jobs, and a mature testing toolkit in a generated application skeleton.

## When to use
- Database-backed web products, SaaS CRUD, and admin tools developed in Ruby.
- Teams that value generators, migrations, and a large gem ecosystem.

## When to avoid
- Minimal APIs or edge services that do not need Rails' full MVC stack.
- Frontends that require shared TypeScript types across a separate JavaScript client.

## Installation and setup
Install Rails with RubyGems and generate an app:

```bash
gem install rails
rails new blog
cd blog && bin/rails server
```

## Configuration and usage
Add a controller action and route it:

```ruby
# app/controllers/health_controller.rb
class HealthController < ApplicationController
  def show
    render json: { ok: true }
  end
end

# config/routes.rb
# get "/health", to: "health#show"
```

## Limitations and trade-offs
- Convention-heavy structure can feel constraining for non-CRUD or heavily decoupled architectures.
- Major Rails upgrades require reviewing framework, Ruby, and gem compatibility together.

## Security and trust
- Store secrets with Rails credentials, keep CSRF protection enabled, and avoid raw SQL string interpolation.
- Patch Rails and gems promptly; audit gems with administrative or authentication features.

## Version notes
- Rails follows semantic-ish versioning with periodic feature releases; check the maintenance policy for your major.
- Test `bin/rails db:migrate` upgrades on staging and review deprecation warnings before upgrading Ruby.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MIT license | https://github.com/rails/rails | 2026-12-11 |
| `ev-002` | Official Rails Getting Started guide | https://guides.rubyonrails.org/getting_started.html | 2026-12-11 |

**Unknowns:** Exact latest Rails version and patch were not verified in this revision; check the official Rails website/download page.
