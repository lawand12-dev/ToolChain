---
schema_version: "2.0.0"
id: "tech:openfeature"
record_revision: 3
kind: "library"
name: "OpenFeature"
aliases: ["OpenFeature SDKs"]
summary: "Vendor-agnostic open standard and SDKs defining a common feature-flag evaluation API so application code talks to any flag provider without vendor lock-in."
primary_category: "infrastructure-ops"
subcategory: "feature-flags"
tags: ["open-source", "open-standard", "feature-flags", "api-first", "extensible"]
maintainer:
  name: "OpenFeature community (Linux Foundation)"
  type: "community"
  url: "https://openfeature.dev"
external_ids:
  github_repo: "open-feature/js-sdk"
links:
  official_site: "https://openfeature.dev"
  documentation: "https://openfeature.dev/docs/"
  repository: "https://github.com/open-feature/js-sdk"
  changelog: "https://github.com/open-feature/js-sdk/releases"
  pricing: null
  security_advisories: "https://github.com/open-feature/js-sdk/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source standard and SDKs; the feature-flag provider service you plug in is separately priced by its vendor."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["cross-platform", "browser"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "OpenFeature is multi-language; this entry pins the JavaScript/TypeScript SDK as the representative package. Provider implementations are separate repositories."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: 1.6.1
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2022-09-20"
    - major: '1'
      status: current
      released_at: "2022-10-19"
fit:
  use_when:
    - statement: "You use feature flags and want application code written once against a standard API, swapping providers (LaunchDarkly, Flagsmith, etc.) by config."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You are committed to one provider's proprietary extras (experiments, streaming analytics) and gain nothing from the abstraction layer."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Provider portability and a shared ecosystem of providers/hooks, traded against one more API layer between app code and flag service."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "The OpenFeature JS SDK repository describes its server SDK for use in Node.js and similar runtimes.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:launchdarkly", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "OpenFeature provides a vendor-agnostic feature-flag evaluation API so application code can swap providers by configuration, while LaunchDarkly is a hosted feature-management platform with its own SDKs.", "status": "verified", "evidence_ids": ["ev-003"]}
  - target_id: "tech:python"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The OpenFeature ecosystem lists a Python server SDK implementing the OpenFeature standard."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["provider_credentials_via_provider_sdk"]
  trust_notes: "The core SDK performs no network calls itself, but providers do: vet provider packages, keep flag-evaluation fallbacks safe, and never embed server credentials in browsers."
evidence:
  - id: "ev-001"
    claim: "The open-feature/js-sdk repository publishes the JavaScript OpenFeature SDK under the Apache-2.0 license on GitHub."
    source_url: "https://github.com/open-feature/js-sdk"
    source_tier: "tier1_official_primary"
    version_scope: "all"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official OpenFeature site and docs describe the standard, SDKs for many languages, providers, hooks, and the vendor-agnostic evaluation API."
    source_url: "https://openfeature.dev/docs/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "works_with tie to tech:nodejs documented: The OpenFeature JS SDK repository describes its server SDK for use in Node.js and similar runtimes."
    source_url: https://github.com/open-feature/js-sdk
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-12'
  - id: "ev-004"
    claim: "Official open-feature/js-sdk releases page publishes the JavaScript SDK releases."
    source_url: "https://github.com/open-feature/js-sdk/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official OpenFeature ecosystem page lists a Python SDK (server) among the SDKs that work with OpenFeature."
    source_url: "https://openfeature.dev/ecosystem"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable @openfeature/js-sdk release number is not pinned in this entry; check open-feature/js-sdk releases before pinning."
spec:
  package_ecosystem: "npm"
  package_name: "@openfeature/js-sdk"
  install_command: "npm install @openfeature/js-sdk"
  module_formats: ["esm", "commonjs"]
  runtime_requirements: "Node.js or browser for the JS SDK shown; equivalent SDKs exist for other languages"
  typescript_types: "bundled"
---

# OpenFeature

## Overview
OpenFeature is a Linux Foundation open standard (with SDKs for JavaScript/TypeScript, Java, Go, Python, and more) defining one API for feature-flag evaluation: your code calls `getStringValue`/`getBooleanValue` with evaluation context, and a pluggable provider talks to LaunchDarkly, Flagsmith, Split, config files, or your own service. Hooks add logging/analytics around every evaluation consistently across vendors.

## When to use
- You use feature flags and want application code written once against a standard API, swapping providers (LaunchDarkly, Flagsmith, etc.) by config.

## When to avoid
- You are committed to one provider's proprietary extras (experiments, streaming analytics) and gain nothing from the abstraction layer.

## Installation and setup
Install the JavaScript SDK and the provider package for your chosen flag service (equivalent packages exist per language):

```bash
npm install @openfeature/js-sdk
```

## Configuration and usage
Register a provider once at startup, then evaluate flags with typed defaults and context everywhere else:

```ts
import { OpenFeature } from "@openfeature/js-sdk";

// Register your provider implementation before evaluating flags.
OpenFeature.setProvider(/* provider */);

const client = OpenFeature.getClient("my-app");
const message = await client.getStringValue("welcome-message", "Welcome!", {
  targetingKey: "user-123",
});
```

## Limitations and trade-offs
- Provider feature parity varies: streaming updates, prerequisites, and experimentation still differ per vendor.
- The abstraction does not migrate your flag definitions; exports/imports per provider remain manual work.

## Security and trust
- Server-side providers need SDK keys: keep them in secret managers and use client-side providers with client keys in browsers/apps.
- Always code a safe default: flag services fail, and fallbacks decide what users see during outages.

## Version notes
- SDKs follow semver independently; the exact latest `@openfeature/js-sdk` release is not pinned in this entry — check npm/GitHub releases.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The open-feature/js-sdk repository publishes the JavaScript OpenFeature SDK under the Apache-2.0 license on GitHub. | github.com | 2026-12-11 |
| `ev-002` | Official OpenFeature site and docs describe the standard, SDKs for many languages, providers, hooks, and the vendor-agnostic evaluation API. | openfeature.dev | 2026-12-11 |

**Unknowns:** Latest stable @openfeature/js-sdk release number is not pinned in this entry; check open-feature/js-sdk releases before pinning.
