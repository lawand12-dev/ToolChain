---
schema_version: "2.0.0"
id: "tech:erlang"
record_revision: 2
kind: "language"
name: "Erlang"
aliases: []
summary: "Actor-model functional language and BEAM runtime for highly available, fault-tolerant distributed telecom, messaging, and chat systems that must never go down."
primary_category: "foundations"
subcategory: "languages"
tags: ["open-source", "runtime", "distributed-systems", "cross-platform", "memory-safe"]
maintainer: {"name": "Ericsson", "type": "company", "url": "https://www.erlang.org"}
external_ids: {"github_repo": "erlang/otp"}
links:
  official_site: "https://www.erlang.org"
  documentation: "https://www.erlang.org/doc/"
  repository: "https://github.com/erlang/otp"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "Apache-2.0", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "Apache-2.0 licensed open-source platform (OTP).", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Erlang"]
software_status:
  state: "active"
  replaced_by: null
  note: "OTP provides the BEAM runtime, supervision trees, and distribution middleware."
verification: {"status": "partially_verified", "last_verified_at": "2026-12-15", "review_interval_days": 180}
versions: {"scheme": "major_minor", "latest_stable": "29.2", "lts": null, "tracked_majors": [{"major": "29", "status": "current", "released_at": null}]}
fit:
  use_when:
    - statement: "You build soft-real-time distributed systems needing supervision, hot code upgrade, and fault isolation across many cheap nodes, such as chat, presence, and telecom."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a general-purpose language for batch data processing, numerical computing, or a small CRUD app where BEAM supervision buys nothing."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Proven fault tolerance and concurrency versus a niche syntax, immutability discipline, and smaller general-purpose library ecosystem."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:elixir", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Elixir compiles to the same BEAM VM as Erlang and reuses OTP supervision, offering a more modern syntax over Erlang.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:go", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both target concurrent network services; Erlang uses actor processes and supervision where Go uses goroutines and explicit cancellation.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {target_id: "tech:scala", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "Both target concurrent network services, with Erlang using actor processes on the BEAM and Scala running functional programs on the JVM.", status: "conditional", evidence_ids: ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write", "network_outbound"], "trust_notes": "OTP nodes execute distributed code; secure Erlang distribution cookies/ports and treat remsh access as remote code execution."}
evidence:
  - {"id": "ev-001", "claim": "The erlang/otp repository LICENSE.txt states OTP is distributed under the Apache License 2.0.", "source_url": "https://github.com/erlang/otp/blob/master/LICENSE.txt", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official Erlang documentation describes Erlang as a functional programming language and runtime for building concurrent, fault-tolerant distributed systems.", "source_url": "https://www.erlang.org/doc/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 29.2 confirmed via Official Erlang/OTP GitHub releases: 'OTP 29.2 Latest'. (accessed 2026-12-12).", "source_url": "https://github.com/erlang/otp/releases", "source_tier": "tier1_official_primary", "version_scope": "29.2", "observed_at": "2026-12-12"}
unknowns:
  - "The exact latest stable OTP release number was not recorded; check erlang.org downloads before pinning an OTP version."
spec:
  paradigms: ["functional", "actor", "concurrent"]
  typing_discipline: "dynamic, strong"
  memory_model: "per-process isolated heaps with garbage collection and message passing"
  execution_modes: ["beam_bytecode", "jit_native"]
  standard_body: "Ericsson / Erlang community"
  package_ecosystems: ["Hex", "OTP applications"]
  interop_targets: ["C NIFs", "Elixir on BEAM"]
  edition_or_spec: "OTP 26+"
---

# Erlang

## Overview
Erlang is a functional language designed at Ericsson for telecom switches, running on the BEAM virtual machine. Concurrency is modelled as lightweight actor processes that share nothing and communicate by message passing, supervised in trees so failures restart cleanly. OTP adds distribution, fault tolerance, and hot code upgrade primitives that made it the backbone of chat and messaging systems such as WhatsApp.

## When to use
- You build soft-real-time distributed systems needing supervision, hot code upgrade, and fault isolation across many cheap nodes, such as chat, presence, and telecom.
- High-availability messaging, IoT brokers, and systems where partial failure is normal operating conditions.

## When to avoid
- You need a general-purpose language for batch data processing, numerical computing, or a small CRUD app where BEAM supervision buys nothing.
- Data-science or general application work better served by Python, Go, or Elixir on the same VM.

## Installation and setup
Install Erlang/OTP from your distribution:
```bash
sudo apt install -y erlang
erl -version
```

## Configuration and usage
A minimal module (`hello.erl`), compiled and run from the `erl` shell:
```erlang
-module(hello).
-export([yo/0]).

yo() -> io:format("Hello from Erlang~n", []).
```

## Limitations and trade-offs
- Processes are immutable and message-passing-only, which is a poor fit for shared-memory or numeric-array workloads.
- The syntax and tooling are niche outside telecom/Elixir circles, so hiring and libraries are thinner.
- Proven fault tolerance and concurrency versus a niche syntax, immutability discipline, and smaller general-purpose library ecosystem.

## Security and trust
- Erlang distribution over TCP is unauthenticated by default: never expose the distribution port or cookie to untrusted networks.
- Supervision restarts contain failures, but a compromised node can run arbitrary code on peers; segment clusters.

## Version notes
- OTP ships yearly major releases; the exact latest stable OTP number was not recorded (see unknowns).
- Pin an OTP major per deployment: Elixir/Erlang library compatibility and JIT support vary by OTP release.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The erlang/otp repository LICENSE.txt states OTP is distributed under the Apache License 2.0. | github.com/erlang/otp/blob/master/LICENSE.txt | 2026-12-11 |
| `ev-002` | Official Erlang documentation describes Erlang as a functional programming language and runtime for building concurrent, fault-tolerant distributed systems. | www.erlang.org/doc/ | 2026-12-11 |

**Unknowns:** The exact latest stable OTP release number was not recorded; check erlang.org downloads before pinning an OTP version.
