---
schema_version: "1.0.0"
slug: "mobile-e2e-testing"
title: "Mobile E2E Testing That Survives CI"
domain: "quality-engineering"
summary: "Drive real user flows on emulators and devices with Detox on React Native or Maestro YAML flows, keep the suite small and hermetic, and run it on every release candidate."
symptoms:
  - "Mobile releases break on the login, paywall, or checkout flow QA found by hand."
  - "The E2E suite runs for an hour and flakes reshape every sprint."
  - "Tests assert on internal widgets instead of what users see."
  - "CI has no simulator and the suite only runs on one developer's laptop."
pitfalls:
  - title: "Testing implementation details"
    detail: "Selectors bound to component internals break on every refactor. Assert on visible text, accessibility labels, and test IDs meant for tests."
  - title: "Shared mutable state between tests"
    detail: "Flows depend on order and leftover app state. Reset app data, use isolated test accounts, and make each flow independently runnable."
  - title: "Huge flaky suites"
    detail: "Hundreds of device tests with real network calls flake constantly. Keep a small golden-path suite on devices; push breadth to unit and API tests."
  - title: "No CI device runs"
    detail: "A suite that only runs locally does not gate releases. Emulators in CI are slow but mandatory for release candidates."
recommended_patterns:
  - "Use Detox for React Native gray-box tests or Maestro for declarative YAML flows across native stacks."
  - "Cover only golden paths end-to-end (install, onboarding, auth, core transaction, settings) on devices."
  - "Stub or fixture network backends; never depend on production services from E2E."
  - "Run the device suite per release candidate and on-nightly; quarantine flakes with owners and expiry."
related_resource_ids:
  - "tech:detox"
  - "tech:maestro"
  - "tech:playwright"
  - "tech:cypress"
  - "tech:flutter"
  - "tech:react-native"
  - "tech:expo"
verification_checklist:
  - "Golden-path flows pass on a clean CI emulator from a cold install."
  - "Each flow runs independently with reset state and a dedicated test account."
  - "No E2E test calls production endpoints."
  - "Flaky tests are quarantined with an owner and a fix-by date."
sources:
  - label: "Detox documentation"
    url: "https://wix.github.io/Detox/docs/introduction/getting-started"
  - label: "Maestro documentation"
    url: "https://maestro.mobile.dev/"
last_reviewed_at: "2026-12-11"
---

# Mobile E2E Testing That Survives CI

## Few flows, real devices

Device E2E is the most expensive test layer and the least stable, so spend it only where unit and API tests cannot see: install and cold start, onboarding, authentication, the core transaction, and permission prompts. Everything else belongs lower in the pyramid.

## Gray-box or YAML, pick one style

Detox synchronizes with the app runtime for React Native, eliminating whole classes of timing flakes. Maestro's declarative YAML flows run across React Native, Flutter, and native apps with a gentler learning curve. Mixing two device frameworks in one repo doubles maintenance; choose per app surface and revisit yearly.

## Hermetic by construction

Each flow starts from reset state with its own test account against a fixture backend. Tests that need production data, shared accounts, or execution order will flake in CI exactly when they matter most — on the release candidate.

## Quarantine with teeth

Flakes happen; untracked flakes become permanent noise. Quarantined tests get an owner and an expiry date, and the nightly run reports quarantine age. A suite developers ignore is worse than a smaller suite they trust.

## Review questions

- Which five flows would block a release if broken, and are they covered?
- Can any test run alone, cold, in CI?
- What is the oldest quarantined test and who owns it?
- Are selectors user-visible contracts or implementation leaks?
