---
schema_version: "2.0.0"
id: "tech:devise"
record_revision: 1
kind: "library"
name: "Devise"
aliases: []
summary: "Flexible Ruby authentication solution for Rails providing registration, login, confirmation, recovery, remember-me, and OmniAuth-based strategies."
primary_category: "application-engineering"
subcategory: "auth-identity"
tags: ["open-source", "auth", "security"]
maintainer: {name: "heartcombo contributors", type: "community", url: "https://github.com/heartcombo"}
external_ids:
  github_repo: "heartcombo/devise"
  purl: "pkg:gem/devise"
links:
  official_site: "https://devise.dev/"
  documentation: "https://www.rubydoc.info/gems/devise"
  repository: "https://github.com/heartcombo/devise"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/heartcombo/devise/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source Ruby gem; mail delivery and OAuth providers are operated and billed separately if used."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Ruby"]
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "5.0.4"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2009-10-21'
    - major: '1'
      status: eol
      released_at: '2010-02-09'
      snapshot_path: "knowledge/versions/tech-devise/1.md"
      migration_url: "https://rubygems.org/api/v1/versions/devise.json"
    - major: '2'
      status: eol
      released_at: '2012-01-26'
      snapshot_path: "knowledge/versions/tech-devise/2.md"
      migration_url: "https://rubygems.org/api/v1/versions/devise.json"
    - major: '3'
      status: eol
      released_at: '2013-07-14'
      snapshot_path: "knowledge/versions/tech-devise/3.md"
      migration_url: "https://rubygems.org/api/v1/versions/devise.json"
    - major: '4'
      status: unknown
      released_at: '2016-04-18'
    - major: '5'
      status: current
      released_at: '2026-01-23'
fit:
  use_when:
    - {statement: "You are building a Rails app and need database-backed registration, login, password recovery, confirmation, and remember-me without assembling auth from scratch.", evidence_ids: ["ev-002"]}
    - {statement: "You need OmniAuth strategies (OAuth providers) attached to an existing Rails user model and session flow.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You are outside Rails/Ruby, or you want a hosted identity platform with managed login UI and user store included.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Devise accelerates standard Rails auth modules, at the cost of Rails/ActiveRecord (or Mongoid) conventions and generated flows you must maintain.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:ruby-on-rails", relation: "requires", conditions: "Devise is a Rails authentication solution; generated installers, models, and controllers target Rails applications.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:ruby", relation: "requires", conditions: "Devise is a Ruby gem distributed through RubyGems and run with a Ruby runtime.", status: "conditional", evidence_ids: ["ev-001", "ev-002"]}
  - {target_id: "tech:passportjs", relation: "alternative_to", conditions: "Both are self-hosted auth libraries; Devise is Rails/Ruby with built-in user flows, Passport.js is Node.js/Express strategy middleware.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "RubyGems"
  openssf_scorecard: null
  permissions_required: ["database_access", "smtp_or_mail_delivery", "session_secret_env"]
  trust_notes: "Devise runs in-process in the Rails app; protect session/secret keys, enforce confirmation and password policies, and audit OmniAuth callbacks and provider scopes."
lock_in:
  level: "medium"
  notes: "MIT gem, but generated users, controllers, views, and OmniAuth wiring shape migration to another auth approach."
evidence:
  - {id: "ev-001", claim: "The heartcombo/devise repository publishes Devise under the MIT License.", source_url: "https://github.com/heartcombo/devise", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Devise documentation and README describe adding the gem, running the installers, and configuring authentication modules.", source_url: "https://github.com/heartcombo/devise", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms heartcombo/devise latest stable version 5.0.4 (accessed 2026-12-12).","source_url":"https://github.com/heartcombo/devise/releases/tag/v5.0.4","source_tier":"tier2_registry_advisory","version_scope":"5.0.4","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:devise: versions.tracked_majors (source: https://rubygems.org/api/v1/versions/devise.json).'
    source_url: https://rubygems.org/api/v1/versions/devise.json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://rubygems.org/api/v1/versions/devise.json). rubygems versions: major 0 last published 2010-02-05; major 2 first published 2012-01-26; zero publishes since || rubygem…'
    source_url: https://rubygems.org/api/v1/versions/devise.json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable Devise version and current Ruby/Rails support matrix were not verified in this revision; versions.latest_stable is intentionally null."
  - "Per-deployment OmniAuth strategy maintenance and provider behaviour were not verified in this record."
spec:
  package_ecosystem: "rubygems"
  package_name: "devise"
  install_command: "gem 'devise'"
  module_formats: ["rubygem"]
  runtime_requirements: "Ruby with Ruby on Rails (ActiveRecord or Mongoid)"
  tree_shakeable: null
  typescript_types: null
  zero_dependencies: false
---

# Devise

## Overview
Devise is a flexible authentication solution for Ruby on Rails. It provides composable modules for database authentication, registration, confirmable email, recoverable passwords, remember-me, lockable accounts, and timeoutable sessions, with OmniAuth integration for external providers.

## When to use
- Rails apps needing standard account flows (register, confirm, recover, remember-me) without building them from scratch.
- Apps adding OmniAuth OAuth providers to an existing Rails user model.

## When to avoid
- Non-Rails stacks, or teams wanting a hosted identity platform with managed users and login UI.

## Installation and setup
Add Devise to the Gemfile, install it, and run the generators:

```ruby
gem 'devise'
```

```bash
bundle install
rails generate devise:install
rails generate devise User
rails db:migrate
```

## Configuration and usage
Mount Devise routes and restrict controllers to authenticated users:

```ruby
# config/routes.rb
devise_for :users

# app/controllers/application_controller.rb
before_action :authenticate_user!
```

## Limitations and trade-offs
- Generated models, controllers, and views become app code you own and must keep current.
- Non-standard auth flows may fight Devise module conventions; audit each OmniAuth strategy separately.

## Security and trust
- Set a strong `secret_key_base`, enforce email confirmation and password-length policies, and use secure cookies.
- Verify OmniAuth callback URLs and scopes; never trust provider profile data without account-linking rules.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin from official release notes and the Rails/Ruby support matrix.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MIT license in the official repository | https://github.com/heartcombo/devise | 2026-12-11 |
| `ev-002` | Official documentation and README cover installers and auth modules | https://github.com/heartcombo/devise | 2026-12-11 |

**Unknowns:** Exact latest stable Devise version and current Ruby/Rails support matrix were not verified in this revision; versions.latest_stable is intentionally null. Per-deployment OmniAuth strategy maintenance and provider behaviour were not verified in this record.
