---
schema_version: "2.0.0"
id: "tech:whatweb"
record_revision: 2
kind: "developer_tool"
name: "WhatWeb"
aliases: ["whatweb-fingerprint"]
summary: "WhatWeb is an open-source website fingerprinter that identifies web technologies, versions, and plugins from HTTP responses using a large library of plugin signatures."
primary_category: "quality-security"
subcategory: "appsec-scanning"
tags: ["open-source", "security", "cli-first", "local-first"]
maintainer: {"name": "WhatWeb contributors", "type": "community", "url": "https://github.com/urbanadventurer/WhatWeb"}
external_ids:
  github_repo: "urbanadventurer/WhatWeb"
links:
  official_site: null
  documentation: "https://github.com/urbanadventurer/WhatWeb/blob/HEAD/README.md"
  repository: "https://github.com/urbanadventurer/WhatWeb"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/urbanadventurer/WhatWeb/security/advisories"
license: {"spdx": "GPL-2.0", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "free", "summary": "Open-source WhatWeb fingerprinter; no SPDX licence is pinned for WhatWeb here.", "status": "unknown", "evidence_ids": ["ev-001", "ev-002"]}
platforms: ["linux", "macos", "windows"]
languages: ["Ruby"]
software_status:
  state: "active"
  replaced_by: null
  note: "Plugin-based fingerprinting (server/framework/CMS/analytics signals) with aggression levels and JSON/log output for inventories."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.6.4"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2017-11-23"
fit:
  use_when:
    - statement: "Authorised web-technology inventory of staging/owned sites before vulnerability prioritisation or migration planning."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Any target without written authorisation, and vulnerability verdicts; fingerprints suggest versions, they do not prove exposure."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Very broad plugin coverage in one local tool, at the cost of plugin/version drift and false positives behind CDNs and WAFs."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:nmap", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Compare WhatWeb HTTP fingerprint plugins with Nmap service/version detection for discovery stages.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:nikto", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Fingerprint web stacks with WhatWeb, then run scoped Nikto checks on authorised web servers.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:nuclei", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "WhatWeb fingerprints web technologies while Nuclei templates check for known vulnerabilities during reconnaissance and scanning workflows.", "status": "conditional", "evidence_ids": ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["outbound_network", "scan_target_access"]
  trust_notes: "AUTHORIZED USE ONLY: fingerprint only systems you own or are contracted to assess, within written scope; higher aggression levels send more probing requests."
evidence:
  - {"id": "ev-001", "claim": "WhatWeb is published on GitHub as an open-source web fingerprinter; no SPDX licence is pinned for it here.", "source_url": "https://github.com/urbanadventurer/WhatWeb", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official WhatWeb documentation/repository describes plugins, aggression levels, and usage.", "source_url": "https://github.com/urbanadventurer/WhatWeb", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Official urbanadventurer/WhatWeb release v0.6.4 confirms WhatWeb version 0.6.4.", "source_url": "https://github.com/urbanadventurer/WhatWeb/releases/tag/v0.6.4", "source_tier": "tier1_official_primary", "version_scope": "0.6.4", "observed_at": "2026-12-15"}
  - {"id": "ev-004", "claim": "Official urbanadventurer/WhatWeb LICENSE file states GNU General Public License Version 2 terms for WhatWeb.", "source_url": "https://raw.githubusercontent.com/urbanadventurer/WhatWeb/HEAD/LICENSE", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-15"}
  - id: "ev-005"
    claim: "Official urbanadventurer/WhatWeb releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/urbanadventurer/WhatWeb/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable WhatWeb version was not pinned in this entry; check GitHub releases before pinning."
  - "Licence terms were not pinned here; verify the licence of the exact distribution you ship."
spec:
  interface: "cli"
  install_methods: ["package_manager", "docker", "source_install"]
  primary_workflows: ["web_fingerprinting", "technology_inventory"]
  ci_integration: false
  offline_capable: false
  lsp_or_ide_support: false
---

# WhatWeb

## Overview
WhatWeb identifies what a website is built with. It sends HTTP requests at configurable aggression levels and matches responses (headers, cookies, body patterns, URLs) against a large plugin library covering servers, frameworks, CMSs, JavaScript libraries, analytics, and devices, reporting detected technologies and often version hints.

## When to use
- Authorised web-technology inventory of staging/owned sites before vulnerability prioritisation or migration planning.
- Authorised inventories asking which CMS/framework/server versions are exposed across owned web properties.

## When to avoid
- Any target without written authorisation, and vulnerability verdicts; fingerprints suggest versions, they do not prove exposure.
- Unauthorised fingerprinting and scanner substitution; use Nikto/Nuclei/ZAP authorised stages for vulnerability testing after inventory.

## Installation and setup
Install WhatWeb from your distribution/container route and verify plugins load:

```bash
# Example route (pin your distribution version): sudo apt install whatweb
whatweb --version
```

Record plugin-set version/date with results; fingerprint databases age quickly as technologies change.

## Configuration and usage
Fingerprint an authorised staging site at a conservative aggression level:

```text
# AUTHORIZED target only, scope recorded with the engagement
whatweb https://staging.example.test
whatweb --aggression 1 --log-json=inventory.json https://staging.example.test
```

Manually confirm version-sensitive findings; CDN/WAF layers and generic pages cause well-known false positives.

## Limitations and trade-offs
- Very broad plugin coverage in one local tool, at the cost of plugin/version drift and false positives behind CDNs and WAFs.
- Plugin signatures lag new releases and cannot see technology hidden behind proxies; treat output as leads for authorised follow-up, not asset truth.

## Security and trust
- AUTHORIZED USE ONLY: fingerprint only systems you own or are contracted to assess, within written scope; higher aggression levels send more probing requests.
- AUTHORIZED USE ONLY, within written scope: WhatWeb actively requests target pages, and aggressive modes multiply requests per host.

## Version notes
- Plugins update independently of releases; pin tool plus plugin data per engagement and re-run inventories after major stack upgrades.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | WhatWeb is published on GitHub as an open-source web fingerprinter; no SPDX licence is pinned for it here. | https://github.com/urbanadventurer/WhatWeb | 2026-12-11 |
| `ev-002` | Official WhatWeb documentation/repository describes plugins, aggression levels, and usage. | https://github.com/urbanadventurer/WhatWeb | 2026-12-11 |

**Unknowns:** Exact latest stable WhatWeb version was not pinned in this entry; check GitHub releases before pinning. Licence terms were not pinned here; verify the licence of the exact distribution you ship.
