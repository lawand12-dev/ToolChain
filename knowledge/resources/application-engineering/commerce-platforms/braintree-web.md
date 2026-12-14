---
schema_version: "2.0.0"
id: "tech:braintree-web"
record_revision: 2
kind: "library"
name: "Braintree Web"
aliases: []
summary: "Braintree Web library for client-side payment processing."
primary_category: "application-engineering"
subcategory: "commerce-platforms"
tags: ["open-source"]
external_ids: {npm_package: "braintree-web", github_repo: "braintree/braintree-web"}
links:
  official_site: null
  documentation: https://developer.paypal.com/braintree/docs/start/hello-client/javascript/v3
  repository: "https://github.com/braintree/braintree-web"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "MIT", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "MIT licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 3.148.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.148.0","lts":null,"tracked_majors":[{"major":"2","status":"eol","released_at":"2014-11-14"},{"major":"3","status":"current","released_at":"2016-08-10"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Braintree Web library for client-side payment processing."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:braintree
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists braintree-web version 3.148.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/braintree-web", "source_tier": "tier2_registry_advisory", "version_scope": "3.148.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 1,380,627 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/braintree-web", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms braintree-web module formats cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/braintree-web","source_tier":"tier2_registry_advisory","version_scope":"3.148.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:braintree-web: maintainer.name, maintainer.type (source: https://registry.npmjs.org/braintree-web).'
    source_url: https://registry.npmjs.org/braintree-web
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:braintree-web: links.documentation (source: https://github.com/braintree/braintree-web).'
    source_url: https://github.com/braintree/braintree-web
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship integrates_with tech:braintree for tech:braintree-web: README describes braintree-web as the client-side component for integrating Braintree payments in browsers/mobile apps. (source:…'
    source_url: https://raw.githubusercontent.com/braintree/braintree-web/main/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/braintree-web). npm time: major 2 last published 2017-05-23; major 4 first published 2026-09-14; zero publishes since'
    source_url: https://registry.npmjs.org/braintree-web
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "braintree-web"
  install_command: "npm install braintree-web"
  module_formats: ["cjs"]
maintainer:
  name: braintree
  type: unknown
---

# Braintree Web

## Overview
Braintree Web library for client-side payment processing.

## When to use
- You are working on a npm project and need: Braintree Web library for client-side payment processing.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install braintree-web
```

## Configuration and usage
See the upstream documentation at https://github.com/braintree/braintree-web; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.148.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists braintree-web version 3.148.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/braintree-web | 2026-12-12 |
| `ev-002` | Demand evidence: 1,380,627 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/braintree-web | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
