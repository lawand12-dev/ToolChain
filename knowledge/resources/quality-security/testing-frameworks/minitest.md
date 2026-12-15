---
schema_version: "2.0.0"
id: "tech:minitest"
record_revision: 2
kind: "library"
name: "Minitest"
aliases: ["minitest-ruby"]
summary: "Minitest is Ruby's standard test library providing assertions, autorun test discovery, mocks/stubs, benchmarks, and spec-style expectations, bundled with modern Ruby."
primary_category: "quality-security"
subcategory: "testing-frameworks"
tags: ["open-source", "testing", "unit-testing", "local-first", "ci-cd"]
maintainer:
  name: "Seattle.rb"
  type: "community"
  url: "https://minitest.seattlerb.org"
external_ids:
  github_repo: "seattlerb/minitest"
links:
  official_site: "https://minitest.seattlerb.org"
  documentation: "https://docs.seattlerb.org/minitest/"
  repository: "https://github.com/seattlerb/minitest"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/seattlerb/minitest/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source Ruby test library, also shipped as a default/bundled gem with Ruby."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Ruby"]
software_status:
  state: "active"
  replaced_by: null
  note: "Minitest 5/6 split core assertions from plugins (spec, mock, autorun as separate gems in newer majors); pin the major you ship."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "6.1.0"
  lts: null
  tracked_majors:
    - major: '1'
      status: eol
      released_at: '2009-07-25'
    - major: '2'
      status: eol
      released_at: '2010-11-11'
      snapshot_path: "knowledge/versions/tech-minitest/2.md"
      migration_url: "https://rubygems.org/api/v1/versions/minitest.json"
    - major: '3'
      status: eol
      released_at: '2012-05-09'
      snapshot_path: "knowledge/versions/tech-minitest/3.md"
      migration_url: "https://rubygems.org/api/v1/versions/minitest.json"
    - major: '4'
      status: eol
      released_at: '2012-09-29'
      snapshot_path: "knowledge/versions/tech-minitest/4.md"
      migration_url: "https://rubygems.org/api/v1/versions/minitest.json"
    - major: '5'
      status: unknown
      released_at: '2013-05-10'
    - major: '6'
      status: current
      released_at: '2025-12-17'
fit:
  use_when:
    - statement: "A Ruby project wants a zero-config standard test library with assertions, spec expectations, mocks, and benchmarks, runnable via ruby -Itest."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "A team wants RSpec's rich example/DSL ecosystem and matcher culture as the default, or features Minitest deliberately leaves to plugins."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Tiny, dependency-light, and always available with Ruby, balanced against a smaller built-in DSL than RSpec."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:rspec"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare Minitest assertions/spec style with RSpec examples in Ruby suites."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:ruby"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Minitest is the standard test library bundled with Ruby."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:rubygems"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Minitest plugin discovery works through RubyGems per official docs; support is via plugin discovery and gem distribution, hence conditional."
    status: "conditional"
    evidence_ids: ["ev-007"]
security:
  execution_model: "local_code"
  osv_ecosystem: "RubyGems"
  openssf_scorecard: null
  permissions_required: ["local_test_execution", "workspace_read"]
  trust_notes: "Tests execute Ruby code locally; run untrusted repositories only in isolated CI and pin gem versions."
evidence:
  - id: "ev-001"
    claim: "Minitest is released on GitHub under the MIT license."
    source_url: "https://github.com/seattlerb/minitest"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Minitest documentation describes assertions, spec expectations, mocks, benchmarks, and autorun test discovery."
    source_url: "https://docs.seattlerb.org/minitest/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official minitest/minitest release v6.1.0 confirms latest stable version 6.1.0 (canonical repo; seattlerb/minitest redirects here)."
    source_url: "https://github.com/minitest/minitest/releases/tag/v6.1.0"
    source_tier: "tier1_official_primary"
    version_scope: "6.1.0"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official minitest/minitest releases page publishes the 6.x release history used for tracked majors."
    source_url: "https://github.com/minitest/minitest/releases"
    source_tier: "tier1_official_primary"
    version_scope: "6.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official minitest/minitest releases page lists 6.x releases with publication dates used for tracked majors."
    source_url: "https://github.com/minitest/minitest/releases"
    source_tier: "tier1_official_primary"
    version_scope: "6.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official minitest/minitest releases page lists published 6.x releases used for tracked-major dates."
    source_url: "https://github.com/minitest/minitest/releases"
    source_tier: "tier1_official_primary"
    version_scope: "6.x"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Minitest documentation says minitest plugins are discoverable via rubygems or the Ruby LOAD_PATH using Gem.find_files."
    source_url: "https://docs.seattlerb.org/minitest/"
    source_tier: "tier1_official_primary"
    version_scope: "current"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable Minitest version was not pinned in this entry; check RubyGems/GitHub releases before pinning."
  - "Plugin gem splits (minitest-spec, minitest-mock, minitest-autorun) vary by major; verify the pinned major's gems."
spec:
  package_ecosystem: "rubygems"
  package_name: "minitest"
  install_command: "gem install minitest"
  module_formats: ["rubygems"]
---

# Minitest

## Overview
Minitest is the standard test framework shipped with Ruby. Suites subclass `Minitest::Test` or use the spec DSL (`describe`/`it`), assert with built-in assertions or expectations, stub/mock collaborators, and run through autorun discovery or a Rake test task, in-process and without external services.

## When to use
- Ruby libraries and Rails apps wanting tests with no extra test-framework dependency.
- Teams preferring plain assertions and fast startup over a heavy example DSL.

## When to avoid
- Greenfield Ruby teams standardising on RSpec's matcher/example culture and ecosystem.
- Non-Ruby stacks, where a language-native runner fits better.

## Installation and setup
Modern Ruby bundles Minitest; add it explicitly for reproducible projects:

```bash
gem install minitest
ruby -Itest test/calculator_test.rb
```

## Configuration and usage
Write a classic assertion test:

```ruby
require "minitest/autorun"

class CalculatorTest < Minitest::Test
  def test_adds
    assert_equal 5, Calculator.new.add(2, 3)
  end
end
```

Run suites with `ruby -Itest` or `bin/rails test` in Rails projects; load `minitest/spec` only if you want expectations.

## Limitations and trade-offs
- Rich matchers, shared examples, and metadata live in plugins or RSpec; Minitest core stays deliberately small.
- Newer majors split spec/mock/autorun into gems, so upgrade notes matter before bumping.

## Security and trust
- Tests execute project Ruby code locally; treat untrusted repos as code execution in CI.
- Pin gem versions in `Gemfile.lock` like any other dependency.

## Version notes
- Minitest majors change bundled gems and defaults; verify plugin gems for the pinned major before upgrading.
- Latest stable version is not pinned in this entry (`latest_stable: "6.1.0"`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Minitest is released on GitHub under the MIT license. | https://github.com/seattlerb/minitest | 2026-12-11 |
| `ev-002` | Official Minitest documentation describes assertions, spec expectations, mocks, benchmarks, and autorun test discovery. | https://docs.seattlerb.org/minitest/ | 2026-12-11 |

**Unknowns:** Exact latest stable Minitest version was not pinned in this entry; check RubyGems/GitHub releases before pinning. Plugin gem splits (minitest-spec, minitest-mock, minitest-autorun) vary by major; verify the pinned major's gems.
