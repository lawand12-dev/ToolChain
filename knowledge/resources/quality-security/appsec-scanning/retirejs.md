---
schema_version: "2.0.0"
id: "tech:retirejs"
record_revision: 2
kind: "developer_tool"
name: "Retire.js"
aliases: ["retire-js"]
summary: "Retire.js is a JavaScript dependency vulnerability scanner that inspects npm/bower/browser script artefacts against known-vulnerable library versions, with CLI and Node APIs."
primary_category: "quality-security"
subcategory: "appsec-scanning"
tags: ["open-source", "security", "vulnerability-scanning", "javascript", "nodejs", "cli-first", "ci-cd", "local-first"]
maintainer:
  name: "Retire.js contributors"
  type: "community"
  url: "https://retirejs.github.io/retire.js/"
external_ids:
  github_repo: "RetireJS/retire.js"
links:
  official_site: "https://retirejs.github.io/retire.js/"
  documentation: "https://github.com/RetireJS/retire.js/blob/HEAD/README.md"
  repository: "https://github.com/RetireJS/retire.js"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/RetireJS/retire.js/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source scanner for vulnerable JavaScript libraries."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Scans installed npm/bower dependencies and standalone scripts (URL/name/version detection) against its vulnerability repository; Node API + CLI."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "6.1.2"
  lts: null
  tracked_majors:
    - major: '1'
      status: eol
      released_at: '2015-04-07'
    - major: '4'
      status: unknown
      released_at: '2023-05-02'
    - major: '5'
      status: unknown
      released_at: '2024-05-29'
    - major: '6'
      status: current
      released_at: '2026-10-06'
fit:
  use_when:
    - statement: "Legacy front-end estates with vendored JS files that lockfile scanners (npm audit/OSV) cannot see."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Full dependency-graph auditing across ecosystems; use OSV/Snyk/Dependabot for lockfile-wide advisory coverage."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Detection of minified/renamed scripts is heuristic; renamed vendored files can evade version recognition."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:snyk-cli"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare Retire.js standalone-script/library detection with Snyk's full dependency/code scanning platform."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:osv-scanner"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare Retire.js JS-library vulnerability matching with OSV-Scanner's lockfile-based OSV queries."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Retire.js runs as a Node.js command-line tool that scans JavaScript libraries and project files for known vulnerabilities."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["workspace_read", "outbound_network"]
  trust_notes: "Retire.js reads local manifests/scripts and may fetch its vulnerability database; pin versions and review ignore files as security exceptions."
evidence:
  - id: "ev-001"
    claim: "Retire.js is released on GitHub under the MIT license."
    source_url: "https://github.com/RetireJS/retire.js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Retire.js documentation describes CLI/Node usage, scanning npm/bower/scripts, and vulnerability data handling."
    source_url: "https://retirejs.github.io/retire.js/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official RetireJS/retire.js release 6.1.2 confirms Retire.js version 6.1.2."
    source_url: "https://github.com/RetireJS/retire.js/releases/tag/6.1.2"
    source_tier: "tier1_official_primary"
    version_scope: "6.1.2"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official RetireJS/retire.js releases page publishes the 6.x release history used for tracked majors."
    source_url: "https://github.com/RetireJS/retire.js/releases"
    source_tier: "tier1_official_primary"
    version_scope: "6.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official RetireJS/retire.js releases page lists versioned Retire.js releases."
    source_url: "https://github.com/RetireJS/retire.js/releases"
    source_tier: "tier1_official_primary"
    version_scope: "6.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable Retire.js version was not pinned in this entry; check npm/GitHub releases before pinning."
  - "Vulnerability repository freshness/coverage changes over time; pin or stamp the data version used in CI."
spec:
  interface: "cli"
  install_methods: ["npm", "npx"]
  primary_workflows: ["javascript_dependency_scanning", "vulnerability_scanning", "ci_security_gate"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Retire.js

## Overview
Retire.js detects known-vulnerable JavaScript libraries in a project: it inspects `package.json`/bower manifests and installed script files, recognises library names/versions (including vendored/minified browser scripts), matches them against its vulnerability repository, and reports findings with severities — via CLI for CI gates or as a Node module in custom tooling.

## When to use
- Legacy front-end estates with vendored JS files that lockfile scanners (npm audit/OSV) cannot see.
- CI gates that must fail on known-vulnerable JS libraries already present in shipped assets.

## When to avoid
- Full dependency-graph auditing across ecosystems; use OSV/Snyk/Dependabot for lockfile-wide advisory coverage.
- Reachability/exploitability analysis; Retire.js reports version matches needing human triage.

## Installation and setup
Install Retire.js locally (or run pinned via npx in CI):

```bash
npm install --save-dev retire
npx retire --version
```

Global installation suits ad-hoc workstation scans; project-local installs keep CI versions reproducible.

## Configuration and usage
Scan the project (and, for legacy assets, explicit script paths):

```bash
npx retire --path .
npx retire --path public/vendor --js
```

Treat `.retireignore`-style suppressions and `--ignore` entries as reviewed security exceptions with tickets/expiry, never blanket ignores; keep the vulnerability data current in scheduled scans.

## Limitations and trade-offs
- Detection of minified/renamed scripts is heuristic; renamed vendored files can evade version recognition.
- Findings are advisory version matches: confirm exploitability in your runtime context before prioritising.

## Security and trust
- Retire.js reads local files and may download vulnerability data; pin the CLI and data version for reproducible gates.
- Ignore/suppression files are security-relevant config; require review and expiry dates like scanner allowlists elsewhere.

## Version notes
- Retire.js tracks its upstream vulnerability repository continuously; pin CLI and data snapshots for comparable CI results.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Retire.js is released on GitHub under the MIT license. | https://github.com/RetireJS/retire.js | 2026-12-11 |
| `ev-002` | Official Retire.js documentation describes CLI/Node usage, scanning npm/bower/scripts, and vulnerability data handling. | https://retirejs.github.io/retire.js/ | 2026-12-11 |

**Unknowns:** Exact latest stable Retire.js version was not pinned in this entry; check npm/GitHub releases before pinning. Vulnerability repository freshness/coverage changes over time; pin or stamp the data version used in CI.
