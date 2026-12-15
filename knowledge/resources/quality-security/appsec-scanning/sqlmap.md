---
schema_version: "2.0.0"
id: "tech:sqlmap"
record_revision: 2
kind: "developer_tool"
name: "sqlmap"
aliases: ["sqlmapproject-sqlmap"]
summary: "sqlmap is an open-source automatic SQL injection tool that detects and exploits injection flaws in web applications and can extract database contents from vulnerable backends."
primary_category: "quality-security"
subcategory: "appsec-scanning"
tags: ["open-source", "python", "security", "vulnerability-scanning", "cli-first", "gpl", "local-first"]
maintainer:
  name: "sqlmap Contributors"
  type: "community"
  url: "https://sqlmap.org"
external_ids:
  github_repo: "sqlmapproject/sqlmap"
links:
  official_site: "https://sqlmap.org"
  documentation: "https://github.com/sqlmapproject/sqlmap/wiki"
  repository: "https://github.com/sqlmapproject/sqlmap"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/sqlmapproject/sqlmap/security/advisories"
license:
  spdx: "GPL-2.0-only"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "GPL-2.0-only open-source Python tool."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Techniques cover boolean/time/union/error-based injection, DB enumeration, and file access on confirmed targets."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.10"
  lts: null
  tracked_majors:
    - major: '1'
      status: current
      released_at: "2016-02-27"
fit:
  use_when:
    - statement: "An authorised assessor needs to confirm a suspected SQL injection and prove impact against a test application or staging target."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Unauthorised testing of third-party sites, or production databases where extraction could cause legal/harmful impact."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Powerful, automated proof of injection impact, balanced against intrusive queries that can alter or exfiltrate data if misused."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:owasp-zap"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare sqlmap focused SQL-injection exploitation with OWASP ZAP broader web app scanning."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:python"
    relation: "requires"
    source_version_range: null
    target_version_range: ">=2.7,<4"
    conditions: "sqlmap requires Python 2.7 or 3.x and runs core features with the standard library."
    status: "verified"
    evidence_ids: ["ev-005"]
  - target_id: "tech:metasploit"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Metasploit ships an official sqlmap plugin that integrates sqlmap into its console."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["outbound_network"]
  trust_notes: "Authorized-use only: use sqlmap only against systems you own or have written permission to test; probing can look like an attack and may violate law/policy."
evidence:
  - id: "ev-001"
    claim: "sqlmap is released on GitHub under the GPL-2.0-only license."
    source_url: "https://github.com/sqlmapproject/sqlmap"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "The official sqlmap site and wiki describe detecting SQL injection and extracting data from vulnerable applications."
    source_url: "https://github.com/sqlmapproject/sqlmap/wiki"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official sqlmapproject/sqlmap release 1.10 confirms latest stable version 1.10 released 2026-01-01."
    source_url: https://github.com/sqlmapproject/sqlmap/releases/tag/1.10
    source_tier: "tier1_official_primary"
    version_scope: "1.10"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official sqlmapproject/sqlmap releases list the 1.x line and earlier release history with 1.x current."
    source_url: https://github.com/sqlmapproject/sqlmap/releases
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official sqlmap wiki states sqlmap requires Python 2.7 or 3.x and needs no third-party libraries for core features."
    source_url: https://github.com/sqlmapproject/sqlmap/wiki/Dependencies
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Metasploit API documentation describes the Msf::Plugin::Sqlmap plugin that integrates sqlmap into Metasploit."
    source_url: https://docs.metasploit.com/api/Msf/Plugin/Sqlmap.html
    source_tier: "tier1_official_primary"
    version_scope: "current"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable sqlmap version was not pinned in this entry; check GitHub releases before pinning."
  - "Technique/payload coverage varies by release and target stack; verify against your authorised test target."
spec:
  interface: "cli"
  install_methods: ["git_clone"]
  primary_workflows: ["sql_injection_detection", "database_extraction", "pentesting"]
  config_files: []
  ci_integration: false
  offline_capable: false
  lsp_or_ide_support: false
---

# sqlmap

## Overview
sqlmap is an automatic SQL injection and database takeover tool. Given a URL or request, it fingerprints the backend database, tests injection techniques (boolean-based, time-based, error-based, UNION), and — on confirmed injection — can enumerate databases/tables and extract data or read files.

## When to use
- Authorised penetration tests confirming suspected SQL injection in staging or deliberately vulnerable apps.
- Regression checks that a patched query interface no longer accepts injection payloads.

## When to avoid
- Any system without explicit written authorisation covering exploitation/extraction depth.
- Production data stores where even confirmed staging-style extraction would be unlawful or destructive.

## Installation and setup
Clone the official repository and run it with Python 3:

```bash
git clone --depth 1 https://github.com/sqlmapproject/sqlmap.git sqlmap-dev
python3 sqlmap-dev/sqlmap.py --version
```

## Configuration and usage
Test a parameterised endpoint you own or are authorised to assess:

```
python3 sqlmap-dev/sqlmap.py -u "https://<authorised-lab>/item?id=1" --batch --level=1
```

On confirmed injection, follow the wiki's enumeration flags in your authorised lab only.

## Limitations and trade-offs
- Time-based techniques are slow and noisy; schedule them in agreed windows.
- WAFs and parameterised drivers change exploitability; a negative result is not proof of safety.

## Security and trust
- Authorized-use only: run sqlmap only against applications you own or have written permission to test, at the agreed depth.
- sqlmap can read/modify backend data and files; keep target scope, credentials, and output logs strictly controlled.

## Version notes
- sqlmap releases are not pinned here; payloads and DBMS support evolve, so pin a version for repeatable assessments.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | sqlmap is released on GitHub under the GPL-2.0-only license. | https://github.com/sqlmapproject/sqlmap | 2026-12-11 |
| `ev-002` | The official sqlmap site and wiki describe detecting SQL injection and extracting data from vulnerable applications. | https://github.com/sqlmapproject/sqlmap/wiki | 2026-12-11 |

**Unknowns:** Exact latest stable sqlmap version was not pinned in this entry; check GitHub releases before pinning. Technique/payload coverage varies by release and target stack; verify against your authorised test target.
