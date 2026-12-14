---
schema_version: "2.0.0"
id: "tech:capybara"
record_revision: 1
kind: "library"
name: "Capybara"
aliases: ["capybara-ruby"]
summary: "Capybara is a Ruby acceptance-test DSL for web apps that simulates user interaction through Rack::Test locally or real browsers via Selenium/Cuprite drivers in RSpec/Cucumber suites."
primary_category: "quality-security"
subcategory: "browser-e2e-testing"
tags: ["open-source", "testing", "e2e-testing", "browser-automation", "ci-cd"]
maintainer: {"name": "Capybara contributors", "type": "community", "url": "https://github.com/teamcapybara/capybara"}
external_ids:
  github_repo: "teamcapybara/capybara"
links:
  official_site: "https://teamcapybara.github.io/capybara/"
  documentation: null
  repository: "https://github.com/teamcapybara/capybara"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/teamcapybara/capybara/security/advisories"
license: {"spdx": "MIT", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "MIT-licensed open-source Ruby acceptance-testing library distributed via RubyGems.", "status": "verified", "evidence_ids": ["ev-001", "ev-002"]}
platforms: ["linux", "macos", "windows"]
languages: ["Ruby"]
software_status:
  state: "active"
  replaced_by: null
  note: "Driver-based: Rack::Test for fast in-process app tests, Selenium/Capybara drivers for real-browser JavaScript flows, integrated with RSpec and Cucumber."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.40.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2009-11-19'
    - major: '1'
      status: eol
      released_at: '2011-06-14'
      snapshot_path: "knowledge/versions/tech-capybara/1.md"
      migration_url: "https://rubygems.org/api/v1/versions/capybara.json"
    - major: '2'
      status: unknown
      released_at: '2012-11-14'
    - major: '3'
      status: current
      released_at: '2018-04-05'
fit:
  use_when:
    - statement: "Rails and Rack apps wanting user-centric acceptance specs (fill_in, click_button, expect(page).to have_content) over the app's own DOM."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Non-Ruby stacks, or pure API testing where request specs are faster and more precise than browser simulation."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Readable, driver-swappable DSL and strong Rails integration, at the cost of Ruby-only scope and driver/version coupling for JavaScript-heavy flows."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:rspec", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Capybara integrates with RSpec through capybara/rspec metadata and matchers for feature specs.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:cucumber", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Capybara drives browsers behind Cucumber step definitions for acceptance scenarios.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:selenium", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Capybara's Selenium driver runs JavaScript-enabled specs in real browsers through WebDriver.", "status": "conditional", "evidence_ids": ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "RubyGems"
  openssf_scorecard: null
  permissions_required: ["browser_execution", "local_test_execution"]
  trust_notes: "Capybara specs execute app and browser code locally; run untrusted repositories only in isolated CI and keep test credentials disposable."
evidence:
  - {"id": "ev-001", "claim": "Capybara is released on GitHub under the MIT license.", "source_url": "https://github.com/teamcapybara/capybara", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official Capybara documentation describes drivers, DSL methods, and RSpec/Cucumber integration.", "source_url": "https://teamcapybara.github.io/capybara/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 3.40.0 confirmed via RubyGems capybara gem: latest version 3.40.0. (accessed 2026-12-12).", "source_url": "https://rubygems.org/gems/capybara", "source_tier": "tier1_official_primary", "version_scope": "3.40.0", "observed_at": "2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:capybara: versions.tracked_majors (source: https://rubygems.org/api/v1/versions/capybara.json).'
    source_url: https://rubygems.org/api/v1/versions/capybara.json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://rubygems.org/api/v1/versions/capybara.json). rubygems versions: major 0 last published 2011-02-10; major 2 first published 2012-11-14; zero publishes since || rubyg…'
    source_url: https://rubygems.org/api/v1/versions/capybara.json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable Capybara version was not pinned in this entry; check RubyGems/GitHub releases before pinning."
  - "Driver compatibility (Selenium, Cuprite, Rack::Test) varies by version; verify the pinned driver against your Ruby/Rails versions."
spec:
  package_ecosystem: "RubyGems"
  package_name: "capybara"
  install_command: "bundle add capybara --group test"
  module_formats: ["gem"]
---

# Capybara

## Overview
Capybara is the standard acceptance-testing DSL for Ruby web apps, especially Rails. Specs describe what a user sees and does (`visit`, `fill_in`, `click_button`, `expect(page).to have_content`) without referencing internal controllers, and Capybara translates those interactions to the configured driver: Rack::Test for fast no-JavaScript tests or a real browser driver for JavaScript flows.

## When to use
- Rails and Rack apps wanting user-centric acceptance specs (fill_in, click_button, expect(page).to have_content) over the app's own DOM.
- Rails/Rack feature specs where tests should read like user journeys and survive refactors of routes and controllers.

## When to avoid
- Non-Ruby stacks, or pure API testing where request specs are faster and more precise than browser simulation.
- API-only services and performance-critical unit suites; use request/model specs there and reserve Capybara for critical user flows.

## Installation and setup
Add Capybara to the test group and install with Bundler:

```bash
bundle add capybara rspec-rails --group test
bundle exec rspec --version
```

Add a browser driver gem (selenium-webdriver or cuprite) only for specs tagged javascript: true; Rack::Test needs no browser download.

## Configuration and usage
Write a feature spec with the DSL (RSpec integration shown):

```ruby
require 'rails_helper'

RSpec.feature 'Sign in', js: true do
  scenario 'user signs in' do
    visit new_session_path
    fill_in 'Email', with: 'tester@example.test'
    click_button 'Sign in'
    expect(page).to have_content('Welcome back')
  end
end
```

Configure the default driver per tag in spec_helper/support config and use Capybara's waiting matchers instead of sleeps; keep page objects thin and shared.

## Limitations and trade-offs
- Readable, driver-swappable DSL and strong Rails integration, at the cost of Ruby-only scope and driver/version coupling for JavaScript-heavy flows.
- JavaScript specs through a real browser are slower and flakier than Rack::Test specs; keep the js-tagged set small and critical.

## Security and trust
- Capybara specs execute app and browser code locally; run untrusted repositories only in isolated CI and keep test credentials disposable.
- Browser specs run app code and test data locally; use factory-built disposable users and never real customer credentials in fixtures.

## Version notes
- Capybara majors track Ruby/Rails/WebDriver changes; pin Capybara, driver, and browser versions together and re-run the js-tagged set on upgrade.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Capybara is released on GitHub under the MIT license. | https://github.com/teamcapybara/capybara | 2026-12-11 |
| `ev-002` | Official Capybara documentation describes drivers, DSL methods, and RSpec/Cucumber integration. | https://teamcapybara.github.io/capybara/ | 2026-12-11 |

**Unknowns:** Exact latest stable Capybara version was not pinned in this entry; check RubyGems/GitHub releases before pinning. Driver compatibility (Selenium, Cuprite, Rack::Test) varies by version; verify the pinned driver against your Ruby/Rails versions.
