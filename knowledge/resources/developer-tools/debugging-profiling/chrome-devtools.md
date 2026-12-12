---
schema_version: 2.0.0
id: tech:chrome-devtools
record_revision: 2
kind: developer_tool
name: Chrome DevTools & DevTools Protocol (CDP)
aliases:
  - Chrome DevTools
  - CDP
  - Lighthouse
summary: Built-in Chromium browser inspection, network waterfall, memory heap profiling, Core Web Vitals performance tracing, and programmatic DevTools Protocol suite.
primary_category: developer-tools
subcategory: debugging-profiling
tags:
  - open-source
  - debugging
  - browser-automation
  - observability
  - local-first
maintainer:
  name: Google Chrome / Chromium Project
  type: company
  url: https://developer.chrome.com/docs/devtools
external_ids:
  context7_id: /chromedevtools/devtools-frontend
  github_repo: ChromeDevTools/devtools-frontend
  npm_package: chrome-devtools-frontend
links:
  official_site: null
  documentation: https://developer.chrome.com/docs/devtools
  repository: https://github.com/ChromeDevTools/devtools-frontend
  changelog: https://developer.chrome.com/blog/new-in-devtools
  pricing: null
  security_advisories: https://chromereleases.googleblog.com
license:
  spdx: BSD-3-Clause
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: open_source_free
  summary: Open-source BSD-3-Clause DevTools frontend bundled free in Chrome, Chromium, and Edge.
  status: verified
  evidence_ids:
    - ev-001
platforms:
  - browser
  - linux
  - macos
  - windows
languages:
  - TypeScript
  - JavaScript
  - C++
software_status:
  state: active
  replaced_by: null
  note: Primary web debugging, Core Web Vitals (LCP/INP/CLS), heap snapshot, and MCP browser-inspection backend.
verification:
  status: verified
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: rolling
  latest_stable: evergreen
  tracked_majors: [{"major": "1", "status": "current", "released_at": "2016-02-04"}]
  lts: null
  tracked_majors: [{"major": "1", "status": "current", "released_at": "2016-02-04"}]
fit:
  use_when:
    - statement: You need to diagnose frontend LCP/INP/CLS bottlenecks, JavaScript heap memory leaks, CSP header blocks, or network payload waterfalls.
      evidence_ids:
        - ev-001
    - statement: You want programmatic browser profiling or accessibility auditing via Chrome DevTools Protocol (CDP) or Chrome DevTools MCP.
      evidence_ids:
        - ev-001
  avoid_when:
    - statement: You need to verify Safari/WebKit or Firefox Gecko engine-specific rendering bugs (test directly in Safari Web Inspector and Firefox DevTools as well).
      evidence_ids:
        - ev-001
  tradeoffs:
    - statement: DevTools profiles Chromium/Blink/V8 behavior only; shipping production web apps still requires cross-browser verification.
      evidence_ids:
        - ev-001
relationships:
  - target_id: tech:playwright
    relation: integrates_with
    source_version_range: null
    target_version_range: null
    conditions: Playwright drives Chromium via CDP and captures DevTools-compatible network/DOM traces.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:react
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: Chrome DevTools is the primary browser surface for inspecting and debugging React applications.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:vite
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: Chrome DevTools inspects Vite-served applications during local development and HMR debugging.
    status: verified
    evidence_ids:
      - ev-001
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: 5.2
  permissions_required:
    - browser_debugging_port
  trust_notes: Never expose --remote-debugging-port on 0.0.0.0 or public interfaces because CDP grants full session cookie and code-execution access.
evidence:
  - id: ev-001
    claim: Chrome DevTools and devtools-frontend (BSD-3-Clause) provide DOM, Network, Performance (Core Web Vitals), Memory heap, and CDP inspection.
    source_url: https://developer.chrome.com/docs/devtools
    source_tier: tier1_official_primary
    version_scope: evergreen
    observed_at: 2026-12-01
  - id: ev-002
    claim: Official Chrome DevTools documentation overview describes browser inspection, debugging, and performance tools.
    source_url: https://developer.chrome.com/docs/devtools/overview
    source_tier: tier1_official_primary
    version_scope: evergreen
    observed_at: 2026-12-11
  - id: ev-003
    claim: Official repository for Chrome DevTools & DevTools Protocol (CDP) contains source code, README, and project documentation.
    source_url: https://github.com/ChromeDevTools/devtools-frontend
    source_tier: tier1_official_primary
    version_scope: evergreen
    observed_at: 2026-12-11
  - id: ev-004
    claim: Chrome DevTools frontend repository README describes the DevTools frontend source and contribution setup.
    source_url: https://github.com/ChromeDevTools/devtools-frontend/blob/main/README.md
    source_tier: tier1_official_primary
    version_scope: evergreen
    observed_at: 2026-12-11
  - id: ev-005
    claim: "Tracked majors (1) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://registry.npmjs.org/chrome-devtools-frontend
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-006
    claim: "Tracked majors (1) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://registry.npmjs.org/chrome-devtools-frontend
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
unknowns:
  - Exact Chrome milestone release number advances every four weeks on Chrome's evergreen release schedule.
spec:
  interface: browser
  install_methods:
    - Bundled with Chrome/Chromium/Edge
    - npx chrome-devtools-mcp@latest
  primary_workflows:
    - performance-profiling
    - network-waterfall
    - memory-heap-snapshots
    - a11y-auditing
    - cdp-automation
  config_files: []
---

# Chrome DevTools & DevTools Protocol (CDP)

## Overview
Chrome DevTools is the built-in debugging and profiling workbench in Chromium browsers, backed by the Chrome DevTools Protocol (CDP). Engineers use it to inspect live DOM/ARIA trees, trace LCP/INP/CLS performance, compare V8 heap snapshots for memory leaks, inspect CSP/network waterfalls, and run Lighthouse audits.

## When to use
- Profiling real browser render times, layout shifts, hydration overhead, and JavaScript memory retention.
- Debugging HTTP caching headers, CSP directives, cookies, and service workers during development and staging verification.

## When to avoid
- Relying solely on Chrome DevTools for Safari WebKit or Firefox Gecko CSS/rendering compatibility.

## Installation and setup
Chrome DevTools ships built-in (`F12` or `Ctrl+Shift+I` / `Cmd+Option+I`). For headless Lighthouse or CDP automation:
```bash
npx lighthouse https://example.com --view
```

## Configuration and usage
- **Performance panel:** Record a cold load with 4x CPU and Fast 4G throttling to verify real-world LCP and INP.
- **Memory panel:** Take two Heap Snapshots before and after an interaction to isolate detached DOM nodes and leaked closures.

## Limitations and trade-offs
- Throttling simulations approximate mobile devices but do not fully replace testing on real mid-tier Android and iOS hardware.
- Chrome extensions can pollute performance traces and console errors; always profile in a clean Incognito/temporary profile.

## Security and trust
- Bind `--remote-debugging-port` strictly to `127.0.0.1` and never run automated CDP debugging against a browser profile logged into personal or production admin accounts.

## Version notes
- Evergreen release channel aligned with Chromium milestones (verified 2026-12-01).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | BSD-3-Clause DevTools workbench, Core Web Vitals, heap snapshots, CDP | Chrome DevTools docs | 2026-12-01 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |
| `ev-003` | Official repository | GitHub repository | 2026-12-11 |
| `ev-004` | Repository README | GitHub repository | 2026-12-11 |

**Unknowns:** Exact Chrome milestone release number advances every four weeks on Chrome's evergreen release schedule.
