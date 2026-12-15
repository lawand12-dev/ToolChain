---
schema_version: "2.0.0"
id: "tech:rubygems"
record_revision: 2
kind: "runtime_toolchain"
name: "RubyGems"
aliases: []
summary: "Standard Ruby package manager discovering, installing, and managing Ruby libraries (gems) and their dependencies from RubyGems.org and other gem sources."
primary_category: "foundations"
subcategory: "package-managers"
tags: ["open-source", "package-manager", "cli-first", "cross-platform"]
maintainer: {"name": "RubyGems Team", "type": "community", "url": "https://www.ruby-lang.org"}
external_ids: {"github_repo": "rubygems/rubygems"}
links:
  official_site: "https://rubygems.org"
  documentation: "https://guides.rubygems.org/"
  repository: "https://github.com/rubygems/rubygems"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "MIT", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "MIT-licensed open-source library/tool bundled with Ruby.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Ruby"]
software_status:
  state: "active"
  replaced_by: null
  note: "Ships with Ruby as `gem`; applications normally pin dependencies through Bundler Gemfile/Gemfile.lock on top of it."
verification: {"status": "partially_verified", "last_verified_at": '2026-12-15', "review_interval_days": 180}
versions: {"scheme": "semver", "latest_stable": "4.1.2", "lts": null, "tracked_majors": [{major: "3", status: "unknown", released_at: "2020-12-10"}, {major: "4", status: "current", released_at: "2025-12-03"}]}
fit:
  use_when:
    - statement: "You install Ruby command-line tools and libraries, publish gems to RubyGems.org, or debug what `bundler` resolved onto disk."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You manage application dependency resolution end-to-end, where Bundler (Gemfile.lock) is the correct layer above raw gems."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Universal Ruby substrate and publishing path versus global-gem sprawl when used without Bundler isolation."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:ruby", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "RubyGems ships with Ruby and installs the gems Ruby applications and tools load.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:ruby-on-rails"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Rails apps install dependencies with bundle install, which resolves and installs gems through RubyGems; end-to-end resolution is Bundler's layer above raw gems."
    status: "conditional"
    evidence_ids: ["ev-005"]
  - target_id: "tech:pip"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "RubyGems and pip are both language-ecosystem package installers; RubyGems targets Ruby gems while pip targets Python packages."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
security: {"execution_model": "local_code", "osv_ecosystem": "RubyGems", "openssf_scorecard": null, "permissions_required": ["filesystem_read_write", "network_outbound"], "trust_notes": "Installing gems runs their code and native extensions; prefer Bundler lockfiles for apps and verify gem publishers before installing."}
evidence:
  - {"id": "ev-001", "claim": "The rubygems/rubygems repository LICENSE.txt states RubyGems is distributed under the MIT License.", "source_url": "https://github.com/rubygems/rubygems/blob/master/LICENSE.txt", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official RubyGems guides describe RubyGems as Ruby's standard package manager for discovering, installing, and managing gems and their dependencies.", "source_url": "https://guides.rubygems.org/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 4.1.2 confirmed via GitHub releases/latest redirects to tag v4.1.2 (repo renamed rubygems/rubygems -> ruby/rubygems). (accessed 2026-12-12).", "source_url": "https://github.com/ruby/rubygems/releases/tag/v4.1.2", "source_tier": "tier1_official_primary", "version_scope": "4.1.2", "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official ruby/rubygems releases page (repository formerly rubygems/rubygems) publishes RubyGems release history used for tracked majors."
    source_url: "https://github.com/ruby/rubygems/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Ruby on Rails Getting Started guide runs bundle install when setting up a Rails application, resolving and installing its gems on top of RubyGems."
    source_url: "https://guides.rubyonrails.org/getting_started.html"
    source_tier: "tier1_official_primary"
    version_scope: "current"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official pip documentation describes pip as the package installer for Python, used to install packages from the Python Package Index and other indexes."
    source_url: "https://pip.pypa.io/en/stable/"
    source_tier: "tier1_official_primary"
    version_scope: "current"
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest stable RubyGems release bundled per Ruby version was not recorded; check rubygems.org or `gem update --system` before pinning."
spec:
  role: "package_manager"
  target_languages: ["Ruby"]
  install_methods: ["bundled_with_ruby", "gem_install"]
  supported_specs: ["RubyGems.org registry", ".gem format", "gemspec"]
  native_targets: ["linux-x64", "darwin-arm64", "windows-x64"]
---

# RubyGems

## Overview
RubyGems is Ruby's standard package system: libraries are packaged as `.gem` files with a gemspec declaring name, version, authors, and dependencies, and the `gem` command installs them from RubyGems.org or custom sources. Applications normally layer Bundler (`Gemfile`, `Gemfile.lock`) on top for reproducible per-app resolution, while RubyGems itself manages installed gems and publishing with `gem push`.

## When to use
- You install Ruby command-line tools and libraries, publish gems to RubyGems.org, or debug what `bundler` resolved onto disk.
- Installing CLI gems (e.g. RuboCop), publishing libraries, and administering a Ruby workstation.

## When to avoid
- You manage application dependency resolution end-to-end, where Bundler (Gemfile.lock) is the correct layer above raw gems.
- Reproducible application environments, where Bundler lockfiles — not global gems — are the source of truth.

## Installation and setup
RubyGems ships with Ruby; update it with:
```bash
gem --version
gem update --system
```

## Configuration and usage
Install a tool gem, and a minimal gemspec fragment:
```ruby
Gem::Specification.new do |spec|
  spec.name = "hello"
  spec.version = "0.1.0"
end
```

## Limitations and trade-offs
- Global installs interact badly across projects; always isolate applications with Bundler.
- Native-extension gems compile C code at install time, needing build tools and slowing installs.
- Universal Ruby substrate and publishing path versus global-gem sprawl when used without Bundler isolation.

## Security and trust
- Gem installs execute arbitrary Ruby and native code; check publishers and prefer signed/official gems.
- For applications, commit `Gemfile.lock` and install with `bundle install` in CI rather than loose `gem install`.

## Version notes
- RubyGems versions ship with each Ruby release and via `gem update --system`; no single latest_stable is recorded (see unknowns).
- Pin RubyGems through your Ruby version management (rbenv/RVM/Docker) for reproducible gem resolution.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The rubygems/rubygems repository LICENSE.txt states RubyGems is distributed under the MIT License. | github.com/rubygems/rubygems/blob/master/LICENSE.txt | 2026-12-11 |
| `ev-002` | Official RubyGems guides describe RubyGems as Ruby's standard package manager for discovering, installing, and managing gems and their dependencies. | guides.rubygems.org/ | 2026-12-11 |

**Unknowns:** The exact latest stable RubyGems release bundled per Ruby version was not recorded; check rubygems.org or `gem update --system` before pinning.
