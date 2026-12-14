---
schema_version: "2.0.0"
id: "tech:angular-cli"
record_revision: 1
kind: "developer_tool"
name: "Angular CLI"
aliases: []
summary: Angular CLI is a command-line interface tool used to initialize, develop, scaffold, and maintain Angular applications directly from a command shell.
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source"]
external_ids: {npm_package: "@angular/cli", github_repo: "angular/angular-cli"}
links:
  official_site: null
  documentation: https://cli.angular.dev
  repository: "https://github.com/angular/angular-cli"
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
  note: "Listed on the npm registry at version 22.3.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "22.3.1", lts: null, tracked_majors: [{"major": "21", "status": "maintenance", "released_at": "2025-11-19"}, {"major": "22", "status": "current", "released_at": "2026-06-03"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: CLI tool for Angular."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:modelcontextprotocol-server
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:npm-package-arg
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:semver
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:yargs
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:zod
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @angular/cli version 22.3.1 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@angular%2fcli", "source_tier": "tier2_registry_advisory", "version_scope": "22.3.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 8,203,385 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@angular%2Fcli", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "Tracked majors (21, 22) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://angular.dev/reference/releases", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:angular-cli: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/angular/angular-cli).'
    source_url: https://github.com/angular/angular-cli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:modelcontextprotocol-server for tech:angular-cli: npm registry dependencies of @angular/cli@22.3.1: @modelcontextprotocol/server 2.4.0 (source: https://registry.npmjs.org/%40angular%2Fcli).'
    source_url: https://registry.npmjs.org/%40angular%2Fcli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:npm-package-arg for tech:angular-cli: npm registry dependencies of @angular/cli@22.3.1: npm-package-arg 14.0.0 (source: https://registry.npmjs.org/%40angular%2Fcli).'
    source_url: https://registry.npmjs.org/%40angular%2Fcli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:semver for tech:angular-cli: npm registry dependencies of @angular/cli@22.3.1: semver 7.8.6 (source: https://registry.npmjs.org/%40angular%2Fcli).'
    source_url: https://registry.npmjs.org/%40angular%2Fcli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:yargs for tech:angular-cli: npm registry dependencies of @angular/cli@22.3.1: yargs 18.2.0 (source: https://registry.npmjs.org/%40angular%2Fcli).'
    source_url: https://registry.npmjs.org/%40angular%2Fcli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:zod for tech:angular-cli: npm registry dependencies of @angular/cli@22.3.1: zod 4.6.7 (source: https://registry.npmjs.org/%40angular%2Fcli).'
    source_url: https://registry.npmjs.org/%40angular%2Fcli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/angular/angular-cli). README for angular/angular-cli describes “CLI tool for Angular.” (heading: Documentation); install tokens seen: npm.'
    source_url: https://github.com/angular/angular-cli
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-011
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/angular/angular-cli). README: ''The Angular CLI is a command-line interface tool that you use to initialize, develop, scaffold, and maintain Angular applications directly…'
    source_url: https://github.com/angular/angular-cli
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: angular
  type: company
  url: https://github.com/angular
spec:
  interface: cli
  install_methods:
    - npm
  primary_workflows:
    - angular_project_scaffolding
    - code_generation
    - build_and_development_server
  config_files: []
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Angular CLI

## Overview
CLI tool for Angular.

## When to use
- You are working on a npm project and need: CLI tool for Angular.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @angular/cli
```

## Configuration and usage
See the upstream documentation; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 22.3.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @angular/cli version 22.3.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@angular%2fcli | 2026-12-12 |
| `ev-002` | Demand evidence: 8,203,385 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@angular%2Fcli | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
