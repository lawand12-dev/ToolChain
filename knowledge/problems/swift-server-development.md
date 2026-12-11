---
schema_version: "1.0.0"
slug: "swift-server-development"
title: "Swift on the Server, Sanely"
domain: "backend-engineering"
summary: "Run Swift services with Vapor, Hummingbird, or Kitura on Linux: pin toolchains, honor NIO backpressure, and keep deployment parity with the Apple-platform ecosystem."
symptoms:
  - "The service builds on macOS and fails on Linux container images."
  - "EventLoop threads block on synchronous work and latency cliffs appear."
  - "Dependencies resolve differently per machine because versions float."
  - "Observability is an afterthought in a NIO-based stack."
pitfalls:
  - title: "macOS-only assumptions"
    detail: "Foundation differences, filesystem case sensitivity, and native libraries diverge on Linux. Build and test the container image in CI from day one."
  - title: "Blocking the EventLoop"
    detail: "Synchronous file/network calls on NIO event loops stall every connection on the thread. Offload to thread pools or use async APIs."
  - title: "Floating dependencies"
    detail: "SwiftPM resolution without a committed Package.resolved drifts between deploys. Pin and review lockfile changes like code."
  - title: "No structured logging/metrics"
    detail: "Server Swift stacks integrate logging/metrics via ServiceLifecycle-style components. Retrofitting observability into async code later is painful."
recommended_patterns:
  - "Choose Vapor for batteries-included APIs, Hummingbird for lightweight NIO services, Kitura only for existing estates."
  - "Build Linux containers in CI as the definition of done, not a release-week surprise."
  - "Commit Package.resolved and pin Swift toolchains in CI and Dockerfiles."
  - "Instrument with swift-log/metrics integrations from the first vertical slice."
related_resource_ids:
  - "tech:vapor"
  - "tech:hummingbird"
  - "tech:kitura"
  - "tech:swift"
  - "tech:postgresql"
  - "resource:openapi-specification"
verification_checklist:
  - "Linux container builds and passes tests in CI on every PR."
  - "Load test shows no EventLoop blocking under mixed workloads."
  - "Package.resolved committed; dependency updates reviewed."
  - "Logs and metrics emitted from every service boundary."
sources:
  - label: "Vapor documentation"
    url: "https://docs.vapor.codes/"
  - label: "Hummingbird documentation"
    url: "https://hummingbird.codes/"
  - label: "Swift.org server guides"
    url: "https://www.swift.org/documentation/server/guides/"
last_reviewed_at: "2026-12-11"
---

# Swift on the Server, Sanely

## Framework by service shape

Vapor is the batteries-included choice (routing, ORM-adjacent Fluent, leaf templating) for typical APIs. Hummingbird is the lightweight NIO-native option when you want control with less magic. Kitura is a community-handover legacy — fine for existing estates, rarely the greenfield pick. Prototype the cross-cutting concerns (auth, validation, tracing) in the finalist before committing.

## Linux is the platform

Server Swift means Linux containers. Foundation gaps, case-sensitive filesystems, and native library availability all surface there. The CI container build is the contract; macOS-local success proves little.

## Respect the EventLoop

NIO's cooperative model punishes blocking calls with thread-wide stalls. Synchronous file reads, legacy C libraries, and CPU-heavy parsing belong on NIOThreadPool or async boundaries, measured under load rather than assumed fine.

## Pin everything

Toolchain version, Package.resolved, and base images are the reproducibility unit. Review lockfile diffs like code review, because they are code review.

## Review questions

- Does CI build the Linux image on every PR?
- Where do blocking calls run, and what saturates first under load?
- Is Package.resolved committed and reviewed?
- Do logs/metrics cover every service boundary?
