---
schema_version: "2.0.0"
id: "tech:devtools-protocol"
record_revision: 2
kind: "library"
name: "devtools-protocol"
aliases: []
summary: This repository is related to the Chrome DevTools Protocol, providing TypeScript definitions for the protocol's types in types/protocol.d.ts.
primary_category: "quality-security"
subcategory: "browser-e2e-testing"
tags: ["open-source"]
external_ids: {npm_package: "devtools-protocol", github_repo: "ChromeDevTools/devtools-protocol"}
links:
  official_site: null
  documentation: https://chromedevtools.github.io/devtools-protocol/
  repository: "https://github.com/ChromeDevTools/devtools-protocol"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-3-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-3-Clause licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 0.0.1770789 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.0.1770789", lts: null, tracked_majors: [{major: "0", status: "current", released_at: null}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: The Chrome DevTools Protocol JSON."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:puppeteer
    relation: works_with
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: "tech:playwright"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Playwright can attach to an existing browser instance over the Chrome DevTools Protocol with connectOverCDP."
    status: "verified"
    evidence_ids: ["ev-007"]
  - target_id: "mcp:chrome-devtools-mcp"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The chrome-devtools-mcp server gives coding agents Chrome DevTools access for controlling and inspecting a live Chrome browser."
    status: "conditional"
    evidence_ids: ["ev-008", "ev-002"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official ChromeDevTools/devtools-protocol LICENSE file states BSD redistribution and use terms for the protocol definitions.", source_url: "https://raw.githubusercontent.com/ChromeDevTools/devtools-protocol/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official Chrome DevTools Protocol viewer describes CDP as a JSON-based protocol connecting debug and automation targets with trusted clients.", source_url: "https://chromedevtools.github.io/devtools-protocol/", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official ChromeDevTools/devtools-protocol repository contains the DevTools Protocol definitions and TypeScript protocol types."
    source_url: "https://github.com/ChromeDevTools/devtools-protocol"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/ChromeDevTools/devtools-protocol). npm registry devtools-protocol@0.0.1770789 (main/types/exports inspected) plus README for ChromeDevTools/devtools-protocol descr…'
    source_url: https://github.com/ChromeDevTools/devtools-protocol
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-005
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/ChromeDevTools/devtools-protocol). README: ''This repository is related to Chrome DevTools Protocol'' and ''TypeScript definitions for the protocol''s types are available in…'
    source_url: https://github.com/ChromeDevTools/devtools-protocol
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-006"
    claim: "Official Puppeteer documentation describes Puppeteer as a JavaScript library providing a high-level API to control Chrome or Firefox over the DevTools Protocol."
    source_url: "https://pptr.dev/guides/what-is-puppeteer"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Playwright BrowserType documentation states connectOverCDP attaches Playwright to an existing browser instance using the Chrome DevTools Protocol."
    source_url: "https://playwright.dev/docs/api/class-browsertype"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official ChromeDevTools/chrome-devtools-mcp repository describes an MCP server letting coding agents control and inspect a live Chrome browser with full Chrome DevTools access."
    source_url: "https://github.com/ChromeDevTools/chrome-devtools-mcp"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: ChromeDevTools
  type: company
  url: https://github.com/ChromeDevTools
spec:
  package_ecosystem: npm
  package_name: devtools-protocol
  install_command: npm install devtools-protocol
  module_formats:
    - d.ts
    - json
  runtime_requirements: null
  tree_shakeable: null
  typescript_types: bundled
  zero_dependencies: true
---

# devtools-protocol

## Overview
The Chrome DevTools Protocol JSON.

## When to use
- You are working on a npm project and need: The Chrome DevTools Protocol JSON.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install devtools-protocol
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
- Latest stable recorded at creation: 0.0.1770789 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists devtools-protocol version 0.0.1770789 under license BSD-3-Clause (accessed 2026-12-12). | registry.npmjs.org/devtools-protocol | 2026-12-12 |
| `ev-002` | Demand evidence: 68,214,670 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/devtools-protocol | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
