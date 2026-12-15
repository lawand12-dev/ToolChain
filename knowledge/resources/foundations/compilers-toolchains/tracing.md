---
schema_version: "2.0.0"
id: "tech:tracing"
record_revision: 2
kind: "library"
name: "tracing"
aliases: ["tracing crate"]
summary: "Rust framework for instrumenting programs to collect structured, event-based diagnostic information through spans and events, without requiring the Tokio runtime."
primary_category: "foundations"
subcategory: "compilers-toolchains"
tags: ["open-source", "rust", "observability", "debugging", "systems-programming", "cross-platform", "performance"]
maintainer: {"name": "Tokio Contributors", "type": "community", "url": "https://tokio.rs"}
external_ids: {"github_repo": "tokio-rs/tracing", "crates_crate": "tracing"}
links:
  official_site: "https://tracing.rs"
  documentation: "https://docs.rs/tracing/latest/tracing/"
  repository: "https://github.com/tokio-rs/tracing"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "MIT", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "MIT-licensed open-source Rust diagnostics framework maintained by the Tokio project.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Rust"]
software_status:
  state: "active"
  replaced_by: null
  note: "This entry is the Rust tracing crate from tokio-rs/tracing, not the general distributed-tracing concept; the crate ships spans and events, subscribers collect them."
verification: {"status": "partially_verified", "last_verified_at": "2026-12-15", "review_interval_days": 180}
versions: {"scheme": "semver", "latest_stable": "0.1.44", "lts": null, "tracked_majors": [{major: "0", status: "current", released_at: "2017-11-27"}]}
fit:
  use_when:
    - statement: "You instrument Rust code with structured spans and events and want whatever collector a downstream binary installs, runtime-agnostic."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a hosted tracing backend or a collector pipeline; tracing emits data to a Subscriber, it does not store or query traces."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Structured spans/events chosen by the binary's Subscriber versus needing a matching tracing-subscriber installed by the binary."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:rust", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "tracing is a Rust instrumentation framework; libraries depend only on the tracing crate and emit spans and events via its macros.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:tokio", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "tracing is maintained by the Tokio project but does not require the Tokio runtime; async functions are instrumented with #[instrument] or Future::instrument.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:opentelemetry"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Via the separate tracing-opentelemetry layer, tracing spans are emitted to OpenTelemetry-compatible tracing systems when that bridge is installed."
    status: "conditional"
    evidence_ids: ["ev-005"]
security: {"execution_model": "local_code", "osv_ecosystem": "crates.io", "openssf_scorecard": null, "permissions_required": [], "trust_notes": "Libraries must not install a global subscriber; only the binary sets the default. Span fields can carry sensitive values, so avoid logging secrets and keep tracing crates patched via Cargo.lock."}
evidence:
  - {"id": "ev-001", "claim": "The tokio-rs/tracing repository LICENSE file and README state tracing is licensed under the MIT license.", "source_url": "https://github.com/tokio-rs/tracing/blob/main/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "tracing README describes a framework for instrumenting Rust programs for structured, event-based diagnostics, Tokio-maintained, runtime not required.", "source_url": "https://github.com/tokio-rs/tracing", "source_tier": "tier1_official_primary", "version_scope": "0.1.x", "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official tokio-rs/tracing release tracing-0.1.44 confirms tracing version 0.1.44.", source_url: "https://github.com/tokio-rs/tracing/releases/tag/tracing-0.1.44", source_tier: "tier1_official_primary", version_scope: "0.1.44", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official tokio-rs/tracing releases page publishes the 0.1.x tracing crate release history used for tracked majors."
    source_url: "https://github.com/tokio-rs/tracing/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.1.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official tracing-opentelemetry crate documentation states it connects spans from tracing into a trace and emits them to OpenTelemetry-compatible distributed tracing systems."
    source_url: "https://docs.rs/tracing-opentelemetry/latest/tracing_opentelemetry/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest stable tracing 0.1.x minor was not recorded; pin the tracing crate version in Cargo.lock before production."
  - "Which Subscriber a deployment needs (fmt, JSON, OpenTelemetry bridge, file appender) was not recorded; subscribers are separate crates."
spec:
  package_ecosystem: "crates.io"
  package_name: "tracing"
  install_command: "cargo add tracing"
  module_formats: ["rlib"]
  runtime_requirements: "Rust crate; a Subscriber such as tracing-subscriber must be installed by the binary to collect events"
  tree_shakeable: null
  typescript_types: "none"
  zero_dependencies: false
---

# tracing

## Overview
This entry is the Rust `tracing` crate, not the general distributed-tracing concept. tracing is a framework for instrumenting Rust programs to collect structured, event-based diagnostic information. It is maintained by the Tokio project, but it does not require the Tokio runtime to be used. Libraries depend only on `tracing` and emit spans and events through its macros, while the executable installs a compatible `Subscriber` — for example `tracing-subscriber`'s `fmt` module — that decides what happens to that data.

## When to use
- You instrument Rust code with structured spans and events and want whatever collector a downstream binary installs, runtime-agnostic.
- Async code where `#[instrument]` or `Future::instrument` keeps span context attached across await points.

## When to avoid
- You need a hosted tracing backend or a collector pipeline; tracing emits data to a Subscriber, it does not store or query traces.

## Installation and setup
Libraries add only the `tracing` crate; binaries also add a subscriber such as `tracing-subscriber`:
```bash
cargo add tracing
cargo add tracing-subscriber
```

## Configuration and usage
Install a subscriber in the binary, then instrument with macros and the `#[instrument]` attribute:
```rust
use tracing::{info, instrument, warn};

#[instrument]
fn shave(yak: usize) {
    if yak == 3 { warn!("could not locate yak!"); }
    else { tracing::debug!("yak shaved successfully"); }
}
fn main() {
    // Installs the global fmt subscriber, configured from RUST_LOG.
    tracing_subscriber::fmt::init();
    let number_of_yaks = 3;
    info!(number_of_yaks, "preparing to shave yaks");
    shave(number_of_yaks);
}
```
Events emitted without a subscriber are not collected; libraries must never install one themselves.

## Limitations and trade-offs
- Structured spans/events chosen by the binary's Subscriber versus needing a matching `tracing-subscriber` (or compatible Subscriber) installed by the binary.
- Entering a span guard across an `.await` is wrong; async instrumented code must use `#[instrument]` or `Future::instrument`.
- The `tracing` crate alone produces no output; choosing and configuring the subscriber is part of the real setup cost.

## Security and trust
- Span and event fields are arbitrary structured data: never record secrets, tokens, or personal data as fields.
- Only the executable should call subscriber setup that installs a global default; keep `tracing` and subscriber crates patched via `Cargo.lock`.

## Version notes
- tracing follows the Tokio project compiler-support policy on the 0.1.x line; the exact latest stable minor was not recorded (see unknowns). `tracing-core` is the more stable API for Subscriber authors.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | tracing licensed under MIT | tokio-rs/tracing LICENSE | 2026-12-11 |
| `ev-002` | Structured spans/events framework, Tokio-maintained, runtime not required | tokio-rs/tracing README | 2026-12-11 |

**Unknowns:** The exact latest stable tracing 0.1.x minor was not recorded; pin the tracing crate version in Cargo.lock before production. Which Subscriber a deployment needs (fmt, JSON, OpenTelemetry bridge, file appender) was not recorded; subscribers are separate crates.
