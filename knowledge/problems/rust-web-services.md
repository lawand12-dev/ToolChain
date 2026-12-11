---
schema_version: "1.0.0"
slug: "rust-web-services"
title: "Rust Web Services in Production"
domain: "backend-engineering"
summary: "Choose Axum, Actix Web, Warp, Tide, Salvo, Rocket, Poem, or Loco by ecosystem fit; pair with SQLx/Diesel data access and cargo-nextest/clippy gates for memory-safe services."
symptoms:
  - "The team picks a framework by benchmark post and fights its middleware model for a year."
  - "Async runtime choices (Tokio variants, blocking pools) create mystery latency."
  - "ORM macros hide SQL until production query plans disappoint."
  - "Clippy warnings are ignored until a soundness lint matters."
pitfalls:
  - title: "Benchmark-driven selection"
    detail: "Hello-world throughput ignores middleware, observability, and error-model fit. Prototype your auth, validation, and tracing paths in the top two candidates."
  - title: "Blocking I/O on async threads"
    detail: "Synchronous drivers and CPU-heavy parsing starve the Tokio runtime. Use spawn_blocking deliberately and measure thread saturation."
  - title: "Macro-magic data layers"
    detail: "Compile-checked SQL (SQLx) or explicit Diesel queries keep query plans reviewable; ORM convenience hides N+1s until scale finds them."
  - title: "Warnings as noise"
    detail: "Rust's value is compile-time guarantees. Clippy at -D warnings in CI keeps them; locally relaxed lints become production surprises."
recommended_patterns:
  - "Default to Axum on Tokio for new services; choose Actix/Warp/Salvo when their ecosystems fit better."
  - "Use SQLx for compile-checked SQL on hot paths; Diesel where its ORM model pays off."
  - "Gate merges on clippy -D warnings, cargo-nextest, and formatting."
  - "Instrument with OpenTelemetry from day one; async stacks hide latency in task queues."
related_resource_ids:
  - "tech:axum"
  - "tech:actix-web"
  - "tech:warp-rs"
  - "tech:tide"
  - "tech:salvo"
  - "tech:loco"
  - "tech:sqlx"
  - "tech:diesel"
  - "tech:clippy"
  - "tech:rust"
verification_checklist:
  - "Prototype covers auth, validation, tracing, and error mapping in the chosen framework."
  - "CI runs clippy -D warnings, nextest, and fmt checks."
  - "Load test shows no thread starvation under mixed blocking workloads."
  - "Query plans reviewed for hot-path SQL."
sources:
  - label: "Axum documentation"
    url: "https://docs.rs/axum"
  - label: "SQLx documentation"
    url: "https://docs.rs/sqlx"
  - label: "Tokio documentation"
    url: "https://tokio.rs/"
last_reviewed_at: "2026-12-11"
---

# Rust Web Services in Production

## Framework follows ecosystem

Axum (Tokio-native, extractors, Tower middleware) is the default for new work. Actix Web brings its actor model and maturity; Warp/Tide/Salvo offer composable filter/service styles; Rocket prioritizes batteries-included ergonomics; Loco plays the Rails role for Rust. Prototype the cross-cutting concerns — auth, validation, error shapes, tracing — in the finalists; that is where frameworks actually differ.

## Respect the runtime

Tokio executors starve quietly when blocking calls squat threads. File I/O, synchronous DB drivers, and CPU-heavy parsing belong on blocking pools with measured saturation. The symptom is p99 latency that load tests reproduce and profile counters explain.

## Keep SQL visible

SQLx checks queries against a real database at compile time; Diesel models tables explicitly. Either beats macro-ORM magic for hot paths, because the query plan you reviewed is the query plan you ship.

## Let the compiler keep its promises

Memory safety only pays if CI enforces the lints that preserve it. Clippy denied warnings, nextest in CI, and formatted code are the maintenance budget that keeps Rust's guarantees compounding instead of rotting.

## Review questions

- Did the prototype cover auth and tracing, or only a hello-world route?
- Where do blocking calls run, and what saturates first?
- Can we EXPLAIN the ten hottest queries from the codebase alone?
- Are clippy warnings errors in CI today?
