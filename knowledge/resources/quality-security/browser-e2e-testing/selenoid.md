---
schema_version: "2.0.0"
id: "tech:selenoid"
record_revision: 2
kind: "developer_tool"
name: "Selenoid"
aliases: ["aerokube-selenoid"]
summary: "Selenoid is Aerokube's Docker-based Selenium Hub implementation that launches browsers in containers for parallel WebDriver tests with session video and live viewing."
primary_category: "quality-security"
subcategory: "browser-e2e-testing"
tags: ["open-source", "self-hosted", "testing", "e2e-testing", "browser-automation", "containers", "ci-cd"]
maintainer: {"name": "Aerokube", "type": "community", "url": "https://aerokube.com"}
external_ids:
  github_repo: "aerokube/selenoid"
links:
  official_site: "https://aerokube.com/selenoid/"
  documentation: "https://aerokube.com/selenoid/latest/"
  repository: "https://github.com/aerokube/selenoid"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/aerokube/selenoid/security/advisories"
license: {"spdx": "Apache-2.0", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "Apache-2.0 open-source Selenium Hub successor distributed as a single binary and Docker images.", "status": "verified", "evidence_ids": ["ev-001", "ev-002"]}
platforms: ["linux", "macos", "windows"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Single binary acts as Selenium Hub; each session launches a disposable browser container via the Docker API, with optional video recording and VNC live view."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.11.3"
  lts: null
  tracked_majors:
    - major: '1'
      status: current
      released_at: "2017-04-10"
fit:
  use_when:
    - statement: "Teams running parallel Selenium/WebDriver suites locally or in CI without operating a full Selenium Grid."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Kubernetes-native grids needing per-pod browser scheduling; Selenoid talks to one Docker API and keeps sessions in memory on one host."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Container-per-session isolation and fast startup, at the cost of one-host Docker capacity planning and image management for every browser build."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:selenium", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Selenoid implements the Hub side of the WebDriver protocol for Selenium clients instead of a classic Selenium Grid hub.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:docker", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Selenoid launches and removes browser containers through the local Docker API for every WebDriver session.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - target_id: "tech:playwright"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both provide browser-automation infrastructure; Selenoid is a Docker-based WebDriver hub while Playwright is a browser automation library driving Chromium, Firefox, and WebKit."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["docker_access", "browser_execution", "outbound_network"]
  trust_notes: "Run Selenoid only on CI/workstations isolated for test code; browser containers execute untrusted test workloads and must never hold production credentials."
evidence:
  - {"id": "ev-001", "claim": "Selenoid is released on GitHub under the Apache-2.0 license.", "source_url": "https://github.com/aerokube/selenoid", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official Selenoid documentation describes Docker-based browser launching, sessions, configuration, and video recording.", "source_url": "https://aerokube.com/selenoid/latest/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official aerokube/selenoid release 1.11.3 confirms latest stable version 1.11.3 (accessed 2026-12-12).", source_url: "https://github.com/aerokube/selenoid/releases/tag/1.11.3", source_tier: "tier1_official_primary", version_scope: "1.11.3", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official aerokube/selenoid releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/aerokube/selenoid/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Playwright site describes one API to drive Chromium, Firefox, and WebKit for testing, scripting, and agent workflows."
    source_url: "https://playwright.dev/"
    source_tier: "tier1_official_primary"
    version_scope: "current"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable Selenoid version was not pinned in this entry; check GitHub releases before pinning."
  - "Supported browser image tags and Docker versions vary by release; pin hub and browser images together."
spec:
  interface: "daemon"
  install_methods: ["docker", "binary_release"]
  primary_workflows: ["browser_grid", "parallel_e2e_testing", "session_recording"]
  config_files: ["browsers.json"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Selenoid

## Overview
Selenoid is Aerokube's lightweight, self-hosted implementation of a Selenium Hub written in Go. A WebDriver client asks for a session (browser, version, capabilities); Selenoid starts a fresh Docker container running that browser, proxies the session to it, and tears the container down afterwards, which keeps tests isolated and startup fast compared with long-lived grid nodes.

## When to use
- Teams running parallel Selenium/WebDriver suites locally or in CI without operating a full Selenium Grid.
- Suites needing cheap parallel Chrome/Firefox sessions on a workstation or CI runner with Docker available.

## When to avoid
- Kubernetes-native grids needing per-pod browser scheduling; Selenoid talks to one Docker API and keeps sessions in memory on one host.
- Externally hosted device/browser matrices; use a cloud grid (BrowserStack) instead of running your own Docker hosts.

## Installation and setup
Run Selenoid pinned via Docker with the Docker socket mounted (image tags per the pinned release):

```bash
# browsers.json maps requested capabilities to selenoid/<browser> images for your version
docker run -d --rm -p 4444:4444 \
  -v /var/run/docker.sock:/var/run/docker.sock \
  -v ${PWD}:/etc/selenoid/:ro \
  aerokube/selenoid:latest-release browsers.json
```

Point Selenium/WebDriver clients at http://localhost:4444/wd/hub and load browser images before a run; never expose the hub or Docker socket beyond the test network.

## Configuration and usage
Configure available browsers once, then run clients unchanged:

```json
{
  "chrome": {
    "default": "latest",
    "versions": {"latest": {"image": "selenoid/chrome:latest", "port": "4444", "cpu": 2}}
  }
}
```

Enable video/VNC per capability only where debugging value outweighs storage and sensitive-content risk; record session videos with the same retention as test logs.

## Limitations and trade-offs
- Container-per-session isolation and fast startup, at the cost of one-host Docker capacity planning and image management for every browser build.
- All browser containers run on the single Docker host Selenoid manages; scale-out means more hosts behind load balancing, not Kubernetes replicas.

## Security and trust
- Run Selenoid only on CI/workstations isolated for test code; browser containers execute untrusted test workloads and must never hold production credentials.
- Session video and VNC streams can capture test apps and any data typed into them; use dummy data and delete recordings on a schedule.

## Version notes
- Selenoid releases track browser and Docker API changes; pin hub, browser images, and client drivers together and re-run a smoke session after upgrades.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Selenoid is released on GitHub under the Apache-2.0 license. | https://github.com/aerokube/selenoid | 2026-12-11 |
| `ev-002` | Official Selenoid documentation describes Docker-based browser launching, sessions, configuration, and video recording. | https://aerokube.com/selenoid/latest/ | 2026-12-11 |

**Unknowns:** Exact latest stable Selenoid version was not pinned in this entry; check GitHub releases before pinning. Supported browser image tags and Docker versions vary by release; pin hub and browser images together.
