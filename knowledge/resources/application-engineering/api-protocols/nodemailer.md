---
schema_version: "2.0.0"
id: "tech:nodemailer"
record_revision: 2
kind: "library"
name: "Nodemailer"
aliases: []
summary: "Send email from Node applications via SMTP, transports and mailbox integrations."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: [open-source]
external_ids: {npm_package: "nodemailer", github_repo: "nodemailer/nodemailer"}
links:
  official_site: "https://nodemailer.com/"
  documentation: null
  repository: "https://github.com/nodemailer/nodemailer"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "MIT-0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "MIT-0 licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 10.6.6 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"10.6.6","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2011-10-26"},{"major":"1","status":"eol","released_at":"2014-07-15","snapshot_path":"knowledge/versions/tech-nodemailer/1.md","migration_url":"https://registry.npmjs.org/nodemailer"},{"major":"2","status":"eol","released_at":"2016-01-11","snapshot_path":"knowledge/versions/tech-nodemailer/2.md","migration_url":"https://registry.npmjs.org/nodemailer"},{"major":"3","status":"eol","released_at":"2017-01-31","snapshot_path":"knowledge/versions/tech-nodemailer/3.md","migration_url":"https://registry.npmjs.org/nodemailer"},{"major":"4","status":"eol","released_at":"2017-04-06","snapshot_path":"knowledge/versions/tech-nodemailer/4.md","migration_url":"https://registry.npmjs.org/nodemailer"},{"major":"5","status":"eol","released_at":"2018-12-28","snapshot_path":"knowledge/versions/tech-nodemailer/5.md","migration_url":"https://registry.npmjs.org/nodemailer"},{"major":"6","status":"unknown","released_at":"2019-03-25"},{"major":"7","status":"unknown","released_at":"2025-05-03"},{"major":"8","status":"unknown","released_at":"2026-02-04"},{"major":"9","status":"unknown","released_at":"2026-06-14"},{"major":"10","status":"current","released_at":"2026-09-04"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Send email from Node applications via SMTP, transports and mailbox integrations."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT-0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:bun
    relation: works_with
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: tech:cloudflare-workers
    relation: works_with
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:nodejs
    relation: works_with
    status: verified
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists nodemailer version 10.6.6 under license MIT-0 (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/nodemailer", "source_tier": "tier2_registry_advisory", "version_scope": "10.6.6", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 44,041,974 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/nodemailer", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms nodemailer module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/nodemailer","source_tier":"tier2_registry_advisory","version_scope":"10.6.6","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:nodemailer: maintainer.name, maintainer.type (source: https://registry.npmjs.org/nodemailer).'
    source_url: https://registry.npmjs.org/nodemailer
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:bun for tech:nodemailer: README Supported runtimes: "The ES module build also runs on Bun (tested against the latest release)" (source:…'
    source_url: https://raw.githubusercontent.com/nodemailer/nodemailer/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:cloudflare-workers for tech:nodemailer: README Supported runtimes: ES module build runs "on Cloudflare Workers with the nodejs_compat compatibility flag" (source:…'
    source_url: https://raw.githubusercontent.com/nodemailer/nodemailer/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:nodejs for tech:nodemailer: README Supported runtimes: "Nodemailer targets Node.js 20 and later" (source: https://raw.githubusercontent.com/nodemailer/nodemailer/HEAD/README.md).'
    source_url: https://raw.githubusercontent.com/nodemailer/nodemailer/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/nodemailer). npm time: major 0 last published 2014-07-09; major 2 first published 2015-12-31; zero publishes since || npm time: major 1 last publ…'
    source_url: https://registry.npmjs.org/nodemailer
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "nodemailer"
  install_command: "npm install nodemailer"
  module_formats: ["esm", "cjs"]
maintainer:
  name: andris
  type: unknown
---

# Nodemailer

## Overview
Send email from Node applications via SMTP, transports and mailbox integrations.

## When to use
- You are working on a npm project and need: Send email from Node applications via SMTP, transports and mailbox integrations.

## When to avoid
- Your license policy cannot accept MIT-0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install nodemailer
```

## Configuration and usage
See the upstream documentation at https://nodemailer.com/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 10.6.6 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists nodemailer version 10.6.6 under license MIT-0 (accessed 2026-12-12). | registry.npmjs.org/nodemailer | 2026-12-12 |
| `ev-002` | Demand evidence: 44,041,974 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/nodemailer | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
