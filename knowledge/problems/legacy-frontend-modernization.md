---
schema_version: "1.0.0"
slug: "legacy-frontend-modernization"
title: "Migrating Legacy Frontends Without a Rewrite Cliff"
domain: "application-engineering"
summary: "Characterize behavior, convert the shell (Cordova to Capacitor), then strangle AngularJS/Backbone/Knockout/Dojo/Polymer modules into modern components behind flags."
symptoms:
  - "The app builds only on an ancient Node and breaks on current browsers."
  - "Nobody under five years of tenure knows the framework."
  - "Security patches stopped but the app handles payments or PII."
  - "A rewrite was estimated at six weeks and is in month nine."
pitfalls:
  - title: "Big-bang rewrite"
    detail: "Rewriting working business logic from scratch loses undocumented behavior and stalls features for quarters. Incremental strangler migrations keep shipping."
  - title: "Touching everything at once"
    detail: "Framework, build tooling, state management, and UI kit changed simultaneously produce unreviewable diffs. Change one axis at a time."
  - title: "No characterization tests"
    detail: "Without tests pinning current behavior, refactoring is indistinguishable from breaking. Capture golden flows before migration."
  - title: "Forgetting the hybrid shell"
    detail: "Cordova-era apps often need the Capacitor conversion first; it is days of work and unlocks store compliance for the whole migration."
recommended_patterns:
  - "Inventory end-of-life dates and load-bearing plugins; schedule by security and browser risk."
  - "Characterize critical flows with automated tests before refactoring."
  - "Strangle modules behind flags: modern React/Vue islands inside the legacy shell, one route at a time."
  - "Convert Cordova shells to Capacitor early; migrate data contracts before component frameworks."
related_resource_ids:
  - "tech:angularjs"
  - "tech:backbone"
  - "tech:knockout"
  - "tech:polymer"
  - "tech:dojo"
  - "tech:cordova"
  - "tech:react"
  - "tech:capacitor"
verification_checklist:
  - "Characterization suite passes before and after each migrated module."
  - "Legacy bundle size shrinks per migration step; no route regresses performance budgets."
  - "Hybrid shell runs on current store policies via Capacitor."
  - "Each retired legacy module is deleted, not left as dead code."
sources:
  - label: "AngularJS end-of-life"
    url: "https://blog.angular.io/a-message-to-angularjs-users"
  - label: "Capacitor documentation"
    url: "https://capacitorjs.com/docs"
  - label: "React documentation"
    url: "https://react.dev/learn"
last_reviewed_at: "2026-12-11"
---

# Migrating Legacy Frontends Without a Rewrite Cliff

## Inventory the liability

List framework versions, plugin ages, browser targets, and who owns each module. End-of-life dates (AngularJS, Polymer, Cordova) plus security exposure decide sequencing; aesthetic dislike decides nothing. Apps handling payments or PII get scheduled first regardless of how well they still run.

## Characterize before you change

Golden-path tests written against the legacy UI become the migration's safety net. They will feel slow to write — they are still cheaper than rediscovering undocumented business rules in production.

## Convert the shell, then strangle modules

For hybrid apps, Cordova to Capacitor is a bounded first step that restores store compliance. Then migrate leaf routes into modern components behind feature flags, keeping API contracts stable. Each retired module gets deleted; strangler patterns that never finish become permanent architecture.

## One axis at a time

Framework, build chain, state, and styling each migrate in separate steps with the characterization suite green throughout. Simultaneous changes are how migrations become rewrites.

## Review questions

- Which legacy module carries the most security risk today?
- Would characterization tests catch a behavior change in the payment flow?
- What percentage of routes still render in the legacy framework?
- Is any migrated code still dual-maintained past its flag expiry?
