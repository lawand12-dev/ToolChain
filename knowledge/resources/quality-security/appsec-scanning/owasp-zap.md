---
schema_version: "2.0.0"
id: "tech:owasp-zap"
record_revision: 3
kind: "developer_tool"
name: "OWASP ZAP"
aliases: ["zap", "ZAP", "OWASP Zed Attack Proxy"]
summary: "OWASP ZAP is a free, open-source web application security scanner (DAST) for finding vulnerabilities in running web apps via proxy, spidering, and active scans."
primary_category: "quality-security"
subcategory: "appsec-scanning"
tags: ["open-source", "security", "vulnerability-scanning", "ci-cd"]
maintainer:
  name: "ZAP Core Team"
  type: "community"
  url: "https://www.zaproxy.org"
external_ids:
  github_repo: "zaproxy/zaproxy"
  purl: "pkg:github/zaproxy/zaproxy"
  context7_id: "/zaproxy/zaproxy"
links:
  official_site: "https://www.zaproxy.org"
  documentation: "https://www.zaproxy.org/docs/desktop/"
  repository: "https://github.com/zaproxy/zaproxy"
  changelog: "https://github.com/zaproxy/zaproxy/releases"
  security_advisories: "https://github.com/zaproxy/zaproxy/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source scanner; commercial support and managed offerings from vendors are separate."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["Java"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained DAST scanner; v2.17.1 verified on 2026-12-11."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "2.17.1"
  lts: null
  tracked_majors:
    - major: "2"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You need dynamic application security testing (DAST) of a running web app: spidering, passive checks, and active attack scans for OWASP Top 10 issues."
      evidence_ids: ["ev-002"]
    - statement: "You want an intercepting proxy and GUI for manual security testing plus headless baseline scans in CI."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You only need container image, lockfile, or source-code vulnerability scanning, which SAST and SCA scanners cover without running the app."
      evidence_ids: ["ev-002"]
    - statement: "You are not authorized to actively scan the target; active scans send attack payloads and can disrupt production systems."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Runtime testing finds real deployed misconfigurations SAST misses, at the cost of scan duration, test-environment fidelity requirements, and noisy active-scan traffic."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:github-actions"
    relation: "works_with"
    source_version_range: ">=2.17"
    target_version_range: null
    conditions: "The Docker baseline scan runs in GitHub Actions to gate pull requests and nightly deployments on DAST findings."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:semgrep"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "ZAP DAST complements Semgrep SAST: static code patterns in CI, then runtime behavior checks against the deployed app."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:java"
    relation: "requires"
    source_version_range: ">=2.16"
    target_version_range: ">=17"
    conditions: "ZAP 2.16.0 and later requires Java 17 or newer per the official FAQ."
    status: "verified"
    evidence_ids: ["ev-003"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: 6.8
  permissions_required: ["outbound_network", "target_authorization", "workspace_read_write"]
  trust_notes: "Only scan systems you own or are authorized to test; active scans send exploit payloads. Treat scan reports and proxied traffic as sensitive and keep them out of public artifacts."
evidence:
  - id: "ev-001"
    claim: "OWASP ZAP v2.17.1 is published by the ZAP project on GitHub under the Apache-2.0 license."
    source_url: "https://github.com/zaproxy/zaproxy/releases/tag/v2.17.1"
    source_tier: "tier1_official_primary"
    version_scope: "2.17.1"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official ZAP documentation describes the desktop proxy, spidering, passive and active scanning, and automation for web application security testing."
    source_url: "https://www.zaproxy.org/docs/desktop/"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official ZAP FAQ states ZAP 2.16.0 and later requires a minimum of Java 17."
    source_url: https://www.zaproxy.org/faq/what-versions-of-java-are-supported/
    source_tier: "tier1_official_primary"
    version_scope: "2.17.x"
    observed_at: "2026-12-15"
unknowns:
  - "Marketplace add-on licensing for individual ZAP add-ons can differ from the Apache-2.0 core and should be checked per add-on."
spec:
  interface: "gui"
  install_methods:
    - "desktop installer (ZAP_2.17.1)"
    - "docker pull zaproxy/zaproxy:stable"
    - "package manager (brew/snap/flatpak where available)"
  primary_workflows:
    - "intercepting_proxy_manual_testing"
    - "spidering_and_discovery"
    - "passive_scan"
    - "active_scan"
    - "ci_baseline_dast"
  config_files:
    - ".zaprules"
    - "automation plan YAML"
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# OWASP ZAP

## Overview
OWASP ZAP (Zed Attack Proxy) is a free, Apache-2.0 dynamic application security scanner maintained by the OWASP ZAP project. It acts as an intercepting proxy between testers and the target web application, spiders the site to discover attack surface, then runs passive checks on live traffic and active scans that send attack payloads to find vulnerabilities such as injection, XSS, and misconfigurations.

## When to use
- DAST of staging or production-like web apps you are authorized to test, to catch runtime issues SAST cannot see.
- Manual exploratory security testing through the proxy, and automated baseline scans in CI.

## When to avoid
- Container/OS-package CVE scanning or source-code analysis, where Trivy, Semgrep, or Snyk are the right tools.
- Any target you do not own or lack written authorization to actively scan.

## Installation and setup
Install the v2.17.1 desktop application from zaproxy.org, or run the Docker image for CI:

```bash
docker pull zaproxy/zaproxy:stable
```

## Configuration and usage
Run a passive baseline scan in CI and fail the build on alerts:

```bash
mkdir -p zap-out
docker run --rm \
  -v "$(pwd)/zap-out:/zap/wrk" \
  zaproxy/zaproxy:stable \
  zap-baseline.py \
  -t "https://staging.example.com" \
  -r zap-report.html \
  -J zap-report.json \
  -m 5
```

## Limitations and trade-offs
- Active scans are slow and noisy; schedule full active scans nightly and keep targeted baseline scans on pull requests short.
- Results depend on the target being reachable and behaving like production (auth cookies, seeded data, environment parity).
- Authentication automation for complex login flows takes configuration effort before scans cover authenticated pages.

## Security and trust
- Obtain authorization before active scanning; attack payloads can corrupt data or degrade service if run against production.
- Proxy captures and scan reports contain URLs, headers, and sometimes credentials or session tokens; restrict artifact access and expire them.

## Version notes
- `v2.17.1` is the latest verified stable GitHub release as of 2026-12-11.
- Pin the Docker tag/digest in CI rather than floating on `stable` once you tune alert thresholds.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v2.17.1` and `Apache-2.0` license | GitHub release | 2026-12-11 |
| `ev-002` | Proxy, spidering, passive/active DAST workflows | zaproxy.org/docs/desktop | 2026-12-11 |

**Unknowns:** Individual marketplace add-ons may carry terms beyond the Apache-2.0 core; check each add-on before production compliance use.
