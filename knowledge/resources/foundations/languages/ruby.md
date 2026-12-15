---
schema_version: "2.0.0"
id: "tech:ruby"
record_revision: 2
kind: "language"
name: "Ruby"
aliases: []
summary: "Dynamic object-oriented scripting language prized for expressive syntax and productivity in web applications and automation scripts."
primary_category: "foundations"
subcategory: "languages"
tags: ["open-source", "runtime", "cross-platform", "open-standard"]
maintainer: {"name": "Ruby core team and community", "type": "community", "url": "https://www.ruby-lang.org/en/about/"}
external_ids:
  github_repo: "ruby/ruby"
links:
  official_site: "https://www.ruby-lang.org"
  documentation: "https://docs.ruby-lang.org/en/"
  repository: "https://github.com/ruby/ruby"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "BSD-2-Clause OR Ruby", "status": "unknown", "evidence_ids": ["ev-001"]}
pricing: {"model":"open_source_free","summary":"Ruby is free software under the ruby/ruby COPYING terms (2-clause BSDL or GPL options named in that file).","status":"unknown","evidence_ids":["ev-002","ev-005"],"tiers":[{"name":"Free","price_usd_month":0,"summary":"Copyrighted free software per COPYING in the official ruby/ruby repository."}]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Ruby"]
software_status:
  state: "active"
  replaced_by: null
  note: "CRuby is the reference implementation; JRuby and TruffleRuby are alternative VMs."
verification: {"status": "partially_verified", "last_verified_at": '2026-12-15', "review_interval_days": 180}
versions: {"scheme": "major_minor", "latest_stable": "4.0.10", "lts": null, "tracked_majors": [{major: "4", status: "current", released_at: "2025-12-25"}]}
fit:
  use_when:
    - statement: "You value developer ergonomics and metaprogramming for web apps (Rails) or glue/automation scripts over static guarantees."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need compile-time type guarantees, hard real-time behavior, or single-binary deployment without a Ruby runtime."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "High iteration speed and expressiveness come with dynamic typing, slower raw throughput than compiled languages, and gem supply-chain risk."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:python", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Ruby and Python are both dynamic productivity languages used for scripting and web backends.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:rubygems"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "RubyGems ships with Ruby and installs the gems Ruby applications and tools load."
    status: "verified"
    evidence_ids: ["ev-007"]
  - target_id: "tech:ruby-on-rails"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Rails applications require Ruby 3.2 or newer per the official Getting Started prerequisites."
    status: "verified"
    evidence_ids: ["ev-008"]
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": [], "trust_notes": null}
evidence:
  - {"id": "ev-001", "claim": "The ruby/ruby COPYING file documents the license terms under which Ruby is distributed.", "source_url": "https://github.com/ruby/ruby/blob/master/COPYING", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official Ruby documentation describes Ruby as a dynamic, object-oriented language with blocks, exceptions, and a large standard library.", "source_url": "https://docs.ruby-lang.org/en/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 4.0.10 confirmed via Official Ruby downloads page: 'The current stable version is 4.0.10'; stable releases list starts Ruby 4.0.10. (accessed 2026-12-12).", "source_url": "https://www.ruby-lang.org/en/downloads/", "source_tier": "tier1_official_primary", "version_scope": "4.0.10", "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official ruby/ruby releases page publishes Ruby release history used for tracked majors."
    source_url: "https://github.com/ruby/ruby/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: pricing model set to open_source_free from official pricing page (source: https://github.com/ruby/ruby). ruby/ruby COPYING states Ruby is copyrighted free software redistributable under the 2-clause BSDL or the GPL terms named there.'
    source_url: https://github.com/ruby/ruby
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-006"
    claim: "Official ruby/ruby COPYING file in the repository documents the license terms under which Ruby is distributed."
    source_url: "https://raw.githubusercontent.com/ruby/ruby/HEAD/COPYING"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official RubyGems guides describe RubyGems as Ruby's standard package manager for discovering, installing, and managing gems and their dependencies."
    source_url: "https://guides.rubygems.org/"
    source_tier: "tier1_official_primary"
    version_scope: "current"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Ruby on Rails Getting Started guide prerequisites state that you will need Ruby 3.2 or newer and Rails 8.1.0 or newer."
    source_url: "https://guides.rubyonrails.org/getting_started.html"
    source_tier: "tier1_official_primary"
    version_scope: "current"
    observed_at: "2026-12-15"
unknowns:
  - "Ruby is distributed under the Ruby License with a GPL option rather than a single SPDX identifier, so license.spdx is left null."
  - "The exact latest stable Ruby minor release was not recorded; check ruby-lang.org downloads before pinning."
spec:
  paradigms: ["object-oriented", "functional", "imperative", "reflective"]
  typing_discipline: "dynamic, strong, duck typing"
  memory_model: "reference counting plus generational garbage collection"
  execution_modes: ["interpreted", "bytecode_vm"]
  standard_body: "Ruby core team (no ISO standard)"
  package_ecosystems: ["RubyGems"]
  interop_targets: ["C extensions", "system libraries via Fiddle"]
  edition_or_spec: null
---

# Ruby

## Overview
Ruby is a dynamic, object-oriented language where everything is an object and blocks, symbols, and metaprogramming make highly expressive APIs possible. The reference implementation CRuby runs bytecode on a managed VM with garbage collection. It powers the Rails web framework and a large ecosystem of automation tooling.

## When to use
- You value developer ergonomics and metaprogramming for web apps (Rails) or glue/automation scripts over static guarantees.
- Rails web applications, build/automation glue, and text-processing scripts where iteration speed dominates.

## When to avoid
- You need compile-time type guarantees, hard real-time behavior, or single-binary deployment without a Ruby runtime.
- Latency-sensitive or safety-critical systems that warrant a statically typed, compiled implementation.

## Installation and setup
Install Ruby from your distribution (version managers such as rbenv or mise are preferred for pinning exact versions):
```bash
sudo apt install -y ruby ruby-dev
ruby --version
```

## Configuration and usage
A minimal Ruby program:
```ruby
class Greeter
  def greet(name)
    "Hello, #{name}"
  end
end

puts Greeter.new.greet("Ruby")
```

## Limitations and trade-offs
- Dynamic typing pushes many errors to runtime; large codebases need tests and optional typing (Sorbet/RBS) for safety.
- CRuby throughput and memory footprint lag compiled languages on CPU-heavy workloads.
- High iteration speed and expressiveness come with dynamic typing, slower raw throughput than compiled languages, and gem supply-chain risk.

## Security and trust
- Ruby code executes locally in-process; never `eval` untrusted input and vet gems before adding them to a Gemfile.
- Keep CRuby and gems patched; subscribe to ruby-talk security announcements for interpreter vulnerabilities.

## Version notes
- Ruby releases follow major.minor trains (for example 3.x); exact latest stable minor was not recorded (see unknowns).
- Pin a Ruby version per project (`.ruby-version`) because gems and native extensions are version-sensitive.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The ruby/ruby COPYING file documents the license terms under which Ruby is distributed. | github.com/ruby/ruby/blob/master/COPYING | 2026-12-11 |
| `ev-002` | Official Ruby documentation describes Ruby as a dynamic, object-oriented language with blocks, exceptions, and a large standard library. | docs.ruby-lang.org/en/ | 2026-12-11 |

**Unknowns:** Ruby is distributed under the Ruby License with a GPL option rather than a single SPDX identifier, so license.spdx is left null. The exact latest stable Ruby minor release was not recorded; check ruby-lang.org downloads before pinning.
