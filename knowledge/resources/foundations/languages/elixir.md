---
schema_version: "2.0.0"
id: "tech:elixir"
record_revision: 2
kind: "language"
name: "Elixir"
aliases: []
summary: "Functional language on the Erlang VM built for fault-tolerant, highly available distributed systems with actors and supervision trees."
primary_category: "foundations"
subcategory: "languages"
tags: ["open-source", "runtime", "distributed-systems", "cross-platform", "memory-safe"]
maintainer: {"name": "Elixir core team and community", "type": "community", "url": "https://elixir-lang.org"}
external_ids:
  github_repo: "elixir-lang/elixir"
links:
  official_site: "https://elixir-lang.org"
  documentation: "https://elixir-lang.org/getting-started/introduction.html"
  repository: "https://github.com/elixir-lang/elixir"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "Apache-2.0", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "Apache-2.0 licensed open-source language and BEAM libraries.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Elixir", "Erlang"]
software_status:
  state: "active"
  replaced_by: null
  note: "Runs on the Erlang BEAM VM; Phoenix is its main web framework."
verification: {"status": "partially_verified", "last_verified_at": "2026-12-15", "review_interval_days": 180}
versions: {"scheme": "semver", "latest_stable": "1.20.5", "lts": null, "tracked_majors": [{major: "0", status: "unknown", released_at: "2013-07-15"}, {major: "1", status: "current", released_at: "2014-09-10"}]}
fit:
  use_when:
    - statement: "You need soft-real-time, fault-tolerant distributed services: chat, presence, IoT ingestion, or telecom-grade availability with supervision trees."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need deterministic single-binary deployment, a huge mainstream hiring pool, or CPU-bound number crunching on bare metal."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "OTP fault tolerance and soft-real-time scheduling come with an immutable-data style and a smaller ecosystem than mainstream languages."
      evidence_ids: ["ev-002"]
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": [], "trust_notes": null}
evidence:
  - {"id": "ev-001", "claim": "The elixir-lang/elixir repository LICENSE states Elixir is distributed under the Apache License 2.0.", "source_url": "https://github.com/elixir-lang/elixir/blob/main/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official Elixir getting-started docs describe Elixir as a dynamic functional language built on the Erlang VM for scalable, fault-tolerant applications.", "source_url": "https://elixir-lang.org/getting-started/introduction.html", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 1.20.5 confirmed via Official Elixir install page lists current installers 'Elixir 1.20.5 on Erlang 29/28/27'. (accessed 2026-12-12).", "source_url": "https://elixir-lang.org/install/", "source_tier": "tier1_official_primary", "version_scope": "1.20.5", "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official elixir-lang/elixir releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/elixir-lang/elixir/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Elixir homepage describes the Phoenix web framework delivering rapid development and Ecto in its web development section."
    source_url: "https://elixir-lang.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Elixir getting-started documentation describes Elixir as a dynamic functional language built on the Erlang VM."
    source_url: "https://elixir-lang.org/getting-started/introduction.html"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Hex site describes Hex as the package manager for the Erlang ecosystem and describes using Hex with Elixir through Mix dependencies."
    source_url: "https://hex.pm/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest stable Elixir minor release was not recorded; check elixir-lang.org changelog before pinning a version."
spec:
  paradigms: ["functional", "concurrent", "message-passing"]
  typing_discipline: "dynamic, strong, with gradual typespecs"
  memory_model: "per-process heaps on BEAM, garbage collected, no shared mutable state"
  execution_modes: ["bytecode_vm"]
  standard_body: "Elixir core team (community)"
  package_ecosystems: ["Hex"]
  interop_targets: ["Erlang libraries", "NIFs (native implemented functions)"]
  edition_or_spec: null
relationships:
  - target_id: tech:phoenix
    relation: works_with
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: "tech:erlang"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Elixir is built on the Erlang VM for scalable, fault-tolerant applications."
    status: "verified"
    evidence_ids: ["ev-006"]
  - target_id: "tech:hex"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Hex is the package manager for the Erlang ecosystem and is used with Elixir through Mix dependencies."
    status: "verified"
    evidence_ids: ["ev-007"]
---

# Elixir

## Overview
Elixir is a functional, dynamically typed language that compiles to Erlang BEAM bytecode and inherits the actor model, supervision trees, and soft-real-time scheduling of OTP. Immutable data and pattern matching make concurrent, fault-tolerant systems straightforward to reason about and operate. Phoenix builds real-time web apps on top of it.

## When to use
- You need soft-real-time, fault-tolerant distributed services: chat, presence, IoT ingestion, or telecom-grade availability with supervision trees.
- Real-time chat/presence systems, distributed IoT ingestion, and high-availability services with hot code reloading.

## When to avoid
- You need deterministic single-binary deployment, a huge mainstream hiring pool, or CPU-bound number crunching on bare metal.
- Batch analytics or numerical workloads where the JVM/native ecosystems offer deeper library coverage.

## Installation and setup
Install Elixir (which pulls in Erlang) from your distribution, or use a version manager for pinned releases:
```bash
sudo apt install -y elixir erlang-dev
elixir --version
```

## Configuration and usage
A minimal Elixir module:
```elixir
defmodule Greeter do
  def greet(name), do: "Hello, #{name}"
end

IO.puts(Greeter.greet("Elixir"))
```

## Limitations and trade-offs
- Immutable data and per-process copying can be costly for large in-memory data structures.
- The hiring pool and library ecosystem are far smaller than Java/Python/Go mainstream stacks.
- OTP fault tolerance and soft-real-time scheduling come with an immutable-data style and a smaller ecosystem than mainstream languages.

## Security and trust
- BEAM processes run locally; the security boundary is your distribution nodes and any NIFs you load.
- Keep Erlang/Elixir patched and avoid exposing the Erlang distribution port on untrusted networks.

## Version notes
- Elixir follows semver-like minor trains closely coupled to Erlang/OTP releases; exact latest minor was not recorded (see unknowns).
- Pin Elixir and OTP versions together: newer Elixir features often require a minimum OTP major.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The elixir-lang/elixir repository LICENSE states Elixir is distributed under the Apache License 2.0. | github.com/elixir-lang/elixir/blob/main/LICENSE | 2026-12-11 |
| `ev-002` | Official Elixir getting-started docs describe Elixir as a dynamic functional language built on the Erlang VM for scalable, fault-tolerant applications. | elixir-lang.org/getting-started/introduction.html | 2026-12-11 |

**Unknowns:** The exact latest stable Elixir minor release was not recorded; check elixir-lang.org changelog before pinning a version.
