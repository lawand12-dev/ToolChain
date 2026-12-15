---
schema_version: "2.0.0"
id: "tech:rspec"
record_revision: 2
kind: "library"
name: "RSpec"
aliases: ["rspec-core"]
summary: "Ruby BDD-style testing framework with expressive expectations, example groups, doubles, and shared examples for unit and integration specs."
primary_category: "quality-security"
subcategory: "testing-frameworks"
tags: ["open-source", "testing", "unit-testing", "cli-first", "local-first"]
maintainer:
  name: "RSpec Contributors"
  type: "community"
  url: "https://rspec.info"
external_ids:
  github_repo: "rspec/rspec-core"
links:
  official_site: "https://rspec.info"
  documentation: "https://rspec.info/documentation/"
  repository: "https://github.com/rspec/rspec-core"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/rspec/rspec-core/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source Ruby gem."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Ruby"]
software_status:
  state: "active"
  replaced_by: null
  note: "Long-lived Ruby spec framework; rspec-core, rspec-expectations, rspec-mocks ship as coordinated gems."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.14.8"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2009-07-25'
    - major: '1'
      status: eol
      released_at: '2009-07-25'
    - major: '2'
      status: eol
      released_at: '2010-10-10'
    - major: '3'
      status: eol
      released_at: '2014-06-02'
fit:
  use_when:
    - statement: "A Ruby or Rails codebase wants readable BDD-style examples with built-in mocks, shared examples, and rich failure messages."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your project is not Ruby-based, or you only need a minimal assertion library without a full spec DSL and ordering controls."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "The expressive DSL and convention-heavy helpers speed up Rails testing but add magic that newcomers must learn."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:ruby"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "RSpec specs run on Ruby and integrate with Rails test suites."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:minitest"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "RSpec and Minitest both test Ruby code; RSpec uses BDD expectations and example groups while Minitest uses assertions in test cases."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
  - target_id: "tech:capybara"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Capybara acceptance tests are commonly run from RSpec feature specs in Rails applications."
    status: "conditional"
    evidence_ids: ["ev-007"]
security:
  execution_model: "local_code"
  osv_ecosystem: "RubyGems"
  openssf_scorecard: null
  permissions_required: ["local_test_execution"]
  trust_notes: "Runs spec code locally in the Ruby process; run untrusted repositories in isolated CI sandboxes."
evidence:
  - id: "ev-001"
    claim: "RSpec rspec-core is released on GitHub under the MIT license."
    source_url: "https://github.com/rspec/rspec-core/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official documentation describes RSpec example groups, expectations, mocks, and running specs with the rspec command."
    source_url: "https://rspec.info/documentation/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official rspec/rspec-core release v2.14.8 is a published historical release recorded in this record."
    source_url: "https://github.com/rspec/rspec-core/releases/tag/v2.14.8"
    source_tier: "tier1_official_primary"
    version_scope: "2.14.8"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official rspec/rspec-core releases page publishes the RSpec release history used for tracked majors."
    source_url: "https://github.com/rspec/rspec-core/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official rspec/rspec-core releases page lists versioned RSpec releases with publication dates."
    source_url: "https://github.com/rspec/rspec-core/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official minitest/minitest repository publishes Minitest, a suite of testing utilities for Ruby."
    source_url: "https://github.com/minitest/minitest"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official teamcapybara/capybara repository describes Capybara as an acceptance test automation library for web applications."
    source_url: "https://github.com/teamcapybara/capybara"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable RSpec gem versions were not pinned in this entry; check official releases before pinning in CI."
  - "Whether the meta-gem version you pin matches rspec-core, rspec-mocks, and rspec-expectations versions needs per-release checks."
spec:
  package_ecosystem: "rubygems"
  package_name: "rspec"
  install_command: "gem install rspec"
  module_formats: ["gem"]
---

# RSpec

## Overview
RSpec is the dominant BDD-style testing framework for Ruby and Rails. Example groups (`describe`/`context`), nested examples (`it`), expectations (`expect(...).to eq(...)`), and built-in doubles/mocks provided by rspec-mocks cover unit specs, request specs, and acceptance-style specs in one DSL.

## When to use
- Ruby/Rails teams writing behaviour-style specs with shared examples, metadata filtering, and custom matchers.
- Test suites that need test doubles, allow/expect stubs, spies, and ordered message expectations without extra mock libraries.

## When to avoid
- Non-Ruby stacks, where a language-native runner such as Vitest, PHPUnit, or Go testing fits better.
- Throwaway scripts needing only a couple of assertions, where a full framework lifecycle is overhead.

## Installation and setup
Add RSpec via Bundler in a Rails/Ruby project (or install the gem directly):

```bash
bundle add rspec --group test
# or, outside a bundle:
gem install rspec
```

## Configuration and usage
Write a spec in `spec/` and run it with Bundler:

```ruby
# spec/calculator_spec.rb
RSpec.describe Calculator do
  it "adds numbers" do
    expect(Calculator.new.add(2, 3)).to eq(5)
  end
end
```

```bash
bundle exec rspec spec/calculator_spec.rb
```

## Limitations and trade-offs
- The meta-gem coordinates several sub-gems (core, expectations, mocks); pin them together to avoid version drift.
- Heavy use of shared examples and monkey-patched matchers can obscure failure causes in large legacy suites.

## Security and trust
- Specs execute arbitrary Ruby code locally; treat untrusted pull requests as untrusted code execution.
- Keep Bundler lockfiles pinned and review gem updates like any dependency change.

## Version notes
- Release versions are not pinned in this entry; verify the current rspec meta-gem line on rspec.info before upgrading.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | RSpec rspec-core is released on GitHub under the MIT license. | https://github.com/rspec/rspec-core/blob/main/LICENSE | 2026-12-11 |
| `ev-002` | Official documentation describes RSpec example groups, expectations, mocks, and running specs with the rspec command. | https://rspec.info/documentation/ | 2026-12-11 |

**Unknowns:** Exact latest stable RSpec gem versions were not pinned in this entry; check official releases before pinning in CI. Whether the meta-gem version you pin matches rspec-core, rspec-mocks, and rspec-expectations versions needs per-release checks.
